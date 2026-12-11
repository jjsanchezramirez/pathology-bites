import type { Pilot } from "./types";
import { article } from "./sources";

/** Chromogranin (/m/chromogranin): a drafted marker review, not yet reviewed. */
export const CHROMOGRANIN: Pilot = {
  slug: "chromogranin",
  gene: "CHGA",
  markdown: `## Overview
Chromogranin A is an acidic glycoprotein stored in the dense-core secretory granules of endocrine and neuroendocrine cells, where it is released with the hormone or amine of the cell. It is encoded by *CHGA* on 14q32. Diagnostic antibodies detect chromogranin A; chromogranin B and the secretogranins belong to the same granin family. The amount of staining follows the number of secretory granules: granule-rich tumours stain intensely and diffusely, and granule-poor tumours such as Merkel cell carcinoma, neuroblastoma and small cell carcinoma stain focally.{6375394} Chromogranin is more specific than synaptophysin and less sensitive, and the two are read together with INSM1. Serum chromogranin A is used to follow patients with neuroendocrine tumours.

## Normal tissue
Granular cytoplasmic staining of the adrenal medulla, anterior pituitary, pancreatic islets, enteroendocrine cells of the gut and other granule-bearing endocrine cells.{6375394} Paraganglia, parathyroid chief cells, thyroid C cells and the neuroendocrine cells of the bronchial mucosa are also positive. The posterior pituitary, peripheral nerves, neurons and melanocytes are negative.{6375394}

> Islets and the scattered enteroendocrine cells of intestinal crypts are reliable internal positive controls.

## Diagnostic use
### Neuroendocrine tumours
A diagnosis of a well-differentiated neuroendocrine tumour rests on morphology with staining for synaptophysin, chromogranin A or both; in a study of 14,584 tumours, at least one of the two was positive in 96.7% of neuroendocrine neoplasms.{35921917} Pancreatic neuroendocrine tumours were chromogranin positive in 89.3% and synaptophysin positive in 96.4% of 56 cases.{17959228} Strong, diffuse chromogranin is typical of well-differentiated tumours of the lung, stomach, small intestine and pancreas. Hormone stains and site-related transcription factors are added when the primary site is unknown.

### Neuroendocrine carcinomas
Small cell and large cell neuroendocrine carcinomas carry fewer granules, so chromogranin is often weak or patchy. In genitourinary small cell carcinoma, chromogranin was positive in 87.8% of cases but stained a mean of only 49% of tumour cells, against 87% for synaptophysin; in large cell neuroendocrine carcinoma it was positive in 62.5%.{32381384} In the thorax, INSM1 stained 94.9% of small cell and 91.3% of large cell neuroendocrine carcinomas, compared with 74.4% and 78.3% for the combined panel of synaptophysin, chromogranin and CD56.{28719469} A negative chromogranin stain does not exclude a high-grade neuroendocrine carcinoma.

### Rectal and other L-cell tumours
Rectal neuroendocrine tumours are mostly L-cell tumours that make glucagon-like peptides and PYY. In 94 rectal tumours, synaptophysin and INSM1 were positive in every case and chromogranin A in only 45%.{32763255} In an earlier series all 7 rectal tumours expressed secretogranin II, often without chromogranin A.{9198103} L-cell tumours of the appendix and colon can also be chromogranin A weak or negative.

### Phaeochromocytoma and paraganglioma
Chromogranin A was positive in 26 of 28 phaeochromocytomas and in none of 27 adrenocortical carcinomas, while synaptophysin was positive in 85% of the cortical carcinomas.{7723281} Chromogranin is therefore the more useful marker for medullary origin in an adrenal mass. Keratin is negative in phaeochromocytoma, and S100 outlines sustentacular cells in phaeochromocytoma and paraganglioma. SF-1, inhibin and melan-A confirm a cortical tumour.

### Pituitary, parathyroid and thyroid
Pituitary neuroendocrine tumours express chromogranin with variable intensity and are classified by hormones and the transcription factors PIT1, TPIT and SF-1. Parathyroid tissue is chromogranin positive and thyroglobulin negative, which helps identify intrathyroidal or ectopic parathyroid. Medullary thyroid carcinoma expresses chromogranin with calcitonin and CEA; these stains confirmed the diagnosis even in the 7 of 839 sporadic medullary carcinomas with normal serum calcitonin at diagnosis.{22946486}

### Merkel cell carcinoma
In 56 Merkel cell carcinomas, chromogranin was positive in only 32%, compared with 96% for synaptophysin, 92% for CK20 and 100% for INSM1.{30080705} Chromogranin is the least sensitive neuroendocrine marker for this tumour, and CK20, synaptophysin and INSM1 are preferred.

### Non-neuroendocrine tumours
Scattered chromogranin-positive cells are common in adenocarcinomas of the prostate, colorectum and other sites and do not change the diagnosis. Basal cell carcinoma of the skin stood out in one tissue microarray study, with 50% of cases positive for chromogranin A without synaptophysin.{35921917}

## Negative or weak staining
| Diagnosis | Chromogranin A | Other markers |
|---|---|---|
| **Neuroendocrine neoplasms** | | |
| Rectal neuroendocrine tumour | Positive in 45%{32763255} | Synaptophysin, INSM1{32763255} |
| Small cell carcinoma, genitourinary | Positive in 87.8%, patchy{32381384} | Synaptophysin, INSM1 |
| Large cell neuroendocrine carcinoma, genitourinary | Positive in 62.5%{32381384} | Synaptophysin, INSM1, CD56 |
| Merkel cell carcinoma | Positive in 32%{30080705} | CK20, INSM1, synaptophysin{30080705} |
| **Adrenal tumours** | | |
| Adrenocortical carcinoma | Negative (0 of 27){7723281} | SF-1, inhibin, melan-A; synaptophysin often positive{7723281} |
| **Pancreatic tumours** | | |
| Solid pseudopapillary neoplasm | Negative{17959228} | Nuclear β-catenin, CD10, loss of E-cadherin |
| Ductal adenocarcinoma | Negative (0 of 302){17959228} | Keratin, E-cadherin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Granule-poor tumours stain focally or not at all.{6375394} A chromogranin-negative small cell, large cell or Merkel cell carcinoma remains likely when synaptophysin or INSM1 is positive.
- Rectal neuroendocrine tumours are often chromogranin negative. Do not use a negative stain to argue against the diagnosis of a rectal polyp with typical morphology.{32763255}
- Adrenocortical carcinoma can be synaptophysin positive, but chromogranin negativity argues for a cortical rather than medullary tumour.{7723281}
- Basal cell carcinoma and many adenocarcinomas contain chromogranin-positive cells.{35921917} Focal staining does not make a tumour neuroendocrine.
- Entrapped islets, enteroendocrine cells and neuroendocrine cell hyperplasia in nearby mucosa stain strongly and are not tumour. Smudgy staining of necrotic debris, mucin or colloid is background and is not counted.

## Synonyms
[[x-names]]
`,
  sources: {
    "6375394": article({
      pmid: "6375394",
      title: "Detection of chromogranin in neuroendocrine cells with a monoclonal antibody",
      journal: "Am J Pathol",
      year: 1984,
      doi: null,
    }),
    "35921917": article({
      pmid: "35921917",
      title: "Synaptophysin and chromogranin A expression analysis in human tumors",
      journal: "Mol Cell Endocrinol",
      year: 2022,
      doi: "10.1016/j.mce.2022.111726",
    }),
    "17959228": article({
      pmid: "17959228",
      title:
        "Loss of E-cadherin and cytoplasmic-nuclear expression of beta-catenin are the most useful immunoprofiles in the diagnosis of solid-pseudopapillary neoplasm of the pancreas",
      journal: "Hum Pathol",
      year: 2008,
      doi: "10.1016/j.humpath.2007.06.014",
    }),
    "32381384": article({
      pmid: "32381384",
      title:
        "Expression of novel neuroendocrine marker insulinoma-associated protein 1 (INSM1) in genitourinary high-grade neuroendocrine carcinomas: An immunohistochemical study with specificity analysis and comparison to chromogranin, synaptophysin, and CD56",
      journal: "Pathol Res Pract",
      year: 2020,
      doi: "10.1016/j.prp.2020.152993",
    }),
    "28719469": article({
      pmid: "28719469",
      title:
        "INSM1 Demonstrates Superior Performance to the Individual and Combined Use of Synaptophysin, Chromogranin and CD56 for Diagnosing Neuroendocrine Tumors of the Thoracic Cavity",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000916",
    }),
    "32763255": article({
      pmid: "32763255",
      title:
        "Well-differentiated rectal neuroendocrine tumors: analysis of histology, including insulinoma-associated protein 1 expression, and biologic behavior, involving a large cohort of 94 cases",
      journal: "Hum Pathol",
      year: 2020,
      doi: "10.1016/j.humpath.2020.07.021",
    }),
    "9198103": article({
      pmid: "9198103",
      title:
        "Immunohistochemical study of secretogranin II in 62 neuroendocrine tumours of the digestive tract and of the pancreas in comparison with other granins",
      journal: "Pathol Res Pract",
      year: 1997,
      doi: null,
    }),
    "7723281": article({
      pmid: "7723281",
      title:
        "Overlapping expression of immunohistochemical markers and synaptophysin mRNA in pheochromocytomas and adrenocortical carcinomas. Implications for the differential diagnosis of adrenal gland tumors",
      journal: "Lab Invest",
      year: 1995,
      doi: null,
    }),
    "22946486": article({
      pmid: "22946486",
      title: "Prevalence and clinical spectrum of nonsecretory medullary thyroid carcinoma in a series of 839 patients with sporadic medullary thyroid carcinoma",
      journal: "Thyroid",
      year: 2013,
      doi: "10.1089/thy.2012.0236",
    }),
    "30080705": article({
      pmid: "30080705",
      title: "INSM1 Is More Sensitive and Interpretable than Conventional Immunohistochemical Stains Used to Diagnose Merkel Cell Carcinoma",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000001136",
    }),
  },
};
