import type { Pilot } from "./types";
import { article } from "./sources";

/** CK5/6 (/m/ck5-6): a drafted marker review, not yet reviewed. */
export const CK56: Pilot = {
  slug: "ck5-6",
  markdown: `## Overview
CK5/6 is an antibody, most often clone D5/16 B4, that recognises keratin 5 and keratin 6. Both are type II high molecular weight keratins encoded on 12q13 by *KRT5* and the *KRT6* genes. Simple glandular epithelia express keratins 7, 8, 18, 19 and 20, while stratified and basal epithelia express keratins 5, 6, 14 and 15, and tumours largely keep the keratin profile of the epithelium they come from.{12010363} CK5/6 is therefore read as a marker of squamous, basal, myoepithelial and mesothelial differentiation. Staining is cytoplasmic.

## Normal tissue
Basal and suprabasal cells of squamous epithelium, basal and intermediate cells of urothelium, basal cells of the prostate and bronchus, and myoepithelial cells of the breast and salivary glands. Mesothelial cells are positive. In the breast, a subset of luminal cells also stains, giving normal ducts and lobules a mixed pattern. Hepatocytes, alveolar pneumocytes, intestinal epithelium and most simple glandular epithelia are negative.

> The basal layer of squamous mucosa, the myoepithelium of normal breast ducts and the basal cells of benign prostatic glands are reliable internal positive controls.

## Diagnostic use
### Epithelioid mesothelioma and lung adenocarcinoma
- CK5/6 stained all 40 epithelial pleural mesotheliomas and none of 30 pulmonary adenocarcinomas in the first large series.{9777983} In a later comparison of 60 epithelioid mesotheliomas and 50 lung adenocarcinomas, it stained 100% and 2%, and CK5/6 with calretinin (or WT1) was proposed as the best pair of positive mesothelial markers.{12883236}
- Panels for mesothelioma contain at least two mesothelial and two carcinoma markers chosen for the differential at hand. Cytoplasmic and membranous markers such as CK5/6 should stain more than 10% of tumour cells to count as positive.{28686500} See calretinin, WT1 and D2-40 for the companion mesothelial markers.
- CK5/6 is less useful against metastatic nonpulmonary adenocarcinoma. Focal or weak staining was seen in 14 of 93 such tumours, including 10 of 30 ovarian carcinomas,{9777983} and in a study of 509 epithelial tumours it stained 50% of endometrial, 38% of pancreatic, 31% of breast and 25% of ovarian adenocarcinomas.{11796835}
- CK5/6 does not separate mesothelioma from squamous cell carcinoma, since all 15 pulmonary squamous carcinomas in one series were positive.{9777983} p40 is used for that question.

### Squamous cell carcinoma and adenocarcinoma of the lung
In 315 resected lung carcinomas, squamous cell carcinoma showed diffuse CK5/6, p63 and 34βE12 with absent TTF-1 almost without exception. Adenocarcinoma was more variable, and 18% expressed CK5/6. No squamous marker alone was entirely specific, but TTF-1 with p63 separated nearly all tumours, and adding CK5/6 removed the remaining overlap. This algorithm classified 38 unclassifiable small specimens with 100% accuracy at resection.{21623384} In current practice TTF-1 and p40 form the first-line panel (see p40), and CK5/6 is reserved for indeterminate cases.

### Basal-like breast carcinoma
Breast carcinomas of the basal-like expression subtype are usually ER and HER2 negative and positive for basal keratins, HER1 (EGFR) or KIT. In a tissue microarray study of 930 patients with long follow-up, basal keratin expression was associated with lower disease-specific survival, and HER1 was expressed in 54% of basal keratin positive tumours against 11% of negative ones. A four-antibody panel of ER, HER2, HER1 and CK5/6 was proposed to identify these tumours.{15328174}

### Usual ductal hyperplasia, atypical ductal hyperplasia and DCIS
Usual ductal hyperplasia contains a mixture of CK5/6 positive and negative cells, producing a mosaic pattern. Atypical ductal hyperplasia and low-grade ductal carcinoma in situ are composed of a clonal luminal population and show loss of CK5/6 across the proliferation.
- In 100 intraductal lesions, all 31 usual hyperplasias stained abundantly, 4 of 5 atypical hyperplasias had less than 5% positive cells, and none of 54 DCIS or 10 lobular carcinomas in situ were labelled. CK5/6 was more specific than 34βE12 for this purpose.{12712335}
- On 140 core biopsies, CK5/6 was negative in 85.7% of atypical ductal hyperplasias and positive in 77.8% of usual hyperplasias. Columnar cell lesions were negative in every case, so the stain does not help there.{18499686}
- Solid papillary DCIS can mimic usual hyperplasia in a papilloma. All 9 usual hyperplasias had 50% to 80% positive cells, while none of 14 solid papillary DCIS showed tumour cell staining.{16784976}

### Urothelial carcinoma and other tumours
CK5/6 was positive in 15 of 24 urothelial carcinomas (62%) and in most squamous cell carcinomas, basal cell carcinomas, thymomas and salivary gland tumours.{11796835} Six of 12 urothelial carcinomas metastatic to the lung were positive.{9777983} Diffuse CK5/6 is a feature of the basal/squamous molecular subtype of muscle-invasive urothelial carcinoma. Staining supports but does not prove a urothelial primary; GATA3 and uroplakins are more specific.

## Negative or weak staining
| Diagnosis | CK5/6 | Other markers |
|---|---|---|
| **Thoracic** | | |
| Lung adenocarcinoma | 2% of 50{12883236}; 18% of resections{21623384} | TTF-1, napsin A |
| **Breast** | | |
| Atypical ductal hyperplasia, low-grade DCIS | Loss in most cells{12712335}{18499686} | ER (strong, uniform) |
| Lobular carcinoma in situ | Negative in 10 of 10{12712335} | E-cadherin loss |
| Columnar cell lesions | Negative{18499686} | ER |
| **Other adenocarcinomas** | | |
| Colorectal, renal and prostatic adenocarcinoma | Negative in 0 of 10, 0 of 10 and 0 of 8{9777983} | CDX2, PAX8, NKX3.1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CK5/6 positivity in a pleural or peritoneal tumour supports mesothelioma only against lung adenocarcinoma. Ovarian, endometrial, pancreatic and breast adenocarcinomas can stain, so a full panel is needed.{11796835}
- Reactive mesothelial cells are CK5/6 positive, so the stain does not separate benign from malignant mesothelial proliferations. Sarcomatoid mesothelioma often loses CK5/6, and broad spectrum keratin is preferred there.
- In solid papillary DCIS and other carcinomas in situ, entrapped benign luminal and myoepithelial cells stain and can be mistaken for a mosaic pattern of usual hyperplasia.{16784976}
- A minority of high-grade DCIS with a basal phenotype expresses CK5/6. Loss of CK5/6 supports atypia only in low-grade proliferations and must agree with morphology.
- Staining in a subset of lung adenocarcinomas means CK5/6 alone does not establish squamous differentiation.{21623384}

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
    "9777983": article({
      pmid: "9777983",
      title: "Value of cytokeratin 5/6 immunostaining in distinguishing epithelial mesothelioma of the pleura from lung adenocarcinoma",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199810000-00006",
    }),
    "12883236": article({
      pmid: "12883236",
      title: "The immunohistochemical diagnosis of mesothelioma: a comparative study of epithelioid mesothelioma and lung adenocarcinoma",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200308000-00001",
    }),
    "28686500": article({
      pmid: "28686500",
      title: "Guidelines for Pathologic Diagnosis of Malignant Mesothelioma 2017 Update of the Consensus Statement From the International Mesothelioma Interest Group",
      journal: "Arch Pathol Lab Med",
      year: 2018,
      doi: "10.5858/arpa.2017-0124-RA",
    }),
    "11796835": article({
      pmid: "11796835",
      title: "Expression of cytokeratin 5/6 in epithelial neoplasms: an immunohistochemical study of 509 cases",
      journal: "Mod Pathol",
      year: 2002,
      doi: "10.1038/modpathol.3880483",
    }),
    "21623384": article({
      pmid: "21623384",
      title:
        "Immunohistochemical algorithm for differentiation of lung adenocarcinoma and squamous cell carcinoma based on large series of whole-tissue sections with validation in small specimens",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2011.92",
    }),
    "15328174": article({
      pmid: "15328174",
      title: "Immunohistochemical and clinical characterization of the basal-like subtype of invasive breast carcinoma",
      journal: "Clin Cancer Res",
      year: 2004,
      doi: "10.1158/1078-0432.CCR-04-0220",
    }),
    "12712335": article({
      pmid: "12712335",
      title:
        "Value of cytokeratin 5/6 immunostaining using D5/16 B4 antibody in the spectrum of proliferative intraepithelial lesions of the breast. A comparative study with 34betaE12 antibody",
      journal: "Virchows Arch",
      year: 2003,
      doi: "10.1007/s00428-003-0808-0",
    }),
    "18499686": article({
      pmid: "18499686",
      title: "The role of cytokeratin 5/6 as an adjunct diagnostic tool in breast core needle biopsies",
      journal: "Int J Surg Pathol",
      year: 2008,
      doi: "10.1177/1066896908316901",
    }),
    "16784976": article({
      pmid: "16784976",
      title: "Solid papillary ductal carcinoma in situ versus usual ductal hyperplasia in the breast: a potentially difficult distinction resolved by cytokeratin 5/6",
      journal: "Hum Pathol",
      year: 2006,
      doi: "10.1016/j.humpath.2006.02.016",
    }),
  },
};
