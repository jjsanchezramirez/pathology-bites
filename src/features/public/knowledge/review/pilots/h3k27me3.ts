import type { Pilot } from "./types";
import { article } from "./sources";

/** H3K27me3 (/m/h3k27me3): a drafted marker review, not yet reviewed. */
export const H3K27ME3: Pilot = {
  slug: "h3k27me3",
  markdown: `## Overview
H3K27me3 is histone H3 trimethylated at lysine 27, a repressive chromatin mark placed by polycomb repressive complex 2 (PRC2). The catalytic subunit is EZH2, and EED and SUZ12 are required for its activity. The antibody detects the modified histone, not a single gene product, so the stain reports the state of the whole PRC2 pathway. Loss follows homozygous inactivation of *SUZ12* or *EED* in malignant peripheral nerve sheath tumour (MPNST){26585554}{26645727} and H3 K27M mutation or EZHIP overexpression in diffuse midline glioma.{34759345} Posterior fossa group A ependymoma also shows global reduction of the mark.{28733933} Like INI1, it is read as retained or lost against an internal control.

## Normal tissue
Nuclear staining of all nucleated cells, including endothelium, fibroblasts, lymphocytes, glia, neurons and epithelium. Cytoplasmic staining is not interpreted.

> Endothelial cells and lymphocytes within the tumour are the internal positive control. In H3 K27M mutant gliomas the mark was lowered or absent in tumour cells but kept in endothelial cells and infiltrating lymphocytes.{23414300} Loss is called only when these cells stain strongly in the same field.

## Diagnostic use
### Malignant peripheral nerve sheath tumour
- PRC2 inactivation through *SUZ12* or *EED* mutation is found in 70% to 90% of MPNSTs.{26585554}
- In 100 MPNSTs, complete loss was seen in 51%: 49% of sporadic, 70% of NF1-associated and all 10 radiation-associated tumours, and in none of 10 epithelioid MPNSTs. A further 6% showed heterogeneous staining. Loss rose with grade, from 29% of low-grade to 83% of high-grade tumours.{26585554}
- With clone C36B11, 69% of 68 MPNSTs lost the mark (61% complete, 7% partial). Loss was seen in 95% of sporadic and 91% of radiotherapy-related tumours but in 60% of NF1-related high-grade tumours. All 5 epithelioid MPNSTs retained staining.{26645727}
- In a tissue microarray study of 162 MPNSTs, loss was seen in 34%, and tumours with loss had shorter survival in two independent cohorts.{26990975}
- Epithelioid MPNST retains H3K27me3 and often loses INI1 (see INI1). Retained staining does not exclude conventional MPNST, because a third to two thirds of cases keep the mark in published series.{26585554}{26645727}{26990975}

### Separation from benign nerve sheath tumours
- All 97 neurofibromas in one series retained H3K27me3, including 8 atypical and 24 plexiform tumours. One of 44 schwannomas showed loss.{26990975}
- All 20 cellular schwannomas and all 10 atypical neurofibromas retained the mark in a second series.{26585554}
- Atypical neurofibromatous neoplasm of uncertain biological potential, the term used for NF1-associated tumours with atypia between neurofibroma and low-grade MPNST, usually retains staining. Because low-grade MPNSTs often retain it as well,{26585554} retained staining does not separate the two; loss in such a lesion favours MPNST.

### Separation from other spindle cell sarcomas
- In 200 mimics, loss was limited to 4 of 20 unclassified postradiation sarcomas. All monophasic synovial sarcomas, leiomyosarcomas, dedifferentiated liposarcomas, malignant solitary fibrous tumours, low-grade fibromyxoid sarcomas, spindle cell melanomas, spindle cell rhabdomyosarcomas, gastrointestinal stromal tumours and fibrosarcomatous dermatofibrosarcoma protuberans retained it.{26585554}
- Spindle and desmoplastic melanomas, synovial sarcomas and myoepithelial tumours all retained staining in a second series.{26645727}
- A third study found loss in 9 of 15 synovial sarcomas and 3 of 8 fibrosarcomatous dermatofibrosarcoma protuberans.{26990975} Use a fusion-specific stain or molecular test for synovial sarcoma rather than H3K27me3.

### Diffuse midline glioma, H3 K27-altered
H3K27me3 was lowered or absent in tumour cells of 6 of 20 paediatric glioblastomas, and all 6 carried an *H3F3A* K27M mutation. All other paediatric glial and glioneuronal tumours tested showed strong staining.{23414300} Global loss of the mark is the shared feature of diffuse midline glioma, H3 K27-altered, whether it arises from K27M mutation of *H3F3A* or *HIST1H3B/C* or from overexpression of EZHIP in H3 wild-type tumours.{34759345} H3 K27M and EZHIP antibodies identify the mechanism, and H3K27me3 loss supports the diagnosis when K27M staining is negative.

### Posterior fossa ependymoma
In 112 childhood posterior fossa ependymomas with DNA methylation data, global reduction of H3K27me3 separated group A from group B tumours with 99% sensitivity and 100% specificity. Reduced staining also identified patients with worse outcome in two independent cohorts of 133 and 97 patients.{28733933} Group B tumours retain the mark. Group A tumours often overexpress EZHIP.

### Meningioma
Of 232 meningiomas, 25 showed staining only in vessels with all tumour cells negative, and 13 were equivocal. Complete loss in tumour cells was associated with faster progression and with *NF2* and *SUFU* mutations. It added prognostic information in WHO grade 2 tumours and in grade 1 and 2 tumours combined, but not within grade 3.{29627952}

## Negative or weak staining
| Diagnosis | H3K27me3 | Other markers |
|---|---|---|
| **Loss common** | | |
| MPNST, radiation-associated | Lost in 10 of 10{26585554}; 91%{26645727} | S100 and SOX10 focal or negative |
| MPNST, sporadic | Lost in 49%{26585554} to 95%{26645727} | S100 and SOX10 focal or negative |
| MPNST, NF1-associated | Lost in 60% to 70%{26585554}{26645727} | S100 and SOX10 focal or negative |
| Diffuse midline glioma, H3 K27-altered | Lost{23414300}{34759345} | H3 K27M, EZHIP, ATRX, p53 |
| Posterior fossa ependymoma, group A | Globally reduced{28733933} | EZHIP |
| **Loss in a subset** | | |
| Meningioma | Lost in 25 of 232{29627952} | Grade, *CDKN2A/B* status |
| Unclassified postradiation sarcoma | Lost in 4 of 20{26585554} | |
| Synovial sarcoma | Lost in 9 of 15 in one series; retained in others{26990975}{26585554} | TLE1, SS18::SSX antibody |
| **Retained** | | |
| Epithelioid MPNST | Retained{26585554}{26645727} | S100, SOX10 diffuse; INI1 often lost |
| Neurofibroma, atypical neurofibroma | Retained{26990975}{26585554} | S100, SOX10, CD34 |
| Cellular schwannoma | Retained{26585554} | S100, SOX10 diffuse |
| Posterior fossa ependymoma, group B | Retained{28733933} | |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Partial or heterogeneous loss occurs in MPNST (6% to 7% of cases){26585554}{26645727} and in meningioma, where 13 of 232 tumours were equivocal.{29627952} Report complete loss only when all tumour cells are negative beside strongly stained endothelium and lymphocytes.
- Weak or absent internal control staining from poor fixation, decalcification or old cut sections mimics loss. Repeat the stain on another block before reporting.
- Loss is not specific for MPNST. It occurs in some postradiation sarcomas{26585554} and, in one series, in synovial sarcoma and fibrosarcomatous dermatofibrosarcoma protuberans.{26990975} Interpret it with morphology, S100, SOX10 and fusion testing.
- Retained staining does not exclude MPNST, particularly in low-grade, NF1-associated and epithelioid tumours.{26585554}{26645727}
- In the brain, loss alone does not identify the mechanism. Add H3 K27M and EZHIP, and remember that group A posterior fossa ependymoma also shows global loss.{28733933}

## Synonyms
[[x-names]]
`,
  sources: {
    "26585554": article({
      pmid: "26585554",
      title: "Loss of H3K27 trimethylation distinguishes malignant peripheral nerve sheath tumors from histologic mimics",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2015.134",
    }),
    "26645727": article({
      pmid: "26645727",
      title: "Loss of H3K27me3 Expression Is a Highly Sensitive Marker for Sporadic and Radiation-induced MPNST",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000564",
    }),
    "26990975": article({
      pmid: "26990975",
      title:
        "Loss of H3K27 tri-methylation is a diagnostic marker for malignant peripheral nerve sheath tumors and an indicator for an inferior survival",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2016.45",
    }),
    "23414300": article({
      pmid: "23414300",
      title:
        "Evaluation of histone 3 lysine 27 trimethylation (H3K27me3) and enhancer of Zest 2 (EZH2) in pediatric glial and glioneuronal tumors shows decreased H3K27me3 in H3F3A K27M mutant glioblastomas",
      journal: "Brain Pathol",
      year: 2013,
      doi: "10.1111/bpa.12042",
    }),
    "34759345": article({
      pmid: "34759345",
      title: "Pharmaco-proteogenomic profiling of pediatric diffuse midline glioma to inform future treatment strategies",
      journal: "Oncogene",
      year: 2022,
      doi: "10.1038/s41388-021-02102-y",
    }),
    "28733933": article({
      pmid: "28733933",
      title:
        "Immunohistochemical analysis of H3K27me3 demonstrates global reduction in group-A childhood posterior fossa ependymoma and is a powerful predictor of outcome",
      journal: "Acta Neuropathol",
      year: 2017,
      doi: "10.1007/s00401-017-1752-4",
    }),
    "29627952": article({
      pmid: "29627952",
      title: "Loss of histone H3K27me3 identifies a subset of meningiomas with increased risk of recurrence",
      journal: "Acta Neuropathol",
      year: 2018,
      doi: "10.1007/s00401-018-1844-9",
    }),
  },
};
