import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * The knowledge-base readers against an in-memory fake of the v3 tables
 * (concepts, names, relationships, sources, source_text, statements, facts,
 * alterations). The fake applies the PostgREST filters the readers use, so a
 * reader asking the wrong table or column gets nothing back.
 */

type Row = Record<string, unknown>;
const tables: Record<string, Row[]> = {};

/** The scope switch (kb-scope.ts): off for the full-knowledge-base readers, on in "reviewed pages only". */
const scope = vi.hoisted(() => ({ reviewedOnly: false }));
vi.mock("@/features/user/ask-albright/lib/kb-scope", () => ({
  get REVIEWED_ONLY() {
    return scope.reviewedOnly;
  },
}));

/** The published snapshot (kb-snapshot.ts): none unless a test sets one, so readers use the tables. */
const snap = vi.hoisted(() => ({ file: null as unknown }));
vi.mock("@/features/user/ask-albright/lib/kb-snapshot", () => ({
  loadKbSnapshot: () => Promise.resolve(snap.file),
}));

/** kb_pages_gene answers, by symbol. */
const genes: Record<string, unknown> = {};

function fakeClient() {
  return {
    rpc(_fn: string, { p_symbol }: { p_symbol: string }) {
      const res = { data: genes[p_symbol] ?? null, error: null };
      return { abortSignal: () => Promise.resolve(res) };
    },
    from(table: string) {
      const filters: Array<(r: Row) => boolean> = [];
      let range: [number, number] | null = null;
      let embedKinds: string[] | null = null;
      const b = {
        select: () => b,
        eq: (c: string, v: unknown) => (filters.push((r) => r[c] === v), b),
        gte: (c: string, v: number) => (filters.push((r) => Number(r[c]) >= v), b),
        in: (c: string, vs: unknown[]) => {
          if (c === "concepts.kind") embedKinds = vs as string[];
          else filters.push((r) => vs.includes(r[c]));
          return b;
        },
        is: (c: string, v: null) => (filters.push((r) => (r[c] ?? null) === v), b),
        not: (c: string, _op: string, _v: null) => (filters.push((r) => r[c] != null), b),
        or: (expr: string) => {
          const pats = expr.split(",").map((p) => p.replace(/^name\.ilike\./, "").toLowerCase());
          filters.push((r) => pats.includes(String(r.name).toLowerCase()));
          return b;
        },
        order: () => b,
        limit: () => b,
        abortSignal: () => b,
        range: (from: number, to: number) => ((range = [from, to]), b),
        then(resolve: (v: { data: Row[]; error: null }) => void) {
          let rows = (tables[table] ?? []).filter((r) => filters.every((f) => f(r)));
          if (embedKinds) {
            const kinds = embedKinds;
            rows = rows.filter((r) =>
              (tables.concepts ?? []).some(
                (c) => c.id === r.concept_id && kinds.includes(c.kind as string)
              )
            );
          }
          if (range) rows = rows.slice(range[0], range[1] + 1);
          resolve({ data: rows, error: null });
        },
      };
      return b;
    },
  };
}

vi.mock("@/shared/services/kb-client", () => ({ createKbClient: () => fakeClient() }));
vi.mock("@/features/public/knowledge/lib/enabled", () => ({ KNOWLEDGE_PAGES_ENABLED: true }));

import {
  entityProfiles,
  namesakeQuestion,
  resetEntityIndexForTests,
  whoChapterPassages,
} from "@/features/user/ask-albright/lib/kb-entity";
import { markerProfile } from "@/features/user/ask-albright/lib/kb-marker";
import { lookupMarkerAliases } from "@/features/user/ask-albright/lib/marker-aliases";
import { geneProfile } from "@/features/user/ask-albright/lib/kb-gene";
import { randomKbFact, resetFactPoolForTests } from "@/features/user/ask-albright/lib/kb-fact";

const BODY =
  "xx. TLE1 shows diffuse nuclear staining in as many as 95% of synovial sarcomas. Next.";

const fact = (
  subject_id: string,
  object_id: string,
  kind: string,
  result: string,
  over: Row = {}
) => ({
  subject_id,
  object_id,
  kind,
  result,
  shown: true,
  conflicting: false,
  frequency: "usually",
  n_sources: 3,
  scope_id: null,
  scope_note: null,
  qualifier: null,
  pooled_pct: null,
  pooled_total: null,
  pct_low_seen: null,
  pct_high_seen: null,
  ...over,
});

