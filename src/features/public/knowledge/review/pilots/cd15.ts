import type { Pilot } from "./types";
import { article } from "./sources";

/** CD15 (/m/cd15): a drafted marker review, not yet reviewed. */
export const CD15: Pilot = {
  slug: "cd15",
  gene: "FUT4",
  markdown: `## Overview
CD15 is the Lewis x trisaccharide, a fucosylated N-acetyllactosamine carried on membrane glycoproteins and glycolipids. It is also called stage-specific embryonic antigen 1 (SSEA-1) and, after an early antibody, Leu-M1. Because CD15 is a carbohydrate and not a protein, no gene encodes it directly. The gene field gives *FUT4* (11q21), which encodes fucosyltransferase 4, the alpha 1,3-fucosyltransferase that adds the fucose in myeloid cells; FUT9 and other fucosyltransferases make the same structure in other tissues. Addition of sialic acid produces sialyl Lewis x (CD15s), which most CD15 antibodies do not detect. The stain is used for classic Hodgkin lymphoma, for granulocytic differentiation, and formerly as a carcinoma marker against mesothelioma.

## Normal tissue
Strong membranous and cytoplasmic staining of neutrophils, eosinophils and their precursors from the promyelocyte stage onward. Monocytes stain more weakly, and myeloblasts are negative or weak. Lymphocytes, plasma cells and most histiocytes are negative. Proximal renal tubules and some glandular epithelia express CD15.

> Neutrophils in vessels, sinuses or ulcer beds are the internal positive control in almost every section.

## Diagnostic use
### Classic Hodgkin lymphoma
- HRS cells show membranous staining with a paranuclear dot in the Golgi region. Staining can be confined to a minority of HRS cells and still counts as positive.
- In 1,751 cases from the German Hodgkin Study Group, 83% had the classic phenotype (CD15 positive, CD30 positive, CD20 negative), 12% were CD15 negative with CD30 positive and CD20 negative, and 5% had other combinations. Lack of CD15 was an independent adverse factor for relapse and survival.{9327746}
- CD15 is read with CD30, CD45, PAX5, MUM1, OCT2 and BOB1; the full profile is described under CD30. Classic Hodgkin lymphoma has the same name and subtypes in the WHO 5th edition and ICC 2022.
- The LP cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) are CD15 negative. After neuraminidase removed sialic acid, Leu-M1 stained L&H cells in more than half the cases, which indicates that the antigen is present in sialylated form.{3511719}
- Mediastinal grey zone lymphoma and some EBV-positive large B-cell lymphomas can express CD15, so CD15 alone does not separate them from classic Hodgkin lymphoma.

### Peripheral T-cell lymphoma and anaplastic large cell lymphoma
- Leu-M1 stained 12 of 18 (67%) peripheral T-cell lymphomas in a study of 400 neoplasms.{3085523}
- In 11 peripheral T-cell lymphomas with CD30 and CD15 coexpression, five closely imitated classic Hodgkin lymphoma. Their Reed-Sternberg-like cells were negative for CD20 and CD79a, lacked CD45 in 4 of 5 cases, and expressed CD25 and at least one T-cell antigen. Clonal T-cell receptor gamma rearrangement was found in 9 of 11 cases.{14657710}
- *JAK2* rearrangements were found in 6 of 97 CD30-positive, ALK-negative T-cell lymphomas with anaplastic cells. These tumours had Hodgkin-like morphology, and the large cells expressed CD15 in 4 of 5 cases stained.{34105517}
- ALK-positive ALCL is usually CD15 negative; a minority of ALK-negative ALCL is positive. Loss of PAX5, expression of T-cell antigens and cytotoxic markers, and T-cell receptor clonality favour a T-cell lymphoma over classic Hodgkin lymphoma.

### Myeloid sarcoma and myeloid neoplasms
In 26 myeloid sarcomas, CD15, myeloperoxidase and chloroacetate esterase stained a large proportion of cells in well-differentiated tumours but fewer cells, sometimes only focally, in blastic tumours. Lysozyme and CD43 were the most sensitive markers.{10231412} In another series, CD15 was positive in 34 of 63 myeloid sarcomas (54.0%), against 70 of 73 (95.9%) for myeloperoxidase and 63 of 66 (95.5%) for lysozyme.{17134569} By flow cytometry, CD15 on leukaemic cells indicates granulocytic or monocytic maturation and is uncommon on immature myeloblasts.

### Adenocarcinoma versus mesothelioma
- In 400 neoplasms, Leu-M1 stained 113 of 199 carcinomas, most of them adenocarcinomas, and none of 18 mesotheliomas, 15 germ cell tumours or 13 melanomas. Only 1 of 34 sarcomas showed focal staining.{3085523}
- Leu-M1 was positive in 47 of 50 (94%) primary lung adenocarcinomas and in none of 28 pleural mesotheliomas.{2422942}
- CD15 is specific but less sensitive than current carcinoma markers. Claudin-4, MOC-31, Ber-EP4 and site-specific markers such as TTF-1 have largely replaced it, together with mesothelial markers (see calretinin, D2-40 and CK5/6).

### Renal cell carcinoma and other carcinomas
CD15 was expressed in 63% of 48 renal cell carcinomas and in none of 40 epithelioid mesotheliomas, and it was among the best negative mesothelioma markers in that comparison.{15188136} Clear cell renal cell carcinoma often stains, in keeping with CD15 expression by proximal tubules. Breast, gastrointestinal, thyroid and other adenocarcinomas can also express CD15, so it has no value for site of origin.

## Negative or weak staining
| Diagnosis | CD15 | Other markers |
|---|---|---|
| **Lymphoid** | | |
| Classic Hodgkin lymphoma, CD15-negative | 12% of 1,751 cases{9327746} | CD30, PAX5 (weak), MUM1 |
| Nodular lymphocyte predominant Hodgkin lymphoma | LP cells negative; antigen sialylated{3511719} | CD20, OCT2, BOB1, EMA |
| ALK-positive ALCL | Usually negative | ALK, CD30, EMA |
| Infectious mononucleosis, Reed-Sternberg-like cells | Negative in 8 of 8 cases{22627742} | CD30, OCT2, BOB1, EBER |
| **Serosal and other** | | |
| Epithelioid mesothelioma | Negative{3085523}{2422942}{15188136} | Calretinin, WT1, CK5/6, D2-40 |
| Melanoma | 0 of 13{3085523} | S100, SOX10 |
| Germ cell tumours | 0 of 15{3085523} | SALL4, OCT3/4 |
| Sarcomas | Focal in 1 of 34{3085523} | Lineage markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Neutrophils and eosinophils stain strongly and are abundant in classic Hodgkin lymphoma, abscesses and necrosis. Score only cells with HRS morphology, and confirm them with CD30.
- CD15 does not establish classic Hodgkin lymphoma. Peripheral T-cell lymphomas, some ALK-negative ALCL and carcinomas can express it.{14657710}{34105517}{3085523}
- A CD15-negative case can still be classic Hodgkin lymphoma; about one in eight cases lacks it.{9327746}
- Reed-Sternberg-like cells in infectious mononucleosis were CD30 positive and CD15 negative, with retained OCT2 and BOB1.{22627742} CD15 positivity in such cells argues against a purely reactive process but does not prove lymphoma.
- The pattern matters. HRS cells show membrane and Golgi staining, granulocytes show diffuse cytoplasmic and membrane staining, and adenocarcinomas often show apical or luminal staining. Weak diffuse cytoplasmic staining of large cells without the membrane and Golgi pattern is less reliable.
- Granulocytic staining in myeloid sarcoma is strongest in maturing cells. A blastic myeloid sarcoma can be CD15 negative; add myeloperoxidase, lysozyme, CD117, CD34 and CD43.{10231412}

## Synonyms
[[x-names]]
`,
  sources: {
    "9327746": article({
      pmid: "9327746",
      title: "Classical Hodgkin's disease. Clinical impact of the immunophenotype",
      journal: "Am J Pathol",
      year: 1997,
      doi: null,
    }),
    "3511719": article({
      pmid: "3511719",
      title: "L&H variants of Reed-Sternberg cells express sialylated Leu M1 antigen",
      journal: "Am J Pathol",
      year: 1986,
      doi: null,
    }),
    "3085523": article({
      pmid: "3085523",
      title: "Leu-M1 antigen in human neoplasms. An immunohistologic study of 400 cases",
      journal: "Am J Surg Pathol",
      year: 1986,
      doi: "10.1097/00000478-198604000-00001",
    }),
    "14657710": article({
      pmid: "14657710",
      title: "Peripheral T-cell lymphomas expressing CD30 and CD15",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200312000-00003",
    }),
    "34105517": article({
      pmid: "34105517",
      title: "JAK2 Rearrangements Are a Recurrent Alteration in CD30+ Systemic T-Cell Lymphomas With Anaplastic Morphology",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001708",
    }),
    "10231412": article({
      pmid: "10231412",
      title: "Extra-medullary myeloid tumour (granulocytic sarcoma) is often misdiagnosed: a study of 26 cases",
      journal: "Histopathology",
      year: 1999,
      doi: "10.1046/j.1365-2559.1999.00651.x",
    }),
    "17134569": article({
      pmid: "17134569",
      title: "Clinicopathologic and immunophenotypic analysis of myeloid sarcoma",
      journal: "Zhonghua Bing Li Xue Za Zhi",
      year: 2006,
      doi: null,
    }),
    "2422942": article({
      pmid: "2422942",
      title:
        "Antigenic phenotype of malignant mesotheliomas and pulmonary adenocarcinomas. An immunohistologic analysis demonstrating the value of Leu M1 antigen",
      journal: "Am J Pathol",
      year: 1986,
      doi: null,
    }),
    "15188136": article({
      pmid: "15188136",
      title: "The diagnostic utility of immunohistochemistry in distinguishing between mesothelioma and renal cell carcinoma: a comparative study",
      journal: "Hum Pathol",
      year: 2004,
      doi: "10.1016/j.humpath.2003.11.013",
    }),
    "22627742": article({
      pmid: "22627742",
      title: "Infectious mononucleosis mimicking lymphoma: distinguishing morphological and immunophenotypic features",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2012.70",
    }),
  },
};
