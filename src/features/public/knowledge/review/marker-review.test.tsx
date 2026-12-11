import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// next/font is a build-time transform that Vitest does not run
vi.mock("next/font/google", () => {
  const font = () => ({ className: "", variable: "" });
  return { Source_Serif_4: font, Inter: font };
});

import type { GenePageData, MarkerFact, MarkerPageData } from "../lib/types";
import { GeneReview, MarkerReview, withoutEmptySynonyms } from "./marker-review";
import { GENE_PILOTS, MARKER_PILOTS } from "./pilots";

const ref = (slug: string, name: string, kind = "entity") => ({
  id: `id-${slug}`,
  slug,
  name,
  kind,
  alteration_kind: null,
});
// made-up rows; the real ones come from kb_pages_marker() and kb_pages_gene()
const fact = (slug: string, name: string, result: string, pct: number | null): MarkerFact => ({
  kind: "test_result",
  alternative: false,
  objects: null,
  result,
  frequency: null,
  frequency_stated: false,
  number_stated: pct != null,
  pooled_positive: pct == null ? null : pct,
  pooled_total: pct == null ? null : 100,
  pooled_pct: pct,
  basis: null,
  pct_low_seen: null,
  pct_high_seen: null,
  n_sources: 1,
  intensity: null,
  conflicting: null,
  subject: ref(slug, name),
});
const marker = (slug: string, name: string): MarkerPageData => ({
  concept: { id: `id-${slug}`, slug, name, kind: "protein", definition: null },
  via_former_slug: false,
  alteration: null,
  genes: [],
  names: [],
  facts: [fact("ex-lymphoma", "Example lymphoma", "positive", 95), fact("ex-carcinoma", "Example carcinoma", "negative", null)],
});

describe("MarkerReview", () => {
  it("renders the written CD20 review around the counted table", () => {
    const html = renderToStaticMarkup(<MarkerReview d={marker("cd20", "CD20")} pilot={MARKER_PILOTS.cd20} />);
    expect(html).toContain("Not reviewed");
    expect(html).toContain("written with AI assistance");
    expect(html).toContain("Made by MS4A1");
    expect(html).toContain("Negative or weak staining");
    expect(html).toContain("/e/ex-lymphoma");
    expect(html).toContain("References");
  });

  it("renders a marker with no written text from the knowledge base alone", () => {
    const html = renderToStaticMarkup(<MarkerReview d={marker("protein-ex1", "EX1 protein")} pilot={null} />);
    expect(html).toContain("Example carcinoma");
    expect(html).not.toContain("References");
    expect(html).toContain("written with AI assistance");
  });
});

describe("GeneReview", () => {
  const gene = (symbol: string): GenePageData => ({
    gene: { id: "g1", slug: `gene-${symbol.toLowerCase()}`, symbol },
    full_name: "example gene",
    hgnc: null,
    cytoband: null,
    markers: [
      { marker: ref("myc-rearrangement", "MYC rearrangement", "alteration"), role: null, n_diagnoses: 3 },
      { marker: ref("myc-unused", "MYC unused", "alteration"), role: null, n_diagnoses: 0 },
    ],
  });

  it("renders the written MYC review and links only markers with findings", () => {
    const html = renderToStaticMarkup(<GeneReview d={gene("MYC")} pilot={GENE_PILOTS.MYC} />);
    expect(html).toContain("Rearrangement");
    expect(html).toContain("/m/myc-rearrangement");
    expect(html).not.toContain("/m/myc-unused");
    expect(html).toContain("Not reviewed");
  });

  it("renders a gene with no written text", () => {
    const html = renderToStaticMarkup(<GeneReview d={gene("EX1")} pilot={null} />);
    expect(html).toContain("MYC rearrangement");
    expect(html).toContain("written with AI assistance");
  });
});

describe("withoutEmptySynonyms", () => {
  const md = "## Overview\nText.\n\n## Pitfalls\n- One.\n\n## Synonyms\n[[x-names]]\n";
  it("drops the Synonyms section when the KB lists no other names", () => {
    expect(withoutEmptySynonyms(md, [])).not.toMatch(/Synonyms|x-names/);
    expect(withoutEmptySynonyms(md, [])).toContain("- One.");
  });
  it("keeps it when there are names", () => {
    expect(withoutEmptySynonyms(md, ["CD-X"])).toBe(md);
  });
});
