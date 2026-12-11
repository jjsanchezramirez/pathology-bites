import type { Pilot } from "./types";
import { article } from "./sources";

/** Brachyury (/m/brachyury): a drafted marker review, not yet reviewed. */
export const BRACHYURY: Pilot = {
  slug: "brachyury",
  gene: "TBXT",
  markdown: `## Overview
Brachyury is a T-box transcription factor encoded by *TBXT* (formerly *T*) on 6q27. It is required for formation of the notochord, and germline duplication of the gene is found in many familial chordomas.{28797506} Staining is nuclear. Brachyury marks notochordal differentiation and is the defining immunohistochemical marker of chordoma and benign notochordal cell tumour.{16538613}{28797506} Outside notochordal tumours, nuclear staining is common only in germ cell tumours and small cell carcinoma of the lung.{26099010}

## Normal tissue
Nuclear staining of the embryonic notochord. The adult nucleus pulposus is negative.{16538613} In a survey of normal adult organs, only rare cells in the seminiferous tubules were labelled.{26099010} Spermatogonia are positive.{18301055} Notochordal remnants, including ecchordosis physaliphora, are positive.

> Most normal tissues are negative, so there is no internal control in a typical bone or soft tissue biopsy. Use an external control such as chordoma or seminoma, and read only nuclear staining.

## Diagnostic use
### Chordoma
- Brachyury was expressed in all 53 chordomas in the first immunohistochemical study, in both chondroid and chordoid areas, and in none of more than 300 other neoplasms, including 163 cartilaginous tumours.{16538613}
- In a survey of 5229 tumours with a rabbit monoclonal antibody, 75 of 76 chordomas were positive; the one negative tumour was sarcomatous. All chondrosarcomas were negative.{26099010}
- Chondroid chordoma, with a hyaline cartilage-like matrix, keeps nuclear brachyury and is grouped with conventional chordoma in the WHO 5th edition.
- Extra-axial chordomas of bone and soft tissue are morphologically identical to axial tumours and are defined by brachyury expression.{18301055}

### Poorly differentiated and dedifferentiated chordoma
- Poorly differentiated chordoma retains brachyury and loses INI1 (SMARCB1) (see INI1). The two stains together separate it from atypical teratoid/rhabdoid tumour, which also lacks INI1 but is brachyury negative; in one paediatric series this pair led to revision of 4 diagnoses.{28777153}
- In 10 dedifferentiated chordomas, the conventional or chondroid component expressed cytokeratin and brachyury, while the high-grade sarcomatous component lost both. *TP53* mutations were found in the dedifferentiated component of 3 tumours, and median overall survival across 87 published cases was 20 months.{32427623}

### Benign notochordal cell tumour
All 13 benign notochordal cell tumours in one series expressed brachyury, AE1/AE3, EMA, S100 and vimentin. They differed from chordoma by absent extracellular matrix and vacuolated cells, and more often showed chromosome gains than losses.{30355586} Brachyury does not separate benign notochordal cell tumour from chordoma; imaging and morphology do.

### Chordoma versus chondrosarcoma
In 103 skull base chondroid tumours (79 chordomas and 24 chondrosarcomas), cytokeratin was the best single marker. Cytokeratin with brachyury detected chordoma with 98% sensitivity and 100% specificity. SOX9 stained both tumour types, and podoplanin was the only marker favouring chondrosarcoma.{18820665}

### Chordoma versus chordoid meningioma and other chordoid tumours
In a comparison of chordoid tumours of the skull base and spine, brachyury stained all 18 chordomas and none of the chordoid meningiomas, chordoid gliomas, skeletal or extraskeletal myxoid chondrosarcomas, low-grade chondrosarcomas or enchondromas. EMA stained 90% of chordoid meningiomas and 94% of chordomas and does not separate them; pankeratin stained all chordomas and 20% of chordoid meningiomas. GFAP was positive only in chordoid glioma.{19194275}

### Chordoma versus myoepithelial tumours
Myoepithelial tumours of soft tissue (mixed tumour, myoepithelioma and the tumour formerly called parachordoma) share keratin, S100 and a myxoid matrix with chordoma. Brachyury identified 2 soft tissue chordomas in the juxta-articular soft tissue of the thumb and wrist and was not detected in carcinomas, lymphomas or sarcomas.{18301055}

### Germ cell tumours and carcinomas
Nuclear brachyury was found in 74% of embryonal carcinomas, 45% of seminomas and 41% of small cell carcinomas of the lung. Pulmonary and pancreatic adenocarcinomas were positive in 3% to 4%, breast ductal and prostatic adenocarcinomas in less than 1%, and colorectal, hepatocellular, renal cell, squamous cell, thyroid and urothelial carcinomas and mesothelioma in none. Isolated melanomas, MPNSTs, rhabdomyosarcomas, synovial sarcomas and follicular lymphomas were positive.{26099010} Testicular germ cell tumours and haemangioblastomas were also positive in an earlier study.{18301055}

## Negative or weak staining
| Diagnosis | Brachyury | Other markers |
|---|---|---|
| **Notochordal tumours** | | |
| Dedifferentiated chordoma, sarcomatous component | Lost{32427623} | Cytokeratin also lost{32427623}; *TP53* mutation |
| **Chondroid and chordoid mimics** | | |
| Chondrosarcoma | Negative{16538613}{26099010} | Podoplanin (D2-40){18820665}, S100 |
| Chordoid meningioma | Negative{19194275} | EMA, D2-40, SSTR2 |
| Chordoid glioma | Negative{19194275} | GFAP{19194275}, TTF-1 |
| Extraskeletal myxoid chondrosarcoma | Negative{19194275} | *NR4A3* rearrangement |
| Myoepithelial tumours of soft tissue | Negative{18301055} | S100, SOX10, keratin, *EWSR1* or *PLAG1* rearrangement |
| **SMARCB1-deficient mimics** | | |
| Atypical teratoid/rhabdoid tumour | Negative{28777153} | INI1 lost |
| **Carcinomas** | | |
| Adenocarcinoma of lung or pancreas | Positive in 3% to 4%{26099010} | TTF-1, CK7 |
| Colorectal, renal cell, hepatocellular, squamous cell and urothelial carcinoma | Negative{26099010} | Lineage markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Count only nuclear staining. At higher antibody concentrations, breast carcinomas showed weak cytoplasmic and nuclear labelling that was absent at the working dilution.{26099010}
- Brachyury is not chordoma-specific. Embryonal carcinoma, seminoma and small cell lung carcinoma are often positive,{26099010} so add germ cell and neuroendocrine markers for a poorly differentiated tumour at an unusual site.
- A negative result in a high-grade sarcoma of the sacrum or skull base does not exclude dedifferentiated chordoma. Sample for a conventional component, which keeps brachyury.{32427623}
- Brachyury does not separate benign notochordal cell tumour from chordoma, nor poorly differentiated chordoma from conventional chordoma. Use imaging, morphology and INI1.{30355586}{28777153}
- Strong acid decalcification weakens nuclear staining in bone biopsies. Prefer EDTA-decalcified or undecalcified tissue and confirm the external control.

## Synonyms
[[x-names]]
`,
  sources: {
    "16538613": article({
      pmid: "16538613",
      title: "Brachyury, a crucial regulator of notochordal development, is a novel biomarker for chordomas",
      journal: "J Pathol",
      year: 2006,
      doi: "10.1002/path.1969",
    }),
    "26099010": article({
      pmid: "26099010",
      title:
        "Nuclear Brachyury Expression Is Consistent in Chordoma, Common in Germ Cell Tumors and Small Cell Carcinomas, and Rare in Other Carcinomas and Sarcomas: An Immunohistochemical Study of 5229 Cases",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000462",
    }),
    "18301055": article({
      pmid: "18301055",
      title:
        "Brachyury expression in extra-axial skeletal and soft tissue chordomas: a marker that distinguishes chordoma from mixed tumor/myoepithelioma/parachordoma in soft tissue",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31815b693a",
    }),
    "18820665": article({
      pmid: "18820665",
      title:
        "Brachyury, SOX-9, and podoplanin, new markers in the skull base chordoma vs chondrosarcoma differential: a tissue microarray-based comparative analysis",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.2008.144",
    }),
    "19194275": article({
      pmid: "19194275",
      title: "Distinguishing chordoid meningiomas from their histologic mimics: an immunohistochemical evaluation",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318194c566",
    }),
    "32427623": article({
      pmid: "32427623",
      title: "Dedifferentiated Chordoma: Clinicopathologic and Molecular Characteristics With Integrative Analysis",
      journal: "Am J Surg Pathol",
      year: 2020,
      doi: "10.1097/PAS.0000000000001501",
    }),
    "30355586": article({
      pmid: "30355586",
      title: "Benign notochordal cell tumour: clinicopathology and molecular profiling of 13 cases",
      journal: "J Clin Pathol",
      year: 2019,
      doi: "10.1136/jclinpath-2018-205441",
    }),
    "28777153": article({
      pmid: "28777153",
      title:
        "A Diagnostic Pitfall: Atypical Teratoid Rhabdoid Tumor Versus Dedifferentiated/Poorly Differentiated Chordoma: Analysis of a Mono-institutional Series",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2019,
      doi: "10.1097/PAI.0000000000000554",
    }),
    "28797506": article({
      pmid: "28797506",
      title: "Notochordal Tumors: An Update on Molecular Pathology with Therapeutic Implications",
      journal: "Surg Pathol Clin",
      year: 2017,
      doi: "10.1016/j.path.2017.04.008",
    }),
  },
};
