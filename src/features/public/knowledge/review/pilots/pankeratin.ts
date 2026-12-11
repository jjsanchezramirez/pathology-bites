import type { Pilot } from "./types";
import { article } from "./sources";

/** Pankeratin (/m/pankeratin): a drafted marker review, not yet reviewed. */
export const PANKERATIN: Pilot = {
  slug: "pankeratin",
  markdown: `## Overview
Keratins are the intermediate filament proteins of epithelial cells, divided into acidic type I and basic type II keratins that pair to form filaments.{12010363} A pankeratin stain is a cocktail of antibodies that together detect most keratins. AE1/AE3 is the most widely used: AE1 reacts with most acidic keratins and AE3 with the basic keratins, and in combination the original antibodies recognised all major epidermal keratins and stained almost all epithelia.{6183000} Other broad-spectrum reagents include OSCAR, MNF116 and KL1. Pankeratin is ordered to establish epithelial differentiation in an undifferentiated tumour and to find small deposits of carcinoma.

## Normal tissue
Cytoplasmic staining of essentially all epithelia and of mesothelium. Simple epithelia express mainly keratins 7, 8, 18, 19 and 20, and stratified epithelia keratins 5/6, 14 and 15.{12010363} Lymphocytes, melanocytes, endothelium and most mesenchymal cells are negative; smooth muscle and myofibroblasts can stain focally.

> Surface or glandular epithelium in the section serves as an internal positive control.

## Diagnostic use
### Carcinoma versus lymphoma and melanoma
- Pankeratin is part of the first panel for an undifferentiated malignant tumour, with CD45 and S100 or SOX10.
- Diffuse cytoplasmic staining supports carcinoma. The keratin profile of an epithelium is usually kept after malignant transformation, so CK7, CK20 and site-specific markers can follow to suggest a primary.{12010363}
- A negative pankeratin does not exclude carcinoma (see below). Repeat with CAM5.2 or a second cocktail when morphology suggests carcinoma.

### Occult carcinoma
Keratin immunohistochemistry finds single cells and small clusters that are hard to see on haematoxylin and eosin, including lobular breast carcinoma in sentinel lymph nodes and diffuse gastric carcinoma in mucosal biopsies. In a multi-institutional series of lobular carcinoma, keratin staining was needed to identify 17 of 19 cases with isolated tumour cells and 40 of 64 with micrometastases in sentinel nodes.{16497870}

### Mesenchymal tumours with epithelial differentiation
Synovial sarcoma, epithelioid sarcoma, chordoma, adamantinoma and mesothelioma are keratin positive. Biphasic synovial sarcoma shows extensive staining of its epithelial component, whereas monophasic and poorly differentiated tumours are often positive only focally or in scattered cells.{11037348} Epithelioid vascular tumours can also express keratin, which is a source of confusion with carcinoma.

## Negative or weak staining
| Diagnosis | Pankeratin | Other markers |
|---|---|---|
| **Carcinomas with low keratin content** | | |
| Adrenocortical carcinoma | Usually negative in fixed tissue; 1 of 31 positive{1371262} | SF1, inhibin, Melan-A, calretinin |
| Hepatocellular carcinoma | Weak or patchy with AE1/AE3 | CAM5.2 (keratins 8 and 18), HepPar1, arginase-1 |
| Sarcomatoid carcinoma | Focal or negative in some cases | Several keratin antibodies, p63, p40, site markers |
| **Germ cell and neuroendocrine tumours** | | |
| Seminoma | Negative or focal | OCT4, SALL4, CD117 |
| Small cell carcinoma, Merkel cell carcinoma | Perinuclear dot-like | Synaptophysin, INSM1; CK20 dots in Merkel cell carcinoma |
| **Mesenchymal tumours** | | |
| Monophasic and poorly differentiated synovial sarcoma | Focal or in scattered cells{11037348} | TLE1, SS18 fusion |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Lymph nodes contain keratin-positive fibroblastic reticular cells (keratins 8 and 18) with a dendritic shape. Their numbers were increased in 89% of enlarged nodes in one series, most of all in nodes draining a carcinoma.{7535166} Do not count them as metastatic tumour cells without supporting morphology.
- AE1/AE3 stained 69% of retroperitoneal schwannomas, often extensively, but none of 22 peripheral schwannomas; cross-reaction with glial fibrillary acidic protein is the likely cause.{16357842} Keratin positivity in a retroperitoneal spindle cell tumour does not by itself indicate sarcomatoid carcinoma, mesothelioma or synovial sarcoma.
- Capillary endothelium can stain with some antibodies to keratins 7 and 18 and can lead to overdiagnosis of synovial sarcoma.{11037348}
- Melanoma that has lost its melanocytic markers can express pancytokeratin (4 of 14 cases in one series) and mimic carcinoma.{26448190} Smooth muscle tumours, anaplastic large cell lymphoma and plasma cell neoplasms are occasionally keratin positive.
- Entrapped benign epithelium, mesothelial cells and adnexal structures are keratin positive and should be separated from tumour cells by morphology.

## Synonyms
[[x-names]]
`,
  sources: {
    "12010363": article({
      pmid: "12010363",
      title: "Keratin expression in human tissues and neoplasms",
      journal: "Histopathology",
      year: 2002,
      doi: "10.1046/j.1365-2559.2002.01387.x",
    }),
    "6183000": article({
      pmid: "6183000",
      title: "Correlation of specific keratins with different types of epithelial differentiation: monoclonal antibody studies",
      journal: "Cell",
      year: 1982,
      doi: "10.1016/0092-8674(82)90234-3",
    }),
    "16497870": article({
      pmid: "16497870",
      title: "The value of cytokeratin immunohistochemistry in the evaluation of axillary sentinel lymph nodes in patients with lobular breast carcinoma",
      journal: "J Clin Pathol",
      year: 2006,
      doi: "10.1136/jcp.2005.029991",
    }),
    "11037348": article({
      pmid: "11037348",
      title: "Patterns of keratin polypeptides in 110 biphasic, monophasic, and poorly differentiated synovial sarcomas",
      journal: "Virchows Arch",
      year: 2000,
      doi: "10.1007/s004280000238",
    }),
    "1371262": article({
      pmid: "1371262",
      title:
        "Cytokeratin expression in adrenocortical neoplasia: an immunohistochemical and biochemical study with implications for the differential diagnosis of adrenocortical, hepatocellular, and renal cell carcinoma",
      journal: "Hum Pathol",
      year: 1992,
      doi: "10.1016/0046-8177(92)90235-u",
    }),
    "7535166": article({
      pmid: "7535166",
      title:
        "Increased numbers of cytokeratin-positive interstitial reticulum cells (CIRC) in reactive, inflammatory and neoplastic lymphadenopathies: hyperplasia or induced expression?",
      journal: "Virchows Arch",
      year: 1995,
      doi: "10.1007/BF00199352",
    }),
    "16357842": article({
      pmid: "16357842",
      title: "Keratin expression in schwannoma; a study of 115 retroperitoneal and 22 peripheral schwannomas",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800489",
    }),
    "26448190": article({
      pmid: "26448190",
      title:
        "Metastatic Malignant Melanoma With Complete Loss of Differentiation Markers (Undifferentiated/Dedifferentiated Melanoma): Analysis of 14 Patients Emphasizing Phenotypic Plasticity and the Value of Molecular Testing as Surrogate Diagnostic Marker",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000527",
    }),
  },
};
