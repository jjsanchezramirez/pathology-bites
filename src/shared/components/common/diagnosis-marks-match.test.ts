import { describe, expect, it } from "vitest";
import type { KnowledgeIndex } from "@/features/public/knowledge/lib/search";
import { buildDiagnosisDictionary, findDiagnosisSpans } from "./diagnosis-marks-match";

const index: KnowledgeIndex = {
  entities: [
    ["dlbcl", "Diffuse large B-cell lymphoma", ["DLBCL"]],
    ["all", "Acute lymphoblastic leukaemia", ["ALL", "B-lymphoblastic leukaemia"]],
    ["chl", "Classic Hodgkin lymphoma", ["Hodgkin lymphoma"]],
    ["adenoma", "Tubular adenoma", []],
    ["lymphoma", "Lymphoma", []],
    ["diffuse", "diffuse", []],
    ["lr", "lymphocyte-rich", []],
    ["nevus", "Blue nevus", []],
  ],
  markers: [],
  genes: [],
};

const texts = (text: string, terms?: string[]) =>
  findDiagnosisSpans(text, buildDiagnosisDictionary(index, terms)).map((s) => s.text);

describe("findDiagnosisSpans", () => {
  it("matches names and abbreviations, longest first", () => {
    expect(texts("Diffuse large B cell lymphoma (DLBCL) is the most common lymphoma.")).toEqual([
      "Diffuse large B cell lymphoma",
      "DLBCL",
    ]);
  });

  it("keeps short abbreviations case-exact", () => {
    expect(texts("ALL is common in children, but all ages are affected.")).toEqual(["ALL"]);
  });

  it("folds British spellings, possessives and plurals", () => {
    expect(
      texts("acute lymphoblastic leukemia; Hodgkin's lymphoma; tubular adenomas; blue nevi")
    ).toEqual([
      "acute lymphoblastic leukemia",
      "Hodgkin's lymphoma",
      "tubular adenomas",
      "blue nevi",
    ]);
  });

  it("skips generic and adjective-like names", () => {
    expect(texts("A diffuse lymphocyte-rich lymphoma infiltrate.")).toEqual([]);
  });

  it("does not run a name across a sentence break", () => {
    expect(texts("It is diffuse large. B-cell lymphoma follows.")).toEqual([]);
  });

  it("adds answer options to the dictionary", () => {
    expect(texts("Favor nodular fasciitis over sarcoma.", ["Nodular fasciitis", "CD20"])).toEqual([
      "nodular fasciitis",
    ]);
    const spans = findDiagnosisSpans(
      "Classic Hodgkin lymphoma",
      buildDiagnosisDictionary(index, ["Classic Hodgkin lymphoma"])
    );
    expect(spans[0].entry).toMatchObject({ isOption: true, slug: "chl" });
  });

  it("works with no knowledge index", () => {
    expect(
      findDiagnosisSpans("Burkitt lymphoma", buildDiagnosisDictionary(null, ["Burkitt lymphoma"]))
    ).toHaveLength(1);
  });
});
