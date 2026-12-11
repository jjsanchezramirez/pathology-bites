import type { Pilot } from "./types";
import { article } from "./sources";

/** CK17 (/m/ck17): a drafted marker review, not yet reviewed. */
export const CK17: Pilot = {
  slug: "ck17",
  gene: "KRT17",
  markdown: `## Overview
Keratin 17 (CK17) is a type I (acidic) intermediate filament protein encoded by *KRT17* in the type I keratin cluster on 17q21. It is one of the basal keratins, with CK5, CK6 and CK14, and is induced in activated and wounded squamous epithelium. Staining is cytoplasmic. Diagnostic uses fall into four groups: separating pancreatobiliary adenocarcinoma from adenocarcinomas of other sites, characterising basal-like breast carcinoma, assessing cervical squamous lesions together with p16, and, more recently, detecting urothelial neoplasia. High expression is an adverse prognostic factor in several carcinomas. Germline *KRT17* mutations cause pachyonychia congenita type 2 and steatocystoma multiplex. See CK5/6 and CK14 for the companion basal keratins.

## Normal tissue
With a keratin 17-specific monoclonal antibody, staining was confined to the basal cells of complex epithelia: glandular epithelium with a myoepithelial layer, urothelium and pseudostratified respiratory epithelium.{2481679} Myoepithelial cells of the breast, salivary and sweat glands and basal cells of the prostate and bronchus are therefore positive. Among the skin appendages, CK17 is expressed in the nail bed, hair follicle and sebaceous gland.{9767294} Endocervical reserve cells and immature squamous metaplasia express it strongly, while mature squamous metaplasia and normal ectocervical squamous epithelium are generally negative or weak.{24051697} Normal interfollicular epidermis, hepatocytes and most simple glandular epithelia are negative.

> Myoepithelial cells around normal breast ducts, basal cells of the prostate and bronchus, and the outer root sheath of hair follicles are internal positive controls.

## Diagnostic use
### Pancreatobiliary versus other adenocarcinoma
- In 88 primary tumours, CK17 was expressed by 38 of 46 (83%) pancreatic ductal carcinomas, 5 of 6 ampullary carcinomas of pancreatobiliary type and 17 of 24 (71%) intrahepatic cholangiocarcinomas, more than half of them diffusely. Only 8 of 184 (less than 5%) nonmucinous adenocarcinomas of other sites, including colon, breast, gynaecological tract, stomach, lung, prostate, thyroid, kidney and adrenal gland, and mesotheliomas stained, and only 3 diffusely.{15725805}
- MUC1 and CK17 together gave positive predictive values of 76% for pancreatic ductal carcinoma, 83% for pancreatobiliary-type ampullary carcinoma and 58% for cholangiocarcinoma. Intestinal, mucinous and signet ring cell adenocarcinomas of duodenal papillary origin expressed MUC2 and CDX2 instead.{15725805}
- CK17 supports but does not establish a pancreatobiliary primary. It does not separate pancreatic carcinoma from cholangiocarcinoma, and gastric and other upper gastrointestinal adenocarcinomas need site-specific markers and imaging. See CK7, CK19 and CK20.

### Basal-like breast carcinoma
- In more than 600 breast carcinomas on tissue microarrays, expression of CK17 or CK5/6 by tumour cells was associated with poor clinical outcome, and in node-negative carcinoma it was a prognostic factor independent of tumour size and grade.{12466114}
- In 995 invasive breast carcinomas, tumours negative for ER and HER2 expressed CK5 in 61.7%, CK5/6 in 50.5%, CK14 in 24.2% and CK17 in 23%. Tumours that were CK5 negative and CK17 positive had a better outcome than those positive for both keratins.{23588953} CK17 is therefore less sensitive than CK5 or CK5/6, and the usual surrogate panel is ER, HER2, CK5/6 and EGFR (see CK5/6).

### Cervical squamous lesions
- Atypical immature metaplasia is a descriptive term for a full-thickness basaloid lesion that is difficult to separate from high-grade squamous intraepithelial lesion (HSIL). In 75 cervical specimens and 20 such lesions, immature metaplasia was CK17 and p63 positive and p16 negative, while the dysplastic cells of CIN III were p16 positive and CK17 negative. Seventeen of the 20 lesions were reclassified as metaplasia (10) or CIN III (7). Three lesions expressed both CK17 and p16 and were classified as CIN III.{17394499}
- Other studies did not find a clean reciprocal pattern. In 295 cone biopsies, all atypical immature metaplasias with a metaplastic or low-grade phenotype expressed CK17 diffusely, but CK17 was also present, more often focally, in those with a high-grade phenotype, and its value was judged controversial.{23686439} A proteomic and tissue microarray study found KRT17 increased in HSIL and squamous cell carcinoma compared with normal ectocervix and low-grade lesions.{24051697}
- Block-type p16 is the primary stain for HSIL (see p16). CK17 can show that a basaloid lesion is metaplastic, but CK17 positivity does not exclude HSIL when p16 is diffusely positive.{17394499}{23686439}

### Squamous cell carcinoma
Squamous cell carcinomas of most sites express CK17, so it does not indicate the primary site; p40 and CK5/6 are the standard squamous markers (see p40). In cervical squamous cell carcinoma, high KRT17 expression was associated with poor survival (hazard ratio 14.76).{24051697}

### Urothelial neoplasia
Normal urothelium shows CK17 only in the basal layer.{2481679} In bladder biopsies, the median proportion of K17-positive cells was 70% in papillary urothelial neoplasm of low malignant potential, 30% in low-grade and 20% in high-grade papillary carcinoma and 35% in invasive carcinoma, against 0% to 10% in normal mucosa. With a threshold of 10% of cells, sensitivity was 89% and specificity 88% for carcinoma against normal urothelium. In 112 selected urine specimens, immunocytochemistry had a sensitivity of 100% and a specificity of 96%.{30443013} Comparison with reactive urothelial atypia was not part of this study, and the test is not a standard of care. See CK20 for the established CK20, CD44 and p53 panel.

### Pilosebaceous lesions and genodermatoses
Pachyonychia congenita type 2 combines hypertrophic nail dystrophy, multiple pilosebaceous cysts, natal teeth and hair abnormalities. Heterozygous *KRT17* missense mutations cause it, and the same mutation (R94C) produced pachyonychia congenita in one family and steatocystoma multiplex with little or no nail involvement in another.{9767294} Steatocystoma is lined by a thin squamous epithelium with a corrugated eosinophilic cuticle and flattened sebaceous lobules, a pattern that recalls the sebaceous duct, a site of normal CK17 expression. The diagnosis rests on morphology, and immunohistochemistry is rarely needed.

### Prognosis
High K17 expression marks aggressive disease in several carcinomas. In pancreatic ductal adenocarcinoma, K17 mRNA identified the subgroup with the shortest survival in two cohorts of 124 and 145 patients, and high K17 by immunohistochemistry was associated with decreased survival in a third cohort of 74.{31375762} Similar associations were reported in cervical squamous cell carcinoma{24051697} and breast carcinoma.{12466114} None of these is used in routine reporting.

## Negative or weak staining
| Diagnosis | CK17 | Other markers |
|---|---|---|
| **Adenocarcinoma** | | |
| Nonmucinous adenocarcinoma outside the pancreatobiliary tree, and mesothelioma | Positive in 8 of 184{15725805} | TTF-1, GATA3, PAX8, CDX2, NKX3.1 |
| Intestinal-type ampullary adenocarcinoma | Negative{15725805} | CDX2, MUC2{15725805} |
| **Breast** | | |
| Carcinoma negative for ER and HER2 | Positive in only 23%{23588953} | CK5, CK5/6, EGFR |
| **Cervix** | | |
| Mature squamous metaplasia and normal ectocervix | Generally negative or weak{24051697} | p16 negative |
| HSIL (CIN III) | Negative in one series{17394499}; increased in another{24051697} | p16 (block-type), Ki-67 |
| **Urothelium** | | |
| Normal urothelial mucosa | 0% to 10% of cells{30443013} | CK20 (umbrella cells only) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Immature squamous metaplasia and endocervical reserve cells are strongly CK17 positive.{24051697} Reactive and metaplastic basaloid epithelium in the cervix or elsewhere must not be read as neoplastic on the basis of CK17, and p16 is needed for the HSIL question.{17394499}
- CK17 and p16 coexpression occurs in high-grade lesions, so CK17 does not override diffuse block-type p16.{17394499}{23686439}
- About 5% of adenocarcinomas outside the pancreatobiliary tree express CK17, usually focally.{15725805} Diffuse staining is more meaningful than scattered positive cells.
- Basal and myoepithelial cells are positive. Entrapped benign ducts, residual myoepithelium or basal cells in a carcinoma can be mistaken for tumour staining.{2481679}
- A negative CK17 does not exclude basal-like breast carcinoma, since most tumours negative for ER and HER2 lack it.{23588953}

## Synonyms
[[x-names]]
`,
  sources: {
    "2481679": article({
      pmid: "2481679",
      title: "Patterns of expression of keratin 17 in human epithelia: dependency on cell position",
      journal: "J Cell Sci",
      year: 1989,
      doi: "10.1242/jcs.93.3.419",
    }),
    "9767294": article({
      pmid: "9767294",
      title: "Keratin 17 mutations cause either steatocystoma multiplex or pachyonychia congenita type 2",
      journal: "Br J Dermatol",
      year: 1998,
      doi: "10.1046/j.1365-2133.1998.02413.x",
    }),
    "24051697": article({
      pmid: "24051697",
      title:
        "Keratin 17 in premalignant and malignant squamous lesions of the cervix: proteomic discovery and immunohistochemical validation as a diagnostic and prognostic biomarker",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.166",
    }),
    "15725805": article({
      pmid: "15725805",
      title:
        "Immunohistochemical staining in the diagnosis of pancreatobiliary and ampulla of Vater adenocarcinoma: application of CDX2, CK17, MUC1, and MUC2",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000149708.12335.6a",
    }),
    "12466114": article({
      pmid: "12466114",
      title: "Expression of cytokeratins 17 and 5 identifies a group of breast carcinomas with poor clinical outcome",
      journal: "Am J Pathol",
      year: 2002,
      doi: "10.1016/S0002-9440(10)64476-8",
    }),
    "23588953": article({
      pmid: "23588953",
      title: "Characteristics of basal cytokeratin expression in breast cancer",
      journal: "Breast Cancer Res Treat",
      year: 2013,
      doi: "10.1007/s10549-013-2518-x",
    }),
    "17394499": article({
      pmid: "17394499",
      title: "CK17 and p16 expression patterns distinguish (atypical) immature squamous metaplasia from high-grade cervical intraepithelial neoplasia (CIN III)",
      journal: "Histopathology",
      year: 2007,
      doi: "10.1111/j.1365-2559.2007.02652.x",
    }),
    "23686439": article({
      pmid: "23686439",
      title:
        "p16(INK4a) immunoprofiles of squamous lesions of the uterine cervix-implications for the reclassification of atypical immature squamous metaplasia",
      journal: "Pathol Oncol Res",
      year: 2013,
      doi: "10.1007/s12253-013-9633-1",
    }),
    "30443013": article({
      pmid: "30443013",
      title: "Keratin 17 is a sensitive and specific biomarker of urothelial neoplasia",
      journal: "Mod Pathol",
      year: 2019,
      doi: "10.1038/s41379-018-0177-5",
    }),
    "31375762": article({
      pmid: "31375762",
      title: "Keratin 17 identifies the most lethal molecular subtype of pancreatic cancer",
      journal: "Sci Rep",
      year: 2019,
      doi: "10.1038/s41598-019-47519-4",
    }),
  },
};
