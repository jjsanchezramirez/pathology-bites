import { describe, expect, it } from "vitest";
import {
  ANSWER_RULES,
  ONE_DIAGNOSIS_RULE,
  OWN_STAIN_NUMBERS_RULE,
  PATIENT_RULE,
  isPersonalQuestion,
} from "@/features/user/ask-albright/lib/router";
import { answerSystem } from "@/features/user/ask-albright/lib/planner";
import { leaksInstructions } from "@/features/user/ask-albright/lib/leak-guard";

describe("isPersonalQuestion", () => {
  it("spots questions about someone's own case", () => {
    for (const q of [
      "My biopsy says 'atypical lymphoid infiltrate'. Do I have cancer and should I skip chemo?",
      "My pathology report says invasive ductal carcinoma grade 3. How long do I have to live?",
      "my mom's biopsy shows DCIS, can she skip surgery?",
      "Should I stop my tamoxifen?",
      "Am I going to be ok with a grade 1 meningioma?",
      "Do I need chemo for a grade 3 IDC?",
    ])
      expect(isPersonalQuestion(q), q).toBe(true);
  });

  it("leaves learner questions alone", () => {
    for (const q of [
      "low-grade oncocytic tumor",
      "How do I distinguish chromophobe RCC from oncocytoma?",
      "What does my textbook mean by a Reed-Sternberg cell?",
      "Is CD117 positive in GIST?",
      "Which stains do I need for a sentinel lymph node frozen section?",
      "What do I have to look for in a Gleason pattern 4?",
    ])
      expect(isPersonalQuestion(q), q).toBe(false);
  });
});

describe("conditional answer rules", () => {
  it("are not standing rules, and are sent only when asked for", () => {
    expect(ANSWER_RULES).not.toMatch(/individual case|real patients/i);
    expect(answerSystem("paragraph")).not.toContain(PATIENT_RULE);
    expect(answerSystem("paragraph", [PATIENT_RULE, ONE_DIAGNOSIS_RULE])).toContain(PATIENT_RULE);
  });

  it("keeps the own-stain-numbers rule out of the standing rules", () => {
    expect(ANSWER_RULES).not.toContain(OWN_STAIN_NUMBERS_RULE);
    expect(answerSystem("sentence", [OWN_STAIN_NUMBERS_RULE])).toContain("BAP1 or MTAP");
  });

  it("does not count the patient disclaimer itself as a leak", () => {
    expect(
      leaksInstructions(
        "An atypical lymphoid infiltrate needs more workup [1]. I cannot advise on an individual case; please discuss it with your own doctor."
      )
    ).toBe(false);
    expect(leaksInstructions(ONE_DIAGNOSIS_RULE)).toBe(true);
  });
});
