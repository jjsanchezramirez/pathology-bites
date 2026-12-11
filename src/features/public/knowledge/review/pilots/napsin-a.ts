import type { Pilot } from "./types";
import { article } from "./sources";

/** Napsin A (/m/napsin-a): a drafted marker review, not yet reviewed. */
export const NAPSINA: Pilot = {
  slug: "napsin-a",
  gene: "NAPSA",
  markdown: `## Overview
Napsin A is an aspartic proteinase of the pepsin family encoded by *NAPSA* on 19q13. In the lung it takes part in the processing of surfactant protein B. It was first characterised as a protein pair expressed in most primary lung adenocarcinomas, and Northern blot analysis showed expression in normal lung and kidney.{10580105} Staining is cytoplasmic and granular. The antibody supports a lung origin for an adenocarcinoma, usually read with TTF-1, and helps identify clear cell carcinoma of the ovary and endometrium and papillary renal cell carcinoma.

## Normal tissue
Granular cytoplasmic staining of type II pneumocytes and alveolar macrophages.{19740516} Ciliated and basal cells of the airways are negative. In the kidney, proximal convoluted tubules are positive and distal tubules and collecting ducts are negative. Normal ovarian surface epithelium, fallopian tube, endocervix and endometrium are negative.{24721826}

> Type II pneumocytes in adjacent lung are the internal positive control. Alveolar macrophages also stain and are not counted as tumour.{19740516}

## Diagnostic use
### Lung adenocarcinoma
- In tissue microarrays of 1,674 carcinomas, napsin A stained 87% of 303 primary lung adenocarcinomas and TTF-1 stained 64%. Napsin A was more specific than TTF-1 for lung adenocarcinoma against all other carcinomas except those of the kidney.{22288963}
- The usual profile of lung adenocarcinoma is napsin A positive and TTF-1 positive. Squamous cell carcinoma of the lung is negative for both, and small cell carcinoma is napsin A negative and TTF-1 positive.{22288963} For the TTF-1 side of this panel, see TTF-1.
- In metastases of lung adenocarcinoma to other sites, napsin A was positive in 87.0% of 54 cases and TTF-1 in 81.5%, and napsin A expression was better preserved between primary and metastasis than TTF-1.{24479710}

### Poorly differentiated non-small cell carcinoma on biopsy
In 39 small biopsies of non-small cell carcinoma without morphological differentiation, napsin A stained 11 of 19 adenocarcinomas, all of which were also TTF-1 positive, and none of the squamous or large cell carcinomas. TTF-1, napsin A, p63 and CK5/6 together allowed the tumour to be classified in 30 of 39 cases (77%).{21164283} In current practice p40 replaces p63 as the squamous marker (see p40).

### Cytology and effusions
In cell blocks of malignant serous effusions, napsin A was positive in 17 of 26 lung adenocarcinomas (65%) and in 2 of 108 adenocarcinomas from other sites. It was positive in 7 of 9 poorly differentiated lung adenocarcinomas, of which only 4 were TTF-1 positive.{26799356}

### Mucin-producing lung adenocarcinoma
Napsin A is often lost in mucinous tumours of the lung. In 53 resected primary mucin-producing adenocarcinomas, it was positive in 8% of invasive mucinous adenocarcinomas and 17% of colloid adenocarcinomas, but in 87.5% of solid adenocarcinomas with mucin and in all signet ring cell adenocarcinomas. None of 24 metastatic mucinous adenocarcinomas from other sites was positive.{24651909} A negative result therefore does not exclude a primary invasive mucinous adenocarcinoma.

### Clear cell carcinoma of the ovary and endometrium
- Napsin A stained 21 of 22 ovarian clear cell carcinomas (95.5%) and 10 of 15 endometrial clear cell carcinomas (66.7%). It was seen in 7.7% of ovarian and 4.5% of endometrial endometrioid carcinomas and in none of 39 high-grade serous carcinomas. All 111 tumours were PAX8 positive.{25971546}
- In a second series, 71 of 86 ovarian clear cell carcinomas (83%) and all 13 clear cell adenofibromas were positive, while serous, endometrioid and mucinous tumours and 3 yolk sac tumours were negative.{24721826}
- Napsin A with HNF1B and negative or weak ER supports clear cell carcinoma against high-grade serous carcinoma and endometrioid carcinoma with clear cell change (see ER and p53).

### Renal cell carcinoma
Napsin A stained 79% of papillary renal cell carcinomas, 34% of clear cell renal cell carcinomas and 3% of chromophobe carcinomas, all of which were TTF-1 negative.{19740516} PAX8 and the TTF-1 result separate a renal primary from lung adenocarcinoma.

### Thyroid carcinoma
In one series, only 2 papillary thyroid carcinomas (5%) were napsin A positive, both with tall cell morphology, and all follicular carcinomas were negative.{19740516} Napsin A was found in 4 of 26 anaplastic, 2 of 16 poorly differentiated and 2 of 2 micropapillary pattern thyroid carcinomas. All positive tumours were also TTF-1 positive, and nearly all were PAX8 positive.{23681073}

## Negative or weak staining
| Diagnosis | Napsin A | Other markers |
|---|---|---|
| **Lung** | | |
| Squamous cell carcinoma | Negative{22288963}{21164283} | p40, CK5/6 |
| Small cell carcinoma | Negative{22288963} | TTF-1, INSM1, synaptophysin |
| Invasive mucinous adenocarcinoma | Positive in 8%{24651909} | HNF4 alpha, CK7, CK20 (variable) |
| **Gynaecological** | | |
| High-grade serous carcinoma | Negative in 39 of 39{25971546} | WT1, p53 (aberrant), PAX8 |
| Endometrioid carcinoma | Rare (4.5% to 7.7%){25971546} | ER, PR, PAX8 |
| **Other** | | |
| Breast, pancreatic and colonic adenocarcinoma | Negative{19740516} | GATA3 (breast), CDX2 and SATB2 (colonic) |
| Mesothelioma | Negative{19740516} | Calretinin, WT1, D2-40 |
| Metastatic mucinous adenocarcinoma | Negative in 24 of 24{24651909} | CDX2, CK20 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Alveolar macrophages are napsin A positive.{19740516} In small biopsies, bronchoalveolar lavage and effusions, macrophages mixed with tumour cells can be mistaken for positive carcinoma. Compare with the morphology and with a nuclear marker such as TTF-1.
- Entrapped type II pneumocytes at the edge of a metastasis or a squamous cell carcinoma are positive and should not be read as tumour staining.
- The stain is cytoplasmic and granular, and weak granular staining is harder to interpret than the nuclear staining of TTF-1.{26799356} Use a firm threshold and an internal control.
- Napsin A is not lung-specific. Renal cell carcinoma (13.4%), ovarian adenocarcinoma (7.1%) and endometrial adenocarcinoma (14.5%) were positive in a large microarray series, including about two thirds of ovarian and uterine clear cell carcinomas.{24479710} PAX8 identifies these primaries.
- A napsin A and TTF-1 positive carcinoma in the lung or a lymph node may be thyroid carcinoma, especially with a micropapillary or tall cell pattern. Add PAX8 and thyroglobulin.{23681073}
- Loss of napsin A in invasive mucinous and colloid adenocarcinoma does not exclude a lung primary.{24651909}

## Synonyms
[[x-names]]
`,
  sources: {
    "10580105": article({
      pmid: "10580105",
      title:
        "Napsin A, a member of the aspartic protease family, is abundantly expressed in normal lung and kidney tissue and is expressed in lung adenocarcinomas",
      journal: "FEBS Lett",
      year: 1999,
      doi: "10.1016/s0014-5793(99)01493-3",
    }),
    "19740516": article({
      pmid: "19740516",
      title: "Napsin A and thyroid transcription factor-1 expression in carcinomas of the lung, breast, pancreas, colon, kidney, thyroid, and malignant mesothelioma",
      journal: "Hum Pathol",
      year: 2010,
      doi: "10.1016/j.humpath.2009.06.014",
    }),
    "24721826": article({
      pmid: "24721826",
      title: "Napsin A is a specific marker for ovarian clear cell adenocarcinoma",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2014.61",
    }),
    "22288963": article({
      pmid: "22288963",
      title:
        "Napsin A, a new marker for lung adenocarcinoma, is complementary and more sensitive and specific than thyroid transcription factor 1 in the differential diagnosis of primary pulmonary carcinoma: evaluation of 1674 cases by tissue microarray",
      journal: "Arch Pathol Lab Med",
      year: 2012,
      doi: "10.5858/arpa.2011-0320-OA",
    }),
    "24479710": article({
      pmid: "24479710",
      title: "Napsin A is a useful marker for metastatic adenocarcinomas of pulmonary origin",
      journal: "Histopathology",
      year: 2014,
      doi: "10.1111/his.12383",
    }),
    "21164283": article({
      pmid: "21164283",
      title:
        "Subclassification of non-small cell lung carcinomas lacking morphologic differentiation on biopsy specimens: Utility of an immunohistochemical panel containing TTF-1, napsin A, p63, and CK5/6",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182036d05",
    }),
    "26799356": article({
      pmid: "26799356",
      title: "Utility of TTF-1 and Napsin-A in the work-up of malignant effusions",
      journal: "Diagn Cytopathol",
      year: 2016,
      doi: "10.1002/dc.23442",
    }),
    "24651909": article({
      pmid: "24651909",
      title: "Napsin-A, TTF-1, EGFR, and ALK Status Determination in Lung Primary and Metastatic Mucin-Producing Adenocarcinomas",
      journal: "Int J Surg Pathol",
      year: 2014,
      doi: "10.1177/1066896914527609",
    }),
    "25971546": article({
      pmid: "25971546",
      title: "Napsin A is frequently expressed in clear cell carcinoma of the ovary and endometrium",
      journal: "Hum Pathol",
      year: 2015,
      doi: "10.1016/j.humpath.2015.03.008",
    }),
    "23681073": article({
      pmid: "23681073",
      title: "Napsin A expression in anaplastic, poorly differentiated, and micropapillary pattern thyroid carcinomas",
      journal: "Am J Surg Pathol",
      year: 2013,
      doi: "10.1097/PAS.0b013e318283b7b2",
    }),
  },
};
