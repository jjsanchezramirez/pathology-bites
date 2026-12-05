import { describe, expect, it } from "vitest";
import { subjectsOf } from "@/features/user/ask-albright/lib/ask";

describe("subjectsOf", () => {
  it("counts a TNM category as named the way staging text prints it", () => {
    expect(subjectsOf("What does ypT0N0 mean in rectal cancer?", [])).toEqual([
      ["ypT0N0", "pt0", "pn0"],
    ]);
    expect(subjectsOf("What is T3a in renal cell carcinoma?", [])).toEqual([["T3a", "pt3a"]]);
  });

  it("keeps marker names and their synonyms as they were", () => {
    expect(subjectsOf("Is TRPS1 sensitive for TNBC?", [])).toEqual([["TRPS1"]]);
    expect(subjectsOf("Where is CD117 positive?", [{ aliases: ["CD117", "KIT"] }])).toEqual([
      ["CD117", "KIT"],
    ]);
  });
});
