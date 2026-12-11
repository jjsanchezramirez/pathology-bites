import { describe, expect, it } from "vitest";

import type { GenePageData, MarkerPageData } from "../lib/types";
import { blocksFromMarkdown } from "./from-markdown";
import { alsoWritten, geneMarkdown, markerMarkdown } from "./marker-text";

const fact = (id: string) =>
  ({ subject: { id, slug: id, name: id, kind: "diagnosis", alteration_kind: null }, result: "positive" }) as MarkerPageData["facts"][number];

const marker: MarkerPageData = {
  concept: { id: "m", slug: "cd3", name: "CD3", kind: "antibody", definition: "A T-cell marker.{12345}" },
  via_former_slug: false,
  alteration: null,
  genes: [],
  names: [
    { name: "CD3", name_type: "preferred", code_system: null, note: null },
    { name: "T3", name_type: "acceptable", code_system: null, note: null },
    { name: "C0001", name_type: "code", code_system: "UMLS", note: null },
  ],
  facts: [fact("a"), fact("a"), fact("b")],
};

describe("marker page without a drafted review", () => {
  const blocks = blocksFromMarkdown(markerMarkdown(marker));

  it("builds an overview from the data, without the definition's citation markers", () => {
    expect(blocks[0].body).toBe("A T-cell marker.");
    expect(blocks[1].body).toBe("CD3 is an antibody. Verified results are recorded for 2 diagnoses.");
    expect(blocks.every((b) => b.refs.length === 0)).toBe(true);
  });

  it("has the diagnoses table and the names", () => {
    expect(blocks.map((b) => b.body)).toContain("[[x-reported-in]]");
    expect(alsoWritten(marker)).toEqual(["T3"]);
  });
});

describe("gene page without a drafted review", () => {
  it("counts the markers that have results", () => {
    const d = {
      gene: { id: "g", slug: "gene-x", symbol: "X" },
      full_name: "x gene",
      hgnc: null,
      cytoband: null,
      markers: [
        { marker: { id: "1", slug: "a", name: "A", kind: "protein", alteration_kind: null }, role: null, n_diagnoses: 3 },
        { marker: { id: "2", slug: "b", name: "B", kind: "protein", alteration_kind: null }, role: null, n_diagnoses: 0 },
      ],
    } satisfies GenePageData;
    expect(blocksFromMarkdown(geneMarkdown(d))[0].body).toBe("*X* (x gene). 2 tests and alterations of this gene are recorded, 1 with verified results by diagnosis.");
  });
});
