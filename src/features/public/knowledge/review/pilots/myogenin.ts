import type { Pilot } from "./types";
import { article } from "./sources";

/** Myogenin (/m/myogenin): a drafted marker review, not yet reviewed. */
export const MYOGENIN: Pilot = {
  slug: "myogenin",
  gene: "MYOG",
  markdown: `## Overview
Myogenin (myf-4) is a basic helix-loop-helix transcription factor of the MyoD family of myogenic regulatory proteins, encoded by *MYOG* on 1q32. The family also includes MyoD1 (myf-3), and its members direct the commitment and differentiation of primitive mesenchymal cells into skeletal muscle.{11981115} Myogenin acts later than MyoD1 and drives fusion of myoblasts into myotubes. The antibody is used to confirm skeletal muscle differentiation, mainly in rhabdomyosarcoma, and the extent of staining helps separate alveolar from embryonal rhabdomyosarcoma. Only nuclear staining is counted.

## Normal tissue
Nuclei of developing fetal skeletal muscle and of satellite, regenerating and denervated muscle fibres are positive. Most nuclei of mature adult myofibres are negative, but non-neoplastic skeletal muscle nuclei stained in 25 of 40 samples next to tumours and 5 of 11 samples of benign muscle in one series.{11688574} Reactive and regenerating myocytes also express it.{16861966} Smooth muscle, myofibroblasts, fibroblasts and epithelium are negative.

> Adult skeletal muscle is an unreliable internal control because many fibres are negative. A known rhabdomyosarcoma or fetal muscle is a better external control.

## Diagnostic use
### Confirming rhabdomyosarcoma
- Nuclear myogenin was found in all 69 rhabdomyosarcomas (48 alveolar, 20 embryonal, 1 spindle cell) in one study of paediatric tumours. Ewing sarcoma, neuroblastoma, olfactory neuroblastoma, desmoplastic small round cell tumour, rhabdoid tumour and precursor haematopoietic neoplasms were all negative.{11007039}
- In 956 rhabdomyosarcomas from the Children's Oncology Group, myogenin and MyoD1 were each positive in 97%, with specificity of 90% and 91%. Neither stained undifferentiated sarcomas.{16861966}
- Among 107 non-rhabdomyosarcomas, focal nuclear staining occurred in desmoid fibromatosis (2 of 10), infantile myofibromatosis (2 of 10), synovial sarcoma (1 of 10) and infantile fibrosarcoma (2 of 10). Nodular fasciitis, leiomyoma, leiomyosarcoma, malignant peripheral nerve sheath tumour, inflammatory myofibroblastic tumour and alveolar soft part sarcoma were negative.{11688574}
- Desmin is the screening marker and myogenin and MyoD1 the confirmatory markers (see desmin).

### Alveolar versus embryonal rhabdomyosarcoma
- In alveolar rhabdomyosarcoma 75% to 100% of tumour cells were positive, while in embryonal rhabdomyosarcoma positivity ranged from rare cells to 25% in all but 3 tumours.{11007039} Staining in alveolar tumours is strong and uniform, and it often outlines a subtle alveolar pattern.{11688574}
- All 9 alveolar tumours in one series stained strongly, and 13 of 15 embryonal tumours were negative or weak. Six of 7 strongly staining alveolar tumours carried a PAX3 or PAX7 fusion with FKHR (*FOXO1*).{10666368}
- In 109 rhabdomyosarcomas, none of 35 embryonal tumours with fewer than 50% positive cells had a *PAX::FOXO1* fusion, while 44 of 61 tumours with more than 50% positive cells did, including 5 classified as embryonal.{15536621} Diffuse myogenin is therefore an indication for fusion testing, and fusion status defines the alveolar subtype.

### Prognosis
In 71 paediatric rhabdomyosarcomas, diffuse myogenin was associated with shorter recurrence-free and overall survival. It remained independent of stage, site, age, histological subtype and fusion status in multivariable analysis.{18708938} Treatment stratification uses fusion status rather than the extent of myogenin staining.

### MyoD1
MyoD1 was as sensitive as myogenin in the Children's Oncology Group series, and both stained more tumour cells in alveolar than in embryonal rhabdomyosarcoma.{16861966} Some MyoD1 antibodies give cytoplasmic and background staining that limits interpretation.{11688574} The two are best used together.

### Spindle cell and sclerosing rhabdomyosarcoma
Myogenin is often only focal in this subtype, while MyoD1 stains nearly every tumour cell.{12218574} A large part of the group carries *MYOD1* p.L122R mutations. In 30 *MYOD1*-mutant tumours from patients aged 2 to 94 years, local and distant recurrence each occurred in 55% of those followed and 68% died of disease, with equally poor outcome in children and adults.{30181563} A tumour with diffuse MyoD1 and focal myogenin should prompt *MYOD1* testing.

### Rhabdomyoblastic differentiation in other tumours
- Nephroblastomas with myogenous differentiation and ectomesenchymomas are myogenin positive.{11007039}
- Malignant peripheral nerve sheath tumour shows heterologous rhabdomyoblastic differentiation (malignant triton tumour) in about 10% of cases. Among 50 tumours diagnosed as spindle cell rhabdomyosarcoma, 3 showed loss of H3K27me3, and at least 2 were judged to be malignant peripheral nerve sheath tumours with complete rhabdomyoblastic differentiation; they were diffusely positive for desmin, myogenin and MyoD1 and negative for S100 and SOX10.{31107719}
- Heterologous rhabdomyosarcomatous elements of carcinosarcoma, teratoma and germ cell tumours with somatic-type malignancy, pleuropulmonary blastoma and dedifferentiated liposarcoma also stain.

## Negative or weak staining
| Diagnosis | Myogenin | Other markers |
|---|---|---|
| **Small round cell tumours** | | |
| Ewing sarcoma | Negative in 16 of 16{11007039} | CD99, NKX2.2 |
| Neuroblastoma | Negative{11007039} | PHOX2B, synaptophysin |
| Desmoplastic small round cell tumour | Negative in 6 of 6{11007039} | Desmin (dot-like), keratin, WT1 |
| Rhabdoid tumour | Negative in 5 of 5{11007039} | Keratin, loss of INI1 |
| Lymphoblastic leukaemia or lymphoma | Negative{11007039} | TdT, CD34, CD99 |
| **Spindle cell tumours** | | |
| Leiomyosarcoma | Negative{11688574} | SMA, desmin, h-caldesmon |
| Desmoid fibromatosis | Focal in 2 of 10{11688574} | Nuclear beta-catenin |
| Infantile fibrosarcoma | Focal in 2 of 10{11688574} | Pan-TRK |
| Synovial sarcoma | Focal in 1 of 10{11688574} | TLE1, SS18::SSX |
| Undifferentiated sarcoma | Negative{16861966} | |
| **Rhabdomyosarcoma subtypes** | | |
| Embryonal rhabdomyosarcoma | Patchy, under 25% of cells in most{11007039} | Desmin, MyoD1 |
| Spindle cell and sclerosing rhabdomyosarcoma | Focal{12218574} | MyoD1 (diffuse) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped atrophic or regenerating skeletal muscle fibres have myogenin-positive nuclei.{11688574}{16861966} Look for scattered positive nuclei within residual muscle at the edge of a tumour and do not count them.
- Count only nuclear staining. Cytoplasmic staining is nonspecific.
- Scattered positive nuclei in a spindle cell tumour do not establish rhabdomyosarcoma; focal staining occurs in fibromatosis, infantile fibrosarcoma and synovial sarcoma.{11688574}
- Rare positive nuclei occur in reactive lymph nodes. B5 fixation abolishes staining, while staining can persist in coagulative necrosis.{16861966}
- Diffuse myogenin in a tumour with embryonal morphology should prompt fusion testing, since some fusion-positive tumours lack an alveolar pattern.{15536621}
- Weak or focal myogenin does not exclude spindle cell or sclerosing rhabdomyosarcoma; add MyoD1.{12218574}
- Myogenin shows rhabdomyoblastic differentiation, not rhabdomyosarcoma. Consider malignant peripheral nerve sheath tumour (H3K27me3), Wilms tumour, carcinosarcoma and germ cell tumour before diagnosing rhabdomyosarcoma.{31107719}{11007039}

## Synonyms
[[x-names]]
`,
  sources: {
    "11981115": article({
      pmid: "11981115",
      title: "MyoD1 and myogenin expression in human neoplasia: a review and update",
      journal: "Adv Anat Pathol",
      year: 2002,
      doi: "10.1097/00125480-200205000-00003",
    }),
    "11688574": article({
      pmid: "11688574",
      title: "Are myogenin and myoD1 expression specific for rhabdomyosarcoma? A study of 150 cases, with emphasis on spindle cell mimics",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200109000-00005",
    }),
    "16861966": article({
      pmid: "16861966",
      title:
        "An immunohistochemical algorithm to facilitate diagnosis and subtyping of rhabdomyosarcoma: the Children's Oncology Group experience",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/00000478-200608000-00005",
    }),
    "11007039": article({
      pmid: "11007039",
      title: "Myogenin is a specific marker for rhabdomyosarcoma: an immunohistochemical study in paraffin-embedded tissues",
      journal: "Mod Pathol",
      year: 2000,
      doi: "10.1038/modpathol.3880179",
    }),
    "10666368": article({
      pmid: "10666368",
      title: "Strong immunostaining for myogenin in rhabdomyosarcoma is significantly associated with tumors of the alveolar subclass",
      journal: "Am J Pathol",
      year: 2000,
      doi: "10.1016/S0002-9440(10)64743-8",
    }),
    "15536621": article({
      pmid: "15536621",
      title:
        "Rhabdomyosarcoma: value of myogenin expression analysis and molecular testing in diagnosing the alveolar subtype: an analysis of 109 paraffin-embedded specimens",
      journal: "Cancer",
      year: 2004,
      doi: "10.1002/cncr.20711",
    }),
    "18708938": article({
      pmid: "18708938",
      title:
        "Diffuse myogenin expression by immunohistochemistry is an independent marker of poor survival in pediatric rhabdomyosarcoma: a tissue microarray study of 71 primary tumors including correlation with molecular phenotype",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31817a909a",
    }),
    "12218574": article({
      pmid: "12218574",
      title:
        "Sclerosing rhabdomyosarcoma in adults: report of four cases of a hyalinizing, matrix-rich variant of rhabdomyosarcoma that may be confused with osteosarcoma, chondrosarcoma, or angiosarcoma",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200209000-00008",
    }),
    "30181563": article({
      pmid: "30181563",
      title:
        "MYOD1-mutant spindle cell and sclerosing rhabdomyosarcoma: an aggressive subtype irrespective of age. A reappraisal for molecular classification and risk stratification",
      journal: "Mod Pathol",
      year: 2019,
      doi: "10.1038/s41379-018-0120-9",
    }),
    "31107719": article({
      pmid: "31107719",
      title:
        'Beyond "Triton": Malignant Peripheral Nerve Sheath Tumors With Complete Heterologous Rhabdomyoblastic Differentiation Mimicking Spindle Cell Rhabdomyosarcoma',
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001290",
    }),
  },
};
