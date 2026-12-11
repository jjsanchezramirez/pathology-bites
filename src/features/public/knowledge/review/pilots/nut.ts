import type { Pilot } from "./types";
import { article } from "./sources";

/** NUT (/m/nut): a drafted marker review, not yet reviewed. */
export const NUT: Pilot = {
  slug: "nut",
  gene: "NUTM1",
  markdown: `## Overview
NUT (nuclear protein in testis) is a nuclear protein encoded by *NUTM1* on 15q14. In adults it is made only by germ cells of the testis. When a chromosomal rearrangement fuses *NUTM1* to another gene, the tumour expresses the fusion protein and the antibody detects it in the nucleus, so diffuse staining serves as a surrogate for a *NUTM1* rearrangement. The defining tumour is NUT carcinoma. Other *NUTM1* fusions occur in a subset of sarcomas, in poroma and porocarcinoma, and in infant acute lymphoblastic leukaemia. Positive tumour nuclei show a speckled or dot-like pattern.

## Normal tissue
Nuclear staining of spermatogonia and other early germ cells of the testis. The first description of the *BRD4::NUTM1* fusion found the *NUTM1* transcript only in testis,{12543779} and the antibody validation study described normal expression confined to testis and ovary.{19363441} Other tissues, including squamous epithelium, lymphocytes and stroma, are negative.

> Normal testis is the external positive control. There is no internal positive control in most specimens, so a negative result is valid only when the control stained correctly in the same run.

## Diagnostic use
### NUT carcinoma
- NUT carcinoma is a poorly differentiated carcinoma defined by a *NUTM1* rearrangement. The first fusion identified was *BRD4::NUTM1*, created by t(15;19).{12543779} A *NSD3::NUTM1* fusion was later found in a carcinoma lacking a BRD partner, and NSD3::NUT binds BRD4.{24875858} Among 141 registry patients the partner was *BRD4* in 78%, *BRD3* in 15% and *NSD3* in 6%.{32328562}
- The rabbit monoclonal antibody C52 (sold as clone C52B1) was tested on 1,068 tissues, including 906 carcinomas and 30 NUT carcinomas. Staining among carcinomas was confined to NUT carcinoma, with a sensitivity of 87%, a specificity of 100% and a negative predictive value of 99%. Two cases with cryptic *BRD4::NUTM1* rearrangements were positive by immunohistochemistry but missed by conventional FISH.{19363441}
- A positive result is diffuse speckled nuclear staining, generally in more than 50% of tumour cells. Focal or weak staining is not diagnostic.

### Sites and clinical setting
- In the 141 registry patients the median age was 23.6 years. Of the tumours, 51% were thoracic, 41% arose in the head and neck and 6% in bone or soft tissue. Median overall survival was 6.5 months. Thoracic tumours had the shortest survival (median 4.4 months) and non-thoracic tumours with a *BRD3* or *NSD3* partner the longest (median 36.5 months).{32328562}
- In an early series of 11 NUT-rearranged carcinomas, all arose from midline structures and the median age was 17.6 years.{15483023} The tumour is not confined to the midline: *NUTM1* fusions, including *BRD4::NUTM1* in 3 of 6 cases, have been found in undifferentiated tumours of the extremity soft tissue, kidney, stomach and brain in patients aged 3 to 71 years.{29356724}
- Of 151 primary sinonasal carcinomas, 3 (2%) were NUT carcinomas: 2 of 13 tumours diagnosed as sinonasal undifferentiated carcinoma and 1 of 87 diagnosed as squamous cell carcinoma. All 3 expressed keratin and EMA, and 2 expressed p63.{22534723}

### Morphology and squamous markers
NUT carcinoma consists of sheets and nests of monotonous, undifferentiated round to epithelioid cells. Abrupt keratinisation, a sharp transition to keratinised squamous cells without intervening maturation, is present in a subset and was seen in 1 of the 3 sinonasal cases.{22534723} Most tumours express p63. p40 was positive in 3 of 4 sinonasal NUT carcinomas, usually focally.{24114197} See p63 and p40. A monotonous undifferentiated carcinoma of the head and neck or mediastinum, especially in a young patient, should be stained for NUT whether or not squamous markers are positive.

### NUTM1-rearranged sarcomas and other neoplasms
- *CIC::NUTM1* sarcoma: in 6 cases (mean age 6 years, 3 in the central nervous system) all tumours expressed NUT and 5 expressed ETV4. The morphology matched *CIC::DUX4* sarcoma, and the authors cautioned that these tumours may be confused with NUT carcinoma.{30407212}
- Six undifferentiated soft tissue and visceral tumours (patients aged 3 to 71 years) had *BRD4::NUTM1* (3), *BRD3::NUTM1*, *MXD1::NUTM1* and *BCORL1::NUTM1* fusions. Keratin was positive in 4 and diffuse in only 2.{29356724} *MXD* family partners (*MXD1*, *MXD4*, *MXI1*) and *MGA* define a group of *NUTM1*-rearranged sarcomas distinct from NUT carcinoma.
- Infant acute lymphoblastic leukaemia: two cases without *KMT2A* rearrangement carried a cryptic *ACIN1::NUTM1* fusion, and the authors proposed NUT immunohistochemistry on bone marrow to screen for *NUTM1* rearrangement.{31515871}

### Poroma and porocarcinoma
*YAP1::NUTM1* fusions are enriched in porocarcinoma compared with poroma. In 12 porocarcinomas, 7 had lost the YAP1 C-terminus and 5 of these were NUT positive, consistent with *YAP1::NUTM1*. One further porocarcinoma was NUT positive with retained YAP1. Ten poromas, 10 squamous cell carcinomas and 6 hidradenocarcinomas were NUT negative.{33222286} NUT positivity in a skin tumour, or in a cervical lymph node metastasis, may therefore reflect porocarcinoma.

## Negative or weak staining
| Diagnosis | NUT | Other markers |
|---|---|---|
| **Weak or focal** | | |
| Germ cell tumours, including dysgerminoma | Weak in some; 64% of dysgerminomas{19363441} | SALL4, OCT3/4 |
| **Negative** | | |
| Carcinomas other than NUT carcinoma | Negative{19363441} | Lineage markers |
| Sinonasal undifferentiated carcinoma without *NUTM1* rearrangement | Negative{22534723} | Keratin; INI1 and BRG1 retained |
| Poroma with *YAP1::MAML2* | Negative in 10 of 10{33222286} | YAP1 C-terminus lost{33222286} |
| Cutaneous squamous cell carcinoma and hidradenocarcinoma | Negative{33222286} | YAP1 C-terminus retained{33222286} |
| **Positive in tumours other than NUT carcinoma** | | |
| *CIC::NUTM1* sarcoma | Positive in 6 of 6{30407212} | ETV4, WT1 (variable){30407212} |
| Porocarcinoma with *YAP1::NUTM1* | Positive{33222286} | YAP1 C-terminus lost{33222286} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Some germ cell tumours stain weakly, including 64% of dysgerminomas, in keeping with expression in normal germ cells.{19363441} Mediastinal and sinonasal germ cell tumours should be excluded with SALL4 and OCT3/4 before a weak result is accepted.
- A negative stain does not exclude NUT carcinoma. Sensitivity was 87% in the validation study.{19363441} When morphology is suggestive, request FISH or RNA sequencing. Conventional break-apart FISH can miss cryptic rearrangements.{19363441}
- A positive stain shows a *NUTM1* rearrangement but not its partner. *CIC::NUTM1* sarcoma,{30407212} *NUTM1*-rearranged soft tissue and visceral tumours{29356724} and porocarcinoma{33222286} are all NUT positive. Identify the partner by sequencing when the clinical setting or morphology is atypical for NUT carcinoma, since behaviour and treatment differ.
- Strong CD34 expression was found in 6 of 11 NUT-rearranged carcinomas and in none of 45 NUT wild-type carcinomas,{15483023} which can suggest a haematopoietic or vascular tumour. Synaptophysin was positive in 1 of 3 sinonasal cases.{22534723}
- Squamous markers are inconsistent. p40 is often focal or negative,{24114197} and keratin can be negative or patchy,{29356724} so NUT staining should not depend on a squamous immunophenotype.

## Synonyms
[[x-names]]
`,
  sources: {
    "12543779": article({
      pmid: "12543779",
      title: "BRD4-NUT fusion oncogene: a novel mechanism in aggressive carcinoma",
      journal: "Cancer Res",
      year: 2003,
      doi: null,
    }),
    "19363441": article({
      pmid: "19363441",
      title: "Diagnosis of NUT midline carcinoma using a NUT-specific monoclonal antibody",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318198d666",
    }),
    "24875858": article({
      pmid: "24875858",
      title: "NSD3-NUT fusion oncoprotein in NUT midline carcinoma: implications for a novel oncogenic mechanism",
      journal: "Cancer Discov",
      year: 2014,
      doi: "10.1158/2159-8290.CD-14-0014",
    }),
    "32328562": article({
      pmid: "32328562",
      title:
        "An Anatomical Site and Genetic-Based Prognostic Model for Patients With Nuclear Protein in Testis (NUT) Midline Carcinoma: Analysis of 124 Patients",
      journal: "JNCI Cancer Spectr",
      year: 2020,
      doi: "10.1093/jncics/pkz094",
    }),
    "15483023": article({
      pmid: "15483023",
      title: "Midline carcinoma of children and young adults with NUT rearrangement",
      journal: "J Clin Oncol",
      year: 2004,
      doi: "10.1200/JCO.2004.02.107",
    }),
    "22534723": article({
      pmid: "22534723",
      title: "NUT midline carcinomas of the sinonasal tract",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e318254ce54",
    }),
    "24114197": article({
      pmid: "24114197",
      title: "Utility of p40 in the Differential Diagnosis of Small Round Blue Cell Tumors of the Sinonasal Tract",
      journal: "Head Neck Pathol",
      year: 2014,
      doi: "10.1007/s12105-013-0496-2",
    }),
    "30407212": article({
      pmid: "30407212",
      title: "Clinicopathologic Features of CIC-NUTM1 Sarcomas, a New Molecular Variant of the Family of CIC-Fused Sarcomas",
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001187",
    }),
    "29356724": article({
      pmid: "29356724",
      title: "NUTM1 Gene Fusions Characterize a Subset of Undifferentiated Soft Tissue and Visceral Tumors",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000001021",
    }),
    "31515871": article({
      pmid: "31515871",
      title: "Cryptic recurrent ACIN1-NUTM1 fusions in non-KMT2A-rearranged infant acute lymphoblastic leukemia",
      journal: "Genes Chromosomes Cancer",
      year: 2020,
      doi: "10.1002/gcc.22808",
    }),
    "33222286": article({
      pmid: "33222286",
      title: "Utility of YAP1 and NUT immunohistochemistry in the diagnosis of porocarcinoma",
      journal: "J Cutan Pathol",
      year: 2021,
      doi: "10.1111/cup.13924",
    }),
  },
};
