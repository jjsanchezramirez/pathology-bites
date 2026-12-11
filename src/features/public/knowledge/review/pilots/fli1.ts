import type { Pilot } from "./types";
import { article } from "./sources";

/** FLI1 (/m/protein-fli1): a drafted marker review, not yet reviewed. */
export const FLI1: Pilot = {
  slug: "protein-fli1",
  gene: "FLI1",
  markdown: `## Overview
FLI1 (Friend leukaemia integration 1) is an ETS family transcription factor encoded by *FLI1* on 11q24. It takes part in endothelial, megakaryocytic and lymphoid development. About 90% of Ewing sarcomas carry t(11;22)(q24;q12), which joins *EWSR1* to *FLI1*, and the fusion protein keeps the carboxy-terminal part of FLI1 that diagnostic antibodies detect.{11117787} Staining is nuclear. FLI1 is sensitive for Ewing sarcoma and for vascular tumours, but lymphoblastic lymphoma, other lymphomas, Merkel cell carcinoma and a range of carcinomas and sarcomas can also express it, so it is interpreted only as part of a panel.

## Normal tissue
Endothelial cells stain strongly in all cases, and a subset of small lymphocytes is positive. No other normal tissue stained in the first systematic study.{11117787} In marrow, megakaryocytes show nuclear FLI1, more strongly when they are atypical in myeloproliferative neoplasms, and myeloid progenitors stain variably.{16930139}

> Endothelium and small lymphocytes are the internal positive controls. In one study, cases without staining of these cells were not scored.{11474291}

## Diagnostic use
### Ewing sarcoma
- With a polyclonal antibody, FLI1 was expressed in 29 of 41 Ewing sarcomas (71%). It was negative in all 8 poorly differentiated synovial sarcomas, 32 rhabdomyosarcomas, 30 neuroblastomas, 8 olfactory neuroblastomas and 3 Wilms tumours, but positive in 7 of 8 lymphoblastic lymphomas and in 1 desmoplastic small round cell tumour.{11117787}
- In 66 genetically confirmed Ewing sarcomas, FLI1 was positive in 44 of 47 cases tested (94%).{16006796}
- A monoclonal antibody to the carboxy terminus (clone GI146-222) stained all 15 Ewing sarcomas without background staining. All rhabdomyosarcomas, desmoplastic small round cell tumours, high-grade pleomorphic sarcomas and colonic adenocarcinomas tested were negative.{15001993}
- In a tissue microarray study of 4,323 tumours, FLI1 had a sensitivity of 74.2% and a specificity of 91.6% for Ewing sarcoma against other small round cell tumours.{16917000}
- FLI1 does not indicate the fusion partner. In 31 genetically characterised Ewing sarcomas, FLI1 stained 29 cases whatever the fusion, including tumours with *EWSR1::ERG*, probably because the antibody cross-reacts with the closely related ETS domain of ERG. An ERG antibody to the carboxy terminus stained 7 of 8 tumours with *EWSR1::ERG* and only weakly stained 3 of 24 others.{22766791}
- Membranous CD99 and nuclear NKX2-2 are the usual partners in the Ewing sarcoma panel; see CD99 and NKX2-2. Diagnosis rests on demonstration of a FET::ETS fusion.

### Vascular tumours
- Using a threshold of more than 10% positive nuclei, FLI1 was expressed in 50 of 53 vascular tumours (94%): 20 of 22 angiosarcomas, 11 of 12 haemangioendotheliomas, 7 of 7 haemangiomas and 12 of 12 Kaposi sarcomas. None of 68 non-vascular tumours stained, including 16 sarcomas, 7 melanomas and 45 carcinomas.{11474291}
- With the monoclonal antibody, all 20 angiosarcomas, 5 epithelioid haemangioendotheliomas, 10 Kaposi sarcomas and 10 haemangiomas were positive.{15001993}
- As a nuclear marker, FLI1 avoids the cytoplasmic artefacts from endogenous peroxidase or biotin that can complicate membranous and cytoplasmic endothelial markers.{11474291} ERG is now the more widely used nuclear endothelial marker; see ERG and CD31.
- FLI1 does not separate benign from malignant vascular tumours, and it does not distinguish blood vessel from lymphatic differentiation.

### Lymphoblastic lymphoma and other lymphomas
- Lymphoblastic lymphoma expresses both FLI1 and CD99 and is the most dangerous mimic of Ewing sarcoma.{11117787}
- In a series of 20 lymphoblastic leukaemias/lymphomas, CD45 was positive in 15 (75%). Two cases negative for CD45, CD20 and CD3 expressed FLI1, CD99, TdT and CD43. The same study found high FLI1 expression in anaplastic large cell lymphoma and angioimmunoblastic T-cell lymphoma among 75 T-cell lymphomas.{19349856}
- On tissue microarrays, 19 of 132 non-Hodgkin lymphomas were FLI1 positive.{16917000} TdT and CD43 are added to any small round cell tumour panel that includes FLI1; see TdT and CD43.

### Other tumours
- Merkel cell carcinoma: strong staining in 2 of 5 and weak staining in 3 of 5 cases with the monoclonal antibody,{15001993} and positive in 10 of 34 on tissue microarray.{16917000}
- Epithelioid sarcoma: FLI1 was expressed in 28 of 30 cases, diffusely in 24. An ERG antibody to the amino terminus stained 19 of 28 cases, but an antibody to the carboxy terminus stained only 1 of 29, and CD31 was negative in all 30.{24072183} Loss of INI1 supports epithelioid sarcoma; see INI1.
- Tissue microarray data also showed FLI1 in 2 of 3 olfactory neuroblastomas, 7 of 102 small cell lung carcinomas, 2 of 3 desmoplastic small round cell tumours, 9 of 29 medullary breast carcinomas, 27 of 508 squamous cell carcinomas and 19 of 837 adenocarcinomas.{16917000}
- Weak staining was seen in 3 of 10 synovial sarcomas, 5 of 10 melanomas and 6 of 10 lung adenocarcinomas.{15001993}

## Negative or weak staining
| Diagnosis | FLI1 | Other markers |
|---|---|---|
| **Small round cell tumours** | | |
| Rhabdomyosarcoma | Negative in 32 of 32{11117787} | Desmin, myogenin |
| Neuroblastoma | Negative in 30 of 30{11117787} | PHOX2B, synaptophysin |
| Poorly differentiated synovial sarcoma | Negative in 8 of 8{11117787}; weak in 3 of 10{15001993} | TLE1, *SS18* rearrangement |
| Desmoplastic small round cell tumour | Negative in 5 of 5{15001993}; positive in 2 of 3 on microarray{16917000} | Desmin (dot-like), WT1 (carboxy terminus) |
| **Carcinomas and melanoma** | | |
| Colonic adenocarcinoma | Negative in 10 of 10{15001993} | CDX2, SATB2, CK20 |
| Adenocarcinomas, all sites | Positive in 19 of 837{16917000} | Keratins, site-specific markers |
| Melanoma | Negative in 7 of 7{11474291}; weak in 5 of 10{15001993} | SOX10, S100, melan-A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A CD99-positive, FLI1-positive small round cell tumour is not necessarily Ewing sarcoma. Lymphoblastic lymphoma shares both markers and can lack CD45, so TdT and CD43 are part of the panel.{11117787}{19349856}
- FLI1 does not identify the Ewing sarcoma fusion partner, because the antibody also detects ERG fusion proteins.{22766791}
- Epithelioid sarcoma expresses FLI1 and can mimic an epithelioid vascular tumour. Check CD31 and INI1.{24072183}
- Polyclonal FLI1 antibodies have shown background staining and lot-to-lot variation. The monoclonal antibody gave cleaner results.{15001993}
- Count only nuclear staining, and confirm that endothelium and lymphocytes in the section are positive before calling a tumour negative.{11117787}{11474291}
- Expression in Merkel cell carcinoma, small cell carcinoma, melanoma and many carcinomas means that FLI1 cannot be used to assign a site of origin to a poorly differentiated metastasis.{16917000}

## Synonyms
[[x-names]]
`,
  sources: {
    "11117787": article({
      pmid: "11117787",
      title:
        "Immunohistochemical detection of FLI-1 protein expression: a study of 132 round cell tumors with emphasis on CD99-positive mimics of Ewing's sarcoma/primitive neuroectodermal tumor",
      journal: "Am J Surg Pathol",
      year: 2000,
      doi: "10.1097/00000478-200012000-00010",
    }),
    "16930139": article({
      pmid: "16930139",
      title: "Transcription factor Fli-1 expression by bone marrow cells in chronic myeloproliferative disorders is independent of an underlying JAK2 (V617F) mutation",
      journal: "Eur J Haematol",
      year: 2006,
      doi: "10.1111/j.0902-4441.2006.t01-1-EJH2826.x",
    }),
    "11474291": article({
      pmid: "11474291",
      title: "Expression of Fli-1, a nuclear transcription factor, distinguishes vascular neoplasms from potential mimics",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200108000-00011",
    }),
    "16006796": article({
      pmid: "16006796",
      title: "Morphologic and immunophenotypic diversity in Ewing family tumors: a study of 66 genetically confirmed cases",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: null,
    }),
    "15001993": article({
      pmid: "15001993",
      title: "Utility of the immunohistochemical detection of FLI-1 expression in round cell and vascular neoplasm using a monoclonal antibody",
      journal: "Mod Pathol",
      year: 2004,
      doi: "10.1038/modpathol.3800065",
    }),
    "16917000": article({
      pmid: "16917000",
      title:
        "Friend leukaemia integration-1 expression in malignant and benign tumours: a multiple tumour tissue microarray analysis using polyclonal antibody",
      journal: "J Clin Pathol",
      year: 2007,
      doi: "10.1136/jcp.2006.039230",
    }),
    "22766791": article({
      pmid: "22766791",
      title: "Expression of ERG, an Ets family transcription factor, identifies ERG-rearranged Ewing sarcoma",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2012.97",
    }),
    "19349856": article({
      pmid: "19349856",
      title: "Immunohistochemical evaluation of FLI-1 in acute lymphoblastic lymphoma (ALL): a potential diagnostic pitfall",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2009,
      doi: "10.1097/PAI.0b013e3181972b6d",
    }),
    "24072183": article({
      pmid: "24072183",
      title: "ERG and FLI1 protein expression in epithelioid sarcoma",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.161",
    }),
  },
};
