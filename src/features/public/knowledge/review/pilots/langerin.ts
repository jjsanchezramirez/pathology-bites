import type { Pilot } from "./types";
import { article } from "./sources";

/** Langerin (/m/langerin): a drafted marker review, not yet reviewed. */
export const LANGERIN: Pilot = {
  slug: "langerin",
  gene: "CD207",
  markdown: `## Overview
Langerin (CD207) is a calcium-dependent type II transmembrane C-type lectin with mannose-binding specificity, encoded by *CD207* on 2p13. It was identified as a molecule expressed by Langerhans cells, constitutively associated with Birbeck granules, and its transfection into fibroblasts was enough to produce structures with the features of Birbeck granules.{10661407} The immunostain therefore serves as a surrogate for Birbeck granules and has replaced electron microscopy in routine practice. Langerin is read with CD1a and S100 to confirm Langerhans cell lineage, mainly in Langerhans cell histiocytosis and its mimics. For S100 expression in dendritic cells and histiocytic lesions, see S100.

## Normal tissue
Langerhans cells of the epidermis show coarse granular membranous and cytoplasmic staining, always together with CD1a. In paediatric autopsy tissues, scattered dendritic cells in the thymic medulla coexpressed langerin and CD1a, while cortical thymocytes were CD1a positive and langerin negative. Cells lining hepatic sinusoids (4 of 8 livers) and lymph node sinuses, mostly medullary (all 15 nodes), were langerin positive and CD1a negative.{15630529} Sinus lining cells in reactive lymph nodes and the littoral cells of the spleen can also stain.{30130631} Langerhans cells in squamous mucosa of the mouth, oesophagus, cervix and vagina, and in bronchial epithelium, are positive. Interdigitating dendritic cells of the paracortex are negative.

> Intraepidermal Langerhans cells, or those in squamous mucosa, are the internal positive control.

## Diagnostic use
### Langerhans cell histiocytosis
- Langerin and CD1a were expressed in all 17 cases of Langerhans cell histiocytosis in one series, except one that was langerin positive and CD1a negative. Among 64 non-Langerhans histiocytic disorders, langerin was focally positive only in 2 of 10 histiocytic sarcomas, and CD1a was negative in all.{18277880}
- In a paediatric series, all 24 cases were langerin and CD1a positive and all 12 non-Langerhans histiocytic lesions were negative in the cells of interest.{15630529}
- The lesional cells have grooved, folded nuclei and are accompanied by eosinophils. They are also S100 positive, which supports the lineage but does not separate Langerhans cells from other dendritic cells and histiocytes.
- Langerin expression is occasionally weak or lost in nodal disease. Such cases are still classified as Langerhans cell histiocytosis when morphology, CD1a and the clinical setting fit.

### BRAF V600E and other markers in Langerhans cell histiocytosis
*BRAF* V600E was found in 35 of 61 (57%) archived specimens.{20519626} Most of the remainder carry *MAP2K1* or other MAPK pathway alterations. With the mutation-specific VE1 antibody in 26 paediatric cases, lenient scoring (any staining of 1+ or more in at least 1% of cells) had a sensitivity of 100% and a specificity of 18.2%, because weak staining occurred in wild-type lesions. Stringent scoring (2+ or more in at least 10% of lesional cells) raised specificity to 100% and lowered sensitivity to 80%; the false negatives were scant or decalcified samples.{28219109} Cyclin D1 was expressed by the CD1a and langerin positive cells in all 39 cases tested, while Langerhans cells in dermatopathic lymphadenopathy and normal skin were negative.{28622183} See cyclin D1.

### Langerhans cell sarcoma
Langerhans cell sarcoma has overtly malignant cytology, a high mitotic rate and an aggressive course, but keeps the Langerhans cell phenotype. Langerin, CD1a and S100 are positive, sometimes only focally. It may arise from preceding Langerhans cell histiocytosis or together with a B-cell lymphoma. The differential diagnosis includes histiocytic sarcoma (which can show focal langerin),{18277880} interdigitating dendritic cell sarcoma (CD1a and langerin negative) and melanoma (SOX10 and melanocytic markers).

### Indeterminate dendritic cell tumour
In the WHO 5th edition this is a clonal proliferation of dendritic cells that express CD1a and S100 but lack langerin; indeterminate cell histiocytosis is an acceptable term. Most cases are confined to the skin, and a minority are associated with a haematological neoplasm. Langerin is the stain that separates it from Langerhans cell histiocytosis. It also lacks Birbeck granules.

### Dermatopathic lymphadenopathy
All 12 dermatopathic lymph nodes in one series showed langerin and CD1a positive cells in the pale paracortical nodules.{15630529} These reactive Langerhans cells sit among S100-positive, CD1a-negative interdigitating dendritic cells and melanin-laden macrophages. Nodal Langerhans cell histiocytosis usually fills the sinuses with eosinophils and necrosis, and its cells are cyclin D1 positive, unlike the Langerhans cells of dermatopathic nodes.{28622183}

### Reactive Langerhans cell hyperplasia
Langerhans cells accumulate in dermatitis, scabies and arthropod bite reactions, in the lungs of smokers, and in nodes or tissue next to tumours, including papillary thyroid carcinoma, Hodgkin lymphoma and T-cell lymphomas. These cells are langerin and CD1a positive and cannot be told apart from Langerhans cell histiocytosis by phenotype alone. In 18 skin samples with dermatitis, the Langerhans cell aggregates lacked cyclin D1 in 14 and showed weak staining in 5% to 10% of cells in 4.{28622183} Inflammatory dermal CD1a-positive dendritic cells around vessels often show weak or absent langerin.

### Non-Langerhans histiocytoses
Rosai-Dorfman disease was negative for CD1a and langerin in all 33 cases of one series, while S100 was positive in all, OCT2 in 97%, cyclin D1 in 97% and CD163 in 88%.{33177341} Erdheim-Chester disease, juvenile xanthogranuloma and ALK-positive histiocytosis are macrophage-type lesions (CD68, CD163, factor XIIIa) and are langerin and CD1a negative; see ALK1. Mixed Erdheim-Chester disease and Langerhans cell histiocytosis occurs, and only the Langerhans cell component then stains.

### Littoral cell angioma
Langerin stained 9 of 10 littoral cell angiomas of the spleen and partly stained only 1 of 20 other splenic vascular lesions. The littoral cell angiomas were CD1a negative, and no Birbeck granules were seen ultrastructurally.{30130631}

## Negative or weak staining
| Diagnosis | Langerin | Other markers |
|---|---|---|
| **Histiocytic and dendritic cell neoplasms** | | |
| Indeterminate dendritic cell tumour | Negative | CD1a, S100 |
| Rosai-Dorfman disease | Negative{33177341} | S100, OCT2, CD163 |
| Erdheim-Chester disease | Negative | CD163, factor XIIIa, *BRAF* V600E |
| Histiocytic sarcoma | Negative or focal{18277880} | CD163, CD68 |
| Interdigitating dendritic cell sarcoma | Negative | S100 |
| **Lymphoid cells** | | |
| Cortical thymocytes | Negative{15630529} | CD1a, TdT, CD3 |
| T-lymphoblastic leukaemia/lymphoma | Negative | CD1a, TdT, CD3 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Lymph node sinus lining cells, splenic littoral cells and hepatic sinusoidal cells can be langerin positive and CD1a negative. Do not use langerin alone to diagnose nodal, splenic or hepatic involvement by Langerhans cell histiocytosis.{15630529}{30130631}
- Reactive Langerhans cells in dermatopathic nodes, inflamed skin, smokers' lungs and the vicinity of tumours have the same phenotype as Langerhans cell histiocytosis. Diagnosis depends on architecture, sheets of cells with eosinophils, and support from cyclin D1 or *BRAF* V600E.{28622183}
- CD1a and langerin are not interchangeable. Cortical thymocytes, T lymphoblasts and indeterminate dendritic cell tumour are CD1a positive and langerin negative; sinus lining cells are langerin positive and CD1a negative; rare Langerhans cell histiocytosis lacks one of the two.{15630529}{18277880} Use both when the diagnosis is uncertain.
- Weak (1+) VE1 staining occurs in *BRAF* wild-type lesions. Call VE1 positive only at 2+ or more in at least 10% of lesional cells, and test scant or decalcified samples by a molecular method.{28219109}
- Langerin positivity does not mean malignancy. Langerhans cell sarcoma is recognised by its cytology and proliferation, not by its phenotype.

## Synonyms
[[x-names]]
`,
  sources: {
    "10661407": article({
      pmid: "10661407",
      title:
        "Langerin, a novel C-type lectin specific to Langerhans cells, is an endocytic receptor that induces the formation of Birbeck granules",
      journal: "Immunity",
      year: 2000,
      doi: "10.1016/s1074-7613(00)80160-0",
    }),
    "15630529": article({
      pmid: "15630529",
      title: "Langerin (CD207) staining in normal pediatric tissues, reactive lymph nodes, and childhood histiocytic disorders",
      journal: "Pediatr Dev Pathol",
      year: 2004,
      doi: "10.1007/s10024-004-3027-z",
    }),
    "30130631": article({
      pmid: "30130631",
      title: "Langerin staining identifies most littoral cell angiomas but not most other splenic angiomatous lesions",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2018.08.012",
    }),
    "18277880": article({
      pmid: "18277880",
      title: "Immunohistochemical expression of Langerin in Langerhans cell histiocytosis and non-Langerhans cell histiocytic disorders",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31815b212b",
    }),
    "20519626": article({
      pmid: "20519626",
      title: "Recurrent BRAF mutations in Langerhans cell histiocytosis",
      journal: "Blood",
      year: 2010,
      doi: "10.1182/blood-2010-04-279083",
    }),
    "28219109": article({
      pmid: "28219109",
      title: "The use of BRAF V600E mutation-specific immunohistochemistry in pediatric Langerhans cell histiocytosis",
      journal: "Hematol Oncol",
      year: 2018,
      doi: "10.1002/hon.2388",
    }),
    "28622183": article({
      pmid: "28622183",
      title: "Cyclin D1 Is Expressed in Neoplastic Cells of Langerhans Cell Histiocytosis but Not Reactive Langerhans Cell Proliferations",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000897",
    }),
    "33177341": article({
      pmid: "33177341",
      title: "Rosai-Dorfman Disease Displays a Unique Monocyte-Macrophage Phenotype Characterized by Expression of OCT2",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001617",
    }),
  },
};
