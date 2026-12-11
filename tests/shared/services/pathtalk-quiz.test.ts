import { describe, expect, it } from "vitest";

import { withoutQuizText } from "@/shared/services/pathtalk";

describe("withoutQuizText", () => {
  it("drops the question and its options, keeps the page and the answer", () => {
    expect(
      withoutQuizText(
        "Positive for beta catenin (80%) Board review style question #1 What is mutated? CTNNB1 KIT PDGFRA Board review style answer #1 A. CTNNB1 is mutated. Comment Here Reference: SPN Board review style question #2 Which is true? S100+"
      )
    ).toBe("Positive for beta catenin (80%) #1 A. CTNNB1 is mutated.");
  });

  it("drops the options a passage starts in: they read as facts", () => {
    expect(withoutQuizText("S100+ and HMB45+ Board review style answer #1 D. Nuclear")).toBe(
      "#1 D. Nuclear"
    );
  });

  it("keeps an explanation a passage starts in", () => {
    expect(withoutQuizText("PMBL expresses CD20. Comment Here Reference: PMBL Back to top")).toBe(
      "PMBL expresses CD20."
    );
  });

  it("leaves other passages alone", () => {
    const body = "Board certification aside, TLE1 is sensitive for synovial sarcoma.";
    expect(withoutQuizText(body)).toBe(body);
  });
});
