import { describe, expect, it } from "vitest";

import { orderSections, type Criteria } from "../lib/page-layout";
import type { EntityPageData, Excerpt } from "../lib/types";
import { entityDefaultReview } from "./entity-text";

const ex = (topic: string, label: string, excerpt: string, book = "Haematolymphoid Tumours (5th ed.)", ch = "c5"): Excerpt => ({
  topic,
  label,
  chapter_id: ch,
  book,
  edition: 5,
  year: 2022,
  url: `https://who.example/${ch}`,
  heading: label,
  excerpt,
});

const ref = (slug: string, name: string) => ({ id: slug, slug, name, kind: "diagnosis", alteration_kind: null });

const d: EntityPageData = {
  concept: { id: "fl", slug: "follicular-lymphoma", name: "Follicular lymphoma", kind: "diagnosis", definition: null },
  definition_source: null,
  names: [
    { name: "FL", name_type: "abbreviation", code_system: null, note: null },
    { name: "Follicle centre lymphoma", name_type: "not_recommended", code_system: null, note: null },
  ],
  parents: [
    { parent: ref("mature-b-cell", "Mature B-cell neoplasms"), rank: null, book: "Haematolymphoid Tumours (5th ed.)", edition: 5, chapter_url: null, who: true },
  ],
  children: [ref("fl-grade-1", "Follicular lymphoma, grade 1")],
  excerpts: [
    ex("definition", "Definition", "A neoplasm of germinal-centre B cells.{123}"),
    ex("epidemiology", "Epidemiology", "It is common in adults."),
    ex("epidemiology", "Epidemiology", "It is common in adults.", "Breast Tumours (5th ed.)", "b5"),
    ex("histology", "Histology", "Follicles are *closely* packed {456} (see #19268 Table 12.04)."),
    ex("ihc", "Immunohistochemistry", "The cells express CD10."),
    ex("prognosis", "Prognosis and prediction", "Most cases are indolent."),
  ],
  facts: [],
} as unknown as EntityPageData;

const criteria: Criteria = {
  sets: [{ label: null, essential: ["follicular growth", "B-cell immunophenotype"], desirable: ["BCL2 rearrangement"], notes: [] }],
  unlabelled: [],
  notes: [],
  book: { label: "Haematolymphoid 5e", url: "https://who.example/c5" },
};

describe("default page of an unreviewed diagnosis", () => {
  const review = entityDefaultReview(d, criteria, orderSections(d.excerpts));
  const heads = [...new Set(review.blocks.map((b) => b.heading))];
  const bodies = review.blocks.map((b) => b.body);

  it("opens with WHO's definition, cited, and the other names", () => {
    expect(review.blocks[0].heading).toBe("Overview");
    expect(bodies[0]).toBe("A neoplasm of germinal-centre B cells.{who:c5}");
    expect(bodies[1]).toBe("Abbreviated FL. Formerly Follicle centre lymphoma.");
  });

  it("follows the review's section order, with slides and images under the morphology", () => {
    expect(heads).toEqual([
      "Overview",
      "Diagnostic criteria",
      "Epidemiology",
      "Gross and histology",
      "Gross and histology › Virtual slides",
      "Gross and histology › Images",
      "Immunohistochemistry",
      "Molecular",
      "Staging and prognosis",
      "Subtypes",
      "Related pages",
    ]);
  });

  it("lists WHO's criteria as essential and desirable", () => {
    const items = review.blocks.filter((b) => b.heading === "Diagnostic criteria" && b.kind === "list_item").map((b) => b.body);
    expect(items).toEqual(["Follicular growth", "B-cell immunophenotype", "BCL2 rearrangement"]);
    expect(bodies).toContain("**Essential**{who:c5}");
  });

  it("cites every volume that prints a sentence, and keeps no markup from the source", () => {
    expect(bodies).toContain("It is common in adults.{who:c5}{who:b5}");
    expect(bodies).toContain("Follicles are closely packed.{who:c5}");
    expect(Object.keys(review.sources).sort()).toEqual(["who:b5", "who:c5"]);
    expect(review.sources["who:b5"]).toMatchObject({ kind: "classification_chapter", book: "Breast Tumours (5th ed.)" });
  });

  it("uses the counted tables for stains and alterations, with WHO's sentence after", () => {
    expect(bodies).toContain("[[facts test_result]]\nFrom the knowledge base: *");
    expect(bodies).toContain("[[facts carries]]\nFrom the knowledge base: *");
    expect(bodies).toContain("The cells express CD10.{who:c5}");
  });

  it("links the subtypes and the WHO groups", () => {
    expect(bodies).toContain("[Follicular lymphoma, grade 1](/e/fl-grade-1)");
    expect(bodies).toContain("[Mature B-cell neoplasms](/e/mature-b-cell), in WHO Haematolymphoid 5e");
  });

  it("is never marked as reviewed", () => {
    expect(review.reviewed).toBe("");
  });
});
