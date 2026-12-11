import type { Pilot } from "./types";
import { article } from "./sources";

/** TRPS1 (/m/protein-trps1): a drafted marker review, not yet reviewed. */
export const TRPS1: Pilot = {
  slug: "protein-trps1",
  gene: "TRPS1",
  markdown: `## Overview
TRPS1 is a GATA-type zinc finger transcriptional repressor encoded by *TRPS1* on 8q23. Germline loss of function causes trichorhinophalangeal syndrome, from which the protein takes its name. Staining is nuclear. TRPS1 was identified by mining tumour gene expression data as a transcript selective for breast carcinoma across 31 solid tumour types, and it is now used with GATA3 to support breast origin, particularly in triple-negative and metaplastic carcinoma.{33011748} Later surveys found TRPS1 in a wider range of tumours than first reported, including salivary, cutaneous adnexal, gynaecological and mesenchymal tumours, so a positive result is read with the morphology and a panel.{38647255}

## Normal tissue
Benign breast ductal epithelium shows nuclear staining, weaker than that of carcinoma cells.{35175968} In the skin, the epidermis is negative, whereas eccrine glands, the epithelium of hair follicles, the dermal papilla, sebaceous glands and anogenital mammary-like glands are positive.{37649299}

> Benign breast epithelium next to the tumour is a convenient internal control. In a skin biopsy, sweat glands and hair follicles serve the same purpose.{37649299}

## Diagnostic use
### Breast carcinoma
- In the original study of 479 breast carcinomas, TRPS1 and GATA3 stained ER-positive tumours at similar rates (98% and 95%) and HER2-positive tumours at similar rates (87% and 88%).{33011748}
- In the same study, few urothelial, lung, pancreatic, colorectal, gastric, renal, ovarian carcinomas or melanomas expressed TRPS1, unlike GATA3, which stains most urothelial carcinomas.{33011748} For the wider GATA3 profile, see GATA3.
- Invasive lobular carcinoma is positive. Triple-negative lobular carcinomas stained in all cases in one multicentre series.{35413381}

### Triple-negative carcinoma
- TRPS1 stained 86% of non-metaplastic triple-negative carcinomas, against 51% for GATA3.{33011748}
- In whole sections of 315 triple-negative carcinomas, TRPS1 was positive in 99% of invasive carcinomas of no special type, while GATA3 stained 63% and SOX10 74%. TRPS1 was also positive in almost all tumours that lacked both GATA3 and SOX10.{35413381}
- Special types differ. Secretory carcinoma was positive for both TRPS1 and GATA3, whereas acinic cell carcinoma, most cribriform adenoid cystic carcinomas and neuroendocrine carcinoma were negative for both. Triple-negative apocrine carcinoma was the one subtype that was GATA3 positive and TRPS1 negative.{35413381}

### Metaplastic carcinoma and phyllodes tumour
- TRPS1 stained 86% of metaplastic carcinomas in the original series, against 21% for GATA3.{33011748}
- In 67 metaplastic carcinomas on whole sections, TRPS1 was positive in 91% and GATA3 in 55%. The gap was widest in the chondroid and mesenchymal subtypes (100% against 36%), and smaller in spindle cell carcinoma (67% against 44%).{35175968}
- The stromal component of malignant phyllodes tumour also expresses TRPS1, in 95% of cases, including spindle cell, chondro-osseous and liposarcomatous areas. Primary breast sarcomas were negative except chondrosarcoma and extraskeletal osteosarcoma. TRPS1 therefore helps separate metaplastic carcinoma and phyllodes tumour from primary sarcoma, but it does not separate metaplastic carcinoma from malignant phyllodes tumour.{35063444}

### Salivary gland tumours
TRPS1 stained 14 of 18 pleomorphic adenomas. Intermediate to strong staining was seen in all 15 adenoid cystic carcinomas, 7 of 8 salivary duct carcinomas, 8 of 9 polymorphous adenocarcinomas and all basal cell adenocarcinomas. Secretory carcinoma and acinic cell carcinoma were negative or weak, and metastatic salivary tumours kept their staining.{37565763} TRPS1 does not separate salivary duct carcinoma or adenoid cystic carcinoma from their breast counterparts.

### Cutaneous tumours and Paget disease
Positive tumours included pilomatricoma (9 of 9), spiradenoma (4 of 4), cutaneous mixed tumour (5 of 5), most hidradenomas and trichilemmal cysts, sebaceous carcinoma and all 13 extramammary Paget disease cases. Basal cell carcinoma, seborrhoeic keratosis, Merkel cell carcinoma and melanoma were negative, as were all but one of 11 non-breast skin metastases, whereas all 8 breast metastases stained strongly.{37649299} Squamous lesions are variable: Bowen disease stained in 7 of 12 cases and actinic keratosis in 3 of 10.{37649299}

### Surveys of other tumour types
On tissue microarrays of more than 19,000 tumours from 152 entities, TRPS1 stained 51% to 100% of breast carcinoma types, up to 46% of salivary gland tumour types, up to 35% of squamous cell carcinomas, up to 40% of gynaecological cancers and up to 100% of some soft tissue tumours. Only 1.8% of 1,083 urothelial neoplasms were positive. Joint TRPS1 and GATA3 positivity was found in 0.3% of 9,835 tumours outside the breast and salivary glands.{38647255}

## Negative or weak staining
| Diagnosis | TRPS1 | Other markers |
|---|---|---|
| **Breast** | | |
| Triple-negative apocrine carcinoma | Usually negative{35413381} | GATA3, androgen receptor, GCDFP-15 |
| Acinic cell carcinoma and most adenoid cystic carcinomas, triple negative | Negative{35413381} | SOX10, CD117 |
| Triple-negative neuroendocrine carcinoma | Negative{35413381} | Synaptophysin, chromogranin, INSM1 |
| **Other sites** | | |
| Urothelial carcinoma | Positive in 1.8% on microarray{38647255}; 20 of 73 in another series{38052269} | GATA3, p63, uroplakin |
| Basal cell carcinoma, melanoma and Merkel cell carcinoma | Negative{37649299} | Ber-EP4, SOX10, CK20 |
| Secretory and acinic cell carcinoma of salivary gland | Negative or weak{37565763} | SOX10, mammaglobin, DOG1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- TRPS1 is less specific than the first reports suggested. With two retrieval protocols, it stained about 90% of breast carcinomas but also up to 71% of endometrial carcinomas, usually more weakly, and its specificity against other sites was 66% to 74%.{37352847} Add PAX8 and ER with a Müllerian panel when a gynaecological primary is possible.
- Prostatic and urothelial carcinomas can stain. In one series 22 of 69 prostatic and 20 of 73 urothelial carcinomas were positive, and half of the distant prostatic metastases tested expressed TRPS1.{38052269} Add NKX3.1 and GATA3 (see GATA3).
- Synovial sarcoma expressed TRPS1 in 86% of 165 cases, often strongly and diffusely, and expression appears to be driven by the SS18::SSX fusion protein.{36162599} A TRPS1-positive spindle cell tumour is not necessarily metaplastic carcinoma; use keratins, p63 and fusion-specific testing.
- Apocrine carcinoma is often TRPS1 negative but GATA3 positive. A negative TRPS1 does not exclude a breast primary when the tumour has apocrine features.{35413381}
- Positive skin adnexal tumours, extramammary Paget disease and pleomorphic adenoma mean that TRPS1 alone cannot separate a cutaneous or salivary primary from metastatic breast carcinoma.{37649299}{37565763}
- Bowen disease can be TRPS1 positive and mimic Paget disease, whereas melanoma is negative. Use keratins, CK7 and SOX10 with TRPS1.{37649299}
- HER2-positive carcinomas can show aberrant membranous TRPS1 staining, which may reflect cross-reactivity with HER2. Count only nuclear staining.{35175968}

## Synonyms
[[x-names]]
`,
  sources: {
    "33011748": article({
      pmid: "33011748",
      title: "TRPS1: a highly sensitive and specific marker for breast carcinoma, especially for triple-negative breast cancer",
      journal: "Mod Pathol",
      year: 2021,
      doi: "10.1038/s41379-020-00692-8",
    }),
    "35413381": article({
      pmid: "35413381",
      title: "TRPS1, GATA3, and SOX10 expression in triple-negative breast carcinoma",
      journal: "Hum Pathol",
      year: 2022,
      doi: "10.1016/j.humpath.2022.04.006",
    }),
    "35175968": article({
      pmid: "35175968",
      title: "TRPS1 Expression in Breast Carcinomas: Focusing on Metaplastic Breast Carcinomas",
      journal: "Am J Surg Pathol",
      year: 2022,
      doi: "10.1097/PAS.0000000000001824",
    }),
    "35063444": article({
      pmid: "35063444",
      title: "Expression of TRPS1 in phyllodes tumor and sarcoma of the breast",
      journal: "Hum Pathol",
      year: 2022,
      doi: "10.1016/j.humpath.2022.01.002",
    }),
    "37565763": article({
      pmid: "37565763",
      title: "TRPS1 immunohistochemical expression in salivary gland tumors: A pilot study",
      journal: "Am J Clin Pathol",
      year: 2023,
      doi: "10.1093/ajcp/aqad100",
    }),
    "37649299": article({
      pmid: "37649299",
      title: "Transcriptional repressor GATA binding 1 (TRPS1) immunoexpression in normal skin tissues and various cutaneous tumors",
      journal: "J Cutan Pathol",
      year: 2023,
      doi: "10.1111/cup.14523",
    }),
    "38647255": article({
      pmid: "38647255",
      title:
        "TRPS1 is a Highly Sensitive Marker for Breast Cancer: A Tissue Microarray Study Evaluating More Than 19,000 Tumors From 152 Different Tumor Entities",
      journal: "Am J Surg Pathol",
      year: 2024,
      doi: "10.1097/PAS.0000000000002213",
    }),
    "37352847": article({
      pmid: "37352847",
      title:
        "Utility of TRPS1 immunohistochemistry in confirming breast carcinoma: Emphasis on staining in triple-negative breast cancers and gynecologic tumors",
      journal: "Am J Clin Pathol",
      year: 2023,
      doi: "10.1093/ajcp/aqad066",
    }),
    "38052269": article({
      pmid: "38052269",
      title:
        "TRPS1 expression in primary and metastatic prostatic adenocarcinoma, muscle invasive bladder urothelial carcinoma, and breast carcinoma: Is TRPS1 truly specific and sensitive for a breast primary?",
      journal: "Hum Pathol",
      year: 2024,
      doi: "10.1016/j.humpath.2023.11.012",
    }),
    "36162599": article({
      pmid: "36162599",
      title: "Frequent TRPS1 expression in synovial sarcoma is associated with SS18-SSX fusion oncoprotein activity",
      journal: "Hum Pathol",
      year: 2022,
      doi: "10.1016/j.humpath.2022.09.006",
    }),
  },
};
