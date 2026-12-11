import type { Pilot } from "./types";
import { article } from "./sources";

/** BRG1 (/m/brg1): a drafted marker review, not yet reviewed. */
export const BRG1: Pilot = {
  slug: "brg1",
  gene: "SMARCA4",
  markdown: `## Overview
BRG1 is one of the two mutually exclusive ATPase subunits of the SWI/SNF (BAF) chromatin remodelling complex, encoded by the tumour suppressor gene *SMARCA4* on 19p13.2. The other ATPase is BRM, encoded by *SMARCA2*. Normal nucleated cells express BRG1, so the stain is read as retained or lost, and loss counts only when non-neoplastic cells in the same section stain. Biallelic inactivation, usually by truncating mutation or deletion, removes the protein from the nucleus. Loss is the defining finding in small cell carcinoma of the ovary, hypercalcaemic type, and in thoracic SMARCA4-deficient undifferentiated tumour, and it occurs in subsets of carcinomas of the lung, endometrium, gastrointestinal tract and sinonasal tract. See INI1 for SMARCB1-deficient tumours.

## Normal tissue
Strong nuclear staining of epithelial cells, stromal cells, endothelium, lymphocytes, glia and neurons in all organs. Cytoplasmic staining is not interpreted.

> Lymphocytes, endothelial cells and fibroblasts within the tumour are the internal positive control. A tumour can be called BRG1 deficient only when these cells show clear nuclear staining in the same area.

## Diagnostic use
### Thoracic SMARCA4-deficient undifferentiated tumour
- In 12 tumours (11 men, median age 39 years, most heavy smokers with emphysema), all showed complete absence (8) or diffuse severe reduction (4) of BRG1. CD34, SOX2 and SALL4 were each expressed in 10 of 12 and keratin in 6 of 12. BRM was deficient in 11 of 12 and claudin-4 was negative in all 8 tested. Median survival was 7 months.{28256572}
- A comparison of 22 SMARCA4-deficient thoracic sarcomatoid tumours with 45 SMARCA4-deficient non-small cell carcinomas found adjacent non-small cell carcinoma in 5 tumours and focal TTF-1 or p40 in 4 more. All patients but one smoked, and tumour mutation burden was high. The undifferentiated tumours were larger, occurred at a younger age and had worse survival, and lack of claudin-4, BRM co-deficiency and stem cell marker expression set them apart from the carcinomas.{31751681} The tumour is now regarded as an undifferentiated carcinoma rather than a sarcoma.
- Keratin is often weak or focal, so the tumour can be mistaken for lymphoma, melanoma, germ cell tumour or sarcoma. BRG1 is added to any undifferentiated thoracic tumour with rhabdoid or epithelioid cells and weak keratin.

### SMARCA4-deficient non-small cell carcinoma
Of 20 non-small cell carcinomas found by screening to lack BRG1, 15 were solid adenocarcinomas, 3 were rhabdoid and 2 were mucinous. Eighteen of 20 were CK7 positive, HepPar-1 positive and TTF-1 negative. None had an *EGFR* mutation or an *ALK* or *ROS1* rearrangement, and 9 of 12 sequenced tumours had both *SMARCA4* and *TP53* mutations.{28555282} Unlike the undifferentiated thoracic tumour, these carcinomas retain claudin-4.{31751681}

### Small cell carcinoma of the ovary, hypercalcaemic type
- Deleterious germline *SMARCA4* mutations segregated with disease in four families. BRG1 was lost in 38 of 40 tumours, and at least one germline or somatic deleterious *SMARCA4* mutation was found in 30 of 32.{24658002}
- In a series of 56 tumours, 54 showed complete absence of BRG1, and the 2 with retained staining had a *SMARCA4* alteration. All 217 other interpretable tumours retained BRG1, giving a sensitivity of 96.6% and a specificity of 100%. INI1 was retained in all 37 tumours tested.{27100627}
- A germline variant is present in a subset of patients, so a BRG1-deficient result in a young woman supports referral for genetic counselling.

### Dedifferentiated and undifferentiated endometrial carcinoma
- In 30 dedifferentiated endometrial carcinomas, 15 (50%) showed loss of BRG1 with BRM (37%) or of INI1 with BRM (13%) in the undifferentiated component. The low-grade endometrioid component retained BRG1, BRG1 and INI1 loss were mutually exclusive, and all 31 grade 3 endometrioid carcinomas retained both proteins. Most BRG1/BRM-deficient tumours (73%) were mismatch repair deficient.{26743474}
- In dedifferentiated carcinomas with intact BRG1 and INI1, 12 of 24 had concurrent inactivating mutations of *ARID1A* and *ARID1B*. ARID1B was lost in the undifferentiated component and retained in the endometrioid component, and these tumours behaved as aggressively as BRG1- or INI1-deficient ones.{27562491}
- A panel of BRG1, INI1, ARID1A and ARID1B on the undifferentiated component detects SWI/SNF loss in most cases.

### Gastrointestinal tract
In 13 undifferentiated or rhabdoid carcinomas of the gastrointestinal tract, 12 had lost at least one SWI/SNF subunit: INI1 in 5, BRM in 10, BRG1 in 2 and ARID1A in 2. BRG1 and BRM loss did not occur together, and neither did BRG1 and INI1 loss.{26551623}

### Sinonasal tract
Ten SMARCA4-deficient sinonasal carcinomas (patients aged 20 to 67 years) had complete loss of BRG1 with retained INI1. All tumours tested were keratin positive and negative for CK5, p63, p16 and NUT. Synaptophysin was positive in 9 of 10, mostly focal and weak, and 6 tumours had first been diagnosed as small cell or large cell neuroendocrine carcinoma. Four of 6 patients with follow-up died of disease.{31934917}

### Atypical teratoid/rhabdoid tumour and rhabdoid tumour predisposition syndrome 2
- A small subset of atypical teratoid/rhabdoid tumours (AT/RTs) retain INI1 and lose BRG1. In the index case, a supratentorial AT/RT in a 9-month-old boy had no *SMARCB1* alteration and a homozygous *SMARCA4* nonsense mutation.{21566516}
- Two sisters with rhabdoid tumours lacking *SMARCB1* mutations carried a germline *SMARCA4* nonsense mutation, with loss of the second allele in the tumours by uniparental disomy.{20137775} Germline *SMARCA4* inactivation defines rhabdoid tumour predisposition syndrome 2, which also underlies familial small cell carcinoma of the ovary, hypercalcaemic type.{24658002}

## Negative or weak staining
| Diagnosis | BRG1 | Other markers |
|---|---|---|
| **Defining loss** | | |
| Small cell carcinoma of the ovary, hypercalcaemic type | Lost in 54 of 56{27100627} | INI1 retained{27100627} |
| Thoracic SMARCA4-deficient undifferentiated tumour | Lost or severely reduced in 12 of 12{28256572} | BRM lost, CD34, SOX2, SALL4; claudin-4 negative{28256572} |
| SMARCA4-deficient AT/RT | Lost{21566516} | INI1 retained{21566516} |
| SMARCA4-deficient sinonasal carcinoma | Lost in 10 of 10{31934917} | Keratin; p63 and NUT negative{31934917} |
| **Loss in a subset** | | |
| Non-small cell lung carcinoma | Lost in a subset{28555282} | CK7, HepPar-1; TTF-1 negative{28555282} |
| Dedifferentiated endometrial carcinoma | Lost with BRM in 37%{26743474} | INI1, ARID1B, mismatch repair proteins |
| Undifferentiated gastrointestinal carcinoma | Lost in 2 of 13{26551623} | INI1, BRM, ARID1A |
| **Retained in mimics** | | |
| Ovarian and soft tissue mimics of small cell carcinoma, hypercalcaemic type | Retained in 217 of 217; heterogeneous and weak in 13%{27100627} | Lineage markers |
| Grade 3 endometrioid carcinoma | Retained in 31 of 31{26743474} | Mismatch repair proteins |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Always find positive internal control cells before calling loss. Poor fixation, necrosis, crush artefact and decalcification weaken nuclear staining and mimic loss.
- Heterogeneous, weak staining is not loss. It was seen in 13% of tumours that mimic small cell carcinoma of the ovary, hypercalcaemic type, all of which kept nuclear staining in at least part of the tumour, so only complete absence supports that diagnosis.{27100627}
- Diffuse severe reduction, rather than absence, was the pattern in 4 of 12 thoracic undifferentiated tumours.{28256572} When tumour nuclei are uniformly much fainter than the internal control, add BRM or sequencing.
- Separate clonal from subclonal loss. In dedifferentiated endometrial carcinoma, loss is confined to the undifferentiated component and the endometrioid component retains BRG1.{26743474} Regional loss that matches a change in morphology is meaningful; scattered negative nuclei without a morphological correlate are not evidence of a SMARCA4-deficient tumour.
- Retained BRG1 does not exclude a *SMARCA4* alteration. Two hypercalcaemic type small cell carcinomas with retained staining had *SMARCA4* alterations.{27100627}
- Retained INI1 does not exclude a rhabdoid tumour. Stain for BRG1 when INI1 is intact in a rhabdoid tumour.{21566516}
- SMARCA4-deficient lung adenocarcinoma is TTF-1 negative and HepPar-1 positive, a profile that can suggest hepatocellular carcinoma.{28555282} Focal synaptophysin in SMARCA4-deficient sinonasal carcinoma can lead to a diagnosis of neuroendocrine carcinoma.{31934917}

## Synonyms
[[x-names]]
`,
  sources: {
    "28256572": article({
      pmid: "28256572",
      title: "Clinicopathological and molecular characterization of SMARCA4-deficient thoracic sarcomas with comparison to potentially related entities",
      journal: "Mod Pathol",
      year: 2017,
      doi: "10.1038/modpathol.2017.11",
    }),
    "31751681": article({
      pmid: "31751681",
      title:
        "SMARCA4-Deficient Thoracic Sarcomatoid Tumors Represent Primarily Smoking-Related Undifferentiated Carcinomas Rather Than Primary Thoracic Sarcomas",
      journal: "J Thorac Oncol",
      year: 2020,
      doi: "10.1016/j.jtho.2019.10.023",
    }),
    "28555282": article({
      pmid: "28555282",
      title:
        "SMARCA4-deficient pulmonary adenocarcinoma: clinicopathological, immunohistochemical, and molecular characteristics of a novel aggressive neoplasm with a consistent TTF1neg/CK7pos/HepPar-1pos immunophenotype",
      journal: "Virchows Arch",
      year: 2017,
      doi: "10.1007/s00428-017-2148-5",
    }),
    "24658002": article({
      pmid: "24658002",
      title: "Germline and somatic SMARCA4 mutations characterize small cell carcinoma of the ovary, hypercalcemic type",
      journal: "Nat Genet",
      year: 2014,
      doi: "10.1038/ng.2931",
    }),
    "27100627": article({
      pmid: "27100627",
      title:
        "Loss of SMARCA4 (BRG1) protein expression as determined by immunohistochemistry in small-cell carcinoma of the ovary, hypercalcaemic type distinguishes these tumours from their mimics",
      journal: "Histopathology",
      year: 2016,
      doi: "10.1111/his.12988",
    }),
    "26743474": article({
      pmid: "26743474",
      title: "Loss of switch/sucrose non-fermenting complex protein expression is associated with dedifferentiation in endometrial carcinomas",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2015.155",
    }),
    "27562491": article({
      pmid: "27562491",
      title: "Concurrent ARID1A and ARID1B inactivation in endometrial and ovarian dedifferentiated carcinomas",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2016.156",
    }),
    "26551623": article({
      pmid: "26551623",
      title:
        "SWI/SNF Complex-deficient Undifferentiated/Rhabdoid Carcinomas of the Gastrointestinal Tract: A Series of 13 Cases Highlighting Mutually Exclusive Loss of SMARCA4 and SMARCA2 and Frequent Co-inactivation of SMARCB1 and SMARCA2",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000554",
    }),
    "31934917": article({
      pmid: "31934917",
      title: "SMARCA4-deficient Sinonasal Carcinoma: A Series of 10 Cases Expanding the Genetic Spectrum of SWI/SNF-driven Sinonasal Malignancies",
      journal: "Am J Surg Pathol",
      year: 2020,
      doi: "10.1097/PAS.0000000000001428",
    }),
    "21566516": article({
      pmid: "21566516",
      title: "Nonsense mutation and inactivation of SMARCA4 (BRG1) in an atypical teratoid/rhabdoid tumor showing retained SMARCB1 (INI1) expression",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182196a39",
    }),
    "20137775": article({
      pmid: "20137775",
      title: "Germline nonsense mutation and somatic inactivation of SMARCA4/BRG1 in a family with rhabdoid tumor predisposition syndrome",
      journal: "Am J Hum Genet",
      year: 2010,
      doi: "10.1016/j.ajhg.2010.01.013",
    }),
  },
};
