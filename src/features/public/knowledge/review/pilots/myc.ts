import type { Pilot } from "./types";
import { article, WHO_HAEM5, whoChapter } from "./sources";

/** MYC (/g/MYC): a drafted gene review, not yet reviewed. */
export const MYC: Pilot = {
  slug: "MYC",
  markdown: `## Overview
*MYC* on 8q24.21 encodes a transcription factor that regulates cell growth and proliferation. Constitutive expression drives rapid proliferation; Burkitt lymphoma, the prototypic MYC-driven tumour, has a Ki-67 index above 95%.{WHO-BL}

Three types of alteration are relevant in diagnostic pathology: rearrangement placing *MYC* under a strong enhancer (Burkitt lymphoma and other aggressive B-cell lymphomas), high-level amplification (secondary angiosarcoma) and protein overexpression detected by immunohistochemistry.

## Alterations
### Rearrangement
| Diagnosis | Finding | Significance |
|---|---|---|
| Burkitt lymphoma | *IGH* partner, t(8;14), in about 80%; *IGL* t(8;22) or *IGK* t(2;8) in the remainder{WHO-BL} | Present in nearly all cases; not diagnostic on its own |
| DLBCL / high-grade B-cell lymphoma with *MYC* and *BCL2* rearrangements | *IG* or non-*IG* partner, with a *BCL2* rearrangement{WHO-DH} | Separate WHO entity with an aggressive course |
| Large B-cell lymphoma with *MYC* and *BCL6* rearrangements only | Rearrangement of both genes | Classified by morphology in the WHO 5th edition, as DLBCL or high-grade B-cell lymphoma, NOS{35732829} |
| DLBCL, NOS | *MYC* translocation in about 10%{22851565} | Worse outcome, mainly with concurrent *BCL2* involvement |

### Amplification
High-level *MYC* amplification is characteristic of angiosarcoma after radiation or chronic lymphoedema and is absent in primary angiosarcoma.{20008140} Atypical vascular lesions after breast radiotherapy lack it; *MYC* FISH, or MYC immunohistochemistry as a surrogate, separates the two.{21909081}

### Protein overexpression
MYC immunohistochemistry shows nuclear staining. In Burkitt lymphoma more than 80% of tumour cells are usually positive.{WHO-BL} In DLBCL, MYC protein expression is more frequent than *MYC* translocation (29% versus 11% in one cohort) and predicted worse outcome with R-CHOP only with concurrent BCL2 protein expression.{22851565} Co-expression of MYC and BCL2 ("double expressor") is a prognostic finding, not a WHO entity.

## Testing
- WHO recommends testing all aggressive B-cell lymphomas for *MYC* and *BCL2* (and *BCL6*) rearrangements, since morphology does not predict them.{WHO-DH}
- Break-apart probes detect rearrangement regardless of partner but can miss small insertions and distant breakpoints. An *IGH*::*MYC* dual-fusion probe detects some of these, and many laboratories use both.{31160360}
- In *IGK* and *IGL* translocations the 8q24 breakpoint is usually downstream of *MYC*, up to 2 Mb away, and some *IG*::*MYC* translocations are missed by routine methods.{WHO-BL}

## Pitfalls
- A *MYC* rearrangement alone does not establish Burkitt lymphoma. The diagnosis also requires compatible morphology and phenotype: CD10 positive, BCL2 negative or weak, Ki-67 above 95%, and in adults no *BCL2* or *BCL6* rearrangement.{WHO-BL}
- MYC protein expression does not replace FISH; most MYC-positive DLBCLs lack a rearrangement.{22851565}
- *MYCN* and *MYCL* are separate genes. *MYCN* amplification in neuroblastoma is not a *MYC* alteration.

## Tests and alterations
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
