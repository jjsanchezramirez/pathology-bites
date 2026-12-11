import type { Pilot } from "./types";
import { article } from "./sources";

/** NKX2-2 (/m/protein-nkx2-2): a drafted marker review, not yet reviewed. */
export const NKX2_2: Pilot = {
  slug: "protein-nkx2-2",
  gene: "NKX2-2",
  markdown: `## Overview
NKX2-2 (NK2 homeobox 2) is a homeodomain transcription factor encoded by *NKX2-2* on 20p11. It directs neuroendocrine and glial differentiation in the central nervous system and pancreas, and in the intestine it is needed for the development of many hormone-producing enteroendocrine cell types.{18987169} *NKX2-2* is a downstream target of the EWSR1::FLI1 fusion protein and is upregulated in Ewing sarcoma.{22446943} Staining is nuclear. NKX2-2 is a sensitive marker for Ewing sarcoma with imperfect specificity: mesenchymal chondrosarcoma, olfactory neuroblastoma, small cell carcinoma and well-differentiated neuroendocrine tumours of the gut and pancreas also express it.

## Normal tissue
Nuclear staining of pancreatic islet cells, scattered enteroendocrine cells in the intestinal crypts and cells of the oligodendrocyte lineage in the central nervous system. Lymphocytes, endothelium, most epithelia and soft tissues are negative.

> Pancreatic islets and intestinal endocrine cells serve as positive controls. A small round cell tumour without such cells in the section is best stained alongside an external control.

## Diagnostic use
### Ewing sarcoma
- In 30 genetically confirmed Ewing sarcomas and 130 other small round cell tumours, with positivity defined as nuclear staining in at least 5% of cells, NKX2-2 was positive in 28 Ewing sarcomas (93%). Staining was diffuse in every positive case and moderate or strong in 25 of 28. Sensitivity was 93% and specificity 89%.{22446943}
- A second series found NKX2-2 in 37 of 40 Ewing sarcomas (93%), including all tumours with atypical or large cell features and those with *EWSR1::FLI1* or *EWSR1::ERG* fusions. Staining was diffuse in 85%.{26847175}
- In another series, NKX2-2 was expressed in 37 of 46 Ewing sarcomas (80%). Combined with CD99, specificity rose to 98%; see CD99.{25031013}
- On fine-needle aspiration cell blocks, NKX2-2 stained all 10 Ewing sarcomas, with a specificity of 85%.{30376220}
- In the sinonasal tract, NKX2-2 was positive in all 7 Ewing sarcomas, including 3 of the adamantinoma-like type, which express keratins and can be mistaken for carcinoma. All 73 squamous cell carcinomas, and all NUT carcinomas, SMARCB1-deficient carcinomas and sinonasal undifferentiated carcinomas, were negative.{28616785}
- Immunohistochemistry supports the diagnosis, which is confirmed by demonstrating a FET::ETS fusion.

### Other round cell sarcomas and mimics
- NKX2-2 helps separate Ewing sarcoma from sarcomas that share its morphology. It was positive in 1 of 20 *CIC::DUX4* sarcomas and none of 5 *BCOR::CCNB3* sarcomas.{26847175} WT1 and ETV4 support CIC-rearranged sarcoma, and BCOR supports sarcoma with *BCOR* alteration; see WT1.
- Most other tumours with *EWSR1* rearrangement were negative, including angiomatoid fibrous histiocytoma, clear cell sarcoma, extraskeletal myxoid chondrosarcoma and most myoepithelial tumours. Exceptions were 1 desmoplastic small round cell tumour, 1 myoepithelioma and 1 myoepithelial carcinoma.{26847175}
- All 10 lymphoblastic lymphomas and all 20 alveolar and embryonal rhabdomyosarcomas were negative in the same study.{26847175} This gives NKX2-2 an advantage over CD99 and FLI1, which lymphoblastic lymphoma expresses; see FLI1.

### Mesenchymal chondrosarcoma
NKX2-2 was positive in 9 of 12 mesenchymal chondrosarcomas (75%){26847175} and in all 12 cases of another series.{35152629} Mesenchymal chondrosarcoma also expresses CD99, and in one series a mesenchymal chondrosarcoma expressed both markers.{25031013} Hyaline cartilage, SOX9 and *HEY1::NCOA2* fusion point to the diagnosis; see SOX9. NKX3.1 was proposed as an additional marker and was positive in all 12 cases of one series,{35152629} but it was negative in all 25 cases of another.{32779239}

### Olfactory neuroblastoma
NKX2-2 was positive in every olfactory neuroblastoma in the first study,{22446943} in 8 of 10 (80%) in a second{26847175} and in 12 of 46 (26%) in a sinonasal series, where staining was diffuse but weak in 10 of the 12 positive cases.{28616785} Olfactory neuroblastoma usually lacks membranous CD99 and shows S100-positive sustentacular cells and synaptophysin; see synaptophysin and S100.

### Neuroendocrine tumours
- NKX2-2 was expressed in 24 of 29 neuroendocrine tumours of the gut from various primary sites.{18987169}
- In 109 primary well-differentiated neuroendocrine tumours, NKX2-2 was expressed in 82 of 98 gastrointestinal and pancreatic tumours (84%) and in none of 11 lung tumours. PDX1 was expressed mainly in small intestinal and appendiceal tumours, and CDX2 in 52 of the 98 gut and pancreatic tumours.{29713473}
- All 13 bronchopulmonary typical carcinoids were NKX2-2 negative, although all expressed chromogranin A and 9 of 13 expressed serotonin.{20599218}
- In a metastatic well-differentiated neuroendocrine tumour of unknown origin, NKX2-2 therefore favours a gastrointestinal or pancreatic primary over a lung primary. It is read with CDX2 and TTF-1; see CDX2 and TTF-1.
- Small cell carcinoma stained in 3 of 10 cases in one series{26847175} and in 8 of 10 cell blocks in another, where 45% of well-differentiated neuroendocrine tumours also stained.{30376220}

## Negative or weak staining
| Diagnosis | NKX2-2 | Other markers |
|---|---|---|
| **Round cell sarcomas** | | |
| *CIC::DUX4* sarcoma | Positive in 1 of 20{26847175} | WT1, ETV4 |
| *BCOR::CCNB3* sarcoma | Negative in 5 of 5{26847175} | BCOR, cyclin D1 |
| Alveolar and embryonal rhabdomyosarcoma | Negative in 20 of 20{26847175} | Desmin, myogenin |
| Poorly differentiated synovial sarcoma | Positive in 1 of 10{26847175} | TLE1, *SS18* rearrangement |
| Neuroblastoma | Positive in 1 of 10{26847175} | PHOX2B, synaptophysin |
| **Haematolymphoid** | | |
| Lymphoblastic lymphoma | Negative in 10 of 10{26847175} | TdT, CD43 |
| **Carcinomas and melanoma** | | |
| Sinonasal squamous cell carcinoma | Negative in 73 of 73{28616785} | p40, p63 |
| NUT carcinoma | Negative{28616785} | NUT |
| Melanoma | Weak in 4 of 6 sinonasal cases{28616785} | SOX10, S100, melan-A |
| **Neuroendocrine tumours** | | |
| Well-differentiated neuroendocrine tumour, lung | Negative in 11 of 11{29713473} and in 13 of 13 typical carcinoids{20599218} | TTF-1 (variable), OTP |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- NKX2-2 is not specific for Ewing sarcoma. Mesenchymal chondrosarcoma, olfactory neuroblastoma, small cell carcinoma and a minority of synovial sarcomas and melanomas can stain.{22446943}{26847175}
- Even the combination of CD99 and NKX2-2 has exceptions: in one series both were expressed by a mesenchymal chondrosarcoma and a small cell carcinoma.{25031013}
- Neuroendocrine neoplasms are the main pitfall in aspirates. Add keratin, synaptophysin and INSM1 before diagnosing Ewing sarcoma on a cell block; see INSM1.{30376220}
- Adamantinoma-like Ewing sarcoma expresses keratins and squamous markers and can be mistaken for a basaloid carcinoma. NKX2-2 and CD99 are positive and squamous cell carcinomas are negative for NKX2-2.{28616785}
- Ewing sarcoma usually shows diffuse moderate or strong staining. Weak or focal staining, as in many olfactory neuroblastomas and melanomas, carries less weight.{22446943}{28616785}
- NKX2-2 is expressed by both gastrointestinal and pancreatic neuroendocrine tumours, so it does not separate these two sites. CDX2 favours an intestinal primary.{29713473}

## Synonyms
[[x-names]]
`,
  sources: {
    "18987169": article({
      pmid: "18987169",
      title:
        "Homeodomain transcription factor NKX2.2 functions in immature cells to control enteroendocrine differentiation and is expressed in gastrointestinal neuroendocrine tumors",
      journal: "Endocr Relat Cancer",
      year: 2009,
      doi: "10.1677/ERC-08-0127",
    }),
    "22446943": article({
      pmid: "22446943",
      title: "NKX2.2 is a useful immunohistochemical marker for Ewing sarcoma",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31824ee43c",
    }),
    "26847175": article({
      pmid: "26847175",
      title: "Evaluation of NKX2-2 expression in round cell sarcomas and other tumors with EWSR1 rearrangement: imperfect specificity for Ewing sarcoma",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2016.31",
    }),
    "25031013": article({
      pmid: "25031013",
      title: "The combination of CD99 and NKX2.2, a transcriptional target of EWSR1-FLI1, is highly specific for the diagnosis of Ewing sarcoma",
      journal: "Virchows Arch",
      year: 2014,
      doi: "10.1007/s00428-014-1627-1",
    }),
    "30376220": article({
      pmid: "30376220",
      title: "NKX2.2 immunohistochemistry in the distinction of Ewing sarcoma from cytomorphologic mimics: Diagnostic utility and pitfalls",
      journal: "Cancer Cytopathol",
      year: 2018,
      doi: "10.1002/cncy.22056",
    }),
    "28616785": article({
      pmid: "28616785",
      title: "Usefulness of NKX2.2 Immunohistochemistry for Distinguishing Ewing Sarcoma from Other Sinonasal Small Round Blue Cell Tumors",
      journal: "Head Neck Pathol",
      year: 2018,
      doi: "10.1007/s12105-017-0830-1",
    }),
    "35152629": article({
      pmid: "35152629",
      title: "Expression and diagnostic value of NKX3.1 and NKX2.2 in mesenchymal chondrosarcoma",
      journal: "Zhonghua Bing Li Xue Za Zhi",
      year: 2022,
      doi: "10.3760/cma.j.cn112151-20210531-00393",
    }),
    "32779239": article({
      pmid: "32779239",
      title: "NKX3.1 immunoreactivity is not identified in mesenchymal chondrosarcoma: a 25-case cohort study",
      journal: "Histopathology",
      year: 2021,
      doi: "10.1111/his.14231",
    }),
    "29713473": article({
      pmid: "29713473",
      title: "NKX2.2, PDX-1 and CDX-2 as potential biomarkers to differentiate well-differentiated neuroendocrine tumors",
      journal: "Biomark Res",
      year: 2018,
      doi: "10.1186/s40364-018-0129-8",
    }),
    "20599218": article({
      pmid: "20599218",
      title:
        "Lack of NKX2.2 expression in bronchopulmonary typical carcinoid tumors: implications for patients with neuroendocrine tumor metastases and unknown primary site",
      journal: "J Surg Res",
      year: 2010,
      doi: "10.1016/j.jss.2010.04.018",
    }),
  },
};
