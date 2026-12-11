import type { Pilot } from "./types";
import { article } from "./sources";

/** CD68 (/m/protein-cd68): a drafted marker review, not yet reviewed. */
export const CD68: Pilot = {
  slug: "protein-cd68",
  gene: "CD68",
  markdown: `## Overview
CD68 is a heavily glycosylated transmembrane glycoprotein of the lysosomal and late endosomal membrane, encoded by *CD68* on 17p13. It belongs to the lysosome-associated membrane protein family and is the human counterpart of mouse macrosialin. Antibodies give granular cytoplasmic staining that follows the lysosomes. CD68 is abundant in macrophages and monocytes, but it is also present at lower levels in myeloid precursors, mast cells, plasmacytoid dendritic cells and some non-haematopoietic cells, so its specificity depends on the clone. It is used with CD163, lysozyme and CD14 to show monocyte and macrophage differentiation (see CD163 and lysozyme), and with CD1a, langerin, S100, CD21 and CD35 to classify histiocytic and dendritic cell tumours.

## Normal tissue
Tissue macrophages of every organ are strongly positive, including Kupffer cells, alveolar macrophages, sinus histiocytes, tingible body macrophages, microglia and osteoclasts. Monocytes are positive. With clones KP1 and EBM11, myeloid cells are also labelled, whereas clone PG-M1 recognises a fixation-resistant epitope on a macrophage-restricted form of the molecule and reacts almost only with the monocyte and macrophage lineage.{7684194} Normal and reactive mast cells stain with KP1 but not with PG-M1.{8491475} In marrow trephines from chronic myelomonocytic leukaemia, PG-M1 was more restricted to macrophages and monocytes than KP1.{17041567} Plasmacytoid dendritic cells and Langerhans cells contain CD68, the latter in a small perinuclear (Golgi) dot.

> Macrophages are present in almost every tissue and serve as the internal positive control. Their staining is much stronger than the granular staining of myeloid cells, mast cells or tumour cells, and that difference should be kept in mind when grading a lesion.

## Diagnostic use
Entity names follow WHO 5th edition (haematolymphoid and skin volumes). The ICC 2022 names were not checked.

### Choice of clone
- KP1 is the most sensitive clone and the least specific. In 840 malignant tumours, KP1 stained 24.7% of 434 non-Hodgkin lymphomas (most of them small B-cell lymphomas), 10 of 51 anaplastic large cell lymphomas, 79.2% of 24 malignant fibrous histiocytomas, 69.9% of 73 melanomas and 3 of 5 renal cell carcinomas. Hodgkin lymphoma and T-cell lymphomas other than anaplastic large cell lymphoma were negative.{7726138}
- PG-M1 is preferred when monocytic or histiocytic lineage must be shown. In 957 paraffin samples it stained acute myelomonocytic and monocytic leukaemias and true histiocytic sarcomas, while other AML types, lymphoblastic leukaemias, non-Hodgkin lymphomas and Hodgkin and Reed-Sternberg cells were negative.{7684194}
- In 114 bone marrow and tissue cases of monocytic, histiocytic and dendritic cell neoplasms and controls, CD68 had a sensitivity of 74.4% and a specificity of 74.2% for this group, against 52.6% and 90.6% for CD163.{33582751}

### Histiocytic sarcoma
WHO 5th edition requires two or more histiocytic markers and absence of CD1a, langerin, CD21 and CD35. In the International Lymphoma Study Group series, CD68 stained all 18 histiocytic sarcomas, but also 96% of 26 Langerhans cell tumours, 54% of 13 follicular dendritic cell tumours and 2 of 4 interdigitating dendritic cell tumours.{12121233} CD68 therefore confirms a phagocytic phenotype only with CD163 or lysozyme and with negative dendritic cell markers. A tumour of monocytic cells in a patient with AML is myeloid sarcoma, not histiocytic sarcoma.

### Langerhans cell histiocytosis
Langerhans cells show CD68 as a weak perinuclear dot rather than the coarse granular cytoplasmic stain of macrophages. The diagnosis rests on CD1a, langerin and S100 (see langerin and S100). Reactive macrophages and osteoclast-like giant cells in the lesion are strongly positive and should not be read as tumour cells.

### Rosai-Dorfman disease, juvenile xanthogranuloma and Erdheim-Chester disease
The lesional histiocytes in all three are CD68 positive, and WHO 5th edition lists CD68 with CD163 among the expected markers of juvenile xanthogranuloma and Erdheim-Chester disease. CD68 does not separate them. S100, OCT2 and cyclin D1 identify Rosai-Dorfman disease, and factor XIIIa with clinical and radiological findings separates juvenile xanthogranuloma from Erdheim-Chester disease (see factor XIIIa and CD163).

### Myeloid sarcoma and monocytic leukaemia
In 92 adult myeloid sarcomas, KP1 was positive in every case and PG-M1 in 51%, against 83.6% for myeloperoxidase and 80.4% for CD117; 43.5% had monoblastic or myelomonocytic morphology.{17170724} Positive KP1 in a blastic tumour supports myeloid lineage but does not show monocytic differentiation, which needs PG-M1, CD163, CD14 or lysozyme (see MPO).

### Blastic plasmacytoid dendritic cell neoplasm
In 23 CD4 and CD56 positive cases that lacked B-cell, T-cell and myeloid markers, the tumour cells expressed CD68 together with CD123 and HLA-DR.{11861268} CD68 does not distinguish this neoplasm from monocytic AML; CD123, TCF4 and TCL1 with negative lysozyme and MPO do (see CD123 and CD56).

### Tumour-associated macrophages in classic Hodgkin lymphoma
In 166 patients, a higher number of CD68-positive macrophages was associated with shorter progression-free and disease-specific survival and with relapse after autologous stem cell transplantation.{20220182} The finding has not been standardised for routine reporting.

## Negative or weak staining
| Diagnosis | CD68 | Other markers |
|---|---|---|
| **Haematolymphoid** | | |
| Classic Hodgkin lymphoma, Hodgkin and Reed-Sternberg cells | Negative with KP1 and PG-M1{7726138}{7684194} | CD30, CD15, PAX5 (weak) |
| T-cell lymphomas other than ALCL | Negative with KP1{7726138} | CD3, CD2, CD5 |
| Non-monocytic AML, lymphoblastic leukaemia | Negative with PG-M1{7684194} | MPO, CD34, TdT |
| **Non-haematopoietic mimics** | | |
| Melanoma | Positive with KP1 in 69.9%{7726138} | S100, SOX10, melan-A |
| Granular cell tumour | Often positive{17284958} | S100, SOX10, inhibin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- KP1 is not a histiocytic marker on its own. It stained melanoma, malignant peripheral nerve sheath tumours, leiomyosarcoma, liposarcoma and small B-cell lymphomas in a large survey.{7726138} A CD68-positive undifferentiated tumour needs S100, SOX10, keratins, desmin and lymphoid markers before a histiocytic diagnosis.
- Granular cell tumour and melanoma with granular cell change both express S100 and often CD68; HMB-45 and melan-A separate them.{17284958} The lysosome-rich cytoplasm of granular cell tumour is the reason for the CD68 staining.
- Mast cells stain with KP1, including neoplastic mast cells in mastocytosis.{8491475} A KP1-positive spindle or round cell infiltrate in marrow should be checked with tryptase and CD117.
- Macrophages are scattered through nearly every tumour, and those in necrotic or inflamed areas are strongly positive. Score only cells with tumour morphology.
- Golgi dot-like CD68 in small to medium CD8-positive T cells is a desirable criterion for primary cutaneous acral CD8-positive T-cell lymphoproliferative disorder in WHO 5th edition and should not be read as histiocytic differentiation.

## Synonyms
[[x-names]]
`,
  sources: {
    "7684194": article({
      pmid: "7684194",
      title: "PG-M1: a new monoclonal antibody directed against a fixative-resistant epitope on the macrophage-restricted form of the CD68 molecule",
      journal: "Am J Pathol",
      year: 1993,
      doi: null,
    }),
    "8491475": article({
      pmid: "8491475",
      title:
        "Immunoreactivity of normal and neoplastic human tissue mast cells with macrophage-associated antibodies, with special reference to the recently developed monoclonal antibody PG-M1",
      journal: "Hum Pathol",
      year: 1993,
      doi: "10.1016/0046-8177(93)90081-q",
    }),
    "17041567": article({
      pmid: "17041567",
      title: "Chronic myelomonocytic leukemia: The role of bone marrow biopsy immunohistology",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800707",
    }),
    "7726138": article({
      pmid: "7726138",
      title: "KP1/CD68 expression in malignant neoplasms including lymphomas, sarcomas, and carcinomas",
      journal: "Am J Clin Pathol",
      year: 1995,
      doi: "10.1093/ajcp/103.4.425",
    }),
    "33582751": article({
      pmid: "33582751",
      title: "Ionized Calcium Binding Adaptor Molecule 1 (IBA1)",
      journal: "Am J Clin Pathol",
      year: 2021,
      doi: "10.1093/ajcp/aqaa209",
    }),
    "12121233": article({
      pmid: "12121233",
      title:
        "Tumours of histiocytes and accessory dendritic cells: an immunohistochemical approach to classification from the International Lymphoma Study Group based on 61 cases",
      journal: "Histopathology",
      year: 2002,
      doi: "10.1046/j.1365-2559.2002.01418.x",
    }),
    "17170724": article({
      pmid: "17170724",
      title: "Myeloid sarcoma: clinico-pathologic, phenotypic and cytogenetic analysis of 92 adult patients",
      journal: "Leukemia",
      year: 2007,
      doi: "10.1038/sj.leu.2404491",
    }),
    "11861268": article({
      pmid: "11861268",
      title: "Clinical and biologic features of CD4(+)CD56(+) malignancies",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.5.1556",
    }),
    "20220182": article({
      pmid: "20220182",
      title: "Tumor-associated macrophages and survival in classic Hodgkin's lymphoma",
      journal: "N Engl J Med",
      year: 2010,
      doi: "10.1056/NEJMoa0905680",
    }),
    "17284958": article({
      pmid: "17284958",
      title: "HMB-45 and Melan-A are useful in the differential diagnosis between granular cell tumor and malignant melanoma",
      journal: "Am J Dermatopathol",
      year: 2007,
      doi: "10.1097/01.dad.0000249888.41884.6c",
    }),
  },
};
