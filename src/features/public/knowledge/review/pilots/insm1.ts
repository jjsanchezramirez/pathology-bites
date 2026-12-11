import type { Pilot } from "./types";
import { article } from "./sources";

/** INSM1 (/m/protein-insm1): a drafted marker review, not yet reviewed. */
export const INSM1: Pilot = {
  slug: "protein-insm1",
  gene: "INSM1",
  markdown: `## Overview
INSM1 (insulinoma-associated protein 1) is a zinc-finger transcription factor encoded by the intronless gene *INSM1* on 20p11, first cloned from an insulinoma. It is expressed transiently in embryonic neuroendocrine tissue, where it is thought to link the end of cell division with neuroendocrine and neuroepithelial differentiation.{26386079} Staining is nuclear and crisp, which makes it easier to read than the granular cytoplasmic staining of synaptophysin and chromogranin in small, crushed or cytology samples. INSM1 is used with synaptophysin and chromogranin, and it is more specific than CD56 (see synaptophysin, chromogranin and CD56).{30154579} Its sensitivity varies by site, and it is lower in gastrointestinal neuroendocrine tumours than in the lung.

## Normal tissue
In adult tissues INSM1 is restricted to the nuclei of neuroendocrine cells, and no staining was found in non-neuroendocrine tissue.{26386079} Adult brain, including gliotic brain, is negative; nuclear staining is seen only in developing neurons.{29490065}

> Pancreatic islets and the scattered endocrine cells of gastrointestinal crypts and bronchial mucosa are convenient internal positive controls.

## Diagnostic use
### Neuroendocrine neoplasms overall
In the first large immunohistochemical study, INSM1 stained 88.3% of 129 neuroendocrine neoplasms and only 1 of 27 neoplasms without a neuroendocrine or neuroepithelial component.{26386079}

### Lung and thoracic tumours
- In thoracic tumours, INSM1 stained 94.9% of small cell carcinomas and 91.3% of large cell neuroendocrine carcinomas, compared with 74.4% and 78.3% for a combined panel of synaptophysin, chromogranin and CD56. All typical and atypical carcinoids and mediastinal paragangliomas were positive, and only 3.3% of adenocarcinomas and 4.2% of squamous cell carcinomas stained. Overall sensitivity was 96.4%, against 87.4% for the traditional panel.{28719469}
- In 345 primary lung tumours, INSM1 stained 98% of small cell carcinomas (synaptophysin 100%, CD56 95%, chromogranin 83%) but only 75% of large cell neuroendocrine carcinomas (CD56 92%, synaptophysin 88%, chromogranin 46%). All carcinoids were positive except one atypical carcinoid. Specificity for neuroendocrine tumours was 97%, similar to chromogranin (98%) and higher than synaptophysin (90%) and CD56 (87%). Primary tumours and matched metastases stained concordantly.{30154579}

### Small biopsies and cytology
- In 74 lung tumours diagnosed on cytology cell blocks, INSM1 stained 38 of 41 small cell carcinomas (93%), 9 of 10 carcinoids and the single large cell neuroendocrine carcinoma, and none of 22 non-neuroendocrine tumours. Chromogranin stained only 35% of the small cell carcinomas. Cell block and paired surgical specimens agreed in all 20 cases.{29360191}
- In 100 small cell carcinomas sampled by small biopsy and cytoblock, INSM1 was positive in 81%, fewer than p16 (95%), TTF-1 (89%) and CD56 (84%), and agreement between paired biopsy and cytoblock was poor (kappa 0.182). The authors suggested starting with INSM1 and adding CD56, p16 and TTF-1 when it is negative.{30385371}

### Merkel cell carcinoma
All 56 Merkel cell carcinomas expressed INSM1, in more than 75% of nuclei in 89% and with strong intensity in 85%. Synaptophysin, CK20 and chromogranin stained 96%, 92% and 32%. None of 50 basaloid skin tumours, including basal cell and squamous cell carcinoma, stained. All 5 nodal metastases of other neuroendocrine neoplasms were also positive, so INSM1 does not separate Merkel cell carcinoma from metastatic neuroendocrine carcinoma.{30080705} CK20, neurofilament and TTF-1 make that distinction (see CK20 and TTF-1).

### Gastrointestinal and pancreatic neuroendocrine neoplasms
INSM1 stained 16 of 17 gastric, 17 of 18 pancreatic, 13 of 18 small bowel, 17 of 21 colonic and 26 of 36 appendiceal neuroendocrine neoplasms. It was positive in 82.9% of well-differentiated tumours and 85.0% of neuroendocrine carcinomas. Its sensitivity (80.9%) was lower than that of synaptophysin (99.1%), CD56 (95.3%) and chromogranin (88%), and its specificity was higher (95.7%, against 86.0% to 87.3%).{32128564} In the gut, synaptophysin remains the first-line marker and INSM1 adds specificity.

### Head and neck, paraganglioma and medullary thyroid carcinoma
In 97 head and neck neuroendocrine tumours, INSM1 had a sensitivity of 99.0%. Positive types included middle ear adenoma, pituitary neuroendocrine tumour, paraganglioma, medullary thyroid carcinoma, olfactory neuroblastoma, small cell and large cell neuroendocrine carcinoma and sinonasal teratocarcinosarcoma. Of 626 non-neuroendocrine tumours, 97.6% were negative.{29438167}

### Central nervous system
INSM1 stained 87% of 94 medulloblastomas and all central neurocytomas and pituitary tumours. Other high-grade embryonal tumours and high-grade gliomas showed patchy or rare staining.{29490065}

### Extraskeletal myxoid chondrosarcoma
In 31 *NR4A3*-rearranged extraskeletal myxoid chondrosarcomas, 28 (90%) were INSM1 positive, diffusely in 17. Of 187 histological mimics, 94% were negative.{29327709}

## Negative or weak staining
| Diagnosis | INSM1 | Other markers |
|---|---|---|
| **Neuroendocrine neoplasms** | | |
| Large cell neuroendocrine carcinoma, lung | Positive in 75%{30154579} to 91.3%{28719469} | Synaptophysin, CD56, chromogranin |
| Small cell carcinoma, small biopsy or cytoblock | Positive in 81% of 100{30385371} | p16, TTF-1, CD56{30385371} |
| Small bowel and appendiceal neuroendocrine tumours | Positive in 13 of 18 and 26 of 36{32128564} | Synaptophysin, chromogranin |
| **Other tumours** | | |
| Lung adenocarcinoma | Positive in 3.3%{28719469} | TTF-1, napsin A |
| Lung squamous cell carcinoma | Positive in 4.2%{28719469} | p40, CK5/6 |
| Basaloid skin tumours | Negative in 50 of 50{30080705} | BerEP4, p63, CK5/6 |
| Ewing sarcoma | Positive in 3 of 10, mostly focal{29327709} | CD99, NKX2.2 |
| Adult brain and gliosis | Negative{29490065} | Synaptophysin, NeuN |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A minority of lung adenocarcinomas and squamous cell carcinomas stain.{28719469} Focal INSM1 in a carcinoma without neuroendocrine morphology does not make it a neuroendocrine carcinoma.
- A negative result does not exclude a neuroendocrine neoplasm. Sensitivity is lower for large cell neuroendocrine carcinoma{30154579} and for small bowel and appendiceal tumours,{32128564} and staining in small biopsies and cytoblocks can be discordant.{30385371} Add synaptophysin and chromogranin when INSM1 is negative.
- INSM1 does not indicate the primary site. Merkel cell carcinoma and metastatic neuroendocrine carcinomas both stain.{30080705}
- Several non-neuroendocrine tumours express INSM1. Extraskeletal myxoid chondrosarcoma is usually positive, and Ewing sarcoma, ossifying fibromyxoid tumour, myoepithelioma and chordoma occasionally stain, mostly in fewer than 25% of cells.{29327709} Medulloblastoma and olfactory neuroblastoma are positive,{29490065}{29438167} and alveolar rhabdomyosarcoma and SMARCB1-deficient sinonasal carcinoma were the most frequent positives among head and neck non-neuroendocrine tumours.{29438167} Use myogenin, INI1 and CD99 in a small round cell tumour. Rhabdoid tumours, which are also SMARCB1 deficient, express the stem cell factor SALL4 (see SALL4 and INI1).
- Only nuclear staining counts.

## Synonyms
[[x-names]]
`,
  sources: {
    "26386079": article({
      pmid: "26386079",
      title: "INSM1: A Novel Immunohistochemical and Molecular Marker for Neuroendocrine and Neuroepithelial Neoplasms",
      journal: "Am J Clin Pathol",
      year: 2015,
      doi: "10.1309/AJCPGZWXXBSNL4VD",
    }),
    "29490065": article({
      pmid: "29490065",
      title: "INSM1 Expression Is Frequent in Primary Central Nervous System Neoplasms but Not in the Adult Brain Parenchyma",
      journal: "J Neuropathol Exp Neurol",
      year: 2018,
      doi: "10.1093/jnen/nly014",
    }),
    "28719469": article({
      pmid: "28719469",
      title:
        "INSM1 Demonstrates Superior Performance to the Individual and Combined Use of Synaptophysin, Chromogranin and CD56 for Diagnosing Neuroendocrine Tumors of the Thoracic Cavity",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000916",
    }),
    "30154579": article({
      pmid: "30154579",
      title:
        "Insulinoma-associated protein 1 (INSM1) is a sensitive and highly specific marker of neuroendocrine differentiation in primary lung neoplasms: an immunohistochemical study of 345 cases, including 292 whole-tissue sections",
      journal: "Mod Pathol",
      year: 2019,
      doi: "10.1038/s41379-018-0122-7",
    }),
    "29360191": article({
      pmid: "29360191",
      title: "Insulinoma-associated protein 1 is a sensitive and specific marker of neuroendocrine lung neoplasms in cytology specimens",
      journal: "Cancer Cytopathol",
      year: 2018,
      doi: "10.1002/cncy.21972",
    }),
    "30385371": article({
      pmid: "30385371",
      title:
        "Triple marker composed of p16, CD56, and TTF1 shows higher sensitivity than INSM1 for diagnosis of pulmonary small cell carcinoma: proposal for a rational immunohistochemical algorithm for diagnosis of small cell carcinoma in small biopsy and cytology specimens",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2018.10.016",
    }),
    "30080705": article({
      pmid: "30080705",
      title: "INSM1 Is More Sensitive and Interpretable than Conventional Immunohistochemical Stains Used to Diagnose Merkel Cell Carcinoma",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000001136",
    }),
    "32128564": article({
      pmid: "32128564",
      title: "INSM1 Is a Highly Specific Marker of Neuroendocrine Differentiation in Primary Neoplasms of the Gastrointestinal Tract, Appendix, and Pancreas",
      journal: "Am J Clin Pathol",
      year: 2020,
      doi: "10.1093/ajcp/aqaa014",
    }),
    "29438167": article({
      pmid: "29438167",
      title: "INSM1 is a Sensitive and Specific Marker of Neuroendocrine Differentiation in Head and Neck Tumors",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000001037",
    }),
    "29327709": article({
      pmid: "29327709",
      title: "INSM1 expression and its diagnostic significance in extraskeletal myxoid chondrosarcoma",
      journal: "Mod Pathol",
      year: 2018,
      doi: "10.1038/modpathol.2017.189",
    }),
  },
};
