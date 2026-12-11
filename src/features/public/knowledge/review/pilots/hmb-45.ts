import type { Pilot } from "./types";
import { article } from "./sources";

/** HMB-45 (/m/hmb-45): a drafted marker review, not yet reviewed. */
export const HMB45: Pilot = {
  slug: "hmb-45",
  gene: "PMEL",
  markdown: `## Overview
HMB-45 (human melanoma black 45) is a monoclonal antibody raised against a melanoma extract. It recognises gp100, a glycoprotein of immature melanosomes encoded by *PMEL* (also called PMEL17 or SILV) on 12q13. Staining is cytoplasmic and granular. The antigen is present in melanocytes that are actively forming melanosomes: fetal melanocytes, junctional naevus cells and most melanoma cells, but not resting adult melanocytes or intradermal naevus cells.{3518473} PEComas and a few other tumours with melanocytic differentiation also express it. HMB-45 is more specific than S100 but less sensitive, and it is often negative in spindle cell and desmoplastic melanoma (see S100 and Melan-A).

## Normal tissue
Resting melanocytes in adult skin are negative, while fetal and neonatal melanocytes are positive.{3518473} Junctional melanocytes stain when activated, for example in naevi, in sun-exposed or inflamed skin and over a melanoma. Keratinocytes, Schwann cells, smooth muscle and fibroblasts are negative.

> The junctional component of a compound naevus or of a melanoma serves as the internal positive control. A dermal component that is negative while the junctional cells stain is a true negative result.

## Diagnostic use
### Melanoma
- In the original study, HMB-45 stained 60 of 62 melanomas and none of 168 carcinomas, lymphomas and sarcomas.{3518473} Sensitivity is lower in later series, in metastases and in spindle cell tumours, so it is used in a panel with SOX10, S100 and Melan-A.
- Among 14 HMB-45-negative melanomas without desmoplasia, MITF and Melan-A were each positive in 9 and tyrosinase in 6.{11756773}

### Staining pattern in naevus and melanoma
In common acquired and congenital naevi, the upper dermal component stained less than the junctional component, and the deepest cells were negative. Twelve naevoid melanomas showed strong staining in the dermal component, even without a junctional component.{8835170} Loss of staining with depth (a maturation pattern) supports a naevus, and diffuse or patchy staining of deep dermal cells supports melanoma. The pattern is read with the Ki-67 index and the morphology. In desmoplastic naevi, HMB-45 stained the superficial part in 11 of 16 lesions and decreased with depth in 8 of 11.{10403301}

### Desmoplastic and spindle cell melanoma
The spindle cell component of desmoplastic melanoma was HMB-45 positive in only 3 of 42 cases.{15618925} In 8 HMB-45-negative desmoplastic melanomas, MITF, tyrosinase and Melan-A were also negative.{11756773} A negative HMB-45 result does not argue against desmoplastic melanoma; SOX10 and S100 are the markers to use.

### PEComa family
- Lymphangioleiomyomatosis was positive for HMB-45, desmin and muscle-specific actin in 5 of 5 cases. Angiomyolipoma was HMB-45 positive in 18 of 20, desmin positive in 17 of 20 and actin positive in 20 of 20. Leiomyomas and other smooth muscle tumours used as controls were all HMB-45 negative.{8344654}
- In 26 PEComas of soft tissue and the gynaecological tract, HMB-45 was positive in 22 of 24, Melan-A in 13 of 18, SMA in 20 of 25, desmin in 8 of 22, S100 in 8 of 24, TFE3 in 5 of 17 and pankeratin in 3 of 23.{16327428}
- HMB-45 is the most sensitive melanocytic marker in this group. Expression is usually stronger in epithelioid cells than in spindle cells, and it can be focal, so a small biopsy may be negative. Co-expression with SMA or desmin distinguishes PEComa from melanoma.

### Clear cell sarcoma
HMB-45 was positive, often variably or focally, in 32 of 33 clear cell sarcomas of soft tissue, and S100 in 33 of 33. *EWSR1::ATF1* or *EWSR1::CREB1* fusion was found in every case.{18300804} Fusion testing separates clear cell sarcoma from melanoma.

### Melanotic schwannian tumour
In 40 tumours formerly called melanotic schwannoma, HMB-45 and tyrosinase were positive in 25 of 25, Melan-A in 23 of 25 and S100 in 21 of 25, while GFAP was negative in 24 of 24. PRKAR1A expression was lost in 7 of 20, and metastases developed in 11 of 26 patients with follow-up.{24145644} Conventional schwannoma is HMB-45 negative.

### MiT family translocation renal cell carcinoma
*TFE3*-rearranged and *TFEB*-rearranged renal cell carcinomas express less cytokeratin and EMA than other renal carcinomas and often express cathepsin K and melanocytic markers such as HMB-45 and Melan-A.{34704642} *TFEB*-rearranged tumours often show a biphasic pattern of large and small epithelioid cells around nodules of basement membrane material. Staining is often focal, and the diagnosis is confirmed by TFE3 or TFEB immunohistochemistry and break-apart FISH.

## Negative or weak staining
| Diagnosis | HMB-45 | Other markers |
|---|---|---|
| **Melanocytic** | | |
| Desmoplastic melanoma, spindle cell component | Positive in 3 of 42{15618925} | SOX10, S100 |
| HMB-45-negative melanoma, non-desmoplastic | Negative by selection | Melan-A and MITF (9 of 14 each){11756773} |
| Ordinary naevus, deep dermal component | Negative{8835170} | Melan-A, SOX10 |
| **Mesenchymal** | | |
| Leiomyoma and other smooth muscle tumours | Negative{8344654} | SMA, desmin, h-caldesmon |
| Conventional schwannoma | Negative | S100, SOX10 |
| **Renal** | | |
| Clear cell renal cell carcinoma | Negative | PAX8, CA9 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Spitz naevi and cellular blue naevi had HMB-45-positive dermal cells without a junctional component.{8835170} Hypopigmented blue naevi stained homogeneously.{10403301} Deep dermal staining in these lesions does not indicate melanoma, and the maturation pattern applies only to ordinary naevi.
- Strong staining of deep dermal cells in a lesion that resembles an ordinary naevus raises the possibility of naevoid melanoma.{8835170}
- A negative result does not exclude melanoma, particularly desmoplastic or spindle cell melanoma and metastases.{15618925}{11756773}
- Melanin and melanophages can mimic brown chromogen in pigmented lesions. A red chromogen or melanin bleaching makes weak staining easier to read.
- An HMB-45-positive tumour in the kidney, uterus, lung or retroperitoneum without a history of melanoma should prompt muscle markers, TFE3 and cathepsin K for PEComa or translocation renal cell carcinoma.{16327428}{34704642}

## Synonyms
[[x-names]]
`,
  sources: {
    "3518473": article({
      pmid: "3518473",
      title: "Monoclonal antibodies specific for melanocytic tumors distinguish subpopulations of melanocytes",
      journal: "Am J Pathol",
      year: 1986,
      doi: null,
    }),
    "11756773": article({
      pmid: "11756773",
      title: "Immunoprofile of MITF, tyrosinase, melan-A, and MAGE-1 in HMB45-negative melanomas",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200201000-00010",
    }),
    "8835170": article({
      pmid: "8835170",
      title: "Nevoid malignant melanoma: morphologic patterns and immunohistochemical reactivity",
      journal: "J Cutan Pathol",
      year: 1995,
      doi: "10.1111/j.1600-0560.1995.tb01146.x",
    }),
    "10403301": article({
      pmid: "10403301",
      title: "Desmoplastic (sclerotic) nevus: an underrecognized entity that resembles dermatofibroma and desmoplastic melanoma",
      journal: "Am J Surg Pathol",
      year: 1999,
      doi: "10.1097/00000478-199907000-00006",
    }),
    "15618925": article({
      pmid: "15618925",
      title: "Expression of Melan-A and Ki-67 in desmoplastic melanoma and desmoplastic nevi",
      journal: "Am J Dermatopathol",
      year: 2004,
      doi: "10.1097/00000372-200412000-00002",
    }),
    "8344654": article({
      pmid: "8344654",
      title:
        "Lymphangiomyomatosis and angiomyolipoma: closely related entities characterized by hamartomatous proliferation of HMB-45-positive smooth muscle",
      journal: "Histopathology",
      year: 1993,
      doi: "10.1111/j.1365-2559.1993.tb00158.x",
    }),
    "16327428": article({
      pmid: "16327428",
      title:
        "Perivascular epithelioid cell neoplasms of soft tissue and gynecologic origin: a clinicopathologic study of 26 cases and review of the literature",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000173232.22117.37",
    }),
    "18300804": article({
      pmid: "18300804",
      title: "Clear cell sarcoma of soft tissue: a clinicopathologic, immunohistochemical, and molecular analysis of 33 cases",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31814b18fb",
    }),
    "24145644": article({
      pmid: "24145644",
      title:
        'Malignant melanotic schwannian tumor: a clinicopathologic, immunohistochemical, and gene expression profiling study of 40 cases, with a proposal for the reclassification of "melanotic schwannoma"',
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0b013e3182a0a150",
    }),
    "34704642": article({
      pmid: "34704642",
      title: "Translocation carcinomas of the kidney",
      journal: "Genes Chromosomes Cancer",
      year: 2022,
      doi: "10.1002/gcc.23007",
    }),
  },
};
