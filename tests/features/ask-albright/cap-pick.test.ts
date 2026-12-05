import { describe, it, expect } from "vitest";
import {
  type CapPassage,
  type CapProtocol,
  capHitBody,
  capProfile,
  capWords,
  pickProtocols,
  rankPassages,
  scoreProtocols,
  shortCapTitle,
  splitTnm,
  stem,
  tnmCategories,
} from "@/features/user/ask-albright/lib/cap-pick";
import { relevantExcerpt } from "@/features/user/ask-albright/lib/router";

// Fixtures are made-up text in the shape of the CAP library (titles, file
// names, scope tables, elements), not CAP's own wording.
const EX = "Protocol for the Examination of";

function proto(file: string, title: string, covers: string[] = [], notFor: string[] = []) {
  const full = `${title} (v1.0.0.0, June 2026)`;
  const rows = [
    ...(covers.length
      ? [{ heading: "Scope: use this protocol for", body: covers.join("\n") }]
      : []),
    ...(notFor.length
      ? [{ heading: "Scope: do not use this protocol for", body: notFor.join("\n") }]
      : []),
  ];
  const p: CapProtocol = {
    id: file,
    title: full,
    url: `https://www.cap.org/wp-content/uploads/protocols/${file}.pdf`,
    ...capProfile(full, rows),
  };
  return p;
}

const LIBRARY: CapProtocol[] = [
  proto(
    "Kidney_4.3.0.0.REL_CAPCP",
    `${EX} Resection Specimens from Patients with Renal Cell Carcinoma`,
    ["Partial or radical nephrectomy"]
  ),
  proto(
    "Kidney.Bx_4.3.0.0.REL_CAPCP",
    `${EX} Biopsy Specimens from Patients with Renal Cell Carcinoma`,
    ["Core needle biopsy"]
  ),
  proto(
    "Kidney.Wilms_4.4.1.0.REL_CAPCP",
    `${EX} Resection Specimens from Patients with Wilms or Other Pediatric Renal Tumors`
  ),
  proto(
    "Breast.Invasive.Res_4.11.0.0.REL_CAPCP",
    `${EX} Resection Specimens from Patients with Invasive Carcinoma of the Breast`
  ),
  proto(
    "Breast.DCIS_4.5.0.1.REL_CAPCP",
    `${EX} Resection Specimens from Patients with Ductal Carcinoma In Situ (DCIS) of the Breast`
  ),
  proto(
    "Breast.Phyllodes_1.2.0.0.REL_CAPCP",
    `${EX} Resection Specimens from Patients with Phyllodes Tumor of the Breast`
  ),
  proto(
    "Breast.Bmk_1.6.2.0.REL_CAPCP",
    "Template for Reporting Results of Biomarker Testing of Specimens from Patients with Carcinoma of the Breast"
  ),
  proto(
    "Prostate_4.3.0.0.REL_CAPCP",
    `${EX} Radical Prostatectomy Specimens From Patients With Carcinoma of the Prostate Gland`
  ),
  proto(
    "Prostate.Needle.Case.Bx_1.1.0.0.REL_CAPCP",
    `${EX} Prostate Needle Biopsies From Patients With Carcinoma of the Prostate Gland: Case Level Reporting`
  ),
  proto(
    "Lung_5.1.0.0.REL_CAPCP",
    `${EX} Resection Specimens from Patients with Primary Non-Small Cell Carcinoma of the Lung`
  ),
  proto(
    "Lung.Bmk_2.2.0.0.REL_CAPCP",
    "Template for Reporting Results of Biomarker Testing of Specimens from Patients with Non-Small Cell Carcinoma of the Lung"
  ),
  proto(
    "Colon.Res_4.3.0.0.REL_CAPCP",
    `${EX} Resection Specimens from Patients with Primary Carcinoma of the Colon and Rectum`
  ),
  proto(
    "Uterus_5.1.0.0.REL.CAPCP",
    `${EX} Specimens from Patients with Carcinoma of the Endometrium`,
    [],
    ["Carcinomas arising in the uterine cervix"]
  ),
  proto(
    "Cervix_5.1.1.0.REL_CAPCP",
    `${EX} Resection Specimens From Patients With Primary Carcinoma of the Uterine Cervix`
  ),
  proto(
    "Panc.Exo_4.3.0.0.REL_CAPCP",
    `${EX} Specimens from Patients with Carcinoma of the Pancreas`,
    ["Pancreatectomy", "Ductal adenocarcinoma, mixed ductal-neuroendocrine carcinoma"],
    ["Well-differentiated neuroendocrine tumor"]
  ),
  proto(
    "Panc.Endo_5.0.1.0.REL_CAPCP",
    `${EX} Specimens from Patients with Tumors of the Endocrine Pancreas`,
    ["Pancreatectomy", "Well-differentiated neuroendocrine tumors"],
    ["Poorly differentiated neuroendocrine carcinoma"]
  ),
  proto(
    "Tumor_1.1.0.0.REL_CAPCP",
    `${EX} Tumor Resection Specimens for Which a Site-Specific Protocol is Not Available`
  ),
];

