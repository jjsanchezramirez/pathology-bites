import { describe, expect, it } from "vitest";

import {
  criteriaOf,
  glanceOf,
  mergeSentences,
  nameLine,
  orderSections,
  shortBook,
} from "./page-layout";
import type {
  ConceptRef,
  CriteriaPassage,
  EntityFact,
  EntityPageData,
  Excerpt,
  NameRow,
} from "./types";

function ex(over: Partial<Excerpt>): Excerpt {
  return {
    topic: "site",
    label: "Site",
    chapter_id: "ch",
    book: "Digestive System Tumours (6th ed.)",
    edition: 6,
    year: null,
    url: null,
    heading: null,
    excerpt: "",
    n_passages: 1,
    n_citations: 0,
    ...over,
  };
}

function ref(name: string, kind = "protein"): ConceptRef {
  return { id: name, slug: name.toLowerCase(), name, kind, alteration_kind: null };
}

function fact(over: Partial<EntityFact>): EntityFact {
  return {
    kind: "test_result",
    alternative: false,
    objects: null,
    result: "positive",
    frequency: null,
    frequency_stated: false,
    number_stated: false,
    pooled_positive: null,
    pooled_total: null,
    pooled_pct: null,
    basis: null,
    pct_low_seen: null,
    pct_high_seen: null,
    n_sources: 1,
    intensity: null,
    conflicting: null,
    object: null,
    n_statements: 1,
    rolled_up: false,
    variants: null,
    sources: [],
    ...over,
  };
}

function page(over: Partial<EntityPageData> = {}): EntityPageData {
  return {
    concept: { id: "c", slug: "gist", name: "GIST", kind: "diagnosis", definition: null },
    via_former_slug: false,
    definition_source: null,
    names: [],
    parents: [],
    children: [],
    excerpts: [],
    facts: [],
    ...over,
  };
}

describe("shortBook", () => {
  it("shortens a WHO volume title to name + edition", () => {
    expect(shortBook("Digestive System Tumours (6th ed.)")).toBe("Digestive System 6e");
    expect(shortBook("Soft Tissue and Bone Tumours (6th ed.)")).toBe("Soft Tissue & Bone 6e");
  });
});

describe("mergeSentences", () => {
  const digestive6 = ex({
    chapter_id: "d6",
    url: "https://who/d6",
    excerpt:
      "GIST can occur anywhere in the GI tract; approximately 55% of all GISTs arise in the stomach, 32% in the small bowel (including the duodenum), 6% in the colon and rectum, and about 1% in the oesophagus {21997685;26618334}.",
  });
  const soft6 = ex({
    chapter_id: "s6",
    book: "Soft Tissue and Bone Tumours (6th ed.)",
    url: "https://who/s6",
    excerpt:
      "GIST can occur anywhere in the gastrointestinal tract; approximately 55% of all GISTs arise in the stomach, 32% in the small bowel (including the duodenum), 6% in the colon and rectum, and about 1% in the oesophagus {21997685; 26618334}.",
  });
  const digestive5 = ex({
    chapter_id: "d5",
    book: "Digestive System Tumours (5th ed.)",
    edition: 5,
    excerpt:
      "GIST can occur anywhere in the GI tract; however, approximately 54% of all GISTs arise in the stomach, 30% in the small bowel (including the duodenum), 5% in the colon and rectum, and about 1% in the oesophagus {21997685}.",
  });

  it("merges near-identical sentences with the same numbers, keeps others apart", () => {
    const out = mergeSentences([digestive6, soft6, digestive5]);
    expect(out).toHaveLength(2);
    expect(out[0].text).toBe(digestive6.excerpt);
    expect(out[0].books).toEqual([
      { label: "Digestive System 6e", url: "https://who/d6" },
      { label: "Soft Tissue & Bone 6e", url: "https://who/s6" },
    ]);
    expect(out[1].books).toEqual([{ label: "Digestive System 5e", url: null }]);
  });

  it("does not merge sentences that share words but say different things", () => {
    const out = mergeSentences([
      ex({ excerpt: "Most GISTs are sporadic with no known predisposing factors." }),
      ex({
        book: "Digestive System Tumours (5th ed.)",
        excerpt: "Most GISTs are sporadic; 5–10% occur in association with a variety of syndromes.",
      }),
    ]);
    expect(out).toHaveLength(2);
  });

  it("never merges a longer sentence into a shorter one (GIST criteria, Digestive 6e vs 5e)", () => {
    const out = mergeSentences([
      ex({
        topic: "criteria",
        excerpt:
          "Essential: an intramural, submucosal, or subserosal mass; spindle cell, epithelioid, or mixed morphology; KIT and/or DOG1 expression.",
      }),
      ex({
        topic: "criteria",
        book: "Digestive System Tumours (5th ed.)",
        edition: 5,
        excerpt:
          "Essential: an intramural, submucosal, or subserosal mass; spindle cell, epithelioid, or mixed morphology; KIT and/or DOG1 immunopositivity; SDHB loss in SDH-deficient GISTs.",
      }),
    ]);
    expect(out).toHaveLength(2);
    expect(out[0].books).toEqual([{ label: "Digestive System 6e", url: null }]);
  });
});

