import { describe, it, expect } from "vitest";
import {
  buildEntityIndex,
  entityProfileText,
  findEntities,
  namesakeChoices,
  namesakeReply,
  matchNorm,
  type WhoSentence,
  whoExcerpt,
} from "@/features/user/ask-albright/lib/entity-match";

const E = (id: string, name: string) => ({ id, slug: id, name });
const entities = [
  E("spn-ped", "Solid pseudopapillary neoplasm"),
  E("spn-dig", "Solid pseudopapillary neoplasm of the pancreas"),
  E("gist", "Gastrointestinal stromal tumour"),
  E("aml-leuk", "Acute myeloid leukaemia"),
  E("aml-angio", "Angiomyolipoma"),
  E("chl", "Classic Hodgkin lymphoma"),
];
const synonyms = [
  { entity_id: "spn-dig", term: "Solid pseudopapillary neoplasm", kind: "alias" },
  { entity_id: "gist", term: "GIST", kind: "abbreviation" },
  { entity_id: "aml-leuk", term: "AML", kind: "abbreviation" },
  { entity_id: "aml-angio", term: "AML", kind: "abbreviation" },
  { entity_id: "chl", term: "CHL", kind: "abbreviation" },
];
const idx = buildEntityIndex(entities, synonyms);

describe("entity matching", () => {
  it("folds British spellings and punctuation", () => {
    expect(matchNorm("Gastrointestinal stromal tumour")).toBe("gastrointestinal stromal tumor");
    expect(matchNorm("Acute myeloid leukaemia (AML)")).toBe("acute myeloid leukemia aml");
  });

  it("takes the longest mention, pooling every volume's entity for one name", () => {
    const found = findEntities(
      idx,
      "Immunoprofile of solid pseudopapillary neoplasm of the pancreas?"
    );
    expect(found).toHaveLength(1);
    expect(found[0].entities.map((e) => e.id)).toEqual(["spn-dig"]);

    const short = findEntities(idx, "What stains solid-pseudopapillary neoplasm?");
    expect(short[0].entities.map((e) => e.id).sort()).toEqual(["spn-dig", "spn-ped"]);
  });

  it("matches American spellings against British names", () => {
    expect(findEntities(idx, "gastrointestinal stromal tumor markers")[0].name).toBe(
      "Gastrointestinal stromal tumour"
    );
  });

  it("needs capitals for abbreviations and skips ambiguous ones", () => {
    expect(findEntities(idx, "Which stain for GIST?")[0].entities[0].id).toBe("gist");
    expect(findEntities(idx, "the gist of it")).toEqual([]);
    expect(findEntities(idx, "Is CD33 positive in AML?")).toEqual([]); // leukaemia or angiomyolipoma
    expect(findEntities(idx, "CHL vs GIST").map((f) => f.entities[0].id)).toEqual(["chl", "gist"]);
  });
});

describe("site-qualified names answer to their stem", () => {
  const e = (id: string, name: string) => ({ id, slug: id, name });
  const idx = buildEntityIndex(
    [
      e("lgsc-ov", "Low-grade serous carcinoma of the ovary"),
      e("lgsc-pe", "Low-grade serous carcinoma of the peritoneum"),
      e("scc", "Squamous cell carcinoma"),
      e("scc-lung", "Squamous cell carcinoma of the lung"),
      e("a1", "Adenocarcinoma of the ampulla"),
      e("ac1", "Acinar cell carcinoma of the pancreas"),
      e("ac2", "Acinar cell carcinoma of the salivary gland"),
      e("ac3", "Acinar cell carcinoma of the breast"),
      e("ac4", "Acinar cell carcinoma of the prostate"),
      e("ccsk", "Clear cell sarcoma of the kidney"),
      e("ccs-st", "Clear cell sarcoma of soft tissue"),
      e("mc", "Mixed carcinoma of the ovary"),
    ],
    []
  );
  const ids = (q: string) => findEntities(idx, q).flatMap((f) => f.entities.map((x) => x.id));

  it("finds both site variants from the bare name", () => {
    expect(ids("Is p53 wildtype in low-grade serous carcinoma?").sort()).toEqual([
      "lgsc-ov",
      "lgsc-pe",
    ]);
  });
  it("leaves a stem that an entity already owns to that entity", () => {
    expect(ids("p40 in squamous cell carcinoma")).toEqual(["scc"]);
  });
  it("skips short stems and stems shared by many sites", () => {
    expect(ids("adenocarcinoma markers")).toEqual([]);
    expect(ids("mixed carcinoma markers")).toEqual([]);
    expect(ids("acinar cell carcinoma markers")).toEqual([]);
  });
  it("skips a stem that another tumour's name starts with", () => {
    // Clear cell sarcoma of the kidney is not clear cell sarcoma of soft tissue.
    expect(ids("Is S100 positive in clear cell sarcoma?")).toEqual([]);
  });
});

