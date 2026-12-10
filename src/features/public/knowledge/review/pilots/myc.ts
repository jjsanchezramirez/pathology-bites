import type { Pilot } from "./types";
import { article, WHO_HAEM5, whoChapter } from "./sources";

/** MYC (/g/MYC): a drafted gene review, not yet reviewed. */
export const MYC: Pilot = {
  slug: "MYC",
  markdown: `## Overview
*MYC* sits on chromosome 8q24.21 and encodes a transcription factor that drives cell growth and division. Normal cells switch it on only briefly; a tumour that keeps it on all the time grows fast. Burkitt lymphoma, the model MYC-driven tumour, has a Ki-67 index above 95%.{WHO-BL}

Pathologists meet it in three forms: a rearrangement that puts *MYC* next to a strong promoter (Burkitt lymphoma and other aggressive B-cell lymphomas), high-level amplification (angiosarcoma after radiation), and protein overexpression seen on immunohistochemistry.

## Alterations
### Rearrangement
| Setting | What is found | Why it matters |
|---|---|---|
| Burkitt lymphoma | *IGH* partner, t(8;14), in about 80%; *IGL* t(8;22) or *IGK* t(2;8) in the rest{WHO-BL} | Present in nearly every case, but not enough on its own for the diagnosis |
| DLBCL / high-grade B-cell lymphoma with *MYC* and *BCL2* rearrangements | *IG* or non-*IG* partner, together with a *BCL2* rearrangement{WHO-DH} | A separate WHO entity with an aggressive course |
| Large B-cell lymphoma with *MYC* and *BCL6* only | Rearrangements of both genes | WHO 5th edition files these by morphology, as DLBCL or high-grade B-cell lymphoma, NOS{35732829} |
| DLBCL, NOS | A *MYC* translocation in about 1 in 10{22851565} | Worse outcome, mainly when *BCL2* is also involved |

### Amplification
High-level *MYC* amplification marks angiosarcoma that follows radiation or chronic lymphoedema; it is not found in primary angiosarcoma.{20008140} Atypical vascular lesions after breast radiotherapy lack it, so *MYC* FISH, or MYC immunohistochemistry as a stand-in, helps separate the two.{21909081}

### Protein overexpression
MYC immunohistochemistry stains nuclei. In Burkitt lymphoma more than 80% of the tumour cells are usually positive.{WHO-BL} In DLBCL, MYC protein is far more common than a *MYC* translocation (29% against 11% in one cohort), and it predicted a worse outcome with R-CHOP only when BCL2 protein was also present.{22851565} Tumours with both proteins are called double expressors; this is a prognostic note, not a WHO entity.

## Testing
- WHO advises testing every aggressive B-cell lymphoma for *MYC* and *BCL2* (and *BCL6*) rearrangements, because morphology cannot predict which ones have them.{WHO-DH}
- A break-apart probe finds a rearrangement whatever the partner, but it can miss small insertions next to *MYC* and breakpoints far from the gene. An *IGH*::*MYC* dual-fusion probe catches some of these, so many laboratories run both.{31160360}
- In *IGK* and *IGL* translocations the 8q24 breakpoint is usually downstream of *MYC*, sometimes up to 2 Mb away, and some *IG*::*MYC* translocations escape routine methods.{WHO-BL}

## Pitfalls
- A *MYC* rearrangement does not make a lymphoma Burkitt. The diagnosis also needs the morphology and the phenotype: CD10 positive, BCL2 absent or weak, Ki-67 above 95%, and no *BCL2* or *BCL6* rearrangement in an adult.{WHO-BL}
- MYC protein on immunohistochemistry does not replace FISH: most MYC-positive DLBCLs have no rearrangement.{22851565}
- *MYCN* and *MYCL* are related but separate genes. *MYCN* amplification in neuroblastoma is not a *MYC* result.

## Markers on this site
Every test and alteration in the knowledge base that names *MYC*, with the number of diagnoses each one has a verified result for.

[[x-markers]]
`,
  sources: {
    "WHO-BL": whoChapter(
      "WHO-BL",
      "Burkitt lymphoma",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/160"
    ),
    "WHO-DH": whoChapter(
      "WHO-DH",
      "Diffuse large B-cell lymphoma / high-grade B-cell lymphoma with MYC and BCL2 rearrangements",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/161"
    ),
    "35732829": WHO_HAEM5,
    "22851565": article({
      pmid: "22851565",
      title:
        "Concurrent expression of MYC and BCL2 in diffuse large B-cell lymphoma treated with rituximab plus cyclophosphamide, doxorubicin, vincristine, and prednisone",
      journal: "J Clin Oncol",
      year: 2012,
      doi: "10.1200/JCO.2011.41.0985",
    }),
    "20008140": article({
      pmid: "20008140",
      title: "MYC high level gene amplification is a distinctive feature of angiosarcomas after irradiation or chronic lymphedema",
      journal: "Am J Pathol",
      year: 2010,
      doi: "10.2353/ajpath.2010.090637",
    }),
    "21909081": article({
      pmid: "21909081",
      title:
        "Postradiation cutaneous angiosarcoma after treatment of breast carcinoma is characterized by MYC amplification in contrast to atypical vascular lesions after radiotherapy and control cases",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2011.134",
    }),
    "31160360": article({
      pmid: "31160360",
      title:
        "Elucidating a false-negative MYC break-apart fluorescence in situ hybridization probe study by next-generation sequencing in a patient with high-grade B-cell lymphoma with IGH/MYC and IGH/BCL2 rearrangements",
      journal: "Cold Spring Harb Mol Case Stud",
      year: 2019,
      doi: "10.1101/mcs.a004077",
    }),
  },
};
