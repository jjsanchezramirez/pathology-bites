import type { Pilot } from "./types";
import { article } from "./sources";

/** CD45 (/m/cd45): a drafted marker review, not yet reviewed. */
export const CD45: Pilot = {
  slug: "cd45",
  gene: "PTPRC",
  markdown: `## Overview
CD45 is a transmembrane protein tyrosine phosphatase encoded by *PTPRC* on 1q31. It is present on almost all nucleated haematopoietic cells and is known in surgical pathology as leukocyte common antigen (LCA). In lymphocytes it regulates antigen receptor signalling through Src family kinases. Alternative splicing of three extracellular exons produces isoforms that differ in size, including CD45RA, CD45RB and CD45RO, and antibodies to the shared portion of the molecule detect all of them. The immunostain is used to show haematolymphoid lineage in an undifferentiated malignancy, and CD45 against side scatter is the first gate in most flow cytometry panels.

## Normal tissue
Membranous staining, sometimes with a cytoplasmic component. In a study of 294 specimens with antibodies PD7/26 and 2B11, B and T lymphocytes were positive, plasma cells and histiocytes were variable, and monocytes and mast cells showed membrane staining. Myeloid cells at all stages of maturation, erythroid cells, megakaryocytes and all non-haematopoietic tissues were negative.{3156803} Flow cytometry detects CD45 on granulocytes at moderate intensity, so their weak result in paraffin reflects the method and the clones.

> Small lymphocytes are present in nearly every specimen and are the internal positive control. Call a tumour CD45 negative only when the lymphocytes in the same section stain strongly.

## Diagnostic use
### Undifferentiated malignancy
- CD45 belongs in the first panel for a poorly differentiated tumour, together with pankeratin for carcinoma and S100 or SOX10 for melanoma (see pankeratin and S100). Lineage markers such as CD20, PAX5, CD3, CD43, myeloperoxidase and CD138 follow.
- In 80 non-Hodgkin lymphomas of B and T type, 74 (93%) were positive, whereas 102 non-haematopoietic tumours, including small cell carcinoma, amelanotic melanoma, alveolar rhabdomyosarcoma, Ewing sarcoma and germ cell tumours, were all negative.{3156803}
- With an amplified avidin biotin peroxidase method in 315 haematopoietic and 420 non-haematopoietic tumours, all non-Hodgkin lymphomas stained and no non-haematopoietic tumour did, for a sensitivity of 96% and a specificity of 100%.{2444189}
- A positive result supports a haematolymphoid tumour. A negative result does not exclude one, because several lymphoma and leukaemia types lose CD45.

### Classic Hodgkin lymphoma
Hodgkin and Reed-Sternberg (HRS) cells are CD45 negative in most cases, and this is part of the expected profile with CD30, CD15 and weak PAX5 (see CD30 and CD15). Early paraffin studies reported staining of rare Reed-Sternberg cells in nodular sclerosis and mixed cellularity types{3156803} and of Reed-Sternberg cells in 12 of 25 cases in another series.{2444189} T cells rosetting around HRS cells can imitate membrane staining. The LP cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) are usually CD45 positive.

### Anaplastic large cell lymphoma
About one third of more than 50 anaplastic large cell lymphomas studied with Ber-H2 lacked CD45, but all were CD30 positive.{2477085} ALK-positive and ALK-negative ALCL carry the same names in the WHO 5th edition and ICC 2022. A CD45-negative anaplastic tumour should be stained for CD30 and ALK before it is called a carcinoma or melanoma.

### Plasma cell and plasmablastic neoplasms
- In plasma cell myeloma, only minor populations of the plasma cells showed membrane CD45 in tissue sections.{3156803} By flow cytometry, neoplastic plasma cells are usually CD45 negative or dim.
- Plasmablastic lymphoma was described in 16 oral tumours with minimal or absent CD45 and CD20 and constant staining with the plasma cell antibody VS38c.{9028965}
- In a meta-analysis of 277 published plasmablastic lymphomas, CD45 was expressed in 31% of HIV-positive, 33% of immunocompetent and 70% of post-transplant patients, and CD45 expression was associated with better outcome.{24832164} CD138, MUM1, EBER and light chain restriction complete the work-up; see CD20.

### Lymphoblastic leukaemia and lymphoma
Only 3 of 8 cases of acute lymphoblastic leukaemia were CD45 positive in tissue in an early series.{3156803} In 638 children treated on BFM protocols, flow cytometry found no surface CD45 in 68 of 529 (12.9%) B-lymphoblastic and 4 of 109 (3.7%) T-lymphoblastic leukaemias; CD45 status did not affect event-free survival.{9797079} B-lymphoblastic leukaemia/lymphoma has the same name in the WHO 5th edition and ICC 2022. TdT, CD34, CD79a, PAX5 and CD3 identify the lineage.

### Myeloid sarcoma
In 73 myeloid sarcomas stained with a panel, LCA was positive in 59 of 65 (90.8%), myeloperoxidase in 70 of 73 (95.9%) and CD117 in 49 of 63 (77.8%).{17134569} Maturing granulocytic cells were negative with PD7/26 and 2B11 in normal tissue,{3156803} so tumours with granulocytic maturation can stain weakly or unevenly. Myeloperoxidase, lysozyme, CD68 (KP1), CD117, CD34 and CD43 confirm myeloid lineage.

### Flow cytometry
CD45 against side scatter separates lymphocytes (bright CD45, low side scatter), monocytes (bright CD45, intermediate side scatter), granulocytes (moderate CD45, high side scatter) and blasts (dim CD45, low side scatter). In 74 acute myeloid leukaemias, blast percentages from CD45 and side scatter gating correlated with smear counts better (r = 0.94) than gating on forward and side scatter (r = 0.76). Leukaemic blasts expressed less CD45 than normal lymphoid and monocytic cells, and the gate excluded residual normal cells from the blast phenotype.{9369421} Nucleated red cells and most non-haematopoietic cells fall in the CD45-negative region.

### CD45RO and CD45RA
UCHL1 recognises CD45RO, the smallest isoform, found on memory T cells and also on histiocytes and granulocytes. In 77 peripheral T-cell lymphomas, UCHL1 stained 69%, CD43 (L60) 90% and one or both 95%; UCHL1 also stained 8% of 39 B-cell lymphomas, all of large cell type.{1827236} CD3 has largely replaced UCHL1 as a paraffin T-cell marker. Antibodies to CD45RA label B cells and naive T cells.

## Negative or weak staining
| Diagnosis | CD45 | Other markers |
|---|---|---|
| **Lymphoid neoplasms** | | |
| Classic Hodgkin lymphoma | Negative in most cases{3156803} | CD30, CD15, PAX5 (weak), MUM1 |
| Anaplastic large cell lymphoma | Negative in about one third{2477085} | CD30, ALK, EMA, cytotoxic markers |
| Plasmablastic lymphoma | Positive in 31% to 70%, by setting{24832164} | CD138, MUM1, EBER |
| B-lymphoblastic leukaemia/lymphoma | Negative in 12.9% by flow cytometry{9797079} | TdT, CD34, CD79a, PAX5 |
| Plasma cell myeloma | Negative or dim{3156803} | CD138, CD38, light chains |
| **Myeloid neoplasms** | | |
| Myeloid sarcoma | Positive in 90.8%{17134569} | Myeloperoxidase, lysozyme, CD117 |
| **Non-haematopoietic tumours** | | |
| Carcinoma, melanoma, sarcoma, germ cell tumours | Negative in 102 of 102{3156803} | Keratin, SOX10, desmin, SALL4 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Rare carcinomas show membranous CD45. Three undifferentiated or neuroendocrine carcinomas stained for CD45 as well as AE1/AE3 and EMA, lacked clonal immunoglobulin rearrangement and showed desmosomes and tonofilaments by electron microscopy.{9872653} Interpret CD45 only within a panel that includes keratin.
- A CD45-negative large cell tumour may still be haematolymphoid. Classic Hodgkin lymphoma, ALCL, plasmablastic lymphoma and plasma cell neoplasms are the main examples; add CD30, ALK, CD138 and MUM1.{2477085}{9028965}
- CD45-negative lymphoblastic lymphoma with CD99 positivity can be mistaken for Ewing sarcoma or another small round cell tumour. Add TdT and CD34 to any small round cell panel.{9797079}
- Acid decalcification, prolonged decalcification and poor fixation can weaken CD45 in marrow trephines and bone biopsies. Check the background lymphocytes before calling marrow infiltrates negative; EDTA decalcification preserves antigens better.
- Dense reactive lymphocytes in lymphoepithelial carcinoma, seminoma and thymoma stain strongly. Score only the tumour cells.
- Weak or absent CD45 on plasma cells and plasmablasts does not separate plasma cell myeloma from plasmablastic lymphoma; clinical findings, EBER and the site of disease are needed.

## Synonyms
[[x-names]]
`,
  sources: {
    "3156803": article({
      pmid: "3156803",
      title:
        "Leukocyte common antigen: a diagnostic discriminant between hematopoietic and nonhematopoietic neoplasms in paraffin sections using monoclonal antibodies: correlation with immunologic studies and ultrastructural localization",
      journal: "Hum Pathol",
      year: 1985,
      doi: "10.1016/s0046-8177(85)80229-x",
    }),
    "2444189": article({
      pmid: "2444189",
      title:
        "Immunostaining for leukocyte common antigen using an amplified avidin-biotin-peroxidase complex method and paraffin sections. A study of 735 hematopoietic and nonhematopoietic human neoplasms",
      journal: "Arch Pathol Lab Med",
      year: 1987,
      doi: null,
    }),
    "2477085": article({
      pmid: "2477085",
      title: "BER-H2: a new anti-Ki-1 (CD30) monoclonal antibody directed at a formol-resistant epitope",
      journal: "Blood",
      year: 1989,
      doi: null,
    }),
    "9028965": article({
      pmid: "9028965",
      title: "Plasmablastic lymphomas of the oral cavity: a new entity associated with the human immunodeficiency virus infection",
      journal: "Blood",
      year: 1997,
      doi: null,
    }),
    "24832164": article({
      pmid: "24832164",
      title:
        "Clinicopathologic comparison of plasmablastic lymphoma in HIV-positive, immunocompetent, and posttransplant patients: single-center series of 25 cases and meta-analysis of 277 reported cases",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000234",
    }),
    "9797079": article({
      pmid: "9797079",
      title: "Immunophenotype and clinical characteristics of CD45-negative and CD45-positive childhood acute lymphoblastic leukemia",
      journal: "Ann Hematol",
      year: 1998,
      doi: "10.1007/s002770050424",
    }),
    "17134569": article({
      pmid: "17134569",
      title: "Clinicopathologic and immunophenotypic analysis of myeloid sarcoma",
      journal: "Zhonghua Bing Li Xue Za Zhi",
      year: 2006,
      doi: null,
    }),
    "9369421": article({
      pmid: "9369421",
      title: "Flow cytometry CD45 gating for immunophenotyping of acute myeloid leukemia",
      journal: "Leukemia",
      year: 1997,
      doi: "10.1038/sj.leu.2400847",
    }),
    "1827236": article({
      pmid: "1827236",
      title: "Leu-22 (L60). A more sensitive marker than UCHL1 for peripheral T-cell lymphomas, particularly large-cell types",
      journal: "Am J Clin Pathol",
      year: 1991,
      doi: "10.1093/ajcp/95.5.696",
    }),
    "9872653": article({
      pmid: "9872653",
      title: "CD45 (leukocyte common antigen) immunoreactivity in metastatic undifferentiated and neuroendocrine carcinoma: a potential diagnostic pitfall",
      journal: "Mod Pathol",
      year: 1998,
      doi: null,
    }),
  },
};
