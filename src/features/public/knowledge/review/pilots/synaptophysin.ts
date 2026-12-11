import type { Pilot } from "./types";
import { article } from "./sources";

/** Synaptophysin (/m/synaptophysin): a drafted marker review, not yet reviewed. */
export const SYNAPTOPHYSIN: Pilot = {
  slug: "synaptophysin",
  gene: "SYP",
  markdown: `## Overview
Synaptophysin is an integral membrane glycoprotein of 38 kDa found in the small presynaptic vesicles of neurons and in similar vesicles of neuroendocrine cells. It is encoded by *SYP* on Xp11. It is expressed by neuroendocrine cells and tumours of both neural and epithelial type, independently of other neuronal markers.{3010302} It is the most widely used marker of neuroendocrine differentiation and is ordered with chromogranin A and INSM1.

## Normal tissue
Granular cytoplasmic staining of the adrenal medulla and pancreatic islets.{3010302} Paraganglia, thyroid C cells, the anterior pituitary and the dispersed neuroendocrine cells of the gut and bronchial mucosa are also positive. Grey matter shows granular neuropil staining. In the normal adrenal cortex only a few zona glomerulosa cells stain.{7828138}

> Islets, enteroendocrine cells, ganglion cells and nerve twigs serve as internal positive controls.

## Diagnostic use
### Neuroendocrine differentiation
In a tissue microarray study of 14,584 tumours from 103 types, at least one of synaptophysin and chromogranin A was positive in 96.7% of neuroendocrine neoplasms.{35921917} Pancreatic neuroendocrine tumours were synaptophysin positive in 96.4% and chromogranin positive in 89.3% of cases in another series.{17959228} Synaptophysin marks small clear vesicles and chromogranin the dense-core secretory granules, so the two are complementary. A diagnosis of a neuroendocrine neoplasm rests on morphology together with diffuse staining for at least one of them.

### High-grade neuroendocrine carcinoma
In genitourinary small cell carcinoma, synaptophysin, chromogranin and INSM1 had similar sensitivity (93.9%, 87.8% and 93.9%), but synaptophysin stained a higher mean proportion of tumour cells (87%, against 49% for chromogranin and 52% for INSM1).{32381384} Large cell neuroendocrine carcinoma was less often positive: 75% for synaptophysin and 62.5% for chromogranin and INSM1.{32381384} INSM1 is a nuclear transcription factor; it was detected in 88.3% of 129 neuroendocrine neoplasms and in 1 of 27 other neoplasms.{26386079} Use synaptophysin with chromogranin and INSM1, since any one marker can be focal or negative.

### Adrenal tumours
Adrenocortical carcinoma was synaptophysin positive without chromogranin in 91.7% of cases.{35921917} Adrenocortical adenomas and carcinomas can stain extensively, and keratin was present in only half of carcinomas in one series.{7828138} A synaptophysin-positive, keratin-negative adrenal tumour may therefore be cortical; chromogranin separates phaeochromocytoma, and SF-1, inhibin and melan-A confirm cortical origin.

### Solid pseudopapillary neoplasm
Of 54 solid pseudopapillary neoplasms, 27.8% were synaptophysin positive and none chromogranin positive; 94.4% showed nuclear β-catenin and none retained E-cadherin.{17959228} Pancreatic neuroendocrine tumours in the same study retained E-cadherin and lacked nuclear β-catenin.{17959228}

### Non-neuroendocrine carcinomas
Synaptophysin or chromogranin was positive in 6.3% of non-neuroendocrine tumours, most often in adenocarcinomas of the female genital tract (18.9%), pancreatobiliary tract (15.8%) and prostate (14.9%). Urothelial (1.0%) and squamous cell carcinomas (0.6%) were rarely positive. No clear prognostic effect was found.{35921917}

## Negative or weak staining
| Diagnosis | Synaptophysin | Other markers |
|---|---|---|
| **Neuroendocrine carcinomas** | | |
| Large cell neuroendocrine carcinoma, genitourinary | Negative in about a quarter{32381384} | Chromogranin, INSM1, CD56 |
| Small cell carcinoma, genitourinary | Negative in about 6%{32381384} | INSM1, chromogranin, CD56 |
| **Mimics of neuroendocrine tumours** | | |
| Solid pseudopapillary neoplasm | Negative in about 72%{17959228} | Nuclear β-catenin, CD10, loss of E-cadherin |
| Pseudoendocrine sarcoma | Negative{34081037} | Nuclear β-catenin; *CTNNB1* mutation |
| Pancreatic ductal adenocarcinoma | Rarely positive (0.7%){17959228} | Keratin, E-cadherin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Focal synaptophysin in a carcinoma of usual morphology does not make it a neuroendocrine neoplasm.{35921917}
- Adrenocortical carcinoma is often synaptophysin positive and keratin negative, and can be mistaken for phaeochromocytoma or a metastatic neuroendocrine tumour.{35921917}{7828138}
- Keratin was positive in only 46.4% of pancreatic neuroendocrine tumours.{17959228} Keratin negativity does not exclude them.
- Pseudoendocrine sarcoma resembles a well-differentiated neuroendocrine tumour but is negative for synaptophysin, chromogranin, INSM1 and keratin.{34081037}
- Head and neck NUT carcinoma expressed neuroendocrine markers in 33% of 30 cases.{38708903} Stain for NUT in a poorly differentiated carcinoma of the head and neck before calling it neuroendocrine.
- Do not count staining of entrapped nerves, islets or enteroendocrine cells as tumour positivity.

## Synonyms
[[x-names]]
`,
  sources: {
    "3010302": article({
      pmid: "3010302",
      title: "Synaptophysin: a marker protein for neuroendocrine cells and neoplasms",
      journal: "Proc Natl Acad Sci U S A",
      year: 1986,
      doi: "10.1073/pnas.83.10.3500",
    }),
    "7828138": article({
      pmid: "7828138",
      title: "Neuroendocrine differentiation of adrenocortical tumors",
      journal: "Cancer",
      year: 1995,
      doi: "10.1002/1097-0142(19950201)75:3<860::aid-cncr2820750318>3.0.co;2-g",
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
    "26386079": article({
      pmid: "26386079",
      title: "INSM1: A Novel Immunohistochemical and Molecular Marker for Neuroendocrine and Neuroepithelial Neoplasms",
      journal: "Am J Clin Pathol",
      year: 2015,
      doi: "10.1309/AJCPGZWXXBSNL4VD",
    }),
    "34081037": article({
      pmid: "34081037",
      title:
        "Pseudoendocrine Sarcoma: Clinicopathologic Analysis of 23 Cases of a Distinctive Soft Tissue Neoplasm With Metastatic Potential, Recurrent CTNNB1 Mutations, and a Predilection for Truncal Locations",
      journal: "Am J Surg Pathol",
      year: 2022,
      doi: "10.1097/PAS.0000000000001751",
    }),
    "38708903": article({
      pmid: "38708903",
      title: "The histological spectrum and immunoprofile of head and neck NUT carcinoma: A multicentre series of 30 cases",
      journal: "Histopathology",
      year: 2024,
      doi: "10.1111/his.15204",
    }),
  },
};
