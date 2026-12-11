import type { Pilot } from "./types";
import { article } from "./sources";

/** INI1 (/m/ini1): a drafted marker review, not yet reviewed. */
export const INI1: Pilot = {
  slug: "ini1",
  gene: "SMARCB1",
  markdown: `## Overview
INI1 (also called BAF47 or hSNF5) is a core subunit of the SWI/SNF (BAF) chromatin remodelling complex, encoded by the tumour suppressor gene *SMARCB1* on 22q11.23. Biallelic inactivation by deletion, mutation or translocation removes the protein from the nucleus. Because every normal nucleated cell expresses INI1, the stain is read as retained or lost, and loss counts only when non-neoplastic cells in the same section stain. Complete loss defines rhabdoid tumours and several other tumour types. Mosaic loss, a mixture of positive and negative tumour nuclei, is seen in schwannomas of hereditary schwannoma syndromes.

## Normal tissue
Nuclear staining of all nucleated cells, including epithelium, stromal cells, endothelium, lymphocytes, glia and neurons.{25007146} Staining is strong and uniform. Cytoplasmic staining is not interpreted.

> Endothelial cells, lymphocytes and stromal cells within or next to the tumour are the internal positive control. A tumour can be called INI1 deficient only when these cells show clear nuclear staining in the same area.

## Diagnostic use
### Atypical teratoid/rhabdoid tumour
All 20 atypical teratoid/rhabdoid tumours (AT/RTs) in one series lacked nuclear INI1, while most other paediatric central nervous system tumours, including primitive neuroectodermal tumours, retained it. Of 8 tumours that were hard to classify, 7 retained INI1 and had no *SMARCB1* alteration, and the one negative case had a *SMARCB1* mutation.{15105654} The WHO 5th edition defines AT/RT by loss of SMARCB1 or, rarely, SMARCA4, and recognises three molecular groups (SHH, TYR and MYC). Cribriform neuroepithelial tumour is also SMARCB1 deficient.

### Malignant rhabdoid tumour of kidney and soft tissue
Loss of INI1 was found in all 44 malignant rhabdoid tumours tested (29 renal and 15 extrarenal). All 45 other paediatric soft tissue tumours retained nuclear staining, including Ewing sarcoma, Wilms tumour, desmoplastic small round cell tumour, synovial sarcoma and rhabdomyosarcoma.{15489652} A germline *SMARCB1* alteration (rhabdoid tumour predisposition syndrome) is present in a subset of patients, especially infants and those with more than one tumour.

### Epithelioid sarcoma
Complete loss was present in 127 of 136 (93%) epithelioid sarcomas: 58 of 64 (91%) conventional, 61 of 64 (95%) proximal-type and all 8 hybrid tumours. INI1 was retained in all 54 metastatic carcinomas, 12 embryonal carcinomas, 20 melanomas, 20 epithelioid mesotheliomas, 20 epithelioid angiosarcomas, 10 epithelioid haemangioendotheliomas, 7 anaplastic large cell lymphomas and 5 histiocytic sarcomas.{19033866} Epithelioid sarcoma is keratin and EMA positive and often CD34 positive, and some antibodies to ERG stain it, so INI1 is used to separate it from epithelioid vascular tumours and carcinoma.

### SMARCB1-deficient renal medullary carcinoma
All 5 renal medullary carcinomas in one series showed complete loss, as did 2 paediatric rhabdoid tumours of the kidney. Ten high-grade renal cell carcinomas (5 with rhabdoid features) and 2 urothelial carcinomas retained INI1.{18327209} The tumour occurs mainly in young patients with sickle cell trait. The WHO 5th edition names tumours with the same features in patients without a haemoglobinopathy SMARCB1-deficient medullary-like or undifferentiated renal cell carcinoma.

### Poorly differentiated chordoma
All 4 poorly differentiated chordomas in one series lacked INI1, and 3 had a deletion at the *SMARCB1* locus by FISH. Ten conventional chordomas retained strong staining. All chordomas expressed brachyury, while all 8 AT/RTs were brachyury negative.{21057957} Poorly differentiated chordoma affects children and young adults and arises mainly in the clivus and skull base.

### SMARCB1-deficient sinonasal carcinoma
Loss of INI1 was found in 9 of 142 (6%) sinonasal carcinomas. These tumours formed nests and sheets of basaloid and rhabdoid cells without squamous or glandular differentiation and had been diagnosed as non-keratinising squamous cell carcinoma, sinonasal undifferentiated carcinoma, myoepithelial carcinoma or adenocarcinoma. FISH showed *SMARCB1* deletion in 6 of 8, and none had HPV or *NUTM1* alterations. Six of the 9 patients presented with T4 disease and 4 died of disease.{25007146}

### Mosaic loss in schwannomas
A mosaic pattern was seen in 93% of schwannomas from familial schwannomatosis, 55% from sporadic schwannomatosis and 83% from neurofibromatosis type 2, but in only 5% of solitary sporadic schwannomas.{18422762} Mosaic loss supports a hereditary schwannoma syndrome but does not separate schwannomatosis from neurofibromatosis type 2.

### Loss in a subset of tumours
- Epithelioid malignant peripheral nerve sheath tumour: 12 of 24 (50%) lacked INI1, while all 20 metastatic melanomas retained it.{19033866} INI1 loss favours epithelioid malignant peripheral nerve sheath tumour over melanoma when both are S100 positive and melanocytic markers are negative.
- Myoepithelial carcinoma of soft tissue: 2 of 22 (9%) lacked INI1 in the same series.{19033866}
- Extraskeletal myxoid chondrosarcoma: 4 of 24 tumours lacked INI1. Two had homozygous deletion or frameshift mutation of *SMARCB1*, none of the 4 had a detectable major fusion transcript, and 3 showed rhabdoid features.{18580682}

## Negative or weak staining
| Diagnosis | INI1 | Other markers |
|---|---|---|
| **Complete loss** | | |
| Atypical teratoid/rhabdoid tumour | Lost in 20 of 20{15105654} | EMA, SMA, GFAP (variable) |
| Malignant rhabdoid tumour | Lost in 44 of 44{15489652} | Keratin, EMA, vimentin |
| Epithelioid sarcoma | Lost in 93%{19033866} | Keratin, EMA, CD34 |
| Renal medullary carcinoma | Lost in 5 of 5{18327209} | Keratin, PAX8 (variable) |
| Poorly differentiated chordoma | Lost in 4 of 4{21057957} | Brachyury{21057957}, keratin |
| SMARCB1-deficient sinonasal carcinoma | Lost{25007146} | Keratin, p63 or p40 (variable) |
| **Mosaic or partial loss** | | |
| Schwannomatosis-associated schwannoma | Mosaic in 55% to 93%{18422762} | S100, SOX10 |
| Epithelioid malignant peripheral nerve sheath tumour | Lost in 50%{19033866} | S100, SOX10 |
| Extraskeletal myxoid chondrosarcoma | Lost in 4 of 24{18580682} | *NR4A3* rearrangement |
| **Retained in mimics** | | |
| Synovial sarcoma | Retained, variable or focal{15489652} | TLE1, SS18::SSX antibody |
| SMARCA4-deficient AT/RT | Retained{21566516} | SMARCA4 (BRG1) lost{21566516} |
| Carcinomas with rhabdoid features | Retained{18327209}{19033866} | Lineage markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Always find positive internal control cells before calling loss. Delayed or poor fixation, acid decalcification, necrosis and crush artefact weaken nuclear staining throughout a section and mimic loss.
- Reduced or patchy staining is not loss. In one series synovial sarcomas showed variable or focal nuclear staining.{15489652} Read INI1 as lost only when tumour nuclei are completely negative beside stained normal nuclei.
- Retained INI1 does not exclude a SWI/SNF-deficient rhabdoid tumour. An AT/RT with a homozygous *SMARCA4* nonsense mutation retained INI1 and lost SMARCA4 (BRG1).{21566516} SMARCA4-deficient undifferentiated tumours of the thorax and small cell carcinoma of the ovary, hypercalcaemic type, also have a rhabdoid look with retained INI1, so add SMARCA4 when INI1 is intact.
- Rhabdoid cytology is not specific. High-grade renal cell carcinomas with rhabdoid features retain INI1,{18327209} and so do melanomas and most carcinomas.{19033866}
- INI1 loss is shared by several unrelated tumours. Brachyury separates poorly differentiated chordoma from AT/RT,{21057957} and extraskeletal myxoid chondrosarcoma with INI1 loss and rhabdoid cells can be mistaken for malignant rhabdoid tumour.{18580682}
- Mosaic staining in a schwannoma reflects a hereditary syndrome, not malignancy.{18422762}

## Synonyms
[[x-names]]
`,
  sources: {
    "25007146": article({
      pmid: "25007146",
      title: "SMARCB1 (INI-1)-deficient carcinomas of the sinonasal tract",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000285",
    }),
    "15105654": article({
      pmid: "15105654",
      title: "Immunohistochemical analysis of hSNF5/INI1 in pediatric CNS neoplasms",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/00000478-200405000-00013",
    }),
    "15489652": article({
      pmid: "15489652",
      title: "Immunohistochemical analysis of hSNF5/INI1 distinguishes renal and extra-renal malignant rhabdoid tumors from other pediatric soft tissue tumors",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000141390.14548.34",
    }),
    "19033866": article({
      pmid: "19033866",
      title: "Loss of INI1 expression is characteristic of both conventional and proximal-type epithelioid sarcoma",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181882c54",
    }),
    "18327209": article({
      pmid: "18327209",
      title: "Renal medullary carcinoma: rhabdoid features and the absence of INI1 expression as markers of aggressive behavior",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.2008.44",
    }),
    "21057957": article({
      pmid: "21057957",
      title: "Loss of SMARCB1/INI1 expression in poorly differentiated chordomas",
      journal: "Acta Neuropathol",
      year: 2010,
      doi: "10.1007/s00401-010-0767-x",
    }),
    "18422762": article({
      pmid: "18422762",
      title: "Immunohistochemical analysis supports a role for INI1/SMARCB1 in hereditary forms of schwannomas, but not in solitary, sporadic schwannomas",
      journal: "Brain Pathol",
      year: 2008,
      doi: "10.1111/j.1750-3639.2008.00155.x",
    }),
    "18580682": article({
      pmid: "18580682",
      title:
        "SMARCB1/INI1 protein expression in round cell soft tissue sarcomas associated with chromosomal translocations involving EWS: a special reference to SMARCB1/INI1 negative variant extraskeletal myxoid chondrosarcoma",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318161781a",
    }),
    "21566516": article({
      pmid: "21566516",
      title: "Nonsense mutation and inactivation of SMARCA4 (BRG1) in an atypical teratoid/rhabdoid tumor showing retained SMARCB1 (INI1) expression",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182196a39",
    }),
  },
};