beforeEach(() => {
  scope.reviewedOnly = false;
  snap.file = null;
  resetEntityIndexForTests();
  resetFactPoolForTests();
  Object.assign(tables, {
    concepts: [
      {
        id: "ss",
        slug: "synovial-sarcoma",
        name: "Synovial sarcoma",
        kind: "diagnosis",
        status: "active",
      },
      { id: "onc", slug: "oncocytoma", name: "Oncocytoma", kind: "diagnosis", status: "active" },
      {
        id: "onck",
        slug: "oncocytoma-of-the-kidney",
        name: "Oncocytoma of the kidney",
        kind: "diagnosis",
        status: "active",
      },
      {
        id: "aca",
        slug: "adrenal-cortical-adenoma",
        name: "Adrenal cortical adenoma",
        kind: "diagnosis",
        status: "active",
      },
      { id: "tle1", slug: "protein-tle1", name: "TLE1", kind: "protein", status: "active" },
      { id: "cd34", slug: "cd34", name: "CD34", kind: "antibody", status: "active" },
      { id: "sox10", slug: "protein-sox10", name: "SOX10", kind: "protein", status: "active" },
      {
        id: "fus",
        slug: "ss18-ssx1-fusion",
        name: "SS18::SSX1 fusion",
        kind: "alteration",
        status: "active",
      },
      { id: "ttf1Ab", slug: "ttf-1", name: "TTF-1", kind: "antibody", status: "active" },
      { id: "nkx21", slug: "protein-nkx2-1", name: "NKX2-1", kind: "protein", status: "active" },
    ],
    names: [
      {
        id: "n1",
        concept_id: "ss",
        name: "Synovial sarcoma",
        name_type: "preferred",
        shared_name: false,
      },
      {
        id: "n2",
        concept_id: "ss",
        name: "synovial-sarcoma-old",
        name_type: "former_slug",
        shared_name: false,
      },
      {
        id: "n3",
        concept_id: "onc",
        name: "Oncocytoma",
        name_type: "preferred",
        shared_name: true,
      },
      {
        id: "n4",
        concept_id: "onck",
        name: "Oncocytoma of the kidney",
        name_type: "preferred",
        shared_name: false,
      },
      {
        id: "n5",
        concept_id: "aca",
        name: "Adrenal cortical adenoma",
        name_type: "preferred",
        shared_name: false,
      },
      {
        id: "n6",
        concept_id: "aca",
        name: "oncocytoma",
        name_type: "not_recommended",
        shared_name: true,
      },
      { id: "n7", concept_id: "sox10", name: "SOX10", name_type: "preferred", shared_name: false },
      {
        id: "n8",
        concept_id: "sox10",
        name: "SOX-10",
        name_type: "abbreviation",
        shared_name: false,
      },
      { id: "n9", concept_id: "ttf1Ab", name: "TTF-1", name_type: "preferred", shared_name: false },
      {
        id: "n10",
        concept_id: "nkx21",
        name: "NKX2-1",
        name_type: "preferred",
        shared_name: false,
      },
      {
        id: "n11",
        concept_id: "nkx21",
        name: "TTF-1",
        name_type: "abbreviation",
        shared_name: false,
      },
    ],
    relationships: [
      { id: "r1", from_id: "onc", source_id: "ch-hn", type: "is_a" },
      { id: "r2", from_id: "onck", source_id: "ch-gu", type: "is_a" },
      { id: "r3", from_id: "aca", source_id: "book-endo", type: "is_a" },
    ],
    sources: [
      {
        id: "book-hn",
        kind: "classification_book",
        parent_id: null,
        title: "Head and Neck Tumours (5th ed.)",
      },
      {
        id: "book-gu",
        kind: "classification_book",
        parent_id: null,
        title: "Urinary and Male Genital Tumours (5th ed.)",
      },
      {
        id: "book-endo",
        kind: "classification_book",
        parent_id: null,
        title: "Endocrine and Neuroendocrine Tumours (5th ed.)",
      },
      {
        id: "ch-hn",
        kind: "classification_chapter",
        parent_id: "book-hn",
        title: "Oncocytoma",
        publisher: "WHO/IARC",
      },
      {
        id: "ch-gu",
        kind: "classification_chapter",
        parent_id: "book-gu",
        title: "Oncocytoma",
        publisher: "WHO/IARC",
      },
      {
        id: "ch-ss",
        kind: "classification_chapter",
        parent_id: "book-hn",
        title: "Synovial sarcoma",
        publisher: "WHO/IARC",
        url: "https://who.example/ss",
      },
      {
        id: "po",
        kind: "web_page",
        parent_id: null,
        title: "PO page",
        publisher: "PathologyOutlines",
      },
    ],
    alterations: [{ concept_id: "fus", kind: "fusion" }],
    facts: [
      fact("ss", "tle1", "test_result", "positive", { pct_low_seen: 95, pct_high_seen: 95 }),
      fact("ss", "cd34", "test_result", "negative"),
      fact("ss", "fus", "carries", "present"),
      fact("ss", "sox10", "test_result", "negative", { shown: false }),
      fact("ss", "tle1", "test_result", "positive", { scope_note: "children" }),
      fact("ss", "ttf1Ab", "test_result", "negative"),
      fact("onc", "sox10", "test_result", "positive"),
    ],
    statements: [
      {
        subject_id: "ss",
        object_id: "tle1",
        kind: "test_result",
        result: "positive",
        status: "active",
        frequency: null,
        text_id: "t1",
        span_start: BODY.indexOf("TLE1"),
        span_end: BODY.indexOf(" Next"),
        source_id: "ch-ss",
      },
    ],
    source_text: [
      {
        id: "t1",
        body: BODY,
      },
    ],
  });
});

