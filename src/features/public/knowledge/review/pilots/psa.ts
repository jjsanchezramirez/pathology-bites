import type { Pilot } from "./types";
import { article } from "./sources";

/** PSA (/m/psa): a drafted marker review, not yet reviewed. */
export const PSA: Pilot = {
  slug: "psa",
  gene: "KLK3",
  markdown: `## Overview
Prostate-specific antigen (PSA) is kallikrein 3, a serine protease encoded by *KLK3* on 19q13. It is secreted by the luminal cells of the prostate into seminal fluid, where it liquefies the semen coagulum. Its expression depends on androgen receptor signalling. The immunostain is used to confirm prostatic origin in poorly differentiated or metastatic carcinoma and to separate high-grade prostatic adenocarcinoma from urothelial carcinoma. PSA is a lineage marker and does not separate benign from malignant prostatic glands.

## Normal tissue
Cytoplasmic and apical staining of the secretory (luminal) cells of prostatic acini and ducts, with staining of luminal secretions. Basal cells, urothelium, seminal vesicle epithelium and stroma are negative. The periurethral glands of the male urethra stain like prostatic glands. In women, the periurethral Skene glands are the homologue of the prostate and also express PSA.{7525428} Weak staining has been described in kidney, parotid gland and pancreas.{8739470}

> Benign prostatic glands next to the tumour are the internal positive control. In a metastasis there is no internal control, so a negative stain needs an external control run on the same slide.

## Diagnostic use
### Metastatic carcinoma of possible prostatic origin
- PSA is part of the work-up of a metastatic adenocarcinoma of unknown primary in a man.
- In 69 hormone-naive metastases on tissue microarray, PSA was positive in 94.2%, prostatic acid phosphatase (PSAP) in 98.6% and NKX3.1 in 98.6%. NKX3.1 stained 1 of 349 non-prostatic tumours, an invasive lobular carcinoma of the breast.{20588175}
- In 58 lymph node and 39 distant metastases, PSA, prostate-specific membrane antigen (PSMA) and androgen receptor were the most sensitive single markers at 97%, 94% and 91%. Combining PSA with PSMA or androgen receptor raised sensitivity to 98% in nodal and 100% in distant metastases. ERG was the only marker that detected fewer than 70% of metastases. The authors recommend at least two prostatic markers.{24925052}
- In a smaller series of 15 prostatic metastases, PSA stained only 8 (53%), while HOXB13 stained all 15 with strong staining in more than 75% of cells. Two of 12 metastatic urothelial carcinomas showed weak, focal HOXB13.{26590121}
- A negative PSA does not exclude prostatic origin. NKX3.1, PSAP, PSMA and HOXB13 are added when morphology or the clinical setting suggests prostate cancer.

### Prostatic adenocarcinoma versus urothelial carcinoma
- On tissue microarray, PSA stained 97.4% of 38 Gleason score 8 to 10 prostatic adenocarcinomas. In whole sections of 41 further high-grade tumours selected for variable PSA, a mean of 18.8% of cells were moderately to strongly positive, compared with 42.5% to 53.7% for P501S, PSMA and NKX3.1.{17667550}
- In the same study high molecular weight cytokeratin and p63 stained 91.4% and 82.9% of 35 high-grade urothelial carcinomas, and prostatic carcinomas showed at most 2% weakly positive cells.{17667550}
- In 111 prostatic and 138 urothelial carcinomas, PSA was positive in 100% of the prostatic tumours but also in 9.4% of the urothelial tumours. NKX3.1 stained 88.3% of prostatic and none of the urothelial carcinomas. GATA3 stained 84.8% of urothelial and none of the prostatic carcinomas.{27498545}
- A practical panel pairs PSA and NKX3.1 with GATA3, p63 and high molecular weight cytokeratin (see p63).

### Treated and castration-resistant carcinoma
Androgen deprivation lowers PSA production, and staining declines as tumours progress to castration-resistant disease.{24925052} Pancytokeratin highlights the treated infiltrate when its cells look histiocytic or atrophic. NKX3.1, PSMA and androgen receptor are added before calling a treated metastasis non-prostatic.

### Neuroendocrine prostate cancer
Small cell carcinoma of the prostate is usually PSA negative. In 95 cases, PSA stained 19% of the small cell components, P501S 28% and PSMA 25%, often focally, and 60% were negative for all three. TTF-1 was positive in 52.3%, so it does not separate a prostatic primary from a lung primary.{18162772} A coexisting acinar adenocarcinoma, when present, retains PSA.

### PSA outside the prostate
- Salivary duct carcinoma can express PSA, and one reported case secreted it into serum at levels typical of metastatic prostate cancer while remaining PSAP negative.{8712181}
- Ductal and apocrine breast carcinomas showed variable PSA in 20% and 28% of small series.{8739470}
- Adenocarcinoma of the female periurethral Skene glands resembles prostatic adenocarcinoma, expresses PSA and can raise serum PSA.{7525428}
- Primary extramammary Paget disease of the scrotum was PSA positive in 1 of 13 men tested; that patient had a history of prostate cancer, but NKX3.1 and prostein were negative and GCDFP-15 positive.{31290785}
- Cystitis glandularis, urethral polyps with prostatic-type epithelium and the anal glands of men can also stain.

### Serum PSA
Serum PSA is a screening and monitoring test and is distinct from tissue staining. It rises with benign prostatic hyperplasia, prostatitis and instrumentation as well as with carcinoma. A low serum level does not exclude a prostatic primary: in prostatic small cell carcinoma the median serum PSA was 4.0 ng/mL, although some patients had values above 1,000 ng/mL.{18162772} Non-prostatic tumours such as salivary duct carcinoma and Skene gland carcinoma can raise serum PSA.{8712181}{7525428}

## Negative or weak staining
| Diagnosis | PSA | Other markers |
|---|---|---|
| **Prostatic** | | |
| Gleason score 8 to 10 adenocarcinoma | Often patchy, with few strongly positive cells{17667550} | NKX3.1, PSMA, P501S{17667550} |
| Small cell neuroendocrine carcinoma | Positive in 19%, often focal{18162772} | Synaptophysin, chromogranin, INSM1; TTF-1 in about half{18162772} |
| Metastasis after androgen deprivation | Reduced{24925052} | NKX3.1, PSMA, androgen receptor{24925052} |
| **Mimics** | | |
| Urothelial carcinoma | Usually negative; 9.4% positive in one series{27498545} | GATA3, p63, high molecular weight cytokeratin{27498545} |
| Basal cells of benign glands | Negative | p63, high molecular weight cytokeratin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- PSA staining is uneven in high-grade and metastatic prostatic carcinoma. Use at least two prostatic markers before excluding the prostate.{24925052}{17667550}
- PSA is not absolutely specific. Salivary duct carcinoma, some breast carcinomas, Skene gland carcinoma and occasional urothelial carcinomas stain.{8712181}{8739470}{27498545} A PSA-positive tumour with an apocrine or breast-like morphology needs GATA3, GCDFP-15 and NKX3.1.
- Polyclonal antibodies give more background and cross-reactivity than monoclonal clones. PSA in secretions can diffuse from damaged glands into stroma and nearby cells, so staining limited to intraluminal secretions or stroma is not tumour positivity.
- A positive stain does not distinguish carcinoma from benign prostatic tissue. Use basal cell markers and AMACR for that question.
- Neuroendocrine prostatic carcinoma is often negative for all prostatic markers; its prostatic origin may rest on an associated acinar component or the clinical history.{18162772}

## Synonyms
[[x-names]]
`,
  sources: {
    "20588175": article({
      pmid: "20588175",
      title: "NKX3.1 as a marker of prostatic origin in metastatic tumors",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181e6cbf3",
    }),
    "24925052": article({
      pmid: "24925052",
      title: "Comparison of different prostatic markers in lymph node and distant metastases of prostate cancer",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2014.77",
    }),
    "26590121": article({
      pmid: "26590121",
      title: "HOXB13 as an immunohistochemical marker of prostatic origin in metastatic tumors",
      journal: "APMIS",
      year: 2016,
      doi: "10.1111/apm.12483",
    }),
    "17667550": article({
      pmid: "17667550",
      title: "Immunohistochemical differentiation of high-grade prostate carcinoma from urothelial carcinoma",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e31802f5d33",
    }),
    "27498545": article({
      pmid: "27498545",
      title: "Differential Immunohistochemical Profiles for Distinguishing Prostate Carcinoma and Urothelial Carcinoma",
      journal: "J Pathol Transl Med",
      year: 2016,
      doi: "10.4132/jptm.2016.06.14",
    }),
    "18162772": article({
      pmid: "18162772",
      title: "Small cell carcinoma of the prostate. A morphologic and immunohistochemical study of 95 cases",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318058a96b",
    }),
    "8712181": article({
      pmid: "8712181",
      title: "Salivary duct carcinoma secreting prostate-specific antigen",
      journal: "Am J Clin Pathol",
      year: 1996,
      doi: "10.1093/ajcp/106.2.242",
    }),
    "8739470": article({
      pmid: "8739470",
      title: "Immunohistochemical labelling for prostate specific antigen in non-prostatic tissues",
      journal: "Pathol Res Pract",
      year: 1996,
      doi: "10.1016/S0344-0338(96)80226-3",
    }),
    "7525428": article({
      pmid: "7525428",
      title: "Skene's gland adenocarcinoma with increased serum level of prostate-specific antigen",
      journal: "Gynecol Oncol",
      year: 1994,
      doi: "10.1006/gyno.1994.1294",
    }),
    "31290785": article({
      pmid: "31290785",
      title: "Extramammary Paget Disease of the Scrotum: A Contemporary Clinicopathologic Analysis of 20 Cases in the United States",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2020,
      doi: "10.1097/PAI.0000000000000789",
    }),
  },
};