describe("orderSections", () => {
  it("drops the definition and orders sections the WHO way", () => {
    const out = orderSections(
      ["criteria", "epidemiology", "ihc", "definition", "gross"].map((topic) =>
        ex({ topic, label: topic, excerpt: `Sentence about ${topic} here.` })
      )
    );
    expect(out.map((s) => s.id)).toEqual(["epidemiology", "gross", "ihc", "criteria"]);
    expect(out[0].label).toBe("epidemiology");
    expect(out[0].sentences).toHaveLength(1);
  });

  it("puts unknown topics after the known ones, in input order", () => {
    const out = orderSections([
      ex({ topic: "zeta", excerpt: "Zeta sentence here." }),
      ex({ topic: "prognosis", excerpt: "Prognosis sentence here." }),
      ex({ topic: "alpha", excerpt: "Alpha sentence here." }),
    ]);
    expect(out.map((s) => s.id)).toEqual(["prognosis", "zeta", "alpha"]);
  });
});

describe("nameLine", () => {
  const n = (name: string, name_type: string, code_system: string | null = null): NameRow => ({
    name,
    name_type,
    code_system,
    note: null,
  });

  it("lists abbreviations once and drops the 'X (ABBR)' twin of a former name", () => {
    const out = nameLine([
      n("8936/3", "code", "ICD-O"),
      n("Gastrointestinal stromal tumour", "preferred"),
      n("gastrointestinal autonomic nerve sheath tumour (GANT)", "not_recommended"),
      n("gastrointestinal autonomic nerve sheath tumour", "not_recommended"),
      n("Gastrointestinal Autonomic Nerve Sheath Tumour", "obsolete"),
      n("GANT", "abbreviation"),
      n("GIST", "abbreviation"),
      n("gist", "abbreviation"),
      n("GANT", "obsolete"),
    ]);
    expect(out.abbreviations).toEqual(["GANT", "GIST"]);
    expect(out.former).toEqual(["gastrointestinal autonomic nerve sheath tumour"]);
    expect(out.also).toEqual([]);
  });
});

