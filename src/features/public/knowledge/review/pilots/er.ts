import type { Pilot } from "./types";
import { article } from "./sources";

/** ER (/m/er): a drafted marker review, not yet reviewed. */
export const ER: Pilot = {
  slug: "er",
  gene: "ESR1",
  markdown: `## Overview
Oestrogen receptor alpha (ER) is a nuclear hormone receptor and ligand-activated transcription factor encoded by *ESR1* on 6q25. Diagnostic antibodies detect ER alpha, not ER beta (*ESR2*). In breast carcinoma ER predicts benefit from endocrine therapy. In other settings it supports a breast or Müllerian origin and is read with GATA3, PAX8 and WT1.

## Normal tissue
Nuclear staining of a subset of luminal epithelial cells in breast ducts and lobules, endometrial glands and stroma (strongest in the proliferative phase), endocervical glands, fallopian tube epithelium, ovarian stroma, myometrium and the squamous epithelium of the cervix and vagina. Myoepithelial cells are negative. Only nuclear staining is counted.

> Normal breast epithelium next to the tumour is the internal positive control and shows a mixture of positive and negative luminal cells. A tumour reported as ER negative or ER low should have a positive internal or external control.{31928404}

## Diagnostic use
### Breast carcinoma: testing and reporting
- ER is tested on all invasive breast carcinomas and on ductal carcinoma in situ by validated immunohistochemistry.{31928404}
- Tumours with 1% to 100% positive tumour nuclei are ER positive, and those with less than 1% are ER negative. Tumours with 1% to 10% positive nuclei are reported as ER Low Positive with an explanatory comment, because data on endocrine benefit in this group are limited. Control status is reported for results of 0% to 10%.{31928404}
- Cold ischaemia time of 1 hour or less and fixation in 10% neutral buffered formalin for 6 to 72 hours are recommended, since delayed or inadequate fixation lowers staining.{31928404}

### Allred score
The Allred score adds a proportion score (0, none; 1, less than 1%; 2, 1% to 10%; 3, 11% to 33%; 4, 34% to 66%; 5, more than 66%) to an intensity score (0 to 3) for a total of 0 to 8. In 1,982 breast cancers, a total score above 2, corresponding to as few as 1% to 10% weakly positive cells, predicted benefit from adjuvant endocrine therapy.{10334533}

### ER-low positive tumours
Tumours with 1% to 10% ER staining are molecularly heterogeneous. In one series, only 24% of tumours with 1% to 9% positive cells were ER positive by *ESR1* mRNA, and 48% were basal-like by PAM50, with an ER-related gene signature similar to ER-negative cancers. Overall survival in this group lay between that of ER-negative and strongly ER-positive cancers.{22291085}

### Metastatic carcinoma of unknown primary
ER positivity in a metastatic adenocarcinoma favours breast or gynaecological origin. GATA3 separates the two: it was positive in all 56 non-triple-negative breast carcinomas and negative in all 12 ER-positive metastatic endometrial and ovarian carcinomas in one study.{26274030} PAX8 and WT1 support a Müllerian primary.

### Gynaecological primaries
- Endometrioid carcinoma of the endometrium is usually ER and vimentin positive with patchy p16, whereas usual-type (HPV-associated) endocervical adenocarcinoma is ER negative or weak, vimentin negative and diffusely p16 positive. The panel works best in low-grade tumours and has several exceptions.{23134447}
- Diffuse, strong p16 in all tumour cells was seen in 22 of 23 endocervical adenocarcinomas but in only 3 of 29 endometrioid carcinomas.{12819388}
- Low-grade serous carcinoma, high-grade serous carcinoma of the ovary and tube, and low-grade endometrial stromal sarcoma are usually ER positive. Clear cell carcinoma and mucinous carcinoma of the ovary are usually negative.

### Other ER-positive tumours
Leiomyoma, aggressive angiomyxoma, angiomyofibroblastoma, cellular angiofibroma and mammary-type myofibroblastoma are usually ER positive. Endocrine mucin-producing sweat gland carcinoma and primary cutaneous mucinous carcinoma are ER positive and can be mistaken for metastatic breast carcinoma. Meningioma more often expresses progesterone receptor than ER.

## Negative or weak staining
| Diagnosis | ER | Other markers |
|---|---|---|
| **Breast** | | |
| Triple-negative carcinoma, including most metaplastic carcinomas | Less than 1%{31928404} | GATA3, SOX10, TRPS1 |
| ER-low positive carcinoma | 1% to 10%{31928404} | Often basal-like by gene expression{22291085} |
| Apocrine carcinoma | Usually negative | Androgen receptor, GCDFP-15 |
| **Gynaecological** | | |
| Usual-type endocervical adenocarcinoma | Negative or weak{23134447} | p16 (diffuse){12819388}, HPV ISH, CEA |
| Clear cell carcinoma, ovary and endometrium | Usually negative | Napsin A, HNF1B |
| Mucinous carcinoma of the ovary | Usually negative | CK7, CK20 (variable), PAX8 (variable) |
| **Other** | | |
| Lung adenocarcinoma | Negative with SP1; positive in a subset with 6F11{11845849}{29465823} | TTF-1, napsin A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Detection of ER in lung adenocarcinoma depends on the clone. Clone 6F11 stained 56% to 80% of primary lung adenocarcinomas while clone 1D5 stained none,{11845849} and clone SP1 was negative in all 29 lung adenocarcinoma cytology samples tested.{29465823} Do not diagnose metastatic breast carcinoma in the lung on ER alone.
- ER-positive carcinoma is not breast-specific. Endometrial, ovarian, cutaneous adnexal and other carcinomas express ER; add GATA3, PAX8 and WT1 when the primary is uncertain.{26274030}
- Delayed fixation, under-fixation and acid decalcification can produce false negative results. Check the internal control before reporting ER negative or ER low.{31928404}
- Score only invasive carcinoma. Entrapped normal ducts and adjacent ductal carcinoma in situ are excluded from the percentage.

## Synonyms
[[x-names]]
`,
  sources: {
    "31928404": article({
      pmid: "31928404",
      title: "Estrogen and Progesterone Receptor Testing in Breast Cancer: ASCO/CAP Guideline Update",
      journal: "J Clin Oncol",
      year: 2020,
      doi: "10.1200/JCO.19.02309",
    }),
    "10334533": article({
      pmid: "10334533",
      title:
        "Estrogen receptor status by immunohistochemistry is superior to the ligand-binding assay for predicting response to adjuvant endocrine therapy in breast cancer",
      journal: "J Clin Oncol",
      year: 1999,
      doi: "10.1200/JCO.1999.17.5.1474",
    }),
    "22291085": article({
      pmid: "22291085",
      title: "Estrogen receptor (ER) mRNA and ER-related gene expression in breast cancers that are 1% to 10% ER-positive by immunohistochemistry",
      journal: "J Clin Oncol",
      year: 2012,
      doi: "10.1200/JCO.2011.36.2574",
    }),
    "26274030": article({
      pmid: "26274030",
      title: "GATA3 immunohistochemistry expression in histologic subtypes of primary breast carcinoma and metastatic breast carcinoma cytology",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000505",
    }),
    "23134447": article({
      pmid: "23134447",
      title: "New developments in endocervical glandular lesions",
      journal: "Histopathology",
      year: 2013,
      doi: "10.1111/his.12012",
    }),
    "12819388": article({
      pmid: "12819388",
      title: "p16 immunoreactivity may assist in the distinction between endometrial and endocervical adenocarcinoma",
      journal: "Int J Gynecol Pathol",
      year: 2003,
      doi: "10.1097/01.PGP.0000055172.04957.2F",
    }),
    "11845849": article({
      pmid: "11845849",
      title: "Detection of estrogen receptor by immunohistochemistry in pulmonary adenocarcinoma",
      journal: "Ann Thorac Surg",
      year: 2002,
      doi: "10.1016/s0003-4975(01)03358-6",
    }),
    "29465823": article({
      pmid: "29465823",
      title: "Differential expression of various clones of estrogen receptor in cell block preparation of lung adenocarcinoma",
      journal: "Diagn Cytopathol",
      year: 2018,
      doi: "10.1002/dc.23910",
    }),
  },
};