const first = (q: string, lib = LIBRARY) => pickProtocols(q, lib)[0]?.id;

describe("stem", () => {
  it("drops endings so related words share a prefix", () => {
    expect("stage".startsWith(stem("staging"))).toBe(true);
    expect(stem("endometrial")).toBe(stem("endometrium"));
    expect(stem("biopsies")).toBe(stem("biopsy"));
  });
  it("leaves short words and categories alone", () => {
    expect(stem("lung")).toBe("lung");
    expect(stem("pT3a")).toBe("pT3a");
  });
});

describe("capWords", () => {
  it("adds the words CAP uses for an adjective or abbreviation", () => {
    const words = capWords("How is colorectal cancer staged?");
    expect(words).toEqual(expect.arrayContaining(["colon", "rectum"]));
    expect(words).not.toContain("cancer");
    expect(capWords("LVI in endometrial carcinoma")).toContain(stem("lymphovascular"));
  });
});

describe("capProfile", () => {
  it("counts the do-not-use table and 'consider' lines against the protocol, not for it", () => {
    const { profile, exclude } = capProfile("Lung protocol", [
      {
        heading: "Scope: use this protocol for",
        body: "Invasive carcinoma of the lung\nBiopsy (consider the lung biopsy protocol)",
      },
      {
        heading: "Scope: do not use this protocol for",
        body: "Mesothelioma (consider the pleural mesothelioma protocol)\nThymoma",
      },
      { heading: "Case summary outline", body: "Case summary data elements (LUNG)\nProcedure" },
      { heading: "Explanatory notes > A", body: "Something about the kidney" },
    ]);
    expect(profile).toContain("invasive carcinoma of the lung");
    expect(profile).toContain("case summary data elements (lung)");
    expect(profile).not.toMatch(/biopsy|procedure|kidney/);
    expect(exclude).toMatch(/biopsy/);
    expect(exclude).toMatch(/mesothelioma/);
    expect(exclude).toMatch(/thymoma/);
    // Where it sends the reader is not what it excludes.
    expect(exclude).not.toMatch(/pleural/);
  });
});

