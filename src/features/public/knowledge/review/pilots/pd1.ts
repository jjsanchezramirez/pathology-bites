import type { Pilot } from "./types";
import { article } from "./sources";

/** PD-1 (/m/pd1): a drafted marker review, not yet reviewed. */
export const PD1: Pilot = {
  slug: "pd1",
  gene: "PDCD1",
  markdown: `## Overview
PD-1 (programmed cell death 1, CD279) is an inhibitory receptor of the CD28 family, encoded by *PDCD1* on 2q37.3. The gene was first isolated from murine T-cell lines undergoing activation-induced cell death.{1396582} Its ligands are PD-L1 and PD-L2, and their binding dampens T-cell receptor signalling. In tissue sections PD-1 is a marker of T follicular helper (TFH) cells, which makes it the most sensitive single stain for TFH lymphomas and for the T-cell rosettes of nodular lymphocyte-predominant Hodgkin lymphoma. Outside lymphoma diagnosis it is the receptor blocked by anti-PD-1 immunotherapy, and it is expressed by activated and exhausted T cells in tumours and chronic infection. Staining is membranous and cytoplasmic.

## Normal tissue
In reactive lymph nodes and tonsil, PD-1 marks the T cells associated with germinal centres.{16819321}{17640856} These are strongly positive CD4-positive cells, most numerous in the light zone, with fewer in the mantle and interfollicular areas. Activated T cells outside follicles show weaker staining. B cells, follicular dendritic cells, histiocytes and epithelium are negative.

> Germinal centre T cells of a reactive follicle in tonsil or lymph node are the internal positive control. Strong staining of these cells is the reference intensity against which a suspected TFH population is compared.

## Diagnostic use
### Nodal TFH cell lymphomas
The WHO 5th edition groups three entities as nodal T follicular helper cell lymphoma: angioimmunoblastic type, follicular type and NOS. The ICC 2022 names them follicular helper T-cell lymphoma, angioimmunoblastic type (angioimmunoblastic T-cell lymphoma), follicular type and NOS (ICC names not checked against the ICC text).
- The neoplastic cells are CD4-positive T cells that express TFH markers: PD-1, ICOS, CXCL13, BCL6 and CD10. The WHO 5th edition requires at least two TFH markers for the follicular type and for the NOS type, and lists at least two, including strong PD-1, among the criteria for the angioimmunoblastic type.
- In the first description, the neoplastic T cells of all 23 angioimmunoblastic lymphomas studied were PD-1 positive, while other T-cell and B-cell lymphomas and classic Hodgkin lymphoma were negative.{16819321} In a larger screen, 40 of 42 angioimmunoblastic cases (95%) expressed PD-1 or SAP, but PD-1 was also found in a minority of other peripheral T-cell lymphomas.{17640856}
- Markers differ in sensitivity and specificity. In 22 angioimmunoblastic and 29 PTCL NOS cases stained with five TFH markers, all angioimmunoblastic cases expressed two or more. Positive percent agreement with the TFH phenotype was 97% for PD-1, 94% for ICOS, 44% for CD10 and CXCL13 and 29% for BCL6, while negative percent agreement was 100% for CD10, BCL6 and CXCL13, 82% for ICOS and 71% for PD-1. The panel moved 41% of the PTCL NOS cases into the TFH category.{31283630}
- PD-1 helps most in partial nodal involvement. In 10 angioimmunoblastic lymphomas with hyperplastic germinal centres, all showed strong PD-1 staining of perifollicular cells and of tumour cells around small vessels, whereas CD10 stained only 5% to 10% of the neoplastic cells.{19329936}
- CD10 and CXCL13 add specificity (see CD10), and CD21 shows the expanded follicular dendritic cell meshworks of the angioimmunoblastic type (see CD21).

### Nodular lymphocyte-predominant Hodgkin lymphoma and T-cell/histiocyte-rich large B-cell lymphoma
In nodular lymphocyte-predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022, name not checked against the ICC text), PD-1-positive T cells form rosettes around the neoplastic LP cells. Rosettes were present in all 14 cases in one study.{16819321} In a series of 152 Hodgkin and related lymphomas, PD-1 was an excellent marker of these rosettes, but a subset of lymphocyte-rich classic Hodgkin lymphomas also had them. T-cell/histiocyte-rich large B-cell lymphoma (same name in both classifications) lacked follicular T-cell rosettes, while most borderline cases between the two entities had them.{18594468} PD-1 is more sensitive than CD57 for this purpose (see CD57).

### Primary cutaneous CD4-positive small or medium T-cell lymphoproliferative disorder
This lesion (WHO 5th edition name; primary cutaneous CD4-positive small/medium T-cell lymphoproliferative disorder in ICC 2022, not checked against the ICC text) has a TFH phenotype. In 26 cases of this disorder or cutaneous pseudo-T-cell lymphoma, the medium to large atypical T cells expressed PD-1, BCL6 and CXCL13 in every case but not CD10. PD-1 was found in 2 of 21 mycosis fungoides, 2 of 16 cutaneous peripheral T-cell lymphomas NOS, none of 4 aggressive epidermotropic CD8-positive lymphomas and none of 11 primary cutaneous CD30-positive lymphoproliferative disorders.{21989349} Strong PD-1 expression by the atypical cells is an essential criterion in the WHO 5th edition.

### Mycosis fungoides and Sézary syndrome
PD-1 expression by more than 50% of neoplastic T cells was seen in 24 of 27 skin biopsies of Sézary syndrome (89%) but in only 8 of 60 of mycosis fungoides (13%), including 1 of 8 erythrodermic cases.{23247480} In erythroderma, PD-1 on more than 50% of infiltrating T cells was found in 23 of 25 Sézary syndrome biopsies (92%) and 4 of 30 inflammatory erythrodermas (13%). In the inflammatory cases the positive cells were mainly CD8-positive T cells, whereas in Sézary syndrome they were the CD4-positive neoplastic cells.{24601935} The WHO 5th edition describes PD-1 as frequent in mycosis fungoides; reported rates depend on the threshold used.

### Tumour-infiltrating lymphocytes and immune checkpoint therapy
PD-1 on tumour-infiltrating T cells marks activated or exhausted cells and is the target of nivolumab, pembrolizumab and related drugs. No PD-1 stain is used to select patients; the companion assays measure the ligand (see PD-L1). In 403 B-cell lymphomas, PD-1-positive infiltrating T cells were numerous in extranodal marginal zone lymphoma and follicular lymphoma and fell in number from grade 1 to grade 3 follicular lymphoma and with transformation. In follicular lymphoma, more than 2.8% PD-1-positive cells was associated with better disease-specific survival. Neoplastic cells were PD-1 positive in 5% of 66 cases of chronic lymphocytic leukaemia/small lymphocytic lymphoma.{20826917}

## Negative or weak staining
| Diagnosis | PD-1 | Other markers |
|---|---|---|
| **Nodal T-cell lymphomas** | | |
| PTCL NOS without TFH phenotype | Negative or weak; positive in a minority{17640856} | CD3, loss of CD5 or CD7 |
| Anaplastic large cell lymphoma | Usually negative | CD30, ALK |
| **Hodgkin and B-cell lymphomas** | | |
| Classic Hodgkin lymphoma | Tumour cells negative{16819321}; rosettes in a subset of lymphocyte-rich cases{18594468} | CD30, CD15, PAX5 (weak) |
| T-cell/histiocyte-rich large B-cell lymphoma | No follicular T-cell rosettes{18594468} | CD20 (scattered large cells) |
| **Cutaneous T-cell lymphomas** | | |
| Mycosis fungoides | More than 50% of cells in 13% of 60{23247480} | CD4, loss of CD7 |
| Primary cutaneous CD30-positive lymphoproliferative disorders | Negative in 11 of 11{21989349} | CD30 |
| Aggressive epidermotropic CD8-positive cytotoxic T-cell lymphoma | Negative in 4 of 4{21989349} | CD8, cytotoxic markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive follicular hyperplasia, progressive transformation of germinal centres and other reactive nodes contain many PD-1-positive germinal centre T cells. Count only cells outside follicles, judge intensity against germinal centre T cells and confirm a TFH lymphoma with additional markers, morphology and T-cell clonality.
- Reactive TFH expansions occur in viral infections, autoimmune disease, drug reactions and around many B-cell lymphomas. PD-1 and ICOS are the most sensitive markers but the least specific.{31283630} Strong staining of perifollicular cells, extrafollicular follicular dendritic cell expansion, aberrant pan-T-cell antigen loss and clonal *TRG* or *TRB* rearrangement favour lymphoma.
- PD-1 is not restricted to TFH lymphomas. A minority of other peripheral T-cell lymphomas express it,{17640856} and weak staining of activated T cells is common.
- PD-1 rosettes are not specific for nodular lymphocyte-predominant Hodgkin lymphoma; they also occur in some lymphocyte-rich classic Hodgkin lymphomas.{18594468}
- In erythrodermic skin, PD-1-positive CD8-positive T cells of inflammatory dermatoses can mimic Sézary syndrome. Compare with CD4 and CD8 and assess CD7 loss.{24601935}
- The cells of the cutaneous CD4-positive small or medium lymphoproliferative disorder share a TFH phenotype with nodal TFH lymphoma. A solitary skin lesion and staging separate them.

## Synonyms
[[x-names]]
`,
  sources: {
    "1396582": article({
      pmid: "1396582",
      title: "Induced expression of PD-1, a novel member of the immunoglobulin gene superfamily, upon programmed cell death",
      journal: "EMBO J",
      year: 1992,
      doi: "10.1002/j.1460-2075.1992.tb05481.x",
    }),
    "16819321": article({
      pmid: "16819321",
      title: "Programmed death-1 (PD-1) is a marker of germinal center-associated T cells and angioimmunoblastic T-cell lymphoma",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000209855.28282.ce",
    }),
    "17640856": article({
      pmid: "17640856",
      title: "Expression of two markers of germinal center T cells (SAP and PD-1) in angioimmunoblastic T-cell lymphoma",
      journal: "Haematologica",
      year: 2007,
      doi: "10.3324/haematol.10864",
    }),
    "31283630": article({
      pmid: "31283630",
      title: "Application of a 5 Marker Panel to the Routine Diagnosis of Peripheral T-Cell Lymphoma With T-Follicular Helper Phenotype",
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001315",
    }),
    "19329936": article({
      pmid: "19329936",
      title:
        "Angioimmunoblastic T-cell lymphoma with hyperplastic germinal centres: a neoplasia with origin in the outer zone of the germinal centre? Clinicopathological and immunohistochemical study of 10 cases with follicular T-cell markers",
      journal: "Mod Pathol",
      year: 2009,
      doi: "10.1038/modpathol.2009.12",
    }),
    "18594468": article({
      pmid: "18594468",
      title: "PD-1, a follicular T-cell marker useful for recognizing nodular lymphocyte-predominant Hodgkin lymphoma",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318165b0d6",
    }),
    "21989349": article({
      pmid: "21989349",
      title:
        "Expression of programmed death-1 in primary cutaneous CD4-positive small/medium-sized pleomorphic T-cell lymphoma, cutaneous pseudo-T-cell lymphoma, and other types of cutaneous T-cell lymphoma",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e318230df87",
    }),
    "23247480": article({
      pmid: "23247480",
      title: "Differential expression of programmed death-1 (PD-1) in Sézary syndrome and mycosis fungoides",
      journal: "Arch Dermatol",
      year: 2012,
      doi: "10.1001/archdermatol.2012.2089",
    }),
    "24601935": article({
      pmid: "24601935",
      title: "Expression of programmed death-1 in skin biopsies of benign inflammatory vs. lymphomatous erythroderma",
      journal: "Br J Dermatol",
      year: 2014,
      doi: "10.1111/bjd.12934",
    }),
    "20826917": article({
      pmid: "20826917",
      title: "Diagnostic and prognostic utility of PD-1 in B cell lymphomas",
      journal: "Dis Markers",
      year: 2010,
      doi: "10.3233/DMA-2010-0725",
    }),
  },
};
