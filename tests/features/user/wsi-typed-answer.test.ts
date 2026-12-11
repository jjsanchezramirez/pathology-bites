import { describe, expect, it } from "vitest";
import {
  buildTypedLexiconIndex,
  gradeTypedAnswer,
  isRecognized,
  lexiconSearchItems,
  normalizeAnswer,
  suggestTypedAnswers,
  type TypedAnswerKey,
  type TypedLexicon,
} from "@/features/user/wsi-questions/utils/wsi-typed-answer";

const lexicon: TypedLexicon = {
  version: "test",
  concepts: [
    { id: "lym", name: "Lymphoma", slug: "lymphoma", names: [], parents: [] },
    {
      id: "bcl",
      name: "Mature B-cell lymphoma",
      slug: "mature-b-cell-lymphoma",
      names: ["B-cell lymphoma"],
      parents: ["lym"],
    },
    {
      id: "dlbcl",
      name: "Diffuse large B-cell lymphoma NOS",
      slug: "diffuse-large-b-cell-lymphoma-nos",
      names: ["DLBCL", "Diffuse large B cell lymphoma"],
      parents: ["bcl"],
    },
    {
      id: "dlbcl-gcb",
      name: "Diffuse large B-cell lymphoma, germinal centre B-cell subtype",
      slug: "dlbcl-gcb",
      names: ["GCB DLBCL"],
      parents: ["dlbcl"],
    },
    {
      id: "fl",
      name: "Follicular lymphoma",
      slug: "follicular-lymphoma",
      names: [],
      parents: ["bcl"],
    },
    {
      id: "fa",
      name: "Follicular adenoma",
      slug: "follicular-adenoma",
      names: [],
      parents: [],
    },
    { id: "ewing", name: "Ewing sarcoma", slug: "ewing-sarcoma", names: [], parents: [] },
    {
      id: "aml",
      name: "Acute myeloid leukaemia",
      slug: "acute-myeloid-leukaemia",
      names: ["AML"],
      parents: [],
    },
    { id: "amelo", name: "Ameloblastoma", slug: "ameloblastoma", names: [], parents: [] },
    { id: "myelo", name: "Myeloblastoma", slug: "myeloblastoma", names: [], parents: [] },
    { id: "semi", name: "Seminoma", slug: "seminoma", names: [], parents: [] },
  ],
};

const index = buildTypedLexiconIndex(lexicon);
const key = (conceptId: string, alsoAccept: string[] = []): TypedAnswerKey => ({
  conceptId,
  display: lexicon.concepts.find((c) => c.id === conceptId)!.name,
  alsoAccept,
});

describe("normalizeAnswer", () => {
  it("folds case, punctuation, accents, possessives and Commonwealth spelling", () => {
    expect(normalizeAnswer("Ewing's Sarcoma")).toBe(normalizeAnswer("ewing sarcoma"));
    expect(normalizeAnswer("Acute myeloid leukaemia")).toBe(
      normalizeAnswer("acute myeloid leukemia")
    );
    expect(normalizeAnswer("Diffuse large B-cell lymphoma")).toBe("diffuse large b cell lymphoma");
    expect(normalizeAnswer("Café-au-lait")).toBe(normalizeAnswer("cafe au lait"));
  });

  it("drops stopwords and simple plurals", () => {
    expect(normalizeAnswer("Diffuse large B-cell lymphoma, NOS")).toBe(
      normalizeAnswer("diffuse large b cell lymphoma")
    );
    expect(normalizeAnswer("Follicular lymphomas")).toBe(normalizeAnswer("follicular lymphoma"));
  });

  it("is empty for blank input", () => {
    expect(normalizeAnswer("   ")).toBe("");
  });
});

describe("gradeTypedAnswer", () => {
  it("accepts the preferred name, a synonym and an abbreviation", () => {
    expect(
      gradeTypedAnswer(index, key("dlbcl"), "Diffuse large B-cell lymphoma, NOS")
    ).toMatchObject({ verdict: "correct", method: "exact" });
    expect(gradeTypedAnswer(index, key("dlbcl"), "dlbcl")).toMatchObject({
      verdict: "correct",
      method: "synonym",
    });
    expect(gradeTypedAnswer(index, key("aml"), "acute myeloid leukemia")).toMatchObject({
      verdict: "correct",
    });
  });

  it("accepts a more specific subtype of the key", () => {
    expect(gradeTypedAnswer(index, key("dlbcl"), "GCB DLBCL")).toMatchObject({
      verdict: "correct",
      method: "descendant",
      matchedConceptId: "dlbcl-gcb",
    });
  });

  it("calls a broader parent too general, not wrong", () => {
    expect(gradeTypedAnswer(index, key("dlbcl"), "lymphoma")).toMatchObject({
      verdict: "too_general",
      method: "ancestor",
      matchedConceptId: "lym",
    });
    expect(gradeTypedAnswer(index, key("dlbcl"), "B-cell lymphoma")).toMatchObject({
      verdict: "too_general",
      matchedConceptId: "bcl",
    });
  });

  it("marks another known entity wrong", () => {
    expect(gradeTypedAnswer(index, key("dlbcl"), "follicular lymphoma")).toMatchObject({
      verdict: "wrong",
      method: "other_entity",
      matchedConceptId: "fl",
      matchedName: "Follicular lymphoma",
    });
  });

  it("accepts the key's extra answers", () => {
    expect(
      gradeTypedAnswer(index, key("ewing", ["Ewing family tumor"]), "ewing family tumour")
    ).toMatchObject({ verdict: "correct", method: "also_accept" });
  });

  it("reports unknown and empty answers", () => {
    expect(gradeTypedAnswer(index, key("dlbcl"), "banana")).toMatchObject({
      verdict: "unrecognized",
      method: "none",
      matchedConceptId: null,
    });
    expect(gradeTypedAnswer(index, key("dlbcl"), "  ")).toMatchObject({ verdict: "empty" });
  });
});

describe("suggestTypedAnswers", () => {
  it("offers the close entity for a typo", () => {
    expect(suggestTypedAnswers(index, "seminomma").map((s) => s.conceptId)).toEqual(["semi"]);
    expect(suggestTypedAnswers(index, "diffuse larg b cell lymphoma")[0]?.conceptId).toBe("dlbcl");
  });

  it("does not offer a different entity that only looks alike", () => {
    expect(suggestTypedAnswers(index, "ameloblastoma")).toEqual([]);
    expect(suggestTypedAnswers(index, "myeloblastoma")).toEqual([]);
    expect(suggestTypedAnswers(index, "follicular adenomma").map((s) => s.conceptId)).toEqual([
      "fa",
    ]);
  });

  it("offers nothing for a recognised answer or a short word", () => {
    expect(isRecognized(index, "seminoma")).toBe(true);
    expect(suggestTypedAnswers(index, "seminoma")).toEqual([]);
    expect(suggestTypedAnswers(index, "aml")).toEqual([]);
  });

  it("names the preferred term when the match is a synonym", () => {
    expect(suggestTypedAnswers(index, "dlbcll")).toEqual([
      { conceptId: "dlbcl", name: "DLBCL", preferred: "Diffuse large B-cell lymphoma NOS" },
    ]);
  });
});

describe("lexiconSearchItems", () => {
  it("maps concepts to the search index shape", () => {
    expect(lexiconSearchItems(lexicon)[2]).toEqual({
      id: "dlbcl",
      name: "Diffuse large B-cell lymphoma NOS",
      aliases: ["DLBCL", "Diffuse large B cell lymphoma"],
    });
  });
});
