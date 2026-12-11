import type { Pilot } from "./types";
import { article } from "./sources";

/** SOX10 (/m/protein-sox10): a drafted marker review, not yet reviewed. */
export const SOX10: Pilot = {
  slug: "protein-sox10",
  gene: "SOX10",
  markdown: `## Overview
SOX10 is a transcription factor of the SRY-related HMG-box family, group E, encoded by *SOX10* on 22q13.1. It specifies neural crest cells and maintains the Schwann cell and melanocyte lineages. Germline mutations cause Waardenburg syndrome type 4 and related neurocristopathies. The antibody gives a crisp nuclear stain and is used as a marker of melanocytic, schwannian and myoepithelial differentiation. It is more specific than S100 and about as sensitive in most melanocytic and nerve sheath tumours (see S100).{18636017}{22495377}

## Normal tissue
Nuclear staining of melanocytes, Schwann cells of peripheral nerve, and myoepithelial cells of the salivary, bronchial and breast glands.{18636017} In the salivary glands the acinar cells and both layers of the intercalated ducts are positive, while striated and excretory ducts are negative.{23558573} Basal and myoepithelial cells of the breast stain. Sustentacular cells of paraganglia and oligodendrocytes are positive. Fibroblasts, smooth muscle, endothelium and lymphoid cells are negative.

> Small nerve twigs and junctional melanocytes in the epidermis serve as internal positive controls. In a lymph node, the capsule and its nerves are the usual control, since lymphoid and dendritic cells do not stain.

## Diagnostic use
### Melanoma
- SOX10 stained 76 of 78 melanomas (97%), compared with 71 (91%) for S100.{18636017}
- Desmoplastic melanoma: SOX10 was diffusely positive in all 15 cases in one series and negative in all 18 spindle cell carcinomas, 13 atypical fibroxanthomas and 20 dermal or subcutaneous sarcomas.{23291581} In another series it stained 7 of 9 desmoplastic melanomas.{22495377} The melanocytic differentiation markers HMB-45, Melan-A and tyrosinase are often negative in this setting (see HMB-45 and Melan-A).
- The nuclear signal is easy to read against melanin pigment, which can obscure the cytoplasmic stains, and it outlines single junctional melanocytes when assessing melanoma in situ and margins.

### Sentinel lymph node
SOX10 marks melanoma deposits and nodal capsular naevi but not dendritic cells or other nodal components.{18636017} In 401 nodal melanoma metastases, 93.2% were positive for both SOX10 and S100, 1.9% were SOX10 positive and S100 negative, and 0.75% the reverse. Because SOX10 does not stain immune cells, reading was reproducible across centres, and the marker was recommended for sentinel node assessment.{32781392} Capsular and trabecular naevi are SOX10 positive, so location and cytology still decide whether a deposit is metastatic.

### Nerve sheath tumours
- Schwannoma and neurofibroma show diffuse nuclear staining; in neurofibroma the positive cells are mixed with negative fibroblasts and perineurial cells.{18636017}
- Malignant peripheral nerve sheath tumour (MPNST) is positive in about half of cases: 38 of 77 (49%) in one series{18636017} and 21 of 78 (27%) in another, in which 56% were negative for both SOX10 and S100.{22495377} Staining is usually patchy. Diffuse strong SOX10 in a spindle cell tumour favours cellular schwannoma or melanoma. Loss of H3K27me3 supports MPNST (see H3K27me3).
- Granular cell tumour was SOX10 positive in all 26 cases studied.{22495377}
- Cellular neurothekeoma, meningioma, GIST and perivascular epithelioid cell tumour were negative.{25724000}

### Clear cell sarcoma
SOX10 stained 4 of 7 clear cell sarcomas.{22495377} The tumour also expresses S100, HMB-45 and Melan-A, so the separation from melanoma rests on site, morphology and *EWSR1* rearrangement.

### Breast carcinoma
SOX10 was positive in 38 of 58 (66%) basal-like, unclassified triple-negative and metaplastic carcinomas, compared with 2 of 42 (5%) luminal A, luminal B and HER2 carcinomas. Stromal cells of fibroadenoma and phyllodes tumour were negative.{23260325} An S100 and SOX10 positive metastasis in a woman can therefore be breast carcinoma rather than melanoma; GATA3, TRPS1 and keratins help.

### Salivary gland tumours
Acinic cell carcinoma, adenoid cystic carcinoma, epithelial-myoepithelial carcinoma, myoepithelial carcinoma and pleomorphic adenoma were SOX10 positive. Salivary duct carcinoma, mucoepidermoid carcinoma, oncocytoma and Warthin tumour were negative.{23558573} Secretory carcinoma is also SOX10 positive and is separated from acinic cell carcinoma by mammaglobin and *ETV6* rearrangement.

### Other tumours
Myoepithelioma of soft tissue is often positive, though the malignant variants frequently lose the stain. SOX10 was virtually absent in mesenchymal tumours apart from occasional alveolar rhabdomyosarcoma. It stained 6% of head and neck squamous cell carcinomas and 7% of pulmonary small cell carcinomas, and was often focal in embryonal carcinoma.{25724000} Diffuse astrocytomas were also positive.{18636017} Oligodendroglioma expresses SOX10 as well.

## Negative or weak staining
| Diagnosis | SOX10 | Other markers |
|---|---|---|
| **Nerve sheath tumours** | | |
| Malignant peripheral nerve sheath tumour | Positive in 27% to 49%, often patchy{18636017}{22495377} | Loss of H3K27me3, S100 |
| Cellular neurothekeoma | Negative{25724000} | CD10, MITF, NKI/C3 |
| Meningioma | Negative{25724000} | EMA, SSTR2 |
| **Spindle cell mimics of desmoplastic melanoma** | | |
| Spindle cell squamous carcinoma | Negative in 18 of 18{23291581} | p40, p63, keratins |
| Atypical fibroxanthoma | Negative in 13 of 13{23291581} | CD10, CD99 |
| **Sarcomas with S100 expression** | | |
| Synovial sarcoma, Ewing sarcoma, extraskeletal myxoid chondrosarcoma | Negative, including cases with strong diffuse S100{22495377} | TLE1 and SS18 fusion, CD99 and NKX2.2, NR4A3 fusion |
| **Breast** | | |
| Luminal and HER2-type carcinoma | Positive in 2 of 42{23260325} | ER, GATA3 |
| **Salivary gland** | | |
| Salivary duct carcinoma, mucoepidermoid carcinoma | Negative{23558573} | Androgen receptor; *MAML2* fusion |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Re-excision scars contain SOX10-positive cells. In 50 re-excisions of squamous cell carcinoma, every specimen had SOX10-positive histiocytes and 86% had them within the scar; most had spindled or angulated nuclei and were CD68 positive and MART-1 negative.{30950082} Scattered positive spindle cells in a scar do not establish residual desmoplastic melanoma; look for a diffuse, cohesive population and correlate with the original lesion. S100 has the same problem in scars (see S100).
- Entrapped Schwann cells and melanocytes are SOX10 positive and can be mistaken for tumour cells in other neoplasms.{25724000}
- Nodal capsular naevi stain like melanoma deposits in sentinel nodes.{18636017}
- SOX10 positivity is not proof of melanoma in a metastasis. Triple-negative breast carcinoma, salivary and myoepithelial carcinomas and occasional small cell and squamous carcinomas are positive.{23260325}{25724000}
- Dedifferentiated melanoma can lose SOX10 together with all other melanocytic markers (see S100).
- Count only nuclear staining. Weak cytoplasmic staining is background.

## Synonyms
[[x-names]]
`,
  sources: {
    "18636017": article({
      pmid: "18636017",
      title: "Sox10: a pan-schwannian and melanocytic marker",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e3181658c14",
    }),
    "22495377": article({
      pmid: "22495377",
      title: "Sox10 and S100 in the diagnosis of soft-tissue neoplasms",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2012,
      doi: "10.1097/PAI.0b013e318244ff4b",
    }),
    "23291581": article({
      pmid: "23291581",
      title: "SOX10 expression distinguishes desmoplastic melanoma from its histologic mimics",
      journal: "Am J Dermatopathol",
      year: 2013,
      doi: "10.1097/DAD.0b013e31827a0b98",
    }),
    "32781392": article({
      pmid: "32781392",
      title: "SOX10 is as specific as S100 protein in detecting metastases of melanoma in lymph nodes and is recommended for sentinel lymph node assessment",
      journal: "Eur J Cancer",
      year: 2020,
      doi: "10.1016/j.ejca.2020.06.037",
    }),
    "25724000": article({
      pmid: "25724000",
      title:
        "Sox10, a marker for not only schwannian and melanocytic neoplasms but also myoepithelial cell tumors of soft tissue: a systematic analysis of 5134 tumors",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000398",
    }),
    "23260325": article({
      pmid: "23260325",
      title: "Neural crest transcription factor Sox10 is preferentially expressed in triple-negative and metaplastic breast carcinomas",
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2012.09.005",
    }),
    "23558573": article({
      pmid: "23558573",
      title:
        "SOX10 is a novel marker of acinus and intercalated duct differentiation in salivary gland tumors: a clue to the histogenesis for tumor diagnosis",
      journal: "Mod Pathol",
      year: 2013,
      doi: "10.1038/modpathol.2013.54",
    }),
    "30950082": article({
      pmid: "30950082",
      title: "SOX-10 staining in dermal scars",
      journal: "J Cutan Pathol",
      year: 2019,
      doi: "10.1111/cup.13468",
    }),
  },
};
