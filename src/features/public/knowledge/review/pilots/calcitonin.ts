import type { Pilot } from "./types";
import { article } from "./sources";

/** Calcitonin (/m/calcitonin): a drafted marker review, not yet reviewed. */
export const CALCITONIN: Pilot = {
  slug: "calcitonin",
  gene: "CALCA",
  markdown: `## Overview
Calcitonin is a 32 amino acid peptide hormone that lowers serum calcium by inhibiting osteoclasts. It is cleaved from procalcitonin, the product of *CALCA* on 11p15. Alternative splicing of the same gene yields calcitonin gene-related peptide (CGRP) in neurons. In the thyroid, calcitonin is made by C cells, and its immunostain identifies C-cell hyperplasia and medullary thyroid carcinoma. Staining is granular and cytoplasmic. Calcitonin is not restricted to the thyroid: other neuroendocrine cells and tumours can express it, so a positive stain is read with CEA, chromogranin, TTF-1 and the clinical setting.

## Normal tissue
C cells (parafollicular cells) lie singly or in small groups inside the follicular basement membrane, mostly along the central axis of the middle and upper thirds of the lateral lobes. They are sparse and easily missed on haematoxylin and eosin, and they are more numerous in neonates, older adults and men. Follicular cells, colloid and parathyroid are negative. In the adult lung, a subset of bronchial neuroendocrine cells contains calcitonin.{2550350}

> Normal C cells in thyroid tissue next to the lesion are the internal positive control. A calcitonin-negative neuroendocrine tumour in the thyroid should be judged against positive C cells in the same section.

## Diagnostic use
### Medullary thyroid carcinoma
- In 67 medullary carcinomas, calcitonin was expressed in 94.7%, CEA in 91.2% and chromogranin in 100%, generally with variable intensity. FoxA1 was diffusely positive in all 67, including one calcitonin-negative tumour.{28546130}
- In 33 medullary carcinomas, calcitonin and CEA stained every tumour except one recurrence with anaplastic features, while 13 follicular, 11 papillary and 16 anaplastic carcinomas were negative for both.{8141431}
- Calcitonin is used with monoclonal CEA (see CEA), chromogranin (see chromogranin) and TTF-1 (see TTF-1). Thyroglobulin is negative in the tumour cells (see thyroglobulin).
- Staining may be patchy or weak in poorly differentiated, spindle cell and recurrent tumours. CEA and chromogranin then support the diagnosis.

### Calcitonin-negative medullary carcinoma and its mimics
A small subset of medullary carcinomas lacks calcitonin by immunohistochemistry, with or without normal serum calcitonin (see chromogranin for nonsecretory tumours). Diffuse CEA, chromogranin and TTF-1 with typical morphology support the diagnosis. Before accepting it, metastatic neuroendocrine tumour, intrathyroidal parathyroid and paraganglioma should be excluded. In six neuroendocrine tumours metastatic to the thyroid and mimicking medullary carcinoma, all were calcitonin negative and only two were focally CEA positive. An interstitial growth pattern, multiple tumour foci and folliculotropism favoured a metastasis.{9236831}

### C-cell hyperplasia
- Physiological (reactive) C-cell hyperplasia was not recognisable with certainty on haematoxylin and eosin in 19 glands and needed calcitonin immunostaining and counting, using at least 50 C cells in one low-power field. Neoplastic C-cell hyperplasia was visible on routine stains at the edge of 11 of 12 familial medullary carcinomas. Its cells were mildly to moderately atypical, confined within the follicular basement membrane and cytologically identical to invasive carcinoma, so the number of C cells is not what defines it.{8616768}
- Neoplastic C-cell hyperplasia is the precursor of medullary carcinoma in multiple endocrine neoplasia type 2 and familial disease with germline *RET* mutation. In 66 consecutive patients tested for *RET*, neoplastic hyperplasia also accompanied 3 of 27 sporadic medullary carcinomas. Of 22 men with C-cell hyperplasia alone, 17 had the physiological type, and all 15 women with a sporadic raised basal calcitonin had medullary carcinoma.{12920219}
- Reactive hyperplasia is described next to follicular tumours, in lymphocytic thyroiditis, with hypercalcaemia and with age. Calcitonin highlights both types, so morphology and *RET* status, not the stain, separate them.

### Amyloid
The stromal amyloid of medullary carcinoma is derived from calcitonin. Laser microdissection and mass spectrometry found calcitonin in the amyloid of all 9 tumours studied, with secretogranin-1 in 6 and CGRP in 4.{26304852} Congo red confirms amyloid, and the finding supports a C-cell tumour in a small biopsy or aspirate.

### Other calcitonin-producing neuroendocrine tumours
- Calcitonin was found in 25 of 229 (10.9%) pancreatic neuroendocrine neoplasms, well and poorly differentiated, functioning and non-functioning. Calcitonin-immunoreactive tumours did not form a separate clinical group.{29063495}
- In the lung, calcitonin was detected in 14 of 37 bronchial carcinoids, 10 of 45 small cell carcinomas and 17 of 18 tumourlets.{2550350}
- A calcitonin-positive neuroendocrine tumour in a lymph node, liver or bone is therefore not proof of a thyroid primary. CEA, TTF-1, serum calcitonin and thyroid imaging are needed.

### Serum calcitonin, needle washout and cytology
Serum calcitonin is the tumour marker for diagnosis and follow-up of medullary carcinoma. Calcitonin measured in the saline rinse of a thyroid or nodal aspiration needle is an immunoassay, not an immunostain. In a systematic review of 12 studies and 413 nodules or nodes, it detected 93 of 95 medullary carcinomas (97.9%).{26481456} On aspirates, calcitonin immunocytochemistry on an extra liquid-based slide was positive in 41 of 132 cases, and with histological follow-up its sensitivity and specificity for medullary carcinoma were both 100%. Ten results were indeterminate.{34596209}

## Negative or weak staining
| Diagnosis | Calcitonin | Other markers |
|---|---|---|
| **Thyroid** | | |
| Follicular, papillary and anaplastic carcinoma | Negative{8141431} | Thyroglobulin, PAX8, TTF-1 |
| Medullary carcinoma, calcitonin-negative subset | Negative in 1 of 67{28546130} | CEA, chromogranin, FoxA1{28546130} |
| Medullary carcinoma, anaplastic recurrence | May be negative{8141431} | Chromogranin, keratin |
| Neuroendocrine tumour metastatic to the thyroid | Negative in 6 of 6{9236831} | Chromogranin; CEA focal or negative{9236831} |
| **Other neuroendocrine tumours** | | |
| Pancreatic neuroendocrine neoplasm | Positive in 10.9%{29063495} | Chromogranin, synaptophysin, ISL1 |
| Bronchial carcinoid | Positive in 14 of 37{2550350} | TTF-1 (subset), OTP |
| Small cell lung carcinoma | Positive in 10 of 45{2550350} | TTF-1, INSM1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Non-neoplastic follicles trapped at the edge of or inside medullary carcinoma stain for thyroglobulin and PAX8. They do not make the tumour mixed (see thyroglobulin). Mixed medullary and follicular carcinoma needs both cell types within one tumour, and focal calcitonin in an otherwise typical follicular cell tumour is not enough.
- Staining can be focal or weak, and a small biopsy may miss positive areas.{28546130} Add CEA and chromogranin before calling a neuroendocrine thyroid tumour calcitonin negative.
- Calcitonin is not specific for C cells. Pancreatic and pulmonary neuroendocrine tumours can express it,{29063495}{2550350} and paragangliomas can show peptide hormone staining including calcitonin. In metastatic workup, a positive stain does not establish a thyroid origin.
- Calcitonin does not separate physiological from neoplastic C-cell hyperplasia. Cytological atypia and *RET* testing do.{8616768}{12920219}
- Reactive C-cell hyperplasia next to a follicular tumour or in thyroiditis should not be overcalled as medullary microcarcinoma. Look for stromal invasion beyond the follicular basement membrane and desmoplasia.
- Needle washout calcitonin is a laboratory assay reported apart from cytology and is not equivalent to immunostaining of a cell block.{26481456}

## Synonyms
[[x-names]]
`,
  sources: {
    "2550350": article({
      pmid: "2550350",
      title: "Immunohistochemical analysis of calcitonin and calcitonin gene-related peptide in human lung",
      journal: "Hum Pathol",
      year: 1989,
      doi: "10.1016/0046-8177(89)90103-2",
    }),
    "28546130": article({
      pmid: "28546130",
      title: "A study of FoxA1 expression in thyroid tumors",
      journal: "Hum Pathol",
      year: 2017,
      doi: "10.1016/j.humpath.2017.05.007",
    }),
    "8141431": article({
      pmid: "8141431",
      title:
        "Polysialic acid of the neural cell adhesion molecule in the human thyroid: a marker for medullary thyroid carcinoma and primary C-cell hyperplasia. An immunohistochemical study on 79 thyroid lesions",
      journal: "Am J Surg Pathol",
      year: 1994,
      doi: "10.1097/00000478-199404000-00008",
    }),
    "9236831": article({
      pmid: "9236831",
      title: "Metastatic neuroendocrine tumors to the thyroid gland mimicking medullary carcinoma: a pathologic and immunohistochemical study of six cases",
      journal: "Am J Surg Pathol",
      year: 1997,
      doi: "10.1097/00000478-199707000-00003",
    }),
    "8616768": article({
      pmid: "8616768",
      title: "Physiologic versus neoplastic C-cell hyperplasia of the thyroid: separation of distinct histologic and biologic entities",
      journal: "Cancer",
      year: 1996,
      doi: "10.1002/(sici)1097-0142(19960215)77:4<750::aid-cncr22>3.0.co;2-z",
    }),
    "12920219": article({
      pmid: "12920219",
      title: "C-cell hyperplasia and medullary thyroid carcinoma: clinicopathological and genetic correlations in 66 consecutive patients",
      journal: "Mod Pathol",
      year: 2003,
      doi: "10.1097/01.MP.0000081727.75778.0C",
    }),
    "26304852": article({
      pmid: "26304852",
      title: "Analysis of Amyloid in Medullary Thyroid Carcinoma by Mass Spectrometry-Based Proteomic Analysis",
      journal: "Endocr Pathol",
      year: 2015,
      doi: "10.1007/s12022-015-9390-7",
    }),
    "29063495": article({
      pmid: "29063495",
      title: "Calcitonin-Producing Neuroendocrine Neoplasms of the Pancreas: Clinicopathological Study of 25 Cases and Review of the Literature",
      journal: "Endocr Pathol",
      year: 2017,
      doi: "10.1007/s12022-017-9505-4",
    }),
    "26481456": article({
      pmid: "26481456",
      title: "Use of fine-needle aspirate calcitonin to detect medullary thyroid carcinoma: A systematic review",
      journal: "Diagn Cytopathol",
      year: 2016,
      doi: "10.1002/dc.23375",
    }),
    "34596209": article({
      pmid: "34596209",
      title: "Performing Calcitonin Immunocytochemistry on an Additional ThinPrep Slide in Fine-Needle Aspiration Diagnosis of Medullary Thyroid Carcinoma",
      journal: "Am J Clin Pathol",
      year: 2022,
      doi: "10.1093/ajcp/aqab141",
    }),
  },
};
