import type { Pilot } from "./types";
import { article } from "./sources";

/** FH (/m/protein-fh): a drafted marker review, not yet reviewed. */
export const FH: Pilot = {
  slug: "protein-fh",
  gene: "FH",
  markdown: `## Overview
Fumarate hydratase (FH, fumarase) is the Krebs cycle enzyme that converts fumarate to malate. It is encoded by *FH* on 1q42.3 to q43. Heterozygous germline *FH* mutations cause hereditary leiomyomatosis and renal cell carcinoma syndrome (HLRCC), with multiple cutaneous and uterine leiomyomas and papillary renal cell carcinoma, and tumours from these patients have very low or absent FH activity.{11865300} When the second allele is lost, fumarate accumulates and covalently modifies cysteine residues to form S-(2-succino)cysteine (2SC), which can be detected with an antibody.{21630274} FH immunohistochemistry shows loss of the protein, and 2SC shows its metabolic effect. The two stains are used together to recognise FH-deficient renal cell carcinoma and FH-deficient leiomyoma and to select patients for germline testing.

## Normal tissue
Granular cytoplasmic staining in nearly all cells, strongest in mitochondria-rich cells such as renal tubules, hepatocytes and smooth and skeletal muscle. 2SC is not detected in normal tissue: none of 200 normal tissue samples stained.{21630274}

> Endothelium, stromal and inflammatory cells and adjacent normal tissue retain FH and are the internal positive control. FH deficiency is defined as complete absence of staining in tumour cells with positive internal controls.{26574848}

## Diagnostic use
### FH-deficient renal cell carcinoma
- Of 124 tumours diagnosed as high-grade unclassified or type 2 papillary renal cell carcinoma, 24 (19%) were FH deficient, defined as FH negative and 2SC positive. *FH* mutation was found in 19 of 21 tested FH-deficient tumours and was germline in all 9 in which this could be assessed. In a tissue microarray of 776 renal cell carcinomas of all types, only 2 (0.5%) were FH deficient.{26900816}
- In the same series, 93% of tumours combined two or more growth patterns. Papillary growth was the most common (74%), and solid, tubulocystic, cribriform and cystic areas were frequent. All tumours had at least focal macronucleoli. At presentation 57% were pT3 or higher and 52% had nodal metastases, and 39% of patients had died of disease after a mean of 27 months.{26900816}
- In 9 patients with proven germline mutation, papillary growth dominated in only 3 tumours, and 6 had collecting duct carcinoma-like areas with desmoplastic stroma. The large eosinophilic nucleolus with a clear perinucleolar halo was present in every tumour but not throughout it.{24441663}
- Diagnosis requires demonstration of *FH* mutation or immunohistochemical evidence of FH deficiency. A low threshold for FH and 2SC staining is applied to any high-grade or difficult-to-classify renal carcinoma, including tumours resembling collecting duct carcinoma.

### 2SC as a companion stain
- 2SC was present in all 16 HLRCC tumours with known *FH* mutation and absent from 1342 tumours of types not associated with HLRCC. Prospectively, it found unsuspected *FH* mutations in 2 of 33 and 1 of 36 unselected type 2 papillary renal carcinomas.{21630274}
- Confirmed HLRCC renal tumours showed diffuse, strong nuclear and cytoplasmic 2SC. Cytoplasmic staining without nuclear staining was seen in 22% of type 2 papillary and 4% of unclassified high-grade carcinomas, and none of the tested tumours with this pattern had an *FH* alteration.{24441663} Only combined nuclear and cytoplasmic staining counts as positive.
- In the multicentre renal series, 27 of 124 tumours (22%) had only one abnormal marker. Only 1 of 26 tested indeterminate tumours had an *FH* mutation.{26900816}

### Uterine leiomyoma
- All 5 patients with HLRCC had at least one FH-deficient leiomyoma. Of 1152 unselected uterine leiomyomas, 12 (1%) were FH deficient, against none of 88 leiomyosarcomas. Patients with FH-deficient leiomyomas were younger (mean 42.7 against 48.8 years), and the tumours often had a haemangiopericytoma-like (staghorn) vasculature.{26574848}
- Somatic *FH* mutations were found in 6 of 10 informative unselected FH-deficient leiomyomas, and none was present in the germline.{26574848} FH loss in a leiomyoma therefore justifies genetic counselling but does not establish HLRCC.
- In 9 uterine smooth muscle tumours selected for prominent nucleoli with halos, all had increased cellularity, staghorn vessels and fibrillary cytoplasm with eosinophilic globules, and all showed diffuse granular cytoplasmic 2SC. Two of 3 patients tested had a germline *FH* mutation.{24309325}

### Cutaneous leiomyoma
Among 31 cutaneous and uterine smooth muscle tumours, 10 of 13 lesions from patients with HLRCC were FH negative, and 5 sporadic piloleiomyomas were also negative. Sensitivity of FH staining was 83.3% and specificity 75%. 2SC staining varied inversely with FH and improved diagnostic accuracy in 19% of cases.{27097334}

### Phaeochromocytoma and paraganglioma
Germline *FH* mutations were found in 5 of 598 patients with phaeochromocytoma or paraganglioma and no mutation in a known susceptibility gene. Four were missense mutations. The tumours were 2SC positive, and patients with *FH* mutations more often had metastatic or multiple tumours.{24334767}

### Sensitivity of FH staining
In 194 leiomyomas from women under 40 years, 5 (2.6%) had an *FH* aberration. All 5 were 2SC positive, while FH staining was lost in only 2, one with a frameshift mutation and one with a homozygous deletion. The 3 tumours with missense mutations retained FH.{26457356} Loss of FH is specific, but retained staining does not exclude FH deficiency, because a missense variant can produce a stable inactive protein that the antibody still detects. 2SC is the more sensitive marker.{26457356}

## Negative or weak staining
| Diagnosis | FH | 2SC and other findings |
|---|---|---|
| **Kidney** | | |
| FH-deficient renal cell carcinoma | Negative{26900816} | 2SC nuclear and cytoplasmic{24441663} |
| Type 2 papillary or unclassified carcinoma without *FH* alteration | Retained{26900816} | 2SC negative or cytoplasmic only{24441663} |
| **Uterus** | | |
| FH-deficient leiomyoma | Negative{26574848} | 2SC positive{24309325} |
| Leiomyoma with *FH* missense mutation | Retained{26457356} | 2SC positive{26457356} |
| Leiomyosarcoma | Retained in 88 of 88{26574848} | |
| **Skin** | | |
| Piloleiomyoma in HLRCC | Negative in 10 of 13{27097334} | 2SC positive{27097334} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Retained FH does not rule out an *FH* mutation. Missense variants often preserve staining, so use 2SC or sequencing when morphology or history suggests HLRCC.{26457356}
- FH loss in a uterine leiomyoma is often due to somatic mutation and does not prove a germline syndrome.{26574848}
- Cytoplasmic 2SC without nuclear staining is seen in papillary and unclassified renal carcinomas without *FH* alteration and is not evidence of FH deficiency.{24441663}
- Some sporadic cutaneous piloleiomyomas are FH negative.{27097334}
- Report FH as lost only when internal controls stain. Weak tumour staining next to strong controls is not a defined pattern and needs 2SC or molecular confirmation.
- Macronucleoli with perinucleolar halos suggest FH deficiency but are not specific and may be focal.{24441663}

## Synonyms
[[x-names]]
`,
  sources: {
    "11865300": article({
      pmid: "11865300",
      title: "Germline mutations in FH predispose to dominantly inherited uterine fibroids, skin leiomyomata and papillary renal cell cancer",
      journal: "Nat Genet",
      year: 2002,
      doi: "10.1038/ng849",
    }),
    "21630274": article({
      pmid: "21630274",
      title: "Aberrant succination of proteins in fumarate hydratase-deficient mice and HLRCC patients is a robust biomarker of mutation status",
      journal: "J Pathol",
      year: 2011,
      doi: "10.1002/path.2932",
    }),
    "26574848": article({
      pmid: "26574848",
      title: "Fumarate Hydratase-deficient Uterine Leiomyomas Occur in Both the Syndromic and Sporadic Settings",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000573",
    }),
    "26900816": article({
      pmid: "26900816",
      title:
        "Fumarate Hydratase-deficient Renal Cell Carcinoma Is Strongly Correlated With Fumarate Hydratase Mutation and Hereditary Leiomyomatosis and Renal Cell Carcinoma Syndrome",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000617",
    }),
    "24441663": article({
      pmid: "24441663",
      title:
        "Hereditary leiomyomatosis and renal cell carcinoma syndrome-associated renal cancer: recognition of the syndrome by pathologic features and the utility of detecting aberrant succination by immunohistochemistry",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000163",
    }),
    "24309325": article({
      pmid: "24309325",
      title:
        "Uterine smooth muscle tumors with features suggesting fumarate hydratase aberration: detailed morphologic analysis and correlation with S-(2-succino)-cysteine immunohistochemistry",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.215",
    }),
    "27097334": article({
      pmid: "27097334",
      title:
        "Loss of Fumarate Hydratase and Aberrant Protein Succination Detected With S-(2-Succino)-Cysteine Staining to Identify Patients With Multiple Cutaneous and Uterine Leiomyomatosis and Hereditary Leiomyomatosis and Renal Cell Cancer Syndrome",
      journal: "Am J Dermatopathol",
      year: 2016,
      doi: "10.1097/DAD.0000000000000580",
    }),
    "24334767": article({
      pmid: "24334767",
      title: "Germline mutations in FH confer predisposition to malignant pheochromocytomas and paragangliomas",
      journal: "Hum Mol Genet",
      year: 2014,
      doi: "10.1093/hmg/ddt639",
    }),
    "26457356": article({
      pmid: "26457356",
      title: "Morphology and Immunohistochemistry for 2SC and FH Aid in Detection of Fumarate Hydratase Gene Aberrations in Uterine Leiomyomas From Young Patients",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000520",
    }),
  },
};
