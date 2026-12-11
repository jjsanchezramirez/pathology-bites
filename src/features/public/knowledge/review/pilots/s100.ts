import type { Pilot } from "./types";
import { article } from "./sources";

/** S100 (/m/s100): a drafted marker review, not yet reviewed. */
export const S100: Pilot = {
  slug: "s100",
  markdown: `## Overview
S100 proteins are a family of small calcium-binding proteins of the EF-hand type, named for their solubility in saturated (100%) ammonium sulphate; about 20 members are expressed in different cell types.{10395934} Diagnostic antibodies react mainly with S100B, the form present in Schwann cells, melanocytes and glia. S100 is a sensitive marker of melanocytic and schwannian tumours with low specificity, and it is ordered with SOX10 and lineage-specific markers rather than alone.

## Normal tissue
Nuclear and cytoplasmic staining of Schwann cells, melanocytes, Langerhans cells and interdigitating dendritic cells, glial cells, chondrocytes, adipocytes, myoepithelial cells and the sustentacular cells of paraganglia. Fibroblasts, endothelium, lymphocytes and most epithelia are negative.

> Peripheral nerve twigs and intraepidermal Langerhans cells serve as internal positive controls.

## Diagnostic use
### Melanoma
- S100 stains about 91% of melanomas.{18636017} A positive result supports melanocytic lineage only together with morphology and a second melanocytic marker such as SOX10, Melan-A or HMB45.
- Desmoplastic melanoma is usually S100 positive while HMB45 and Melan-A are often negative.{23291581} SOX10 is diffusely positive in this setting and is not expressed by the common dermal mimics.{23291581}
- Melanoma that has lost all melanocytic markers, including S100 and SOX10, can present as an undifferentiated sarcoma at a nodal or visceral site.{26448190}

### Nerve sheath tumours
- Schwannoma shows strong diffuse staining; neurofibroma shows patchy staining because it contains Schwann cells mixed with fibroblasts and perineurial cells.
- Malignant peripheral nerve sheath tumour (MPNST) is S100 positive in only 30% to 40% of cases.{18636017}{22495377} Staining is usually scattered rather than diffuse.{23291581} In one series, 56% of MPNSTs were negative for both S100 and SOX10.{22495377} Strong diffuse S100 in a spindle cell tumour favours cellular schwannoma or melanoma over MPNST.
- Granular cell tumour is S100 and SOX10 positive.{22495377}

### Histiocytic and dendritic cell neoplasms
Langerhans cell histiocytosis is S100 positive with CD1a and langerin. Rosai-Dorfman disease shows S100-positive histiocytes with emperipolesis and is CD1a negative. Interdigitating dendritic cell sarcoma is S100 positive and CD1a negative.

### Other soft tissue tumours
Chondroid, adipocytic and myoepithelial tumours are often S100 positive. S100 is also expressed by a subset of tumours without neural crest differentiation: synovial sarcoma (15%), Ewing sarcoma (21%), rhabdomyosarcoma (24%) and extraskeletal myxoid chondrosarcoma (45%), sometimes strongly and diffusely.{22495377} In the same study S100 was positive in 53 of 668 non-schwannian, non-melanocytic tumours, compared with 5 of 668 for SOX10.{22495377}

## Negative or weak staining
| Diagnosis | S100 | Other markers |
|---|---|---|
| **Melanocytic tumours** | | |
| Melanoma, minority of cases | Negative in about 9%{18636017} | SOX10, Melan-A, HMB45, PRAME |
| Undifferentiated or dedifferentiated melanoma | Negative{26448190} | Clinical history; *BRAF* or *NRAS* mutation{26448190} |
| **Nerve sheath and related tumours** | | |
| Malignant peripheral nerve sheath tumour | Focal or negative{18636017} | SOX10 (about half), loss of H3K27me3 |
| Soft tissue perineurioma | Usually negative; 4 of 81 positive{15958848} | EMA, CD34, claudin-1{15958848} |
| Cellular neurothekeoma | Negative{17592278} | NKI/C3, CD10, MITF, PGP9.5{17592278} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Cutaneous scars contain S100-positive spindle cells, mostly Schwann cells, in nearly all cases (21 of 22 re-excisions in one study), some with mild atypia.{11207826} Interpret S100 with caution in re-excisions and suspected recurrences of desmoplastic melanoma.
- Langerhans cells and dendritic cells in the epidermis, lymph nodes and tumour stroma are S100 positive. In sentinel lymph nodes they can resemble isolated melanoma cells; SOX10 stains melanoma and nodal capsular naevi but not nodal dendritic cells.{18636017}
- Some carcinomas, including breast and salivary gland carcinomas, express S100, as do several sarcomas without neural crest differentiation.{22495377} S100 alone does not establish melanocytic or schwannian lineage.
- Count staining as positive when it is both nuclear and cytoplasmic. Weak cytoplasmic staining alone, and staining of entrapped nerves, Schwann cells or dendritic cells, should not be read as tumour positivity.

## Synonyms
[[x-names]]
`,
  sources: {
    "10395934": article({
      pmid: "10395934",
      title: "Functional roles of S100 proteins, calcium-binding proteins of the EF-hand type",
      journal: "Biochim Biophys Acta",
      year: 1999,
      doi: "10.1016/s0167-4889(99)00058-0",
    }),
    "18636017": article({
      pmid: "18636017",
      title: "Sox10: a pan-schwannian and melanocytic marker",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e3181658c14",
    }),
    "23291581": article({
      pmid: "23291581",
      title: "SOX10 expression distinguishes desmoplastic melanoma from its histologic mimics",
      journal: "Am J Dermatopathol",
      year: 2013,
      doi: "10.1097/DAD.0b013e31827a0b98",
    }),
    "26448190": article({
      pmid: "26448190",
      title:
        "Metastatic Malignant Melanoma With Complete Loss of Differentiation Markers (Undifferentiated/Dedifferentiated Melanoma): Analysis of 14 Patients Emphasizing Phenotypic Plasticity and the Value of Molecular Testing as Surrogate Diagnostic Marker",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000527",
    }),
    "22495377": article({
      pmid: "22495377",
      title: "Sox10 and S100 in the diagnosis of soft-tissue neoplasms",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2012,
      doi: "10.1097/PAI.0b013e318244ff4b",
    }),
    "15958848": article({
      pmid: "15958848",
      title: "Soft tissue perineurioma: clinicopathologic analysis of 81 cases including those with atypical histologic features",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000155166.86409.d2",
    }),
    "17592278": article({
      pmid: "17592278",
      title: "Neurothekeoma: an analysis of 178 tumors with detailed immunohistochemical data and long-term patient follow-up information",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e31802d96af",
    }),
    "11207826": article({
      pmid: "11207826",
      title: "S100 expression in cutaneous scars: a potential diagnostic pitfall in the diagnosis of desmoplastic melanoma",
      journal: "Histopathology",
      year: 2001,
      doi: "10.1046/j.1365-2559.2001.01066.x",
    }),
  },
};
