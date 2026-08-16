import { describe, expect, it } from "vitest";

import { evaluateProductionMonthEligibility } from "../eligibility";

describe("evaluateProductionMonthEligibility", () => {
  const asOf = new Date("2026-08-15T00:00:00.000Z");

  it("marks a production month before the anniversary month as eligible for the timing screen", () => {
    const result = evaluateProductionMonthEligibility("2001-07", asOf);
    expect(result.status).toBe("eligible");
    expect(result.cutoffMonth).toBe("2001-08");
    expect(result.earliestPossibleEligibilityDate).toBe("2026-07-01");
    expect(result.conservativeEligibilityDate).toBe("2026-07-31");
  });

  it("requires a build day when the production month is the anniversary month", () => {
    const result = evaluateProductionMonthEligibility("2001-08", asOf);
    expect(result.status).toBe("needs-production-day");
    expect(result.earliestPossibleEligibilityDate).toBe("2026-08-01");
    expect(result.conservativeEligibilityDate).toBe("2026-08-31");
  });

  it("does not declare a future production month eligible", () => {
    const result = evaluateProductionMonthEligibility("2001-09", asOf);
    expect(result.status).toBe("not-yet-eligible");
    expect(result.earliestPossibleEligibilityDate).toBe("2026-09-01");
  });

  it.each(["2001-8", "2001-13", "01-2001", "", "2001-00"])("rejects malformed production month %j", (productionMonth) => {
    expect(evaluateProductionMonthEligibility(productionMonth, asOf).status).toBe("invalid-production-month");
  });

  it("rejects an invalid as-of date rather than silently using the current time", () => {
    expect(() => evaluateProductionMonthEligibility("2001-01", new Date("invalid"))).toThrow(RangeError);
  });
});