describe("pickProtocols", () => {
  it("finds the organ from its adjectives and abbreviations", () => {
    expect(first("Colorectal cancer: how many lymph nodes must be examined?")).toBe(
      "Colon.Res_4.3.0.0.REL_CAPCP"
    );
    expect(first("What is pT3a in renal cell carcinoma?")).toBe("Kidney_4.3.0.0.REL_CAPCP");
  });

  it("reads a grading system as its organ", () => {
    expect(first("Nottingham score components")).toBe("Breast.Invasive.Res_4.11.0.0.REL_CAPCP");
  });

  it("answers from a narrow protocol only when the question asks for it", () => {
    expect(first("pN1mi in breast cancer")).toBe("Breast.Invasive.Res_4.11.0.0.REL_CAPCP");
    expect(first("Margins for DCIS of the breast")).toBe("Breast.DCIS_4.5.0.1.REL_CAPCP");
    expect(first("EGFR mutation reporting in lung adenocarcinoma")).toBe(
      "Lung.Bmk_2.2.0.0.REL_CAPCP"
    );
    expect(first("pT2a lung")).toBe("Lung_5.1.0.0.REL_CAPCP");
    expect(first("FIGO stage of uterine serous carcinoma")).toBe("Uterus_5.1.0.0.REL.CAPCP");
    expect(first("Phyllodes tumor margins")).toBe("Breast.Phyllodes_1.2.0.0.REL_CAPCP");
  });

  it("tells the endocrine pancreas from the exocrine one", () => {
    expect(first("What is pT2 in pancreatic neuroendocrine tumors?")).toBe(
      "Panc.Endo_5.0.1.0.REL_CAPCP"
    );
    expect(first("pT3 in pancreatic ductal adenocarcinoma")).toBe("Panc.Exo_4.3.0.0.REL_CAPCP");
  });

  it("picks the same protocols whatever order the library comes in", () => {
    const twin = proto(
      "Prostate.Needle.Specimen.Bx_1.1.0.0.REL_CAPCP",
      `${EX} Prostate Needle Biopsies From Patients With Carcinoma of the Prostate Gland: Specimen Level Reporting`
    );
    const lib = [...LIBRARY, twin];
    for (const q of [
      "Gleason pattern 4 percentage in prostate needle biopsies",
      "pN1mi in breast cancer",
      "What is pT2 in pancreatic neuroendocrine tumors?",
    ]) {
      const forward = pickProtocols(q, lib).map((p) => p.id);
      expect(pickProtocols(q, [...lib].reverse()).map((p) => p.id)).toEqual(forward);
    }
    expect(
      pickProtocols("Gleason pattern 4 percentage in prostate needle biopsies", lib)
    ).toHaveLength(2);
  });

  it("prefers the resection protocol unless a procedure is named", () => {
    expect(first("Gleason grade group in a radical prostatectomy")).toBe(
      "Prostate_4.3.0.0.REL_CAPCP"
    );
    expect(first("How is Gleason grade group assigned on prostate needle biopsies?")).toBe(
      "Prostate.Needle.Case.Bx_1.1.0.0.REL_CAPCP"
    );
  });

  it("counts what a protocol's do-not-use table names against it", () => {
    const salivary = proto(
      "HN.Salivary.Res_1.0.0.0.REL_CAPCP",
      `${EX} Specimens from Patients with Carcinomas of the Major and Minor Salivary Glands`,
      ["Adenoid cystic carcinoma"]
    );
    const oral = proto(
      "HN.Oral_4.3.0.0.REL_CAPCP",
      `${EX} Specimens from Patients with Cancers of the Oral Cavity`,
      ["Squamous cell carcinoma"],
      ["Adenoid cystic carcinoma (consider the salivary gland protocol)"]
    );
    const scored = scoreProtocols("adenoid cystic carcinoma with perineural invasion", [
      ...LIBRARY,
      salivary,
      oral,
    ]);
    const score = (p: CapProtocol) => scored.find((x) => x.p === p)?.s ?? NaN;
    expect(score(salivary)).toBeGreaterThan(0);
    expect(score(oral)).toBeLessThan(0);
  });

  it("returns nothing when no protocol fits", () => {
    expect(pickProtocols("What is the capital of France?", LIBRARY)).toEqual([]);
    expect(pickProtocols("pT3a", [])).toEqual([]);
  });

  it("adds a second protocol only when it scores close to the first, up to max", () => {
    const colon = LIBRARY.find((p) => p.id.startsWith("Colon"))!;
    const lib = [...LIBRARY, { ...colon, id: "twin" }];
    expect(pickProtocols("colorectal margins", lib, 2).map((p) => p.id)).toEqual([
      colon.id,
      "twin",
    ]);
    expect(pickProtocols("colorectal margins", lib, 1)).toHaveLength(1);
    // DCIS, phyllodes and the biomarker template all score far below the invasive protocol.
    expect(pickProtocols("pN1mi in breast cancer", LIBRARY, 2)).toHaveLength(1);
  });
});

describe("splitTnm", () => {
  it("splits run-together categories, one per axis", () => {
    expect(splitTnm("ypT0N0")).toBe("ypT0 N0");
    expect(splitTnm("pT2N1M0")).toBe("pT2 N1 M0");
  });
  it("leaves single categories and words alone", () => {
    expect(splitTnm("pT1a")).toBe("pT1a");
    expect(splitTnm("pTNM staging")).toBe("pTNM staging");
  });
});

describe("tnmCategories", () => {
  it("spells each category the way the protocols print it", () => {
    expect(tnmCategories("What does ypT0N0 mean?")).toEqual(["pt0", "pn0"]);
    expect(tnmCategories("T3a renal cell carcinoma")).toEqual(["pt3a"]);
    expect(tnmCategories("Is pN1mi node positive?")).toEqual(["pn1mi"]);
  });

  it("reads no category into marker or gene names", () => {
    expect(tnmCategories("CD10 and TP53 in renal cell carcinoma")).toEqual([]);
  });

  it("lets an excerpt find a category the question runs together", () => {
    const q = "What does ypT0N0 mean?";
    const text = `${"Filler about the specimen and its handling. ".repeat(20)}pT0: no evidence of primary tumor. ${"More filler about margins and sampling. ".repeat(20)}`;
    expect(relevantExcerpt(text, q, 200)).not.toContain("pT0:");
    expect(relevantExcerpt(text, `${q} ${tnmCategories(q).join(" ")}`, 200)).toContain("pT0:");
  });
});

const P = (
  position: number,
  heading: string,
  body: string,
  topic: string | null = null
): CapPassage => ({ position, heading, kind: "element", topic, body });