describe("namesakes in different organ systems", () => {
  const e = (id: string, name: string, organs: string[]) => ({ id, slug: id, name, organs });
  const idx = buildEntityIndex(
    [
      e("onc-sal", "Oncocytoma", ["Head and Neck"]),
      e("onc-kid", "Oncocytoma of the kidney", ["Urinary and Male Genital"]),
      e("aca", "Adrenal cortical adenoma", ["Endocrine and Neuroendocrine"]),
      e("chrcc", "Chromophobe renal cell carcinoma", ["Urinary and Male Genital"]),
      e("pgl", "Paraganglioma", ["Urinary and Male Genital"]),
      e("hn-pgl", "Head and neck paraganglioma", ["Head and Neck", "Endocrine and Neuroendocrine"]),
      e("pgl-th", "Paraganglioma of the thorax", ["Thoracic"]),
    ],
    [
      { entity_id: "aca", term: "oncocytoma", kind: "alias" },
      { entity_id: "hn-pgl", term: "paraganglioma", kind: "alias" },
    ]
  );
  const ids = (q: string) => findEntities(idx, q).map((f) => f.entities.map((x) => x.id).sort());

  it("reads a shared name in the organ another named diagnosis sits in", () => {
    expect(ids("chromophobe RCC vs oncocytoma")).toEqual([["chrcc"], ["onc-kid"]]);
    expect(ids("oncocytoma vs chromophobe renal cell carcinoma")).toEqual([["chrcc"], ["onc-kid"]]);
  });
  it("reads it in the organ the question names in words", () => {
    expect(ids("CK7 in renal oncocytoma")).toEqual([["onc-kid"]]);
    expect(ids("adrenal oncocytoma")).toEqual([["aca"]]);
    expect(ids("thoracic paraganglioma")).toEqual([["pgl-th"]]);
  });
  it("without a pointer, keeps the name's owner and drops an unrelated alias in another organ", () => {
    expect(ids("Is CD117 positive in oncocytoma?")).toEqual([["onc-sal"]]);
  });
  it("still pools an alias the entity's own name contains", () => {
    expect(ids("SDHB in paraganglioma")).toEqual([["hn-pgl", "pgl"]]);
  });
});

