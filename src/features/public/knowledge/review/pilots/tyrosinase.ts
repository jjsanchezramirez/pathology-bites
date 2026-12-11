import type { Pilot } from "./types";
import { article } from "./sources";

/** Tyrosinase (/m/tyrosinase): a drafted marker review, not yet reviewed. */
export const TYROSINASE: Pilot = {
  slug: "tyrosinase",
  gene: "TYR",
  markdown: `## Overview
Tyrosinase is a copper-containing enzyme of the melanosome membrane encoded by *TYR* on 11q14.3. It catalyses the first and rate-limiting steps of melanin synthesis, the hydroxylation of tyrosine to DOPA and the oxidation of DOPA to dopaquinone. Germline loss-of-function mutations cause oculocutaneous albinism type 1. The diagnostic antibody T311 was raised against recombinant human tyrosinase and stains melanotic and amelanotic melanomas.{7667256} Staining is granular and cytoplasmic. Tyrosinase belongs to the melanocyte differentiation antigens with gp100 (see HMB-45) and Melan-A, and shares their weakness: it is often lost in desmoplastic and spindle cell melanoma. It is now used mainly in panels and in antibody cocktails, with SOX10 and S100 as the more sensitive markers.

## Normal tissue
Basal melanocytes of the epidermis stain, while other normal tissues tested with T311 were negative.{7667256} Hair bulb melanocytes and pigmented cells of the eye are also positive. In a panel of normal and neoplastic tissues, staining was limited to cells with melanocytic differentiation.{10782467} Keratinocytes, Schwann cells, fibroblasts and lymphocytes are negative.

> Basal melanocytes of the overlying or adjacent epidermis are the internal positive control. In a lymph node or visceral biopsy without skin, an external control is needed.

## Diagnostic use
### Melanoma: sensitivity compared with HMB-45 and Melan-A
- In 72 amelanotic metastases of cutaneous melanoma, sensitivity was 0.86 for tyrosinase, 0.86 for Melan-A (A103) and 0.85 for HMB-45. Tyrosinase and HMB-45 had a specificity of 1.00 against 59 poorly differentiated carcinomas, 73 sarcomas, lymphomas, myelomas and Leydig cell tumours, while A103 stained adrenocortical carcinomas and Leydig cell tumours.{9720502}
- In 130 melanoma lesions from 80 patients, S100 was the most sensitive marker in primary tumours and in locoregional, nodal and visceral metastases. Tyrosinase scored significantly higher than HMB-45 in primary melanomas, and no other differences between gp100, Melan-A and tyrosinase were significant.{11169510}
- Within a tumour, tyrosinase expression is usually homogeneous, in contrast to the patchy distribution of gp100.{7667256}

### Metastatic melanoma
- Eighty-four percent of metastatic melanomas stained with T311, most of them homogeneously.{10782467}
- In a larger series of 344 melanoma specimens, tyrosinase was positive in 71% overall and in 63% of 243 metastases, compared with 83% and 77% for Melan-A. Staining of at least half of the tumour cells was seen in 48% of metastases with tyrosinase and 58% with Melan-A.{16148409}
- A negative result in a metastasis does not exclude melanoma, and tyrosinase is read with SOX10, S100 and Melan-A.

### Desmoplastic and spindle cell melanoma
- T311 stained primary melanomas of desmoplastic or spindle cell type poorly.{10782467}
- In 20 desmoplastic melanomas, S100 was positive in all, tyrosinase in 11, MITF in 7 and HMB-45 in 6.{11176068}
- In another series all 8 desmoplastic melanomas were negative for tyrosinase, Melan-A, HMB-45 and MITF. Among 14 HMB-45-negative melanomas without desmoplasia, tyrosinase was positive in 6, compared with 9 each for Melan-A and MITF.{11756773}
- SOX10 and S100 are the markers of choice for desmoplastic melanoma (see S100).

### PEComa and angiomyolipoma
Tyrosinase has little value in this group. In 29 renal angiomyolipomas, it was positive in 4 (sensitivity 14%), compared with HMB-45 in 24, Melan-A in 25 and MITF in 22. None of 23 renal cell carcinomas and sarcomas stained.{11145253} In the original T311 study, one of three angiomyolipomas was focally positive.{10782467} HMB-45, Melan-A and cathepsin K are preferred (see HMB-45 and cathepsin K).

### Clear cell sarcoma
Clear cell sarcoma has a melanocytic phenotype, and HMB-45, Melan-A and S100 are the markers reported in most series (see HMB-45). Published data on tyrosinase in clear cell sarcoma are limited. *EWSR1* fusion testing separates clear cell sarcoma from melanoma.

### Malignant melanotic nerve sheath tumour
In 40 tumours formerly called melanotic schwannoma, tyrosinase and HMB-45 were each positive in 25 of 25 tested, Melan-A in 23 of 25 and S100 in 21 of 25. Metastases occurred in 11 of 26 patients with follow-up.{24145644} Loss of PRKAR1A expression, seen in 7 of 20, links some tumours to Carney complex.{24145644} Because the melanocytic markers are shared, separation from melanoma rests on site, morphology and clinical history.

### Other pigmented tumours
Dendritic melanocytes colonise some non-melanocytic tumours, such as pigmented basal cell carcinoma and pigmented dermatofibrosarcoma protuberans. These melanocytes stain for tyrosinase, while the tumour cells are negative.

## Negative or weak staining
| Diagnosis | Tyrosinase | Other markers |
|---|---|---|
| **Melanocytic** | | |
| Desmoplastic melanoma | Positive in 11 of 20{11176068}; negative in 8 of 8 in another series{11756773} | SOX10, S100 |
| HMB-45-negative melanoma, non-desmoplastic | Positive in 6 of 14{11756773} | Melan-A, MITF |
| Metastatic melanoma | Negative in 37% of 243{16148409} | SOX10, S100, Melan-A |
| **Mesenchymal** | | |
| Angiomyolipoma | Positive in 4 of 29{11145253} | HMB-45, Melan-A, cathepsin K |
| Schwannoma | Positive in 1 of 16{11756773} | S100, SOX10 |
| **Steroid-producing tumours** | | |
| Adrenocortical carcinoma, Leydig cell tumour | Negative{9720502} | SF-1, inhibin, Melan-A (A103) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Melanophages contain melanin that mimics brown chromogen, and the dermis under a pigmented lesion can look positive. A red chromogen or melanin bleaching makes true cytoplasmic staining easier to read.
- Tyrosinase does not separate a naevus from melanoma. All 15 nodal naevi tested were homogeneously positive for tyrosinase, Melan-A and S100, and Ki-67 and HMB-45 were the useful markers for that distinction.{12360050}
- Entrapped benign melanocytes, such as junctional melanocytes at a re-excision margin, naevus remnants and capsular naevus cells in a lymph node, stain like melanoma cells. Only the cells under question are counted.
- In naevi, junctional cells stain strongly and reactivity decreases towards the deep dermis.{10782467} The gradient is read with morphology and is not proof of maturation on its own.
- A negative stain is common in desmoplastic and spindle cell melanoma and in metastases.{11176068}{16148409}
- Colonising melanocytes in pigmented carcinomas and sarcomas are positive. A small biopsy from such a tumour can be mistaken for a melanocytic lesion if only the dendritic cells are counted.

## Synonyms
[[x-names]]
`,
  sources: {
    "7667256": article({
      pmid: "7667256",
      title: "Immunophenotyping of melanomas for tyrosinase: implications for vaccine development",
      journal: "Proc Natl Acad Sci U S A",
      year: 1995,
      doi: "10.1073/pnas.92.18.8125",
    }),
    "10782467": article({
      pmid: "10782467",
      title: "T311: an anti-tyrosinase monoclonal antibody for the detection of melanocytic lesions in paraffin embedded tissues",
      journal: "Pathol Res Pract",
      year: 2000,
      doi: "10.1016/S0344-0338(00)80072-2",
    }),
    "9720502": article({
      pmid: "9720502",
      title: "Tyrosinase, melan-A, and KBA62 as markers for the immunohistochemical identification of metastatic amelanotic melanomas on paraffin sections",
      journal: "Mod Pathol",
      year: 1998,
      doi: null,
    }),
    "11169510": article({
      pmid: "11169510",
      title:
        "Expression of gp100, MART-1, tyrosinase, and S100 in paraffin-embedded primary melanomas and locoregional, lymph node, and visceral metastases: implications for diagnosis and immunotherapy. A study conducted by the EORTC Melanoma Cooperative Group",
      journal: "J Pathol",
      year: 2001,
      doi: "10.1002/1096-9896(2000)9999:9999<::AID-PATH729>3.0.CO;2-D",
    }),
    "16148409": article({
      pmid: "16148409",
      title: "Differential expression of MART-1, tyrosinase, and SM5-1 in primary and metastatic melanoma",
      journal: "Am J Dermatopathol",
      year: 2005,
      doi: "10.1097/01.dad.0000180076.17932.ee",
    }),
    "11176068": article({
      pmid: "11176068",
      title:
        "Analysis of microphthalmia transcription factor expression in normal tissues and tumors, and comparison of its expression with S-100 protein, gp100, and tyrosinase in desmoplastic malignant melanoma",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200102000-00007",
    }),
    "11756773": article({
      pmid: "11756773",
      title: "Immunoprofile of MITF, tyrosinase, melan-A, and MAGE-1 in HMB45-negative melanomas",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200201000-00010",
    }),
    "11145253": article({
      pmid: "11145253",
      title:
        "Immunohistochemical study of microphthalmia transcription factor and tyrosinase in angiomyolipoma of the kidney, renal cell carcinoma, and renal and retroperitoneal sarcomas: comparative evaluation with traditional diagnostic markers",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200101000-00007",
    }),
    "24145644": article({
      pmid: "24145644",
      title:
        "Malignant melanotic schwannian tumor: a clinicopathologic, immunohistochemical, and gene expression profiling study of 40 cases, with a proposal for the reclassification of \"melanotic schwannoma\"",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0b013e3182a0a150",
    }),
    "12360050": article({
      pmid: "12360050",
      title: "Expression of melanocyte differentiation antigens and ki-67 in nodal nevi and comparison of ki-67 expression with metastatic melanoma",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200210000-00012",
    }),
  },
};
