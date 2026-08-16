import { describe, expect, it } from "vitest";

import { calculateLandedCost, COST_MODEL_VERSION } from "../costs";

describe("calculateLandedCost", () => {
  const asOf = new Date("2026-08-15T00:00:00.000Z");

  it("returns stable low, expected, and high planning ranges with a transparent formula", () => {
    const result = calculateLandedCost({ purchasePriceUsd: 10_000, stateTaxRate: 0.06 }, asOf);

    expect(result.modelVersion).toBe(COST_MODEL_VERSION);
    expect(result.calculatedAt).toBe("2026-08-15T00:00:00.000Z");
    expect(result.expiresAt).toBe("2026-08-29T00:00:00.000Z");
    expect(result.ranges.low.totalUsd).toBe(16_390.26);
    expect(result.ranges.expected.totalUsd).toBe(21_659.68);
    expect(result.ranges.high.totalUsd).toBe(30_511.2);
    expect(result.ranges.low.totalUsd).toBeLessThan(result.ranges.expected.totalUsd);
    expect(result.ranges.expected.totalUsd).toBeLessThan(result.ranges.high.totalUsd);
    expect(result.ranges.expected.lineItems).toHaveLength(12);
    expect(result.variableRateWarning).toContain("not live");
  });

  it("uses a caller-supplied rate and title allowance consistently across scenarios", () => {
    const result = calculateLandedCost({
      purchasePriceUsd: 10_000,
      dutyRateOverride: 0.05,
      titleRegistrationAllowanceUsd: 123.45,
    }, asOf);

    for (const scenario of [result.ranges.low, result.ranges.expected, result.ranges.high]) {
      expect(scenario.lineItems.find((item) => item.key === "import-duty")?.amountUsd).toBe(500);
      expect(scenario.lineItems.find((item) => item.key === "title-registration-allowance")?.amountUsd).toBe(123.45);
    }
  });

  it.each([
    { purchasePriceUsd: 0 },
    { purchasePriceUsd: Number.NaN },
    { purchasePriceUsd: 10_000, stateTaxRate: -0.01 },
    { purchasePriceUsd: 10_000, stateTaxRate: 1.01 },
    { purchasePriceUsd: 10_000, dutyRateOverride: 2 },
    { purchasePriceUsd: 10_000, titleRegistrationAllowanceUsd: -1 },
  ])("rejects an invalid bounded input: %o", (input) => {
    expect(() => calculateLandedCost(input, asOf)).toThrow(RangeError);
  });

  it("rejects an invalid calculation date instead of producing a misleading freshness date", () => {
    expect(() => calculateLandedCost({ purchasePriceUsd: 10_000 }, new Date("invalid"))).toThrow(RangeError);
  });
});