describe("namesakes from the knowledge base's homonym register", () => {
  const e = (id: string, name: string, organs: string[]) => ({ id, slug: id, name, organs });
  const idx = buildEntityIndex(
    [
      e("onc-sal", "Oncocytoma", ["Head and Neck"]),
      e("onc-kid", "Oncocytoma of the kidney", ["Urinary and Male Genital"]),
      e("idc-sg", "Intraductal carcinoma", ["Head and Neck"]),
      e("idc-pr", "Intraductal carcinoma of the prostate", ["Urinary and Male Genital"]),
      e("pgl", "Paraganglioma", ["Urinary and Male Genital"]),
      e("hn-pgl", "Head and neck paraganglioma", ["Head and Neck"]),
      e("aca", "Adrenal cortical adenoma", ["Endocrine and Neuroendocrine"]),
    ],
    [
      { entity_id: "aca", term: "oncocytoma", kind: "alias" },
      { entity_id: "idc-pr", term: "intraductal carcinoma", kind: "alias" },
      { entity_id: "hn-pgl", term: "paraganglioma", kind: "alias" },
    ],
    ["Oncocytoma", "Intraductal carcinoma"]
  );
  const ids = (q: string) => findEntities(idx, q).map((f) => f.entities.map((x) => x.id).sort());

  it("reads a homonym in the organ the question points to", () => {
    expect(ids("CK7 in renal oncocytoma")).toEqual([["onc-kid"]]);
    expect(ids("PIN4 in intraductal carcinoma of the prostate")).toEqual([["idc-pr"]]);
    expect(ids("Is p63 lost in prostatic intraductal carcinoma?")).toEqual([["idc-pr"]]);
  });
  it("without a pointer, profiles each namesake on its own, never pooled", () => {
    expect(ids("Is S100 positive in intraductal carcinoma?")).toEqual([["idc-sg"], ["idc-pr"]]);
    // a namesake reached through its site-qualified name counts, ahead of an alias
    expect(ids("What is the immunoprofile of oncocytoma?")).toEqual([
      ["onc-sal"],
      ["onc-kid"],
      ["aca"],
    ]);
  });
  it("flags namesakes found without a pointer, and lets them steer nothing else", () => {
    const found = findEntities(idx, "oncocytoma vs paraganglioma");
    expect(found.filter((f) => f.namesakeOf === "oncocytoma").map((f) => f.entities[0].id)).toEqual(
      ["onc-sal", "onc-kid", "aca"]
    );
    expect(found.find((f) => f.name === "Paraganglioma")?.namesakeOf).toBeUndefined();
    expect(findEntities(idx, "CK7 in renal oncocytoma")[0].namesakeOf).toBeUndefined();
  });
  it("pools a shared name that is not a homonym, whatever organ the question names", () => {
    expect(ids("SDHB in renal paraganglioma")).toEqual([["hn-pgl", "pgl"]]);
  });
  it("offers one unambiguous rewrite per namesake when no organ is named", () => {
    const ns = namesakeChoices(idx, "What is the immunoprofile of oncocytoma?")!;
    expect(ns.term).toBe("oncocytoma");
    expect(ns.choices.map((c) => c.question)).toEqual([
      "What is the immunoprofile of head and neck oncocytoma?",
      "What is the immunoprofile of oncocytoma of the kidney?",
      "What is the immunoprofile of adrenal cortical adenoma?",
    ]);
    for (const c of ns.choices) expect(namesakeChoices(idx, c.question)).toBeNull();
    expect(namesakeChoices(idx, "Oncocytoma IHC")!.choices[1].question).toBe(
      "Oncocytoma of the kidney IHC"
    );
  });
  it("asks nothing when the organ is clear or the name is not a homonym", () => {
    expect(namesakeChoices(idx, "chromophobe RCC vs oncocytoma")).toBeNull();
    expect(namesakeChoices(idx, "CK7 in renal oncocytoma")).toBeNull();
    expect(namesakeChoices(idx, "SDHB in paraganglioma")).toBeNull();
  });
  it("words the question back with every choice", () => {
    const ns = namesakeChoices(idx, "What is the immunoprofile of oncocytoma?")!;
    const reply = namesakeReply(ns.term, ns.choices);
    expect(reply.answer).toContain('"Oncocytoma" names 3 different tumours');
    expect(reply.answer).toContain("- **Oncocytoma of the kidney** (Urinary and Male Genital)");
    expect(reply.answer).toContain("doesn't use up a question");
    expect(reply.followUps).toEqual(ns.choices.map((c) => c.question));
  });
});