describe("entityProfiles", () => {
  it("lists shown, general facts with names, kinds and the concept href", async () => {
    const [p] = await entityProfiles("What is the immunoprofile of synovial sarcoma?", 2);
    expect(p.title).toBe("Synovial sarcoma");
    expect(p.href).toBe("/e/synovial-sarcoma");
    expect(p.text).toContain("Positive: TLE1 (95%).");
    expect(p.text).toContain("Negative: CD34; TTF-1.");
    expect(p.text).toContain("Molecular: SS18::SSX1 fusion.");
    expect(p.text).not.toContain("SOX10"); // not shown
    expect(p.rows.find((r) => r.name === "SS18::SSX1 fusion")?.kind).toBe("fusion");
  });
});

describe("namesakeQuestion", () => {
  it("asks which oncocytoma, told apart by WHO organ", async () => {
    const ns = await namesakeQuestion("What stains oncocytoma?");
    expect(ns?.term).toBe("oncocytoma");
    expect(ns?.choices.map((c) => c.organ).sort()).toEqual([
      "Endocrine and Neuroendocrine",
      "Head and Neck",
      "Urinary and Male Genital",
    ]);
  });
  it("needs no question when the organ is named", async () => {
    expect(await namesakeQuestion("renal oncocytoma stains")).toBeNull();
  });
});

describe("markerProfile", () => {
  it("pools the marker's shown facts by tumour, with a /m href", async () => {
    const p = await markerProfile({
      id: "x",
      ids: ["tle1", "cd34"],
      slug: "protein-tle1",
      name: "TLE1",
    });
    expect(p?.href).toBe("/m/protein-tle1");
    expect(p?.text).toContain("Positive in tumours: Synovial sarcoma (95%).");
    // One line per tumour: its best-sourced call (CD34 negative is the same tumour).
    expect(p?.text).not.toContain("Negative in tumours");
  });
  it("returns null with nothing shown", async () => {
    expect(await markerProfile({ id: "nkx21", name: "NKX2-1" })).toBeNull();
  });
});

describe("lookupMarkerAliases", () => {
  it("joins the TTF-1 antibody with NKX2-1", async () => {
    const groups = await lookupMarkerAliases("Which tumours are TTF-1 positive?");
    expect(groups).toHaveLength(1);
    expect(groups[0]).toMatchObject({ name: "TTF-1", slug: "ttf-1" });
    expect(groups[0].aliases).toEqual(["TTF-1", "NKX2-1"]);
    expect(groups[0].ids?.sort()).toEqual(["nkx21", "ttf1Ab"]);
  });
  it("matches the question's own spelling, case-insensitively", async () => {
    const groups = await lookupMarkerAliases("Is Sox10 positive in melanoma?");
    expect(groups[0]).toMatchObject({ name: "SOX10", slug: "protein-sox10", ids: ["sox10"] });
    expect(groups[0].aliases).toEqual(["SOX10"]);
  });
});

describe("randomKbFact", () => {
  it("quotes the WHO sentence behind a shown fact", async () => {
    const f = await randomKbFact();
    expect(f?.answer).toContain(
      "In Synovial sarcoma: “TLE1 shows diffuse nuclear staining in as many as 95% of synovial sarcomas.” [1]"
    );
    expect(f?.citations[0]).toMatchObject({
      title: "Synovial sarcoma",
      href: "https://who.example/ss",
    });
    expect(f?.citations[1]).toMatchObject({ href: "/e/synovial-sarcoma" });
    expect(f?.followUps[0]).toBe("Which tumours are TLE1 positive?");
  });
});

