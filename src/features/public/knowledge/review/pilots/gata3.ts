import type { Pilot } from "./types";
import { article } from "./sources";

/** GATA3 (/m/protein-gata3): a drafted marker review, not yet reviewed. */
export const GATA3: Pilot = {
  slug: "protein-gata3",
  gene: "GATA3",
  markdown: `## Overview
GATA3 is a zinc finger transcription factor encoded by *GATA3* on 10p14. It drives luminal differentiation in the breast, urothelial differentiation and the T helper 2 programme of CD4 positive T cells. Staining is nuclear. GATA3 is a sensitive first-line marker for breast and urothelial carcinoma in a metastasis of unknown primary, but it is expressed by many other tumours, including skin, salivary, trophoblastic and mesothelial tumours and paraganglioma, so a positive result is read with the morphology and a panel.

## Normal tissue
In a survey of normal and tumour tissues, GATA3 was found in trophoblast, fetal and adult epidermis, luminal cells of the breast, ductal epithelium of some salivary and sweat glands, urothelium, the distal nephron, some prostatic basal cells and subsets of T lymphocytes. Fetal mesothelium stained more strongly than adult mesothelium, and respiratory and gastrointestinal epithelia were negative.{24145643} Parathyroid chief cells are also positive.

> Benign breast ducts, urothelium and scattered T cells are convenient internal controls. Because T cells are present in nearly every sample, their staining does not prove that the run worked on epithelium.

## Diagnostic use
### Breast carcinoma
- GATA3 was expressed in more than 90% of primary and metastatic ductal and lobular carcinomas and was more sensitive than GCDFP-15 in metastases.{24145643} Comparative figures for GCDFP-15 and mammaglobin are given on those pages.
- Expression is lower in triple-negative and metaplastic carcinoma. On tissue microarrays, 43% of triple-negative and 54% of metaplastic carcinomas were positive. In a paired cohort of 30 patients, 67% of triple-negative primaries stained, and GATA3 was kept in metastases, including those that had lost ER or PR.{23375642} TRPS1 and SOX10 are more sensitive in triple-negative tumours (see GCDFP-15).
- Staining was seen in the stroma of only 1 of 34 fibroepithelial tumours, so GATA3 can help separate metaplastic carcinoma from malignant phyllodes tumour.{23375642}

### Urothelial carcinoma and its subtypes
- More than 90% of urothelial carcinomas were positive in the large survey.{24145643} For the comparison with p40 in muscle-invasive and metastatic tumours, see p40.
- Subtypes differ. In one series GATA3 stained 70% of conventional carcinomas, 57% of micropapillary and 44% of plasmacytoid carcinomas, but only 16% of sarcomatoid and 5% of small cell carcinomas, and 7% of bladder squamous cell carcinomas.{24745616} For plasmacytoid carcinoma with E-cadherin loss, see E-cadherin.

### Paraganglioma
GATA3 was positive in 10 of 12 bladder paragangliomas, 15 of 20 paragangliomas from other sites and 12 of 15 metastatic paragangliomas, 78.7% overall.{23599157} Epithelial neuroendocrine tumours are rarely positive, so GATA3 helps separate the two groups.{24145643} See tyrosine hydroxylase for further data.

### Salivary gland tumours
GATA3 stained 92 of 180 salivary gland tumours (51%), with diffuse staining in all 25 salivary duct carcinomas and all 15 secretory carcinomas. Benign salivary tissue was weakly positive.{23604756} GATA3 does not separate salivary duct carcinoma from metastatic breast carcinoma.

### Skin and adnexal tumours
Squamous cell carcinoma of the skin was positive in 81% of cases, against 33% of cervical, 16% of laryngeal and 12% of pulmonary squamous carcinomas, and all skin adnexal tumours tested were positive.{24145643} In another series, 13 of 14 basal cell carcinomas, 21 of 24 cutaneous squamous cell carcinomas and all 6 sebaceous carcinomas stained.{26595821}

### Mesothelioma
Mesothelioma was positive in 58% of cases in the large survey.{24145643} All 19 sarcomatoid and desmoplastic mesotheliomas showed strong diffuse staining, whereas only 2 of 13 sarcomatoid carcinomas of the lung stained, weakly and patchily. Any staining was 100% sensitive and 85% specific for sarcomatoid or desmoplastic mesothelioma.{28614203}

### Trophoblastic and germ cell tumours
In 445 cases, GATA3 stained intermediate trophoblast in all, cytotrophoblast in 89% and syncytiotrophoblast in 50%. It was present in 78% of choriocarcinomas, 95% of epithelioid trophoblastic tumours and 71% of placental site trophoblastic tumours, and in none of the atypical smooth muscle tumours. Only 3% of cervical and pulmonary squamous cell carcinomas stained, weakly.{25188865} Yolk sac tumours were also positive in more than 90% of cases.{24145643}

### Renal tumours
Chromophobe renal cell carcinoma was positive in 51% and oncocytoma in 17%; other renal cell carcinoma types stained only rarely.{24145643} PAX8 is the renal lineage marker (see PAX8).

### Peripheral T-cell lymphoma
- GATA3 was expressed in 45% of peripheral T-cell lymphomas, not otherwise specified (PTCL, NOS). These tumours produced T helper 2 cytokines and had shorter progression-free and overall survival.{24497534}
- Gene expression profiling divides PTCL, NOS into a PTCL-GATA3 and a PTCL-TBX21 group. An immunohistochemical algorithm using TBX21, CXCR3, GATA3 and CCR4 matched the molecular group in 85% of 49 cases, and the PTCL-GATA3 group was an independent adverse factor for overall survival in a validation cohort of 124 cases.{31562134}
- The WHO 5th edition and the International Consensus Classification describe the two groups within PTCL, NOS rather than as separate diseases. Tumour cells are identified with CD3 and CD4 before the GATA3 result is read, since reactive T cells also express it.

## Negative or weak staining
| Diagnosis | GATA3 | Other markers |
|---|---|---|
| **Breast** | | |
| Triple-negative carcinoma | Positive in 43%{23375642} | TRPS1, SOX10 |
| Metaplastic carcinoma | Positive in 54%{23375642} | p63, keratins, TRPS1 |
| **Urinary tract** | | |
| Sarcomatoid urothelial carcinoma | Positive in 16%{24745616} | Keratins, p63 |
| Small cell carcinoma of the bladder | Positive in 5%{24745616} | Synaptophysin, chromogranin |
| Squamous cell carcinoma of the bladder | Positive in 7%{24745616} | p40, CK5/6 |
| **Other carcinomas** | | |
| Adenocarcinoma of lung, stomach, colon, endometrium, ovary and prostate | Positive in less than 10%{24145643} | TTF-1, CDX2, PAX8, NKX3.1 |
| Sarcomatoid carcinoma of the lung | Weak and patchy in 2 of 13{28614203} | Keratins, TTF-1 (variable) |
| Squamous cell carcinoma of the lung | Positive in 12%{24145643} | p40, CK5/6 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- T lymphocytes are GATA3 positive. In a lymph node or a heavily inflamed tumour, scattered positive nuclei may be T cells; confirm that the positive cells are keratin positive tumour cells before reporting a breast or urothelial metastasis.{24145643}
- GATA3 is not specific for breast or urothelium. Skin adnexal and squamous carcinomas, salivary duct carcinoma, mesothelioma, paraganglioma, trophoblastic tumours, yolk sac tumour and chromophobe carcinoma can all be positive.{24145643}{26595821}{23604756}
- In the skin, GATA3 does not separate a primary adnexal carcinoma from metastatic breast carcinoma, since most adnexal tumours stain.{26595821}{24145643} For extramammary Paget disease, see GCDFP-15.
- A GATA3 positive nested tumour in the bladder wall may be paraganglioma.{23599157} It is keratin negative and chromogranin positive, with S100 positive sustentacular cells.
- A GATA3 positive tumour in the uterus or ovary may be trophoblastic rather than metastatic breast or urothelial carcinoma.{25188865} Add hCG, hPL and inhibin (see hCG).
- A negative stain does not exclude urothelial carcinoma, especially the sarcomatoid and small cell types.{24745616}
- GATA3 positivity in a pleural tumour does not separate breast carcinoma from mesothelioma; add calretinin, WT1, D2-40 and breast markers such as ER and mammaglobin.{24145643}{28614203}

## Synonyms
[[x-names]]
`,
  sources: {
    "24145643": article({
      pmid: "24145643",
      title: "GATA3: a multispecific but potentially useful marker in surgical pathology: a systematic analysis of 2500 epithelial and nonepithelial tumors",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0b013e3182a0218f",
    }),
    "23375642": article({
      pmid: "23375642",
      title: "GATA3 expression in breast carcinoma: utility in triple-negative, sarcomatoid, and metastatic carcinomas",
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2012.11.003",
    }),
    "24745616": article({
      pmid: "24745616",
      title: "Differential expression of GATA-3 in urothelial carcinoma variants",
      journal: "Hum Pathol",
      year: 2014,
      doi: "10.1016/j.humpath.2014.02.023",
    }),
    "23599157": article({
      pmid: "23599157",
      title: "GATA3 expression in paragangliomas: a pitfall potentially leading to misdiagnosis of urothelial carcinoma",
      journal: "Mod Pathol",
      year: 2013,
      doi: "10.1038/modpathol.2013.76",
    }),
    "23604756": article({
      pmid: "23604756",
      title: "GATA3 immunohistochemical expression in salivary gland neoplasms",
      journal: "Head Neck Pathol",
      year: 2013,
      doi: "10.1007/s12105-013-0442-3",
    }),
    "26595821": article({
      pmid: "26595821",
      title: "GATA3 Expression in Normal Skin and in Benign and Malignant Epidermal and Cutaneous Adnexal Neoplasms",
      journal: "Am J Dermatopathol",
      year: 2015,
      doi: "10.1097/DAD.0000000000000306",
    }),
    "28614203": article({
      pmid: "28614203",
      title: "GATA3 Immunohistochemistry for Distinguishing Sarcomatoid and Desmoplastic Mesothelioma From Sarcomatoid Carcinoma of the Lung",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000825",
    }),
    "25188865": article({
      pmid: "25188865",
      title: "GATA-3 expression in trophoblastic tissues: an immunohistochemical study of 445 cases, including diagnostic utility",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000315",
    }),
    "24497534": article({
      pmid: "24497534",
      title: "GATA-3 expression identifies a high-risk subset of PTCL, NOS with distinct molecular and clinical features",
      journal: "Blood",
      year: 2014,
      doi: "10.1182/blood-2013-12-544809",
    }),
    "31562134": article({
      pmid: "31562134",
      title: "Reproducing the molecular subclassification of peripheral T-cell lymphoma-NOS by immunohistochemistry",
      journal: "Blood",
      year: 2019,
      doi: "10.1182/blood.2019000779",
    }),
  },
};
