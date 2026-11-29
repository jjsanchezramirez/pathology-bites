import { describe, expect, it } from "vitest";
import { collapseRepeats, dropPartialSentence } from "@/features/user/ask-albright/lib/repeats";

const GIST =
  "CD117 is positive in most gastrointestinal stromal tumors (GISTs), with up to 80% of cases having mutations in the KIT gene [3]. CD117 is positive in GISTs of the appendix [2]. CD117 is positive in GISTs of the stomach [2]. CD117 is positive in GISTs of the colon [3]. CD117 is positive in GISTs of the stomach [4]. CD117 is positive in GISTs of the rect";

describe("collapseRepeats", () => {
  it("folds a looping run into one sentence, keeping citations and dropping repeats", () => {
    expect(collapseRepeats(GIST)).toBe(
      "CD117 is positive in most gastrointestinal stromal tumors (GISTs), with up to 80% of cases having mutations in the KIT gene [3]. CD117 is positive in GISTs of the appendix [2], stomach [2][4] and colon [3]. CD117 is positive in GISTs of the rect"
    );
  });

  it("folds a pair too", () => {
    expect(
      collapseRepeats(
        "CD117 is positive in the tumour cells of chromophobe RCC [1]. CD117 is positive in the tumour cells of oncocytoma [2]."
      )
    ).toBe("CD117 is positive in the tumour cells of chromophobe RCC [1] and oncocytoma [2].");
  });

  it("leaves ordinary prose byte for byte, decimals and abbreviations included", () => {
    for (const t of [
      "Ki-67 is usually below 2.5% [1]. Mitoses are rare, e.g. under 1 per 10 HPF [2].",
      "CK7 is positive in chromophobe RCC [1]. CK7 is negative in oncocytoma, which also lacks halos [2].",
      "Grade 2 [1].  Grade 3 needs ≥ 20 mitoses [2].",
    ])
      expect(collapseRepeats(t)).toBe(t);
  });

  it("only folds sentences that differ after the verb, not at it", () => {
    expect(
      collapseRepeats(
        "The sources do not answer the question. The sources do not cover sarcomatoid mesothelioma. The sources do not cover calretinin."
      )
    ).toBe(
      "The sources do not answer the question. The sources do not cover sarcomatoid mesothelioma and calretinin."
    );
  });

  it("never touches tables or bullets", () => {
    const t =
      "- CD117 is positive in GISTs of the stomach [1].\n- CD117 is positive in GISTs of the colon [2].";
    expect(collapseRepeats(t)).toBe(t);
  });
});

describe("dropPartialSentence", () => {
  it("drops the half-written tail a length cap leaves", () => {
    expect(dropPartialSentence("A is B [1]. C is positive in GISTs of the rect")).toBe(
      "A is B [1]."
    );
  });
  it("keeps complete answers and single fragments", () => {
    expect(dropPartialSentence("A is B [1].")).toBe("A is B [1].");
    expect(dropPartialSentence("| a | b |")).toBe("| a | b |");
    expect(dropPartialSentence("Only a fragment")).toBe("Only a fragment");
  });
});