describe("site twins and exact names are not namesakes", () => {
  const e = (id: string, name: string, organs: string[], siteOf?: string[]) => ({
    id,
    slug: id,
    name,
    organs,
    ...(siteOf && { siteOf }),
  });
  const idx = buildEntityIndex(
    [
      e("mpnst", "Malignant peripheral nerve sheath tumour", ["Skin", "Soft Tissue and Bone"]),
      // linked by is_a, facet site ("Pathology Bites groupings")
      e(
        "mpnst-th",
        "Malignant peripheral nerve sheath tumour of the thorax",
        ["Thoracic"],
        ["mpnst"]
      ),
      e("ss", "Synovial sarcoma", ["Soft Tissue and Bone"]),
      // no link: a twin by name only, its general tumour in the soft tissue book
      e("schw", "Schwannoma", ["Soft Tissue and Bone", "Central Nervous System"]),
      e("schw-th", "Schwannoma of the thorax", ["Thoracic"]),
      e("sm", "Superficial myofibroblastoma", ["Female Genital"]),
      e("mfb", "Myofibroblastoma", ["Breast", "Soft Tissue and Bone"]),
      e("onc-sal", "Oncocytoma", ["Head and Neck"]),
      e("onc-kid", "Oncocytoma of the kidney", ["Urinary and Male Genital"]),
      e("idc-sg", "Intraductal carcinoma", ["Head and Neck", "Eye and Orbit"]),
      e("idc-pr", "Intraductal carcinoma of the prostate", ["Urinary and Male Genital"]),
    ],
    [
      { entity_id: "mpnst", term: "MPNST", kind: "abbreviation" },
      { entity_id: "mpnst-th", term: "MPNST", kind: "abbreviation" },
      { entity_id: "schw-th", term: "Schwannoma", kind: "alias" },
      { entity_id: "mfb", term: "superficial myofibroblastoma", kind: "alias" },
      { entity_id: "idc-pr", term: "intraductal carcinoma", kind: "alias" },
    ],
    ["MPNST", "Schwannoma", "Superficial myofibroblastoma", "Oncocytoma", "Intraductal carcinoma"]
  );
  const ids = (q: string) => findEntities(idx, q).map((f) => f.entities.map((x) => x.id).sort());

  it("reads a shared name of a tumour and its site chapter as the general tumour", () => {
    const q = "What IHC panel helps distinguish synovial sarcoma from MPNST?";
    expect(namesakeChoices(idx, q)).toBeNull();
    expect(ids(q)).toEqual([["ss"], ["mpnst"]]);
    expect(namesakeChoices(idx, "Schwannoma S100 staining pattern")).toBeNull();
    expect(ids("Schwannoma S100 staining pattern")).toEqual([["schw"]]);
  });

  it("still reaches the site chapter when the question names its organ", () => {
    expect(ids("Is H3K27me3 lost in thoracic MPNST?")).toEqual([["mpnst-th"]]);
  });

  it("lets the question's exact name beat a shorter namesake's alias", () => {
    const q =
      "What is the immunoprofile of superficial myofibroblastoma of the lower genital tract?";
    expect(namesakeChoices(idx, q)).toBeNull();
    expect(ids(q)).toEqual([["sm"]]);
    expect(ids("Is desmin positive in superficial myofibroblastoma?")).toEqual([["sm"]]);
  });

  it("keeps asking for different diseases that share a name", () => {
    expect(namesakeChoices(idx, "What is the immunoprofile of oncocytoma?")?.choices).toHaveLength(
      2
    );
    // spans two organ books, but not the soft tissue one: not a general tumour
    expect(namesakeChoices(idx, "Is p63 retained in intraductal carcinoma?")?.choices).toHaveLength(
      2
    );
  });
});

describe("entityProfileText", () => {
  const row = (
    name: string,
    kind: string,
    call: string,
    sources = 1,
    pct: number | null = null
  ) => ({
    entity_id: "x",
    name,
    kind,
    call,
    sources,
    pooled_pct: pct,
  });

  it("groups positive, negative and molecular, best-sourced first, each marker once", () => {
    const text = entityProfileText("SPN", [
      row("CD10", "protein", "positive", 1),
      row("β-catenin", "protein", "positive", 3, 98.4),
      row("β-catenin", "protein", "negative", 1),
      row("Chromogranin", "protein", "negative"),
      row("Trypsin", "protein", "loss"),
      row("CTNNB1 exon 3", "mutation", "positive"),
      row("KRAS", "mutation", "negative"),
      row("Ki-67", "protein", "index"),
    ])!;
    expect(text).toContain("Positive: β-catenin (98%); CD10.");
    expect(text).toContain("Negative: Chromogranin.");
    expect(text).toContain("Loss of expression (stain lost in the tumour cells): Trypsin.");
    expect(text).toContain("Molecular: CTNNB1 exon 3 mutation.");
    expect(text).toContain("Molecular, reported absent: KRAS mutation.");
    expect(text).not.toContain("Ki-67");
    // Read as a verdict, the lists misled (calretinin "reliable in both").
    expect(text).toMatch(/not how often or how strongly/);
  });

  it("gives loss, retained, aberrant and wild-type lines of their own", () => {
    // "Negative: SDHB (loss)" was read as "SDHB is not lost".
    const text = entityProfileText("Paraganglioma", [
      row("Chromogranin", "protein", "positive", 2),
      row("SDHB", "protein", "loss"),
      row("INI1", "protein", "retained"),
      row("p53", "protein", "aberrant", 2),
      row("RB1", "protein", "wildtype"),
    ])!;
    expect(text).toContain("Positive: Chromogranin.");
    expect(text).toMatch(/Loss of expression[^:]*: SDHB\./);
    expect(text).toMatch(/Retained expression[^:]*: INI1\./);
    expect(text).toMatch(/Aberrant, mutation-type staining[^:]*: p53\./);
    expect(text).toMatch(/Wild-type, normal-pattern staining: RB1\./);
    expect(text).not.toMatch(/Negative:/);
    expect(text.match(/Positive: [^.]*\./)?.[0]).toBe("Positive: Chromogranin.");
  });

  it("keeps a marker that is lost in some and retained in others on both lines", () => {
    const text = entityProfileText("Paraganglioma", [
      row("SDHB", "protein", "retained", 1, 100),
      row("SDHB", "protein", "loss", 1),
    ])!;
    expect(text).toMatch(/Loss of expression[^:]*: SDHB\./);
    expect(text).toMatch(/Retained expression[^:]*: SDHB \(100%\)\./);
  });

  it("lists molecular findings reported absent on a line of their own", () => {
    const text = entityProfileText("ACP", [
      row("CTNNB1 exon 3", "mutation", "positive"),
      row("BRAF p.V600E", "mutation", "negative", 2),
    ])!;
    expect(text).toContain("Molecular: CTNNB1 exon 3 mutation.");
    expect(text).toContain("Molecular, reported absent: BRAF p.V600E mutation.");
  });

  it("profiles an entity whose only findings are pattern calls", () => {
    expect(entityProfileText("LGSC", [row("p53", "protein", "wildtype")])).toMatch(
      /Wild-type, normal-pattern staining: p53\./
    );
  });

  it("returns null when the knowledge base has nothing usable", () => {
    expect(entityProfileText("X", [row("Ki-67", "protein", "index")])).toBeNull();
  });
  it("tells the model a namesake's profile is that tumour only", () => {
    const text = entityProfileText(
      "Oncocytoma of the kidney",
      [row("CD117", "protein", "positive")],
      "oncocytoma"
    )!;
    expect(text).toContain('"oncocytoma" also names other, unrelated tumours');
    expect(entityProfileText("X", [row("CD117", "protein", "positive")])).not.toContain(
      "also names"
    );
  });
});

