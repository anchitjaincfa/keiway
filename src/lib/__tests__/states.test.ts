import { describe, expect, it } from "vitest";

import {
  getStateByCode,
  getStateBySlug,
  illustrativeStateCodes,
  stateBySlug,
  stateRegistry,
  STATE_DATA_DISCLAIMER,
} from "../../data/states";

describe("illustrative state registry", () => {
  it("ships a clearly labelled selected-state subset with freshness and evidence metadata", () => {
    expect(stateRegistry).toHaveLength(5);
    expect(illustrativeStateCodes).toEqual(["CA", "FL", "ME", "TX", "WA"]);
    expect(STATE_DATA_DISCLAIMER).toContain("illustrative");

    for (const record of stateRegistry) {
      expect(record.coverage).toBe("illustrative-alpha");
      expect(record.freshness.status).toBe("verification-needed");
      expect(record.freshness.reviewedAt).toBeNull();
      expect(record.sources.every((source) => source.verificationStatus === "needs-verification")).toBe(true);
      expect(record.warnings).toContain(STATE_DATA_DISCLAIMER);
    }
  });

  it("provides directory-safe lookup helpers", () => {
    expect(getStateByCode(" tx ")?.slug).toBe("texas");
    expect(getStateBySlug("WASHINGTON")?.stateCode).toBe("WA");
    expect(stateBySlug.california.stateCode).toBe("CA");
    expect(getStateByCode("ZZ")).toBeUndefined();
  });
});