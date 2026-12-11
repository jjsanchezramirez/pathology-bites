import type { Pilot } from "./types";
import { article } from "./sources";

/** CK20 (/m/ck20): a drafted marker review, not yet reviewed. */
export const CK20: Pilot = {
  slug: "ck20",
  gene: "KRT20",
  markdown: `## Overview
Cytokeratin 20 (CK20) is a low molecular weight type I (acidic) keratin encoded by *KRT20* on 17q21. Its normal distribution is narrow: gastric and intestinal epithelium, urothelium and Merkel cells. Carcinomas largely keep the keratin profile of the epithelium they arise from.{1371204} CK20 is used with CK7 to narrow the origin of a metastatic carcinoma, to recognise Merkel cell carcinoma, and to separate urothelial carcinoma in situ from reactive urothelium.

## Normal tissue
Cytoplasmic staining of colonic surface epithelium and upper crypts, small intestinal villous epithelium and gastric foveolar epithelium, with weaker or absent staining at the crypt base. In urothelium, only the superficial umbrella cells stain, in a patchy pattern.{11474293} Merkel cells in the basal epidermis and hair follicles are positive. Expression outside these sites is almost absent.{1371204} Squamous epithelium apart from Merkel cells, breast, lung, endometrium and mesothelium are negative.

> Colonic surface epithelium and urothelial umbrella cells serve as internal positive controls.

## Diagnostic use
### Carcinoma of unknown primary
In the original series of 711 tumours, CK20 stained 89 of 93 colonic adenocarcinomas, mucinous ovarian tumours, urothelial and Merkel cell carcinomas, and often gastric, biliary and pancreatic adenocarcinomas. Most squamous cell carcinomas, adenocarcinomas of the breast, lung and endometrium, non-mucinous ovarian tumours and small cell lung carcinomas were negative.{1371204} In a later survey of 435 tumours, CK20 was positive in 62% of pancreatic, 50% of gastric, 43% of biliary and 29% of urothelial carcinomas, and virtually absent in mesothelioma.{11007036}

In a tissue microarray study of 15,424 tumours, 23% were CK20 positive, and CK20 dominated in gastrointestinal, urothelial and Merkel cell carcinomas. The CK7/CK20 pair was most informative in CK20-positive tumours, where CK7 negativity favoured a colorectal origin and CK7 positivity a urothelial or ovarian mucinous origin.{35390310} The full set of CK7/CK20 combinations is on the CK7 page.

### Colorectal carcinoma
Of 372 primary colorectal carcinomas, 94% expressed CK20: 57% in at least half of tumour cells, 36% in fewer than half, and 6% were negative. Reduced expression was associated with poor differentiation, larger size and mismatch repair deficiency. Staining in lymph node and distant metastases matched the primary.{22237712}

### Microsatellite unstable colorectal carcinoma
In matched pairs, the mean proportion of CK20-positive tumour cells was 84% in microsatellite stable carcinomas and 37% in MSI-high carcinomas. Seven of 22 (32%) MSI-high carcinomas were CK20 negative, compared with 2 of 22 (9%) stable carcinomas.{15166663} The link between CK20 loss and microsatellite instability was also found in gastric adenocarcinoma.{35390310}

### Merkel cell carcinoma
CK20 marks Merkel cell carcinoma with paranuclear dot-like staining. In one series, 33 of 34 Merkel cell carcinomas were positive, 30 of them in a punctate pattern. Among 89 small cell carcinomas of other sites, only one of 37 pulmonary tumours, one of 11 cervical tumours and three of five salivary gland tumours were positive.{9042291} In a second series, TTF-1 stained 82.7% of pulmonary small cell carcinomas and no Merkel cell carcinomas, while CK20 stained all Merkel cell carcinomas and no pulmonary small cell carcinomas.{11175640} The combination of CK20 positivity and TTF-1 negativity favours Merkel cell carcinoma over metastatic small cell lung carcinoma.

### Urothelial carcinoma in situ
In normal and reactive urothelium, CK20 is limited to the umbrella cell layer. In carcinoma in situ, intense CK20 staining extends into the deeper layers and was seen in more than half of the malignant cells in 81% of cases. p53 was strongly positive in 57% of carcinoma in situ, and CD44 was negative in the neoplastic cells, while reactive urothelium often overexpressed CD44. At least one of CK20 and p53 was abnormal in every case of carcinoma in situ.{11474293}

## Negative or weak staining
| Diagnosis | CK20 | Other markers |
|---|---|---|
| **Adenocarcinoma and carcinoma** | | |
| Breast, lung and endometrial adenocarcinoma | Usually negative{1371204} | GATA3, TTF-1, PAX8 |
| Non-mucinous ovarian carcinoma | Usually negative{1371204} | PAX8, WT1 |
| Mesothelioma | Virtually absent{11007036} | Calretinin, WT1, D2-40 |
| Prostatic, renal cell, hepatocellular and adrenal cortical carcinoma | Negative{11007036} | NKX3.1, PAX8, HepPar-1, SF-1 |
| Most squamous cell carcinomas | Negative{1371204} | p40, CK5/6 |
| **Colorectal** | | |
| MSI-high colorectal carcinoma | Reduced or absent in a subset{15166663} | SATB2, CDX2, mismatch repair proteins |
| **Neuroendocrine** | | |
| Small cell lung carcinoma | Negative{11175640} | TTF-1, INSM1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CK20 loss in a colorectal carcinoma is common in MSI-high and poorly differentiated tumours. A small biopsy of such a tumour may be falsely negative, so a CK7-negative, CK20-negative carcinoma can still be colorectal.{22237712} Add SATB2 and CDX2.
- Only 29% of urothelial carcinomas were CK20 positive in one survey.{11007036} A negative result does not exclude urothelial origin; GATA3 and p63 are more sensitive.
- A CK20-positive small cell carcinoma is not always Merkel cell carcinoma. Salivary gland small cell carcinomas were positive in three of five cases, one pulmonary small cell carcinoma showed dot-like staining in 40% of cells, and one cervical tumour stained in 10% of cells.{9042291} Correlate with the clinical site and with TTF-1.
- Rare Merkel cell carcinomas are CK20 negative (one of 34 in one series).{9042291} Neurofilament and Merkel cell polyomavirus large T antigen help in such cases.
- Umbrella cells stain in benign urothelium. Read CK20 in urothelial biopsies by the depth of staining, not its presence.{11474293}
- Mucinous ovarian tumours are CK20 positive and can mimic metastatic colorectal carcinoma.{1371204} CK7, SATB2 and the clinical setting help separate them.

## Synonyms
[[x-names]]
`,
  sources: {
    "1371204": article({
      pmid: "1371204",
      title: "Cytokeratin 20 in human carcinomas. A new histodiagnostic marker detected by monoclonal antibodies",
      journal: "Am J Pathol",
      year: 1992,
      doi: null,
    }),
    "11007036": article({
      pmid: "11007036",
      title: "Cytokeratin 7 and cytokeratin 20 expression in epithelial neoplasms: a survey of 435 cases",
      journal: "Mod Pathol",
      year: 2000,
      doi: "10.1038/modpathol.3880175",
    }),
    "35390310": article({
      pmid: "35390310",
      title: "Cytokeratin 7 and cytokeratin 20 expression in cancer: A tissue microarray study on 15,424 cancers",
      journal: "Exp Mol Pathol",
      year: 2022,
      doi: "10.1016/j.yexmp.2022.104762",
    }),
    "22237712": article({
      pmid: "22237712",
      title: "Keratin 20 - a diagnostic and prognostic marker in colorectal cancer?",
      journal: "Histol Histopathol",
      year: 2012,
      doi: "10.14670/HH-27.347",
    }),
    "15166663": article({
      pmid: "15166663",
      title: "Reduced expression of cytokeratin 20 in colorectal carcinomas with high levels of microsatellite instability",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000126757.58474.12",
    }),
    "9042291": article({
      pmid: "9042291",
      title:
        "Cytokeratin 20 immunoreactivity distinguishes Merkel cell (primary cutaneous neuroendocrine) carcinomas and salivary gland small cell carcinomas from small cell carcinomas of various sites",
      journal: "Am J Surg Pathol",
      year: 1997,
      doi: "10.1097/00000478-199702000-00014",
    }),
    "11175640": article({
      pmid: "11175640",
      title:
        "Immunostaining for thyroid transcription factor 1 and cytokeratin 20 aids the distinction of small cell carcinoma from Merkel cell carcinoma, but not pulmonary from extrapulmonary small cell carcinomas",
      journal: "Arch Pathol Lab Med",
      year: 2001,
      doi: "10.5858/2001-125-0228-IFTTFA",
    }),
    "11474293": article({
      pmid: "11474293",
      title:
        "Discriminatory immunohistochemical staining of urothelial carcinoma in situ and non-neoplastic urothelium: an analysis of cytokeratin 20, p53, and CD44 antigens",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200108000-00013",
    }),
  },
};