describe("whoExcerpt", () => {
  const s = (
    text: string,
    heading: string | null,
    { kind = "has_feature", chapterId = "os-6", namesOther = false } = {}
  ): WhoSentence => ({ kind, chapterId, heading, text, namesOther });

  it("quotes the sentence that tells the compared lesions apart first, refs stripped", () => {
    const ex = whoExcerpt(
      "telangiectatic osteosarcoma",
      [
        s(
          "The incidence of the telangiectatic subtype peaks in the second decade.",
          "Epidemiology"
        ),
        s(
          "Osteoid formation is usually focal and confluent and may be absent in biopsies.",
          "Histopathology"
        ),
        s(
          "Telangiectatic osteosarcoma is composed of blood-filled cystic spaces, simulating an aneurysmal bone cyst; however, the septa are populated by pleomorphic cells {34742481}.",
          "Histopathology",
          { namesOther: true }
        ),
        s(
          "Telangiectatic osteosarcoma shows a haemorrhagic multicystic lesion.",
          "Macroscopic appearance"
        ),
      ],
      900
    )!;
    expect(ex.chapterId).toBe("os-6");
    expect(ex.text).toMatch(
      /^Sentences quoted from the WHO chapter on telangiectatic osteosarcoma: "Telangiectatic osteosarcoma is composed .* pleomorphic cells\." "Osteoid/
    );
    expect(ex.text).not.toContain("{");
    expect(ex.text).not.toContain("incidence"); // epidemiology tells nothing apart
  });

  it("keeps to one chapter, so the citation covers every sentence", () => {
    const ex = whoExcerpt(
      "Aneurysmal bone cyst",
      [
        s("ABC contains blood-filled cystic spaces separated by fibrous septa.", "Histopathology", {
          chapterId: "abc-5",
        }),
        s(
          "Telangiectatic osteosarcoma may mimic ABC, but malignant cells within fibrous septa are seen.",
          "Histopathology",
          { chapterId: "abc-ped", kind: "differs_from", namesOther: true }
        ),
        s("Mitoses can be numerous; however, atypical mitoses are absent.", "Histopathology", {
          chapterId: "abc-ped",
        }),
      ],
      900
    )!;
    expect(ex.chapterId).toBe("abc-ped");
    expect(ex.text).not.toContain("ABC contains");
    expect(ex.text).toContain("atypical mitoses are absent");
  });

  it("stays within its length and says null when nothing fits", () => {
    const long = Array.from({ length: 12 }, (_, i) =>
      s(
        `Sentence number ${i} about the septa and the cells that line the cystic spaces here.`,
        "Histopathology"
      )
    );
    expect(whoExcerpt("X", long, 400)!.text.length).toBeLessThanOrEqual(400);
    expect(
      whoExcerpt("X", [s("Peaks in the second decade of life.", "Epidemiology")], 900)
    ).toBeNull();
    expect(whoExcerpt("X", [], 900)).toBeNull();
  });
});