describe("criteriaOf", () => {
  const criteriaEx = [
    ex({ topic: "criteria", chapter_id: "A", edition: 6, url: "https://who/A" }),
    ex({
      topic: "criteria",
      chapter_id: "B",
      edition: 5,
      book: "Digestive System Tumours (5th ed.)",
    }),
  ];
  const passages: CriteriaPassage[] = [
    {
      chapter_id: "B",
      position: 27,
      body: "Essential: an intramural, submucosal, or subserosal mass; spindle cell, epithelioid, or mixed morphology; KIT and/or DOG1 immunopositivity; SDHB loss in SDH-deficient GISTs.",
    },
    {
      chapter_id: "A",
      position: 28,
      body: "Desirable: demonstration of KIT or PDGFRA gene mutations (~85% of tumours).",
    },
    {
      chapter_id: "A",
      position: 27,
      body: "Essential: an intramural, submucosal, or subserosal mass; spindle cell, epithelioid, or mixed morphology; KIT and/or DOG1 expression.",
    },
  ];

  it("takes the newest edition's chapter, in position order", () => {
    expect(criteriaOf(criteriaEx, passages)).toEqual({
      sets: [
        {
          label: null,
          essential: [
            "an intramural, submucosal, or subserosal mass",
            "spindle cell, epithelioid, or mixed morphology",
            "KIT and/or DOG1 expression",
          ],
          desirable: ["demonstration of KIT or PDGFRA gene mutations (~85% of tumours)"],
          notes: [],
        },
      ],
      unlabelled: [],
      notes: [],
      book: { label: "Digestive System 6e", url: "https://who/A" },
    });
  });

  it("breaks an edition tie by input order", () => {
    const tie = [
      ex({ topic: "criteria", chapter_id: "A", edition: 6 }),
      ex({ topic: "criteria", chapter_id: "C", edition: 6 }),
    ];
    const out = criteriaOf(tie, [{ chapter_id: "C", position: 1, body: "Essential: x." }, ...passages]);
    expect(out?.sets[0]?.essential[0]).toBe("an intramural, submucosal, or subserosal mass");
  });

  const one = [ex({ topic: "criteria", chapter_id: "A" })];
  const at = (bodies: string[], start = 1): CriteriaPassage[] =>
    bodies.map((body, i) => ({ chapter_id: "A", position: start + i, body }));

  it("sends a chapter with no header to unlabelled (Soft tissue, rhabdoid tumour)", () => {
    const out = criteriaOf(
      one,
      at([
        "Abundant eosinophilic cytoplasm (due to hyaline globular inclusions of intermediate filaments) with eccentric nuclei",
        "Karyotypic rearrangements of 22q11.2 resulting in homozygous inactivation of SMARCB1 (hSNF5 / INI1)",
      ])
    );
    expect(out?.sets).toEqual([]);
    expect(out?.unlabelled).toHaveLength(2);
  });

  it("puts items after adjacent headers in unlabelled (adenoid cystic carcinoma of the lung)", () => {
    const out = criteriaOf(
      one,
      at(
        [
          "Essential:",
          "Desirable:",
          "Adenoid cystic carcinoma is a biphasic salivary gland–type carcinoma with hyperchromatic and angulated nuclei demonstrating both ductal and myoepithelial phenotypes",
          "Metastasis from other organs should be carefully ruled out {25663934; 26645458}",
          "Demonstration of MYB - NFIB gene fusion",
        ],
        16
      )
    );
    expect(out).toEqual({
      sets: [],
      unlabelled: [
        "Adenoid cystic carcinoma is a biphasic salivary gland–type carcinoma with hyperchromatic and angulated nuclei demonstrating both ductal and myoepithelial phenotypes",
        "Metastasis from other organs should be carefully ruled out",
        "Demonstration of MYB - NFIB gene fusion",
      ],
      notes: [],
      book: { label: "Digestive System 6e", url: null },
    });
  });

  it("routes items under a header to its list (congenital peribronchial myofibroblastic tumour)", () => {
    const out = criteriaOf(
      one,
      at(
        [
          "Essential:",
          "Interlacing fascicles of uniform histologically bland spindle cells that are mitotically active",
          "Peribronchial accentuation of growth",
          "Associated proliferation of benign-appearing bronchial cartilage",
        ],
        15
      )
    );
    expect(out?.sets[0]?.essential).toEqual([
      "Interlacing fascicles of uniform histologically bland spindle cells that are mitotically active",
      "Peribronchial accentuation of growth",
      "Associated proliferation of benign-appearing bronchial cartilage",
    ]);
    expect(out?.sets).toHaveLength(1);
    expect(out?.sets[0].desirable).toEqual([]);
    expect(out?.unlabelled).toEqual([]);
  });

  it("switches lists at each header that follows an item", () => {
    const out = criteriaOf(one, at(["Essential:", "a", "b", "Desirable :", "c"]));
    expect(out?.sets[0]?.essential).toEqual(["a", "b"]);
    expect(out?.sets[0]?.desirable).toEqual(["c"]);
  });

  it("keeps a header's qualifier with each item (qualified header, items after it)", () => {
    const out = criteriaOf(
      one,
      at(["Essential:", "Well-circumscribed mass", "Desirable (in selected cases):", "CAMTA1 expression"])
    );
    expect(out?.sets[0]?.essential).toEqual(["Well-circumscribed mass"]);
    expect(out?.sets[0]?.desirable).toEqual(["CAMTA1 expression (in selected cases)"]);
  });

  it("treats adjacent qualified headers as ambiguous (mediastinal grey zone lymphoma)", () => {
    const out = criteriaOf(
      one,
      at([
        "Essential for MGZL with CHL-like morphology:",
        "Essential for MGZL with PMBCL-like morphology:",
        "Desirable:",
        "Strong uniform expression of CD20 and PAX5",
        "Absence of EBV",
      ])
    );
    expect(out?.sets).toEqual([]);
    expect(out?.unlabelled).toEqual(["Strong uniform expression of CD20 and PAX5", "Absence of EBV"]);
  });

  it("reads a qualified inline prefix and drops table pointers", () => {
    const out = criteriaOf(
      one,
      at([
        "Essential for CHL-like MGZL: confluent growth of pleomorphic cells.",
        "Desirable (in selected cases): demonstration of FN1 :: EGF fusion.",
        "See #53790 Table 2.19.",
      ])
    );
    expect(out).toEqual({
      sets: [
        {
          label: null,
          essential: ["confluent growth of pleomorphic cells (for CHL-like MGZL)"],
          desirable: ["demonstration of FN1 :: EGF fusion (in selected cases)"],
          notes: [],
        },
      ],
      unlabelled: [],
      notes: [],
      book: { label: "Digestive System 6e", url: null },
    });
  });

  it("never prints a header or a bare-colon item, and returns null for headers alone", () => {
    expect(criteriaOf(one, at(["Essential:", "Desirable:"]))).toBeNull();
    const out = criteriaOf(one, at(["Essential:", "Classic features:", "a"]));
    expect(out?.sets[0]?.essential).toEqual(["a"]);
  });

  it("keeps WHO notes out of the criteria lists, whole, and drops pointer-only notes", () => {
    const out = criteriaOf(
      one,
      at([
        "Essential:",
        "squamous cell carcinoma",
        "Note: The presence of adenoid or microcystic changes within squamous foci is not sufficient for the diagnosis; see below.",
        "Desirable:",
        "p40 positivity",
        "Note: See also Table #0084 .",
        "Notes: For NF1 [[WHO Editorial Board. Paediatric tumours]], see the related sections.",
      ])
    );
    expect(out).toEqual({
      sets: [
        {
          label: null,
          essential: ["squamous cell carcinoma"],
          desirable: ["p40 positivity"],
          notes: [
            "The presence of adenoid or microcystic changes within squamous foci is not sufficient for the diagnosis; see below.",
            "For NF1, see the related sections.",
          ],
        },
      ],
      unlabelled: [],
      notes: [],
      book: { label: "Digestive System 6e", url: null },
    });
  });

  it("returns null when a chapter has only notes", () => {
    expect(criteriaOf(one, at(["Note: See Histopathology, above."]))).toBeNull();
    expect(criteriaOf(one, at(["Note: Caution in small biopsies."]))).toBeNull();
  });

  it("starts a new set at each Essential after items (oesophageal adenosquamous and mucoepidermoid)", () => {
    const out = criteriaOf(
      one,
      at([
        "Essential: distinct squamous and adenocarcinomatous components; absence of intermediate cells.",
        "Note: Adenoid changes in squamous foci are not sufficient.",
        "Essential: intermediate cells; mixed glandular and squamous cells.",
      ])
    );
    expect(out?.sets).toEqual([
      {
        label: null,
        essential: ["distinct squamous and adenocarcinomatous components", "absence of intermediate cells"],
        desirable: [],
        notes: ["Adenoid changes in squamous foci are not sufficient."],
      },
      { label: null, essential: ["intermediate cells", "mixed glandular and squamous cells"], desirable: [], notes: [] },
    ]);
  });

  it("keeps each Desirable with the Essential before it (NET, NEC, MiNEN)", () => {
    const out = criteriaOf(one, at(["Essential: a.", "Desirable: b.", "Essential: c.", "Desirable: d.", "Desirable: e."]));
    expect(out?.sets).toEqual([
      { label: null, essential: ["a"], desirable: ["b"], notes: [] },
      { label: null, essential: ["c"], desirable: ["d", "e"], notes: [] },
    ]);
  });

  it("splits sets under repeated headers too, and keeps a header's items in one set", () => {
    const out = criteriaOf(one, at(["Essential:", "a", "b", "Desirable:", "c", "Essential:", "d", "e"]));
    expect(out?.sets).toEqual([
      { label: null, essential: ["a", "b"], desirable: ["c"], notes: [] },
      { label: null, essential: ["d", "e"], desirable: [], notes: [] },
    ]);
  });

  it("names each set from its WHO subheading (oesophageal adenosquamous / mucoepidermoid)", () => {
    const H = "Essential and desirable diagnostic criteria";
    const out = criteriaOf(one, [
      { chapter_id: "A", position: 19, heading: `${H} > Adenosquamous carcinoma`, body: "Essential: distinct components; absence of intermediate cells." },
      { chapter_id: "A", position: 20, heading: `${H} > Adenosquamous carcinoma`, body: "Note: Adenoid change is not sufficient." },
      { chapter_id: "A", position: 21, heading: `${H} > Mucoepidermoid carcinoma`, body: "Essential: intermediate cells." },
    ]);
    expect(out?.sets).toEqual([
      {
        label: "Adenosquamous carcinoma",
        essential: ["distinct components", "absence of intermediate cells"],
        desirable: [],
        notes: ["Adenoid change is not sufficient."],
      },
      { label: "Mucoepidermoid carcinoma", essential: ["intermediate cells"], desirable: [], notes: [] },
    ]);
  });

  it("starts a named set at the subheading, even when it opens on a Desirable or a Note (NET / NEC)", () => {
    const H = "Essential and desirable diagnostic criteria";
    const out = criteriaOf(one, [
      { chapter_id: "A", position: 1, heading: `${H} > NET`, body: "Essential: a." },
      { chapter_id: "A", position: 2, heading: `${H} > NET`, body: "Desirable: b." },
      { chapter_id: "A", position: 3, heading: `${H} > NEC`, body: "Note: read with NET." },
      { chapter_id: "A", position: 4, heading: `${H} > NEC`, body: "Desirable:" },
      { chapter_id: "A", position: 5, heading: `${H} > NEC`, body: "c" },
      { chapter_id: "A", position: 6, heading: `${H} > MiNEN`, body: "d" },
      { chapter_id: "A", position: 7, heading: `${H} > MiNEN`, body: "Essential: e." },
    ]);
    expect(out?.sets).toEqual([
      { label: "NET", essential: ["a"], desirable: ["b"], notes: [] },
      { label: "NEC", essential: [], desirable: ["c"], notes: ["read with NET."] },
      { label: "MiNEN", essential: ["e"], desirable: [], notes: [] },
    ]);
    // An item under a new subheading but before any header is not carried into the old list.
    expect(out?.unlabelled).toEqual(["d"]);
  });

  it("names sets WHO names only in their Essential line, when there are several (35/60, 63/175)", () => {
    const out = criteriaOf(
      one,
      at([
        "Essential – low-grade:",
        "Bland cells",
        "Essential – high-grade:",
        "Atypical cells",
        "Desirable (in selected cases):",
        "MAML2 rearrangement",
      ])
    );
    expect(out?.sets).toEqual([
      { label: "Low-grade", essential: ["Bland cells"], desirable: [], notes: [] },
      {
        label: "High-grade",
        essential: ["Atypical cells"],
        desirable: ["MAML2 rearrangement (in selected cases)"],
        notes: [],
      },
    ]);
    const prep = criteriaOf(one, at(["Essential for PEL: a; b.", "Essential in early-stage MF: c."]));
    expect(prep?.sets.map((x) => [x.label, x.essential])).toEqual([
      ["PEL", ["a", "b"]],
      ["Early-stage MF", ["c"]],
    ]);
    // A set with no qualifier stays unnamed among named ones.
    const mixed = criteriaOf(one, at(["Essential – low-grade: a.", "Essential: b.", "Essential – high-grade: c."]));
    expect(mixed?.sets.map((x) => x.label)).toEqual(["Low-grade", null, "High-grade"]);
    // Two sets that would get the same name keep their qualifiers on the items instead.
    const same = criteriaOf(one, at(["Essential (in adults): a.", "Essential (in adults): b."]));
    expect(same?.sets.map((x) => [x.label, x.essential])).toEqual([
      [null, ["a (in adults)"]],
      [null, ["b (in adults)"]],
    ]);
  });

  it("never pours a section's trailing bullets into its last named set (35/176)", () => {
    const H = "Essential and desirable diagnostic criteria";
    const out = criteriaOf(one, [
      { chapter_id: "A", position: 1, heading: `${H} > WDLPS`, body: "Essential:" },
      { chapter_id: "A", position: 2, heading: `${H} > WDLPS`, body: "Desirable:" },
      { chapter_id: "A", position: 3, heading: `${H} > PLPS`, body: "Essential:" },
      { chapter_id: "A", position: 4, heading: H, body: "Adipocytes of varying size" },
      { chapter_id: "A", position: 5, heading: H, body: "Pleomorphic lipoblasts" },
    ]);
    expect(out?.sets).toEqual([]);
    expect(out?.unlabelled).toEqual(["Adipocytes of varying size", "Pleomorphic lipoblasts"]);
  });

  it("leaves sets unnamed when the passages carry only the section heading", () => {
    const out = criteriaOf(
      one,
      at(["Essential: a.", "Essential: b."]).map((p) => ({ ...p, heading: "Essential and desirable diagnostic criteria" }))
    );
    expect(out?.sets.map((x) => x.label)).toEqual([null, null]);
  });

  it("puts a note before any set in the chapter's own notes", () => {
    const out = criteriaOf(one, at(["Note: Read with the table.", "Essential: a."]));
    expect(out?.notes).toEqual(["Read with the table."]);
    expect(out?.sets[0].notes).toEqual([]);
  });

  it("dedupes repeated passages from duplicate current copies", () => {
    const dup = at(["Essential: a; b."]);
    expect(criteriaOf(one, [...dup, ...dup])?.sets[0]?.essential).toEqual(["a", "b"]);
  });

  it("splits only on semicolons outside brackets", () => {
    const out = criteriaOf(
      [ex({ topic: "criteria", chapter_id: "A" })],
      [
        {
          chapter_id: "A",
          position: 1,
          body: "Essential: high-grade features (i.e. enlarged, hyperchromatic, and pleomorphic nuclei; numerous atypical mitotic figures); infiltrative growth.",
        },
        {
          chapter_id: "A",
          position: 2,
          body: "Desirable: demonstration of t(X;18)(p11;q11) (in selected cases).",
        },
      ]
    );
    expect(out?.sets[0]?.essential).toEqual([
      "high-grade features (i.e. enlarged, hyperchromatic, and pleomorphic nuclei; numerous atypical mitotic figures)",
      "infiltrative growth",
    ]);
    expect(out?.sets[0]?.desirable).toEqual(["demonstration of t(X;18)(p11;q11) (in selected cases)"]);
  });

  it("strips citation markers from items, including ones holding a semicolon", () => {
    const out = criteriaOf(
      [ex({ topic: "criteria", chapter_id: "A" })],
      [
        {
          chapter_id: "A",
          position: 1,
          body: "Essential: spindle cells {12345678; 23456789}; KIT expression [[WHO Classification of Tumours Editorial Board. Soft tissue; 2020.]].",
        },
      ]
    );
    expect(out?.sets[0]?.essential).toEqual(["spindle cells", "KIT expression"]);
  });

  it("returns null when there is nothing", () => {
    expect(criteriaOf(criteriaEx, [])).toBeNull();
    expect(criteriaOf([], passages)).toBeNull();
  });
});

