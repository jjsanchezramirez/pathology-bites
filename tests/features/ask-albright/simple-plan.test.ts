import { describe, expect, it } from "vitest";

import { simplePlan } from "@/features/user/ask-albright/lib/planner";

describe("simplePlan: questions that need no planner", () => {
  it.each([
    "What are the essential diagnostic criteria for DLBCL?",
    "What fusion defines synovial sarcoma?",
    "What is the WHO grade of atypical meningioma?",
    "Is CD117 positive in renal oncocytoma?",
    "Which tumors have BRAF mutations?",
  ])("plans %s from its wording", (q) => {
    expect(simplePlan(q)).toMatchObject({ scope: "ok", query: q, items: [], visual: "none" });
  });

  it("keeps the wording rules: criteria as criteria, lists as bullets", () => {
    expect(simplePlan("What are the essential diagnostic criteria for DLBCL?")?.format).toBe(
      "criteria"
    );
    expect(simplePlan("What are the immunostain markers of hairy cell leukemia?")?.format).toBe(
      "bullets"
    );
    expect(simplePlan("What fusion defines synovial sarcoma?")?.format).toBe("paragraph");
    expect(simplePlan("What is the prognosis of DLBCL?")?.format).toBe("bullets");
  });

  it.each([
    ["a comparison", "How do you distinguish DFSP from dermatofibroma?"],
    ["a vs", "NLPHL vs classic Hodgkin lymphoma"],
    ["a choice", "Is CK7 or CD10 better for chromophobe RCC?"],
    ["a stain's whole profile", "Which tumors are positive for TLE1?"],
    ["a picture", "What does a granular cell tumor look like?"],
    ["a broad ask", "Explain all of soft tissue pathology"],
    ["small talk", "Hi, how are you?"],
    ["a personal case", "My biopsy says DCIS, what should I do?"],
    [
      "a long message",
      "I have been reading about lymphomas all week and I would really like to know what the fusion is in synovial sarcoma please",
    ],
  ])("leaves %s to the planner", (_, q) => {
    expect(simplePlan(q)).toBeNull();
  });
});
