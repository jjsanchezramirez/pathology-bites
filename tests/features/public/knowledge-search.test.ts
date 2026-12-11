/**
 * Header knowledge search: the in-browser matcher (search.ts) and how the daily index rows are
 * built from concepts and their other names (search-index.ts).
 */
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/shared/services/kb-client", () => ({ createKbClient: vi.fn() }));
vi.mock("@/features/public/knowledge/lib/queries", () => ({ indexableSlugs: vi.fn() }));

import {
  normalizeForSearch,
  searchKnowledge,
  type KnowledgeIndex,
} from "@/features/public/knowledge/lib/search";
import { toRows } from "@/features/public/knowledge/lib/search-index";

const INDEX: KnowledgeIndex = {
  entities: [
    ["diffuse-large-b-cell-lymphoma-nos", "Diffuse large B-cell lymphoma, NOS", ["DLBCL, NOS"]],
    ["follicular-lymphoma", "Follicular lymphoma", ["FL"]],
    ["pulmonary-chondroma", "Pulmonary chondroma"],
    ["laryngeal-cartilaginous-tumours", "Laryngeal cartilaginous tumours"],
  ],
  markers: [
    ["protein-cd20", "CD20", ["MS4A1 protein"]],
    ["alk-rearrangement", "ALK rearrangement"],
  ],
  genes: ["ALK", "MS4A1"],
};

describe("normalizeForSearch", () => {
  it("folds case, accents, punctuation and British WHO spellings", () => {
    expect(normalizeForSearch("Laryngeal cartilaginous TUMOURS")).toBe(
      "laryngeal cartilaginous tumors"
    );
    expect(normalizeForSearch("Haematolymphoid, oesophageal; anaemia")).toBe(
      "hematolymphoid esophageal anemia"
    );
    expect(normalizeForSearch("Sjögren B-cell")).toBe("sjogren b cell");
  });
});

describe("searchKnowledge", () => {
  it("needs at least two characters", () => {
    expect(searchKnowledge(INDEX, "d")).toEqual([]);
  });

  it("matches word prefixes in any order and links to the right route", () => {
    const [hit] = searchKnowledge(INDEX, "large diff");
    expect(hit).toEqual({
      kind: "entity",
      name: "Diffuse large B-cell lymphoma, NOS",
      href: "/e/diffuse-large-b-cell-lymphoma-nos",
    });
  });

  it("finds a page by an abbreviation and says which name matched", () => {
    const [hit] = searchKnowledge(INDEX, "dlbcl");
    expect(hit.href).toBe("/e/diffuse-large-b-cell-lymphoma-nos");
    expect(hit.matchedAlias).toBe("DLBCL, NOS");
  });

  it("matches American spelling against WHO's British one", () => {
    expect(searchKnowledge(INDEX, "cartilaginous tumor")[0].href).toBe(
      "/e/laryngeal-cartilaginous-tumours"
    );
  });

  it("puts an exact name first, then diagnoses before markers before genes", () => {
    const hits = searchKnowledge(INDEX, "alk");
    expect(hits.map((h) => h.href)).toEqual(["/g/ALK", "/m/alk-rearrangement"]);
    expect(searchKnowledge(INDEX, "cd20")[0]).toMatchObject({ kind: "marker", href: "/m/protein-cd20" });
  });

  it("caps the list", () => {
    expect(searchKnowledge(INDEX, "l", 2)).toEqual([]);
    expect(searchKnowledge(INDEX, "lymphoma", 1)).toHaveLength(1);
  });
});

describe("toRows", () => {
  it("keeps one row per slug, drops aliases that repeat the name, and sorts by name", () => {
    const rows = toRows(
      [
        { id: "2", slug: "follicular-lymphoma", name: "Follicular lymphoma" },
        { id: "1", slug: "burkitt-lymphoma", name: "Burkitt lymphoma" },
        { id: "3", slug: "follicular-lymphoma", name: "Follicular lymphoma" },
      ],
      new Map([
        ["2", ["FL", "follicular lymphoma", "FL", " "]],
        ["1", []],
      ])
    );
    expect(rows).toEqual([
      ["burkitt-lymphoma", "Burkitt lymphoma"],
      ["follicular-lymphoma", "Follicular lymphoma", ["FL"]],
    ]);
  });
});