describe("glanceOf", () => {
  it("splits stains, takes three alterations, skips either-or rows", () => {
    const cd117 = fact({ object: ref("CD117"), result: "positive" });
    const desmin = fact({ object: ref("desmin"), result: "negative" });
    const either = fact({ object: null, alternative: true, objects: [ref("S100"), ref("SOX10")] });
    const carries = ["KIT", "PDGFRA", "SDHB", "NF1"].map((g) =>
      fact({ kind: "carries", object: ref(g, "alteration"), result: "present" })
    );
    const altCarries = fact({ kind: "carries", alternative: true, objects: [ref("BRAF")] });
    const classified = {
      parent: ref("Mesenchymal tumours", "category"),
      rank: null,
      book: "WHO",
      edition: 6,
      chapter_url: null,
      who: true,
    };
    const other = { ...classified, parent: ref("Grouping", "category"), who: false };
    const d = page({
      facts: [altCarries, cd117, either, desmin, ...carries],
      parents: [other, classified],
      names: [
        { name: "8936/3", name_type: "code", code_system: "ICD-O", note: null },
        { name: "8936/3", name_type: "code", code_system: "ICD-O", note: null },
        { name: "2B5B", name_type: "code", code_system: "ICD-11", note: null },
      ],
    });
    const g = glanceOf(d, null);
    expect(g.positive).toEqual([cd117]);
    expect(g.negative).toEqual([desmin]);
    expect(g.other).toEqual([]);
    expect(g.molecular).toEqual(carries.slice(0, 3));
    expect(g.classifiedAs).toBe(classified);
    expect(g.icdo).toEqual(["8936/3"]);
    expect(g.criteria).toBeNull();
  });

  it("colours by result: green positive/retained, rose negative/absent/loss, others neutral; by pooled %", () => {
    const f = (name: string, result: string, pooled_pct: number | null = null) =>
      fact({ object: ref(name), result, pooled_pct });
    const low = f("CD34", "positive", 40);
    const none = f("SMA", "positive");
    const high = f("CD117", "positive", 95);
    const mmr = f("MLH1", "retained", 100);
    const loss = f("SDHB", "loss", 80);
    const absent = f("S100", "absent");
    const neg = f("desmin", "negative", 98);
    const ki67 = f("Ki-67", "value");
    const p53 = f("p53", "aberrant", 60);
    const wt = f("p53 wt", "wildtype", 70);
    const g = glanceOf(page({ facts: [low, none, high, mmr, loss, absent, neg, ki67, p53, wt] }), null);
    expect(g.positive).toEqual([mmr, high, low, none]);
    expect(g.negative).toEqual([neg, loss, absent]);
    expect(g.other).toEqual([wt, p53, ki67]);
  });

  it("classifies under a WHO parent named differently from the page, then any WHO, then the first", () => {
    const place = (name: string, who: boolean) => ({
      parent: ref(name, "category"),
      rank: null,
      book: "WHO",
      edition: 6,
      chapter_url: null,
      who,
    });
    const same = place("gist", true);
    const differs = place("Mesenchymal tumours", true);
    const local = place("Grouping", false);
    expect(glanceOf(page({ parents: [local, same, differs] }), null).classifiedAs).toBe(differs);
    expect(glanceOf(page({ parents: [local, same] }), null).classifiedAs).toBe(same);
    expect(glanceOf(page({ parents: [local] }), null).classifiedAs).toBe(local);
  });

  it("is empty for an empty page", () => {
    const criteria = {
      sets: [{ label: null, essential: ["x"], desirable: [], notes: [] }],
      unlabelled: [],
      notes: [],
      book: { label: "WHO", url: null },
    };
    expect(glanceOf(page(), criteria)).toEqual({
      criteria,
      positive: [],
      negative: [],
      other: [],
      molecular: [],
      classifiedAs: null,
      icdo: [],
    });
  });
});
