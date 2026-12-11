import type { Pilot } from "./types";
import { article } from "./sources";

/** GCDFP-15 (/m/gcdfp-15): a drafted marker review, not yet reviewed. */
export const GCDFP15: Pilot = {
  slug: "gcdfp-15",
  gene: "PIP",
  markdown: `## Overview
Gross cystic disease fluid protein 15 (GCDFP-15) is a 15 kDa secreted glycoprotein encoded by *PIP* (prolactin-inducible protein) on 7q34. It was first isolated from the fluid of breast cysts and is also present in saliva, tears, sweat and seminal fluid. Its expression is driven by androgen receptor signalling, which explains its link with apocrine differentiation. The common antibody clone is BRST-2. The immunostain marks apocrine and some glandular breast differentiation and is used for metastatic breast carcinoma, apocrine tumours and extramammary Paget disease. It is specific but insensitive.

## Normal tissue
Granular cytoplasmic staining of apocrine sweat glands of the axilla, groin, anogenital skin, eyelid (Moll glands) and external ear canal, and of apocrine metaplasia in the breast. A subset of luminal cells in normal breast lobules stains weakly. Serous acini and ducts of the salivary glands and the lacrimal glands are also positive. Myoepithelial cells, squamous epithelium and stroma are negative.

> Apocrine metaplasia within a breast specimen and apocrine glands in skin are reliable internal positive controls. Staining is often patchy in tumours, so a small biopsy can be falsely negative.

## Diagnostic use
### Metastatic breast carcinoma
- In 105 breast carcinomas and 585 non-mammary tumours, GCDFP-15 had a sensitivity of 74% and a specificity of 95%. The positive non-breast tumours were mostly salivary gland, sweat gland and prostatic carcinomas; once these were excluded, specificity rose to 99%. Primary breast tumours and their metastases stained concordantly.{2542151}
- Later studies found lower sensitivity. In 121 breast carcinomas, GCDFP-15 stained 23.1% and mammaglobin 55.4%. Mammaglobin also stained 8.1% of 544 non-breast tumours, so it is more sensitive and less specific than GCDFP-15.{17145637}
- In malignant effusions from 62 metastatic breast carcinomas, GCDFP-15 was positive in 5.2%, against 22.4% for mammaglobin, 63.8% for ER and 93.5% for GATA3.{26465236}
- GATA3 and, more recently, TRPS1 have replaced GCDFP-15 as the first-line breast markers. GCDFP-15 is now added to a panel for its specificity (see ER).

### Triple-negative breast carcinoma
- GCDFP-15 is least sensitive in triple-negative tumours. In 207 triple-negative breast carcinomas compared with 152 lung adenocarcinomas, sensitivity and specificity were 20.8% and 98% for GCDFP-15, 30.4% and 98.7% for GATA3, and 62.3% and 100% for SOX10. Mammaglobin and androgen receptor were less specific. The suggested order for a lung nodule in a woman with a history of triple-negative carcinoma is SOX10, then GATA3, then GCDFP-15; only 6.3% of tumours expressed none of these.{30628926}
- TRPS1 was positive in 86% of metaplastic and 86% of non-metaplastic triple-negative carcinomas, compared with 21% and 51% for GATA3.{33011748}

### Apocrine carcinoma of the breast
Apocrine carcinoma has abundant granular eosinophilic cytoplasm and the steroid receptor profile of apocrine epithelium: ER and progesterone receptor negative and androgen receptor positive. GCDFP-15 is often strongly positive. Among 58 molecular apocrine carcinomas defined by gene expression, 57% were GCDFP-15 positive and 67% were HER2 3+; 94% had one or the other, while none of 13 basal-like controls did.{23663520}

### Salivary duct carcinoma and other salivary tumours
Salivary duct carcinoma resembles high-grade ductal carcinoma of the breast and shares its apocrine phenotype: androgen receptor, GCDFP-15 and frequently HER2 are positive. Wick and colleagues found GCDFP-15 in salivary gland carcinomas as a group.{2542151} Metastatic salivary duct carcinoma and apocrine breast carcinoma cannot be separated by GCDFP-15; the clinical history and site of the primary are needed.

### Extramammary Paget disease
- Primary (cutaneous) extramammary Paget disease arises in apocrine-bearing skin and is usually CK7 positive, GCDFP-15 positive and CK20 negative. Secondary Paget disease from anorectal adenocarcinoma is CK20 positive and GCDFP-15 negative, and secondary disease from urothelial carcinoma is CK7 and CK20 positive, GCDFP-15 negative and uroplakin III positive.{12094381}
- In perianal Paget disease, 2 cases without an underlying carcinoma were GCDFP-15 and CK7 positive and CK20 negative, while 3 cases with rectal adenocarcinoma were CK7 and CK20 positive and GCDFP-15 negative.{9870855}
- In 72 primary genital cases, GATA3 stained 100% of intraepithelial lesions and GCDFP-15 stained 65%. GCDFP-15 was positive in 82% of women and 49% of men, and it stained fewer tumour cells than GATA3.{28693610}
- GATA3 is also expressed in urothelial carcinoma, so it separates primary Paget disease from anorectal spread but not from urothelial spread. Uroplakin, p63 and the clinical findings are used for that question (see CK20, CK7).

### Sweat gland tumours
Apocrine adenoma, hidradenoma papilliferum, syringocystadenoma papilliferum and apocrine carcinoma of skin express GCDFP-15. Sweat gland carcinomas were among the positive non-breast tumours in the original series.{2542151} Positivity therefore does not separate a primary cutaneous adnexal carcinoma from a cutaneous metastasis of breast carcinoma.

## Negative or weak staining
| Diagnosis | GCDFP-15 | Other markers |
|---|---|---|
| **Breast** | | |
| Triple-negative carcinoma | Positive in 20.8%{30628926} | SOX10{30628926}, TRPS1{33011748}, GATA3 |
| Metastatic carcinoma in effusions | Positive in 5.2%{26465236} | GATA3{26465236}, ER |
| **Paget disease** | | |
| Secondary to anorectal adenocarcinoma | Negative{12094381}{9870855} | CK20, CDX2 |
| Secondary to urothelial carcinoma | Negative{12094381} | CK20, uroplakin III{12094381}, GATA3 |
| **Other carcinomas** | | |
| Lung adenocarcinoma | Positive in 2%{30628926} | TTF-1, napsin A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Sensitivity for breast carcinoma is low, especially in metastases, triple-negative tumours and cytology samples. A negative result does not argue against breast origin.{17145637}{26465236}{30628926}
- GCDFP-15 is not breast-specific. Salivary gland, sweat gland and prostatic carcinomas can be positive, and 3 of 152 lung adenocarcinomas stained in one series.{2542151}{30628926}
- Positivity reflects apocrine differentiation. Apocrine metaplasia, apocrine adenosis and benign apocrine skin tumours all stain and should not be read as carcinoma.
- In men, GCDFP-15 is less often positive in primary genital Paget disease than in women; GATA3 and CK7 are more sensitive.{28693610}
- Staining is often focal and granular. Use an internal control such as apocrine glands or apocrine metaplasia before reporting a negative result.

## Synonyms
[[x-names]]
`,
  sources: {
    "2542151": article({
      pmid: "2542151",
      title:
        "Gross cystic disease fluid protein-15 as a marker for breast cancer: immunohistochemical analysis of 690 human neoplasms and comparison with alpha-lactalbumin",
      journal: "Hum Pathol",
      year: 1989,
      doi: "10.1016/0046-8177(89)90137-8",
    }),
    "17145637": article({
      pmid: "17145637",
      title: "Mammaglobin vs GCDFP-15: an immunohistologic validation survey for sensitivity and specificity",
      journal: "Am J Clin Pathol",
      year: 2007,
      doi: "10.1309/TDP92PQLDE2HLEET",
    }),
    "26465236": article({
      pmid: "26465236",
      title: "Young investigator challenge: The utility of GATA3 immunohistochemistry in the evaluation of metastatic breast carcinomas in malignant effusions",
      journal: "Cancer Cytopathol",
      year: 2015,
      doi: "10.1002/cncy.21574",
    }),
    "30628926": article({
      pmid: "30628926",
      title:
        "SOX10, GATA3, GCDFP15, Androgen Receptor, and Mammaglobin for the Differential Diagnosis Between Triple-negative Breast Cancer and TTF1-negative Lung Adenocarcinoma",
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001216",
    }),
    "33011748": article({
      pmid: "33011748",
      title: "TRPS1: a highly sensitive and specific marker for breast carcinoma, especially for triple-negative breast cancer",
      journal: "Mod Pathol",
      year: 2021,
      doi: "10.1038/s41379-020-00692-8",
    }),
    "23663520": article({
      pmid: "23663520",
      title: "Molecular apocrine breast cancers are aggressive estrogen receptor negative tumors overexpressing either HER2 or GCDFP15",
      journal: "Breast Cancer Res",
      year: 2013,
      doi: "10.1186/bcr3421",
    }),
    "12094381": article({
      pmid: "12094381",
      title: "Uroplakin-III to distinguish primary vulvar Paget disease from Paget disease secondary to urothelial carcinoma",
      journal: "Hum Pathol",
      year: 2002,
      doi: "10.1053/hupa.2002.124787",
    }),
    "9870855": article({
      pmid: "9870855",
      title:
        "Perianal Paget's disease: distinguishing primary and secondary lesions using immunohistochemical studies including gross cystic disease fluid protein-15 and cytokeratin 20 expression",
      journal: "Arch Pathol Lab Med",
      year: 1998,
      doi: null,
    }),
    "28693610": article({
      pmid: "28693610",
      title:
        "GATA3 is a sensitive marker for primary genital extramammary paget disease: an immunohistochemical study of 72 cases with comparison to gross cystic disease fluid protein 15",
      journal: "Diagn Pathol",
      year: 2017,
      doi: "10.1186/s13000-017-0638-z",
    }),
  },
};
