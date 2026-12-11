import type { Pilot } from "./types";
import { article } from "./sources";

/** PAX8 (/m/protein-pax8): a drafted marker review, not yet reviewed. */
export const PAX8: Pilot = {
  slug: "protein-pax8",
  gene: "PAX8",
  markdown: `## Overview
PAX8 is a paired box transcription factor encoded by *PAX8* on 2q14. It directs the embryonic development of the kidney, the Müllerian ducts and the thyroid follicular cells, and its expression persists in adult epithelia of these lineages and in the tumours derived from them. Staining is nuclear. The marker is used to identify renal, Müllerian and thyroid carcinomas at primary and metastatic sites, and its main limits are the nonrenal positives shared among these three groups and the cross-reactivity of polyclonal antibodies with other PAX proteins.

## Normal tissue
Nuclear staining of renal collecting ducts, glomerular parietal epithelium and atrophic tubules; epithelium of the endocervix, endometrium and fallopian tube; thyroid follicular cells; and the epithelium of the seminal vesicle and epididymis.{21317881} Endometrial and ovarian stroma, urothelium, prostate, breast, lung and gastrointestinal epithelium are negative. With some antibodies, pancreatic islet cells and lymphoid cells also stain.{21317881}

> Normal tubules in a renal biopsy, endometrial glands and thyroid follicles serve as internal positive controls. Lymphocytes are a useful check of the antibody: B cells stain with polyclonal reagents and not with monoclonal ones.{23163626}

## Diagnostic use
### Renal cell carcinoma
- In a study of more than 3,000 samples, PAX8 was expressed by 194 of 240 primary renal cell neoplasms (89%) and 90 of 102 metastatic renal cell carcinomas (88%).{21317881} In a separate survey of 1,357 tumours, it stained 158 of 176 renal cell carcinomas (90%) and 13 of 16 oncocytomas.{21552115}
- Clear cell, papillary, chromophobe, collecting duct, translocation and sarcomatoid carcinomas are all frequently positive. Figures for subtypes, metastases and sarcomatoid tumours, and the comparison with PAX2 and RCC marker, are given under RCC marker. CAIX and CD10 are added for clear cell type (see CAIX).
- Against adrenal cortical neoplasms, PAX8 is positive in renal carcinoma and negative in adrenal tumours (see SF-1).{21552115}

### Müllerian carcinomas against breast carcinoma
- PAX8 was positive in 81 of 84 ovarian serous carcinomas, 16 of 18 endometrioid, 10 of 10 clear cell and 1 of 12 mucinous carcinomas, while all 243 invasive ductal and lobular breast carcinomas were negative. WT1 was negative in clear cell carcinoma and positive in only 5 of 18 endometrioid carcinomas.{18724243}
- In the larger survey, PAX8 stained 164 of 165 high-grade serous carcinomas, 152 of 155 endometrial adenocarcinomas and 10 of 11 cervical glandular lesions.{21552115}
- A PAX8 positive carcinoma in the ovary, omentum or a pleural effusion therefore favours a Müllerian primary over breast. GATA3 is the converse marker (see GATA3). WT1 separates serous from endometrioid and clear cell types.

### Thyroid carcinoma
- Papillary, follicular, poorly differentiated and oncocytic carcinomas are PAX8 positive. All 65 primary follicular cell neoplasms and all 6 metastatic papillary carcinomas were positive in one series.{21317881}
- PAX8 is retained more often than thyroglobulin or TTF-1 in anaplastic carcinoma. It was positive in 26 of 34 anaplastic carcinomas (76%): 16 of 16 squamoid, 7 of 12 giant cell or pleomorphic and 3 of 6 spindle cell tumours. All 118 head and neck squamous cell carcinomas were negative.{21663937} See thyroglobulin for further series.
- Medullary carcinoma is negative with monoclonal antibodies, and entrapped follicles at its edge stain (see thyroglobulin).

### Thymic tumours
Thymomas and thymic carcinomas showed diffuse, moderate PAX8 staining in a subset of cases.{21552115} Much of this reactivity comes from polyclonal antibodies. In 962 thoracic and thyroid tumours, 23 thymic tumours and 31 lung carcinomas that stained with polyclonal PAX8 were positive for PAX5 or PAX6, and PAX8 mRNA was found only in thyroid tumours.{24592933} Thymic carcinoma, including intrathyroid thymic carcinoma, can therefore stain with a polyclonal reagent. CD5 and CD117 support thymic origin, and a monoclonal PAX8 antibody is preferred when thyroid follicular origin is in question.

### Nephrogenic adenoma and lower urinary tract
PAX8 was present in all 35 nephrogenic adenomas and all 7 clear cell adenocarcinomas of the lower urinary tract, and absent from 48 urothelial carcinomas, 100 prostatic adenocarcinomas and normal urothelium.{18670350} In a biopsy of the bladder or prostatic urethra, nuclear PAX8 in small tubules supports nephrogenic adenoma over prostatic or urothelial carcinoma (see 34βE12).

### Peritoneal serous tumour against mesothelioma
PAX8 is used to separate serous carcinoma from peritoneal mesothelioma, but mesothelium can stain. Five of 27 malignant peritoneal mesotheliomas (18%) and 8 of 25 samples of benign mesothelium (32%) were PAX8 positive, more often in women.{28877056} In another series, 4 of 34 peritoneal mesotheliomas (12%), 2 of 48 pleural mesotheliomas (4%) and 20 of 33 well-differentiated papillary mesotheliomas (61%) were positive.{29241740}

## Negative or weak staining
| Diagnosis | PAX8 | Other markers |
|---|---|---|
| **Breast and lung** | | |
| Invasive breast carcinoma | Negative in 243 of 243{18724243} | GATA3, ER, TRPS1 |
| Lung adenocarcinoma | Negative{21552115} | TTF-1, napsin A |
| **Gynaecological** | | |
| Mucinous carcinoma of the ovary | Positive in 1 of 12{18724243} | CK7, CK20, CDX2 |
| **Urinary tract** | | |
| Urothelial carcinoma | Negative in 48 of 48{18670350}; weak or focal in rare cases{21552115} | GATA3, p63, uroplakin |
| **Serosa** | | |
| Peritoneal mesothelioma | Positive in 12% to 18%{29241740}{28877056} | Calretinin, WT1, D2-40, BAP1 loss |
| Pleural mesothelioma | Positive in 4%{29241740} | Calretinin, WT1, D2-40 |
| **Other** | | |
| Adrenal cortical, prostatic, colorectal, gastric and hepatocellular carcinoma | Negative{21552115} | SF-1, NKX3.1, CDX2, arginase-1 |
| Head and neck squamous cell carcinoma | Negative in 118 of 118{21663937} | p40, p16 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Polyclonal PAX8 antibodies raised against the N-terminal region cross-react with PAX5. Reactive and neoplastic B cells were positive with an N-terminal antibody and negative with a C-terminal one, and B-cell lymphoma cell lines lacked PAX8 mRNA.{22037256} A PAX8 positive, keratin negative undifferentiated tumour may be a B-cell lymphoma; add CD45, CD20 and PAX5.
- Monoclonal antibodies (for example clones MRQ-50 and BC12) did not stain normal or neoplastic B cells or T-cell neoplasms in one study,{23163626} and they give fewer thymic and pulmonary positives than polyclonal reagents.{24592933} The clone in use should be known before a thymic, neuroendocrine or lymphoid tumour is interpreted.
- Seminal vesicle and epididymal epithelium are PAX8 positive.{21317881} Seminal vesicle in a prostate biopsy, or a seminal vesicle tumour, should not be taken for metastatic renal or Müllerian carcinoma.
- Weak, focal PAX8 in parathyroid lesions and pancreatic neuroendocrine tumours has been reported with some antibodies.{21317881}
- A positive result does not separate the three main PAX8 lineages from each other. Use CAIX and CD10 for kidney, WT1, ER and napsin A for Müllerian tumours, and thyroglobulin and TTF-1 for thyroid.{21552115}
- Mesothelial proliferations, especially in women and in well-differentiated papillary mesothelioma, can be PAX8 positive. Add calretinin, BAP1 and claudin-4 before calling a peritoneal tumour serous.{28877056}{29241740}

## Synonyms
[[x-names]]
`,
  sources: {
    "21317881": article({
      pmid: "21317881",
      title: "PAX 8 expression in non-neoplastic tissues, primary tumors, and metastatic tumors: a comprehensive immunohistochemical study",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2011.3",
    }),
    "22037256": article({
      pmid: "22037256",
      title:
        "N-terminal PAX8 polyclonal antibody shows cross-reactivity with N-terminal region of PAX5 and is responsible for reports of PAX8 positivity in malignant lymphomas",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2011.162",
    }),
    "21552115": article({
      pmid: "21552115",
      title: "A comprehensive analysis of PAX8 expression in human epithelial tumors",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e318216c112",
    }),
    "18724243": article({
      pmid: "18724243",
      title: "Expression of pax8 as a useful marker in distinguishing ovarian carcinomas from mammary carcinomas",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31816d71ad",
    }),
    "21663937": article({
      pmid: "21663937",
      title: "PAX8 immunostaining of anaplastic thyroid carcinoma: a reliable means of discerning thyroid origin for undifferentiated tumors of the head and neck",
      journal: "Hum Pathol",
      year: 2011,
      doi: "10.1016/j.humpath.2011.02.004",
    }),
    "24592933": article({
      pmid: "24592933",
      title: "Utility of PAX8 mouse monoclonal antibody in the diagnosis of thyroid, thymic, pleural and lung tumours: a comparison with polyclonal PAX8 antibody",
      journal: "Histopathology",
      year: 2014,
      doi: "10.1111/his.12405",
    }),
    "23163626": article({
      pmid: "23163626",
      title: "PAX8 and PAX5 are differentially expressed in B-cell and T-cell lymphomas",
      journal: "Histopathology",
      year: 2013,
      doi: "10.1111/his.12020",
    }),
    "18670350": article({
      pmid: "18670350",
      title: "Expression of PAX8 in nephrogenic adenoma and clear cell adenocarcinoma of the lower urinary tract: evidence of related histogenesis?",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31816b1020",
    }),
    "28877056": article({
      pmid: "28877056",
      title:
        "PAX8 Expression in a Subset of Malignant Peritoneal Mesotheliomas and Benign Mesothelium has Diagnostic Implications in the Differential Diagnosis of Ovarian Serous Carcinoma",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000935",
    }),
    "29241740": article({
      pmid: "29241740",
      title: "Aberrant Pax-8 expression in well-differentiated papillary mesothelioma and malignant mesothelioma of the peritoneum: a clinicopathologic study",
      journal: "Hum Pathol",
      year: 2018,
      doi: "10.1016/j.humpath.2017.10.036",
    }),
  },
};