describe("reviewed pages only", () => {
  beforeEach(() => {
    scope.reviewedOnly = true;
    tables.sources = [
      ...(tables.sources ?? []),
      { id: "rev", kind: "pathology_bites", url: "https://pathologybites.com/e/synovial-sarcoma" },
      { id: "wsi", kind: "pathology_bites", url: null },
    ];
    tables.source_copies = [{ id: "revcopy", source_id: "rev", is_current: true }];
    const block = (position: number, kind: string, topic: string, body: string) => ({
      copy_id: "revcopy",
      position,
      kind,
      topic,
      heading: "Immunohistochemistry",
      body,
      says_not_applicable: false,
    });
    tables.source_text = [
      block(1, "paragraph", "ihc", "Most cases are [*TLE1*](/m/tle1) positive.{WHO}{12345}"),
      block(2, "table", "ihc", "[[slides]]"),
      block(3, "paragraph", "clinical", "Young adults."),
    ];
  });

  it("matches a diagnosis that has a revised page, and no other", async () => {
    const found = await entityProfiles("immunoprofile of synovial sarcoma", 2);
    expect(found.map((p) => p.href)).toEqual(["/e/synovial-sarcoma"]);
    expect(await entityProfiles("immunoprofile of adrenal cortical adenoma", 2)).toEqual([]);
  });

  it("reads the revised page's own text, without citation marks or placeholders", async () => {
    const passages = await whoChapterPassages("IHC of synovial sarcoma");
    expect(passages).toEqual([
      {
        title: "Synovial sarcoma",
        href: "/e/synovial-sarcoma",
        body: "Immunohistochemistry: Most cases are TLE1 positive.",
      },
    ]);
  });
});

describe("geneProfile", () => {
  beforeEach(() => {
    genes.SS18 = {
      gene: { id: "g", slug: "gene-ss18", symbol: "SS18" },
      markers: [
        { marker: { id: "fus", name: "SS18::SSX1 fusion", kind: "alteration" }, n_diagnoses: 1 },
      ],
    };
    tables.facts = [fact("ss", "fus", "carries", "present")];
  });

  it("lists the diagnoses with each of the gene's alterations, citing its /g page", async () => {
    const p = await geneProfile("Which tumors have SS18 fusions?");
    expect(p?.href).toBe("/g/SS18");
    expect(p?.text).toContain("SS18::SSX1 fusion: Synovial sarcoma");
  });

  it("stays out of questions that are not about genetics", async () => {
    expect(await geneProfile("Histology of SS18 tumors")).toBeNull();
  });
});

describe("from the snapshot, without a database read", () => {
  beforeEach(() => {
    scope.reviewedOnly = true;
    snap.file = {
      concepts: [
        { id: "x-ab", slug: "cd117", name: "CD117", kind: "antibody" },
        { id: "x-kit", slug: "protein-kit", name: "KIT proto-oncogene", kind: "protein" },
      ],
      names: [
        { concept_id: "x-ab", name: "CD117", name_type: "preferred" },
        { concept_id: "x-kit", name: "KIT proto-oncogene", name_type: "preferred" },
        { concept_id: "x-kit", name: "KIT", name_type: "abbreviation" },
        { concept_id: "x-kit", name: "CD117", name_type: "common" },
      ],
      factObjects: [],
      reviewed: [
        {
          sourceId: "x-rev",
          concept: { id: "x-dx", slug: "made-up-tumor", name: "Made-up tumor" },
          names: [{ name: "Made-up tumor", name_type: "preferred" }],
          blocks: [
            { position: 1, kind: "paragraph", topic: "ihc", heading: "IHC", body: "CD117+.{WHO}" },
            {
              position: 2,
              kind: "paragraph",
              topic: "clinical",
              heading: "Clinical",
              body: "Rare.",
            },
          ],
        },
      ],
    };
    for (const t of Object.keys(tables)) tables[t] = [];
  });

  it("finds a marker by either of its names", async () => {
    const [group] = await lookupMarkerAliases("Which tumors express KIT?");
    expect(group.slug).toBe("cd117");
    expect(group.aliases).toEqual(expect.arrayContaining(["CD117", "KIT"]));
  });

  it("matches a revised diagnosis and quotes the sections asked about", async () => {
    expect(await whoChapterPassages("IHC of made-up tumor")).toEqual([
      { title: "Made-up tumor", href: "/e/made-up-tumor", body: "IHC: CD117+." },
    ]);
  });
});
