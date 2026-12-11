import type { Pilot } from "./types";
import { article } from "./sources";

/** Pan-TRK (/m/pan-trk): a drafted marker review, not yet reviewed. */
export const PANTRK: Pilot = {
  slug: "pan-trk",
  gene: "NTRK1",
  markdown: `## Overview
The tropomyosin receptor kinases TRKA, TRKB and TRKC are neurotrophin receptors encoded by *NTRK1* (1q23), *NTRK2* (9q21) and *NTRK3* (15q25). Pan-TRK antibodies, most often the rabbit monoclonal clone EPR17341, bind a conserved epitope at the C-terminus of all three proteins. The kinase domain and C-terminus are retained in *NTRK* fusions, so the antibody detects the chimeric protein whatever the 5' partner. Normal adult tissues outside the nervous system express little TRK, and strong staining in a tumour suggests a fusion. The stain is a screening test: a positive result is confirmed by molecular testing, preferably RNA sequencing, before TRK inhibitor therapy.{31268127}

## Normal tissue
Cytoplasmic staining of ganglion cells and peripheral nerves, and weaker staining of smooth muscle, including the muscularis propria and vessel walls. Most epithelia, fibroblasts and lymphoid cells are negative.

> Nerves and smooth muscle within the sample can serve as a weak internal positive control. Their staining is not counted as tumour staining, and the same pattern in a tumour with neural or smooth muscle differentiation is not evidence of a fusion.

## Diagnostic use
### Screening for NTRK fusions
- In the first validation of clone EPR17341, pan-TRK staining was positive in 20 of 21 tumours with transcribed *NTRK* fusions and negative in all 20 fusion-negative controls, for a sensitivity of 95.2% and a specificity of 100%. The one negative case was a mismatch repair deficient colorectal carcinoma with *ETV6::NTRK3*.{28719467}
- In 33,997 patients profiled by DNA sequencing, 87 had an oncogenic *NTRK1*, *NTRK2* or *NTRK3* fusion. Against RNA sequencing, pan-TRK staining had an overall sensitivity of 87.9% and specificity of 81.1%. Sensitivity was 96% for *NTRK1*, 100% for *NTRK2* and 79% for *NTRK3* fusions. Specificity was 100% in carcinomas of the colon, lung, thyroid, pancreas and biliary tract, but 82% in breast and 52% in salivary gland carcinomas, and both measures were poor in sarcomas.{31375766}
- In tumour types where fusions are rare, ESMO recommends either front-line RNA sequencing or pan-TRK screening followed by sequencing of positive cases. In tumours where a fusion is expected, such as secretory carcinoma or infantile fibrosarcoma, FISH, RT-PCR or RNA panels serve as confirmation.{31268127}

### Staining pattern and fusion partner
All positive tumours show cytoplasmic staining, and some partners add a characteristic pattern. All 5 *LMNA::NTRK1* fusions showed nuclear membrane (perinuclear) accentuation, all 4 *TPM3* or *TPM4* fusions showed cell membrane accentuation, and 3 of 6 *ETV6::NTRK3* fusions showed nuclear staining.{28719467} The pattern suggests the partner but does not replace sequencing.

### Treatment selection
Larotrectinib produced an overall response rate of 75% by independent review in 55 children and adults with 17 different *TRK* fusion-positive tumour types, with responses independent of age and tumour type.{29466156} Its approval for any solid tumour with an *NTRK* fusion made fusion testing part of the work-up of advanced cancers,{31375766} and entrectinib has a similar tumour-agnostic indication.

### Infantile fibrosarcoma and other paediatric spindle cell tumours
Pan-TRK was positive in all 15 infantile fibrosarcomas, diffusely in 14, and in all 5 lipofibromatosis-like neural tumours, which carry *NTRK1* fusions. Diffuse staining was also seen in 16 of 190 mimics, including primitive myxoid mesenchymal tumour of infancy, fibrous hamartoma of infancy and fibrosarcomatous dermatofibrosarcoma protuberans.{29863809} Cellular congenital mesoblastic nephroma shares the *ETV6::NTRK3* fusion and stains in the same way.

### NTRK-rearranged spindle cell neoplasm
This group of soft tissue and visceral tumours in children and adults ranges from low-grade lipofibromatosis-like lesions to high-grade sarcomas. In 8 primary gastrointestinal examples, pan-TRK showed diffuse strong cytoplasmic staining in 6 of 6 tested, and CD34 and S100 were co-expressed in a subset (5 of 8 and 4 of 7). Fusions included *LMNA::NTRK1*, *TPM3::NTRK1* and *STRN::NTRK2*.{38525823} Four uterine sarcomas with features of fibrosarcoma and *NTRK* fusions were all pan-TRK positive and desmin, ER and PR negative.{29553955} Co-expression of CD34 and S100 in a spindle cell tumour without SOX10 is a cue to stain for pan-TRK.

### Secretory carcinoma of salivary gland and breast
- Secretory carcinoma carries *ETV6::NTRK3* in most cases (see Mammaglobin). Nuclear staining is the useful pattern. In 111 molecularly characterised salivary gland tumours, any pan-TRK staining was found in 22 of 23 secretory carcinomas with *ETV6::NTRK3* but also in 33 of 85 other tumours. Counting nuclear staining only, sensitivity was 78.3% and specificity 100%. Secretory carcinomas with *ETV6::RET* were negative.{33899788}
- In another series, all 14 acinic cell carcinomas were negative, while all 20 pleomorphic adenomas and 15 of 18 polymorphous adenocarcinomas showed membranous or cytoplasmic staining.{30801752}
- Breast secretory carcinoma carries the same fusion. Other breast carcinomas can stain without a fusion, which lowers specificity in the breast.{31375766}

### Papillary thyroid carcinoma
*NTRK1* or *NTRK3* rearrangements were found in 12 of 525 papillary thyroid carcinomas (2.3%), all *BRAF* V600E negative. Pan-TRK sensitivity was 58.3% with 100% specificity, and only 3 of 7 tumours with *ETV6::NTRK3* stained, some focally.{32880785} A negative stain in a *BRAF* wild-type papillary carcinoma does not exclude a fusion.

### Common carcinomas
*NTRK* fusions are present in well under 1% of colorectal, lung, pancreatic, biliary and other common carcinomas. Specificity of pan-TRK in these carcinomas is high,{31375766} so it can be used to select cases for sequencing when a broad RNA panel is not run first.

## Negative or weak staining
| Diagnosis | Pan-TRK | Other markers |
|---|---|---|
| **Fusion-positive tumours that can be missed** | | |
| Tumours with *NTRK3* fusions | Sensitivity 79%{31375766} | RNA sequencing |
| Papillary thyroid carcinoma with *ETV6::NTRK3* | Positive in 3 of 7{32880785} | RNA sequencing |
| Mismatch repair deficient colorectal carcinoma with *ETV6::NTRK3* | Negative in 1 case{28719467} | MLH1, PMS2, RNA sequencing |
| **Fusion-negative mimics** | | |
| Secretory carcinoma with *ETV6::RET* | Negative{33899788} | Mammaglobin, S100, *RET* testing |
| Acinic cell carcinoma | Negative in 14 of 14{30801752} | DOG1, NR4A3 |
| Pleomorphic adenoma, polymorphous adenocarcinoma | Membranous or cytoplasmic, not nuclear{30801752} | PLAG1, S100 |
| Uterine leiomyosarcoma | TrkA or pan-TRK in 6 of 97, all without fusion{29553955} | Desmin, h-caldesmon |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Tumours with neural or smooth muscle differentiation can show cytoplasmic pan-TRK staining without a fusion. Specificity was low in sarcomas,{31375766} and a few uterine leiomyosarcomas stained without *NTRK* rearrangement.{29553955}
- Sensitivity is lower for *NTRK3* fusions, the most common class in secretory carcinoma, infantile fibrosarcoma and thyroid carcinoma.{31375766}{32880785} A negative stain does not exclude a fusion where one is expected; use RNA-based testing.
- Staining shows protein expression, not a fusion. Overexpression of wild-type TRK, as in neural tumours, gives the same result. Confirm a positive screen by RNA sequencing, FISH or RT-PCR before treatment.{31268127}
- In salivary gland tumours, count nuclear staining only. Membranous and cytoplasmic staining is common in pleomorphic adenoma and polymorphous adenocarcinoma.{30801752}{33899788}
- Nuclear staining is seen in only some *ETV6::NTRK3* fusions,{28719467} so a cytoplasmic pattern does not exclude that partner.
- Diffuse staining of a paediatric spindle cell tumour is not diagnostic of infantile fibrosarcoma; primitive myxoid mesenchymal tumour of infancy and fibrous hamartoma of infancy can stain.{29863809}

## Synonyms
[[x-names]]
`,
  sources: {
    "28719467": article({
      pmid: "28719467",
      title: "Pan-Trk Immunohistochemistry Is an Efficient and Reliable Screen for the Detection of NTRK Fusions",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000911",
    }),
    "31375766": article({
      pmid: "31375766",
      title: "NTRK fusion detection across multiple assays and 33,997 cases: diagnostic implications and pitfalls",
      journal: "Mod Pathol",
      year: 2020,
      doi: "10.1038/s41379-019-0324-7",
    }),
    "31268127": article({
      pmid: "31268127",
      title: "ESMO recommendations on the standard methods to detect NTRK fusions in daily practice and clinical research",
      journal: "Ann Oncol",
      year: 2019,
      doi: "10.1093/annonc/mdz204",
    }),
    "29466156": article({
      pmid: "29466156",
      title: "Efficacy of Larotrectinib in TRK Fusion-Positive Cancers in Adults and Children",
      journal: "N Engl J Med",
      year: 2018,
      doi: "10.1056/NEJMoa1714448",
    }),
    "29863809": article({
      pmid: "29863809",
      title: "Evaluation of pan-TRK immunohistochemistry in infantile fibrosarcoma, lipofibromatosis-like neural tumour and histological mimics",
      journal: "Histopathology",
      year: 2018,
      doi: "10.1111/his.13666",
    }),
    "38525823": article({
      pmid: "38525823",
      title: "Primary NTRK-rearranged Spindle Cell Neoplasm of the Gastrointestinal Tract: A Clinicopathological and Molecular Analysis of 8 Cases",
      journal: "Am J Surg Pathol",
      year: 2024,
      doi: "10.1097/PAS.0000000000002202",
    }),
    "29553955": article({
      pmid: "29553955",
      title: "NTRK Fusions Define a Novel Uterine Sarcoma Subtype With Features of Fibrosarcoma",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000001055",
    }),
    "33899788": article({
      pmid: "33899788",
      title: "Pan-TRK Immunohistochemistry Is Highly Correlated With NTRK3 Gene Rearrangements in Salivary Gland Tumors",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001718",
    }),
    "30801752": article({
      pmid: "30801752",
      title: "Immunohistochemistry with a pan-TRK antibody distinguishes secretory carcinoma of the salivary gland from acinic cell carcinoma",
      journal: "Histopathology",
      year: 2019,
      doi: "10.1111/his.13845",
    }),
    "32880785": article({
      pmid: "32880785",
      title: "Detection of NTRK1/3 Rearrangements in Papillary Thyroid Carcinoma Using Immunohistochemistry, Fluorescent In Situ Hybridization, and Next-Generation Sequencing",
      journal: "Endocr Pathol",
      year: 2020,
      doi: "10.1007/s12022-020-09648-9",
    }),
  },
};
