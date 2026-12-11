import type { Pilot } from "./types";
import { article } from "./sources";

/** BRAF p.V600E (/m/braf-p-v600e-antibody): a drafted marker review, not yet reviewed. */
export const BRAFV600E: Pilot = {
  slug: "braf-p-v600e-antibody",
  gene: "BRAF",
  markdown: `## Overview
BRAF is a serine/threonine kinase of the RAS/RAF/MEK/ERK (MAPK) signalling pathway, encoded by *BRAF* on 7q34. The p.V600E substitution (valine to glutamic acid at codon 600) makes the kinase constitutively active and accounts for more than 95% of *BRAF* mutations.{21638088} Clone VE1 is a mouse monoclonal antibody that separates V600E-mutant from wild-type BRAF protein in formalin-fixed, paraffin-embedded tissue.{21638088} The stain is a surrogate for this one mutation. It does not detect other codon 600 substitutions (V600K, V600R, V600D), non-V600 mutations, *BRAF* fusions or amplification. A positive result is diffuse cytoplasmic staining, usually homogeneous throughout the tumour.{21638088} The result predicts response to BRAF inhibitors in several tumour types and supports specific diagnoses where the mutation is a defining or characteristic event.

## Normal tissue
No normal cell type carries the V600E mutation, so non-neoplastic tissue should be negative. Faint diffuse cytoplasmic background staining occurs in some tissues and depends on the protocol.

> Non-neoplastic tissue in the same section is the internal negative control. A tumour with a sequencing-confirmed V600E mutation, such as melanoma, papillary thyroid carcinoma or colorectal carcinoma, is the external positive control.

## Diagnostic use
### Concordance with sequencing
In the original description, VE1 staining matched direct sequencing in all 47 intracerebral melanoma metastases and all 21 papillary thyroid carcinomas tested. Staining intensity in mutated tumours ranged from weak to strong, and poorly preserved tissue or tissue with little total BRAF protein required caution.{21638088}

### Melanoma
In 100 patients with stage IIIC or IV melanoma, VE1 had a sensitivity of 97% (37 of 38) and a specificity of 98% (58 of 59) for V600E. None of the 11 tumours with non-V600E mutations, including V600K, stained. Repeat molecular testing of five discordant cases confirmed the immunohistochemical result in three.{23026937} VE1 is a rapid screen before targeted therapy, but a negative result does not exclude a treatable codon 600 mutation, and molecular testing is required in that setting. For lineage markers in melanoma, see S100, melan-A and HMB-45.

### Papillary thyroid carcinoma
V600E is characteristic of classic and tall cell papillary thyroid carcinoma and is uncommon in follicular-patterned tumours, which usually carry RAS-type alterations. In a cytology series with surgical follow-up, V600E was found in 66.6% of classic papillary carcinomas and 17.4% of follicular variant carcinomas. Uncommon *BRAF* mutations occurred only in the follicular variant, and these tumours were VE1 negative or weak. VE1 was positive in all 36 samples with V600E.{26230187} Strong VE1 staining in an encapsulated follicular-patterned lesion argues against noninvasive follicular thyroid neoplasm with papillary-like nuclear features (NIFTP), which by definition lacks V600E.

### Colorectal carcinoma and Lynch syndrome screening
Loss of MLH1 and PMS2 in colorectal carcinoma is caused either by *MLH1* promoter hypermethylation, which is sporadic and linked to the serrated pathway and V600E, or by Lynch syndrome. In 91 microsatellite-unstable colorectal carcinomas, VE1 agreed with sequencing in 90 (98.9%), with a sensitivity of 100% and a specificity of 98.8%. All VE1-positive tumours had lost MLH1 and PMS2, none of the 28 tumours from germline mismatch repair mutation carriers stained, and 21% of MLH1-deficient tumours were VE1 positive.{23553055}
- MLH1/PMS2-deficient and VE1 positive: sporadic; germline testing is usually not needed.
- MLH1/PMS2-deficient and VE1 negative: *MLH1* promoter methylation testing, then germline testing if unmethylated.
- MSH2/MSH6 or isolated MSH6 or PMS2 loss: VE1 has no role.

In mismatch repair proficient colorectal carcinoma, V600E is an adverse prognostic finding and a therapeutic target.

### Hairy cell leukaemia
In 52 bone marrow and spleen specimens, all 32 hairy cell leukaemias were VE1 positive and all 20 mimics, including hairy cell leukaemia variant and splenic marginal zone lymphoma, were negative. Sequencing confirmed the mutation in 28 of 30 hairy cell leukaemias and found none in the mimics. Among 228 other mature B-cell neoplasms, one chronic lymphocytic leukaemia stained and carried the mutation.{22531170} VE1 is useful in marrow biopsies with low tumour content. Hairy cell leukaemia variant (an ICC entity, placed in splenic B-cell lymphoma/leukaemia with prominent nucleoli in the WHO 5th edition) lacks V600E. VE1 is read with annexin A1, CD25, CD103 and CD123; see CD25, CD123 and cyclin D1.

### Histiocytic neoplasms
For VE1 performance and scoring thresholds in Langerhans cell histiocytosis, see langerin. More than half of Erdheim-Chester disease cases carry V600E, and VE1 or molecular testing supports the diagnosis in a xanthogranulomatous infiltrate (see factor XIIIa).

### Central nervous system tumours
Sequencing of 1,320 nervous system tumours found V600E in 42 of 64 (66%) pleomorphic xanthoastrocytomas, 15 of 23 (65%) pleomorphic xanthoastrocytomas with anaplasia, 14 of 77 (18%) gangliogliomas, 3 of 6 anaplastic gangliogliomas and 9 of 97 (9%) pilocytic astrocytomas, mostly outside the cerebellum. No mutations were found in embryonal tumours, meningiomas, nerve sheath tumours or pituitary adenomas.{21274720} In ganglioglioma, VE1 staining can be patchy because the tumour mixes neoplastic and entrapped cells. V600E is rare in IDH-mutant diffuse gliomas (see IDH1 p.R132H).

### Papillary craniopharyngioma
All 18 papillary craniopharyngiomas in one series were V600E mutant by VE1 and pyrosequencing, and 30 of 33 lesions diagnosed as Rathke cleft cysts were negative. Of the three positive cysts, two were reclassified as papillary craniopharyngioma on review. Staining was variable, and confirmation by sequencing was advised when enough epithelium was available.{25442675} Adamantinomatous craniopharyngioma carries *CTNNB1* mutations instead and shows nuclear β-catenin (see β-catenin).

### Serous tumours of the ovary
VE1 showed moderate to strong staining in 22 of 31 (71%) serous borderline tumours and 1 of 7 low-grade serous carcinomas. All 141 high-grade serous carcinomas were negative or showed rare weak, diffuse background staining. Every VE1-positive case was confirmed by allele-specific PCR and sequencing.{23089489}

### Ameloblastoma
V600E is frequent in ameloblastoma, mostly in mandibular tumours; maxillary tumours more often carry *SMO* mutations. In a study of unicystic ameloblastoma against dentigerous and radicular cysts, all 8 unicystic ameloblastomas stained, but the mutation was not confirmed by qPCR and sequencing in 3. One dentigerous cyst stained without a detectable mutation, and 4 of 18 cysts showed nonspecific staining of epithelium or plasma cells.{27084044}

### Metanephric adenoma
Among 48 metanephric adenomas, 41 (85%) carried V600E, and VE1 stained 33 of these (sensitivity 80%, specificity 100%). All 15 epithelial-predominant Wilms tumours were wild type and VE1 negative.{28903326} A positive stain supports metanephric adenoma over epithelial Wilms tumour and solid papillary renal cell carcinoma.

## Negative or weak staining
| Diagnosis | VE1 | Other markers or tests |
|---|---|---|
| **Melanocytic** | | |
| Melanoma with V600K or other non-V600E mutation | Negative in 11 of 11{23026937} | *BRAF* sequencing |
| **Haematolymphoid** | | |
| Hairy cell leukaemia variant, splenic marginal zone lymphoma | Negative{22531170} | Annexin A1, CD25, CD103 |
| **Thyroid** | | |
| Follicular variant papillary carcinoma with uncommon *BRAF* mutation | Negative or weak{26230187} | Molecular testing |
| **Colorectal** | | |
| Lynch syndrome associated carcinoma | Negative in 28 of 28{23553055} | Mismatch repair proteins, germline testing |
| **Gynaecological** | | |
| High-grade serous carcinoma | Negative or weak background{23089489} | p53 (mutant pattern), WT1 |
| **Sellar** | | |
| Rathke cleft cyst | Negative in most{25442675} | |
| Adamantinomatous craniopharyngioma | Negative | β-catenin (nuclear) |
| **Kidney** | | |
| Epithelial-predominant Wilms tumour | Negative in 15 of 15{28903326} | WT1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- VE1 detects only V600E. V600K and other non-V600E mutations are missed,{23026937} and a negative stain does not exclude a mutation that a BRAF or MEK inhibitor could target.
- A negative stain does not exclude V600E either. VE1 missed 20% of V600E-mutant metanephric adenomas.{28903326} Use molecular testing when the result would change treatment or diagnosis.
- Weak, diffuse cytoplasmic staining occurs in wild-type tumours.{23089489} Count as positive only moderate to strong, homogeneous cytoplasmic staining in tumour cells, and ignore nuclear staining. Scoring thresholds differ between studies and tumour types; for the thresholds validated in Langerhans cell histiocytosis, see langerin.
- Nonspecific staining of epithelium and plasma cells, and VE1-positive unicystic ameloblastomas without a detectable mutation, have been reported in jaw lesions.{27084044}
- Poorly fixed, necrotic or decalcified tissue and tissue with little total BRAF protein give unreliable results.{21638088}
- Melanin can mimic or hide a brown chromogen. In pigmented melanomas, use a red chromogen or melanin bleaching before reading the stain.
- V600E occurs in many tumour types. A positive stain in a metastasis of unknown primary does not identify the site of origin.

## Synonyms
[[x-names]]
`,
  sources: {
    "21638088": article({
      pmid: "21638088",
      title: "Assessment of BRAF V600E mutation status by immunohistochemistry with a mutation-specific monoclonal antibody",
      journal: "Acta Neuropathol",
      year: 2011,
      doi: "10.1007/s00401-011-0841-z",
    }),
    "23026937": article({
      pmid: "23026937",
      title: "Immunohistochemistry is highly sensitive and specific for the detection of V600E BRAF mutation in melanoma",
      journal: "Am J Surg Pathol",
      year: 2013,
      doi: "10.1097/PAS.0b013e31826485c0",
    }),
    "26230187": article({
      pmid: "26230187",
      title: "Uncommon BRAF mutations in the follicular variant of thyroid papillary carcinoma: New insights",
      journal: "Cancer Cytopathol",
      year: 2015,
      doi: "10.1002/cncy.21586",
    }),
    "23553055": article({
      pmid: "23553055",
      title: "BRAF V600E-specific immunohistochemistry for the exclusion of Lynch syndrome in MSI-H colorectal cancer",
      journal: "Int J Cancer",
      year: 2013,
      doi: "10.1002/ijc.28183",
    }),
    "22531170": article({
      pmid: "22531170",
      title: "Application of a BRAF V600E mutation-specific antibody for the diagnosis of hairy cell leukemia",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e3182549b50",
    }),
    "21274720": article({
      pmid: "21274720",
      title:
        "Analysis of BRAF V600E mutation in 1,320 nervous system tumors reveals high mutation frequencies in pleomorphic xanthoastrocytoma, ganglioglioma and extra-cerebellar pilocytic astrocytoma",
      journal: "Acta Neuropathol",
      year: 2011,
      doi: "10.1007/s00401-011-0802-6",
    }),
    "25442675": article({
      pmid: "25442675",
      title: "BRAF V600E analysis for the differentiation of papillary craniopharyngiomas and Rathke's cleft cysts",
      journal: "Neuropathol Appl Neurobiol",
      year: 2015,
      doi: "10.1111/nan.12201",
    }),
    "23089489": article({
      pmid: "23089489",
      title:
        "Detection of the BRAF V600E mutation in serous ovarian tumors: a comparative analysis of immunohistochemistry with a mutation-specific monoclonal antibody and allele-specific PCR",
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2012.07.010",
    }),
    "27084044": article({
      pmid: "27084044",
      title: "BRAFV600E mutation in the diagnosis of unicystic ameloblastoma",
      journal: "J Oral Pathol Med",
      year: 2016,
      doi: "10.1111/jop.12443",
    }),
    "28903326": article({
      pmid: "28903326",
      title: "Distinct clinicopathological features in metanephric adenoma harboring BRAF mutation",
      journal: "Oncotarget",
      year: 2017,
      doi: "10.18632/oncotarget.11117",
    }),
  },
};