const KIDNEY: CapPassage[] = [
  P(1, "Scope: use this protocol for", "Resection of renal cell carcinoma"),
  P(
    2,
    "Case summary outline",
    "Case summary data elements (KIDNEY)\nProcedure\nTumor Focality\nHistologic Grade\npT Category\npN Category"
  ),
  P(3, "Case summary > Procedure", "Partial nephrectomy\nRadical nephrectomy"),
  P(4, "Case summary > Tumor Focality", "Unifocal\nMultiple tumors"),
  P(5, "Case summary > Histologic Grade (WHO/ISUP)", "G1\nG2\nG3\nG4"),
  P(
    6,
    "pTNM CLASSIFICATION (AJCC 8th Edition) > pT Category",
    "pT1a: small tumor limited to the kidney\npT3a: tumor into the renal vein or perirenal fat",
    "staging"
  ),
  P(
    7,
    "pTNM CLASSIFICATION (AJCC 8th Edition) > pN Category",
    "pN0: no nodal metastasis\npN1: nodal metastasis",
    "staging"
  ),
  P(8, "Explanatory notes > Grade", "Grade 4 is assigned for rhabdoid or sarcomatoid features."),
  P(9, "Explanatory notes > References", "1. A reference."),
];
const headingOf = (q: string) => rankPassages(q, KIDNEY)[0]?.heading;

describe("rankPassages", () => {
  it("puts the element a TNM category belongs to first", () => {
    expect(headingOf("What is pT3a in renal cell carcinoma?")).toMatch(/pT Category/);
    expect(headingOf("When is a kidney cancer pN1?")).toMatch(/pN Category/);
    expect(headingOf("ypT0N0 kidney")).toMatch(/pT Category|pN Category/);
  });

  it("finds a report element by its CAP word", () => {
    expect(headingOf("Is multifocality reported in kidney tumors?")).toMatch(/Tumor Focality/);
    expect(headingOf("How is WHO/ISUP grade assigned in kidney tumors?")).toMatch(/Grade/);
  });

  it("brings the case summary outline only for questions about report elements", () => {
    const outline = (q: string) =>
      rankPassages(q, KIDNEY).some((p) => p.heading === "Case summary outline");
    expect(outline("What are the required elements for a kidney resection report?")).toBe(true);
    expect(outline("What is pT3a in a kidney?")).toBe(false);
  });

  it("brings the note that defines a prefix the question uses", () => {
    const yNote = P(
      10,
      "Explanatory notes > TNM Descriptors",
      "The “y” prefix marks staging done after treatment."
    );
    const rNote = P(
      11,
      "Explanatory notes > TNM Descriptors",
      "The “r” prefix marks a recurrence."
    );
    const notes = [...KIDNEY, yNote, rNote];
    const ranked = (q: string) => rankPassages(q, notes).map((p) => p.position);
    expect(ranked("What does ypT0N0 mean in a kidney?")).toContain(10);
    expect(ranked("What does ypT0N0 mean in a kidney?")).not.toContain(11);
    expect(ranked("What does pT0 mean in a kidney?")).not.toContain(10);
    // "RTx" is radiotherapy, not an r-prefixed category.
    expect(ranked("Kidney pT3a after RTx")).not.toContain(11);
  });
});

describe("capHitBody", () => {
  const size = (p: CapPassage) => p.heading.length + p.body.length + 4;

  it("keeps the protocol's own order and leads each passage with its heading", () => {
    const body = capHitBody([KIDNEY[6], KIDNEY[5]]);
    expect(body.indexOf("pT Category")).toBeLessThan(body.indexOf("pN Category"));
    expect(body.startsWith("pTNM CLASSIFICATION (AJCC 8th Edition) > pT Category:\n")).toBe(true);
  });

  it("stops at the size limit", () => {
    const body = capHitBody([KIDNEY[5], KIDNEY[6]], KIDNEY, size(KIDNEY[5]) + 10);
    expect(body).toContain("pT Category");
    expect(body).not.toContain("pN Category");
  });

  it("fills a thin hit with the protocol's elements, never its scope, outline or references", () => {
    const body = capHitBody([KIDNEY[5]], KIDNEY);
    expect(body).toContain("Tumor Focality");
    expect(body).toContain("pN Category");
    expect(body).not.toMatch(/Scope:|Case summary outline|References/);
  });
});

describe("shortCapTitle", () => {
  it("drops CAP's boilerplate opening", () => {
    expect(
      shortCapTitle(
        "Protocol for the Examination of Resection Specimens from Patients with Renal Cell Carcinoma (v4.3.0.0, June 2026)"
      )
    ).toBe("Renal Cell Carcinoma (v4.3.0.0, June 2026)");
    expect(shortCapTitle("Head and Neck Biomarker Reporting Template (v2.3.0.0, April 2026)")).toBe(
      "Head and Neck Biomarker Reporting Template (v2.3.0.0, April 2026)"
    );
  });
});
