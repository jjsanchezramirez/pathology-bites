import type { Pilot } from "./types";
import { article } from "./sources";

/** MTAP (/m/protein-mtap): a drafted marker review, not yet reviewed. */
export const MTAP: Pilot = {
  slug: "protein-mtap",
  gene: "MTAP",
  markdown: `## Overview
Methylthioadenosine phosphorylase (MTAP) is a cytoplasmic and nuclear enzyme of the methionine and adenine salvage pathways, encoded by *MTAP* on 9p21.3 next to *CDKN2A* and *CDKN2B*. Homozygous deletions of 9p21 that remove *CDKN2A* often remove *MTAP* as well, so loss of MTAP protein in tumour cells is used as an immunohistochemical surrogate for *CDKN2A* homozygous deletion. The deletion breakpoints vary, and *MTAP* is spared in a proportion of tumours with *CDKN2A* deletion, which limits sensitivity; specificity is high.{33387364} MTAP-deficient tumours accumulate methylthioadenosine, and inhibitors of PRMT5 and MAT2A that exploit this are under clinical study.

## Normal tissue
Diffuse cytoplasmic staining, with variable nuclear staining, in nearly all non-neoplastic cells: epithelium, mesothelium, glia, fibroblasts, endothelial cells and inflammatory cells. Only cytoplasmic staining is scored in most protocols.

> Stromal cells, endothelial cells and inflammatory cells within or beside the tumour are the internal positive control. Loss is called only when tumour cells are negative and these cells stain in the same field.

## Diagnostic use
### Mesothelioma versus reactive mesothelial proliferation
- In 51 pleural mesotheliomas and 25 reactive mesothelial hyperplasias, MTAP agreed best with 9p21 FISH among the 9p21-encoded proteins tested (kappa 0.69) and was 100% specific for mesothelioma. Combined with BAP1, sensitivity rose to 76.5%, against 60.8% for BAP1 alone or FISH alone, with specificity kept at 100%.{28213009}
- In 99 mesotheliomas and 20 benign mesothelial lesions from five centres, MTAP loss was 78% sensitive and 96% specific for *CDKN2A* homozygous deletion. Interobserver agreement (kappa 0.85) and interlaboratory reproducibility (kappa 0.77 to 0.89) were excellent.{31231127}
- In sarcomatoid and biphasic mesotheliomas compared with fibrous pleuritis, MTAP loss had a sensitivity of 80% against 36.7% for BAP1 loss, both with 100% specificity, and the pair together reached 90%.{30429020} MTAP is therefore more useful than BAP1 in sarcomatoid and desmoplastic tumours (see BAP1).
- In effusion cell blocks from 45 mesotheliomas and 21 reactive proliferations, MTAP and BAP1 loss were each 100% specific, with sensitivities of 42.2% and 60.0%; combined sensitivity was 77.8%, and MTAP agreed well with 9p21 FISH.{29053210}

### Comparison with p16 immunohistochemistry and FISH
In 125 pleural mesotheliomas tested by *CDKN2A* FISH, loss of nuclear p16 (less than 1% of cells) was 96% sensitive but only 43% specific for homozygous deletion. Loss of cytoplasmic MTAP (30% of cells or fewer) was 69% sensitive and 97% specific. Both together gave 86% sensitivity and 96% specificity.{35738002} p16 loss alone does not prove deletion (see p16). FISH or a copy number assay remains the reference test when MTAP is retained and malignancy is still suspected.

### Correlation with copy number
In 40 pleural mesotheliomas characterised by sequencing or microarray, 27 had *CDKN2A* deletion but only 13 of these were homozygous, and *MTAP* was homozygously deleted in 5. MTAP loss by immunohistochemistry was 59% sensitive and 100% specific for *CDKN2A* deletion, and 23% of tumours showed heterogeneous staining.{33387364}

### Gliomas
- WHO CNS5 assigns grade 4 to astrocytoma, IDH-mutant, when *CDKN2A/B* is homozygously deleted, whatever the histological grade. The same deletion supports grade 3 in meningioma and is frequent in IDH-wildtype glioblastoma and pleomorphic xanthoastrocytoma.
- In 178 adult diffuse gliomas stained with clone EPR6893, MTAP loss predicted *CDKN2A* homozygous deletion with 88% sensitivity and 98% specificity in IDH-mutant astrocytomas and 89% and 100% in IDH-wildtype glioblastomas, but performed poorly in oligodendrogliomas (67% and 57%). Clone 2G4 gave the same score in all but one case. About 39% of stains needed careful scoring.{33077924}
- In 100 diffuse and circumscribed gliomas compared with copy number profiles, complete MTAP loss was 100% sensitive and 97% specific for *CDKN2A/B* homozygous deletion, against 90% and 89% for p16. MTAP deficiency was associated with shorter survival in IDH-mutant astrocytoma (median 61 against 137 months).{37032198}
- In 38 pleomorphic xanthoastrocytomas, 97.4% had *CDKN2A* homozygous deletion but only 65.8% had *MTAP* homozygous deletion. MTAP loss detected 73% of deletions and p16 loss 94.6%; together they detected all.{39042515} Use p16 with MTAP in this tumour.

### Urothelial carcinoma
MTAP was lost in all 17 urothelial carcinomas with 9p21 homozygous deletion and in 2 of 8 without it. Loss was found in 22% of 729 consecutive tumours, was heterogeneous in a quarter of these, persisted in 37 of 38 patients with recurrences, and was also seen in flat urothelium beside MTAP-negative low-grade carcinoma.{38641323}

## Negative or weak staining
| Diagnosis | MTAP | Other markers or tests |
|---|---|---|
| **Mesothelial** | | |
| Reactive mesothelial hyperplasia | Retained{28213009}{29053210} | BAP1 retained |
| Fibrous pleuritis | Retained{30429020} | BAP1 retained |
| Mesothelioma with *CDKN2A* deletion sparing *MTAP* | Retained{33387364} | *CDKN2A* FISH |
| **Central nervous system** | | |
| Oligodendroglioma, IDH-mutant and 1p/19q-codeleted | Unreliable surrogate{33077924} | Copy number analysis |
| Pleomorphic xanthoastrocytoma with *MTAP* spared | Retained in about a quarter{39042515} | p16 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Score only tumour cells against a positive internal control. Entrapped inflammatory and stromal cells are positive and can be read as retained tumour staining in cell blocks and small biopsies.
- Weak, granular or heterogeneous cytoplasmic staining is common. Thresholds differ between studies, from complete absence to 30% of cells or fewer, so each laboratory should define its cut-off.{35738002}{33387364}
- MTAP loss is specific for malignancy in a mesothelial proliferation, but it does not show mesothelial lineage (see calretinin), and many carcinomas and sarcomas also lose MTAP.
- Retained MTAP does not exclude *CDKN2A* homozygous deletion. Confirm by FISH or sequencing when the result changes the diagnosis or grade.{31231127}
- *CDKN2A* inactivated by promoter methylation or point mutation leaves *MTAP* intact, so the stain is retained in those tumours.

## Synonyms
[[x-names]]
`,
  sources: {
    "33387364": article({
      pmid: "33387364",
      title: "Correlation of methylthioadenosine phosphorylase (MTAP) protein expression with MTAP and CDKN2A copy number in malignant pleural mesothelioma",
      journal: "Histopathology",
      year: 2021,
      doi: "10.1111/his.14324",
    }),
    "28213009": article({
      pmid: "28213009",
      title: "Immunohistochemical detection of MTAP and BAP1 protein loss for mesothelioma diagnosis: Comparison with 9p21 FISH and BAP1 immunohistochemistry",
      journal: "Lung Cancer",
      year: 2017,
      doi: "10.1016/j.lungcan.2016.12.017",
    }),
    "31231127": article({
      pmid: "31231127",
      title:
        "MTAP immunohistochemistry is an accurate and reproducible surrogate for CDKN2A fluorescence in situ hybridization in diagnosis of malignant pleural mesothelioma",
      journal: "Mod Pathol",
      year: 2020,
      doi: "10.1038/s41379-019-0310-0",
    }),
    "30429020": article({
      pmid: "30429020",
      title: "A combination of MTAP and BAP1 immunohistochemistry is effective for distinguishing sarcomatoid mesothelioma from fibrous pleuritis",
      journal: "Lung Cancer",
      year: 2018,
      doi: "10.1016/j.lungcan.2018.09.019",
    }),
    "29053210": article({
      pmid: "29053210",
      title: "A combination of MTAP and BAP1 immunohistochemistry in pleural effusion cytology for the diagnosis of mesothelioma",
      journal: "Cancer Cytopathol",
      year: 2018,
      doi: "10.1002/cncy.21928",
    }),
    "35738002": article({
      pmid: "35738002",
      title:
        "A Combination of MTAP and p16 Immunohistochemistry Can Substitute for CDKN2A Fluorescence In Situ Hybridization in Diagnosis and Prognosis of Pleural Mesotheliomas",
      journal: "Arch Pathol Lab Med",
      year: 2023,
      doi: "10.5858/arpa.2021-0331-OA",
    }),
    "33077924": article({
      pmid: "33077924",
      title:
        "Utility of methylthioadenosine phosphorylase immunohistochemical deficiency as a surrogate for CDKN2A homozygous deletion in the assessment of adult-type infiltrating astrocytoma",
      journal: "Mod Pathol",
      year: 2021,
      doi: "10.1038/s41379-020-00701-w",
    }),
    "37032198": article({
      pmid: "37032198",
      title: "Evaluation of MTAP and p16 immunohistochemical deficiency as surrogate marker for CDKN2A/B homozygous deletion in gliomas",
      journal: "Pathology",
      year: 2023,
      doi: "10.1016/j.pathol.2023.01.005",
    }),
    "39042515": article({
      pmid: "39042515",
      title: "Comparing loss of p16 and MTAP expression in detecting CDKN2A homozygous deletion in pleomorphic xanthoastrocytoma",
      journal: "J Neuropathol Exp Neurol",
      year: 2024,
      doi: "10.1093/jnen/nlae076",
    }),
    "38641323": article({
      pmid: "38641323",
      title: "Loss of MTAP Expression by Immunohistochemistry Is a Surrogate Marker for Homozygous 9p21.3 Deletion in Urothelial Carcinoma",
      journal: "Mod Pathol",
      year: 2024,
      doi: "10.1016/j.modpat.2024.100495",
    }),
  },
};
