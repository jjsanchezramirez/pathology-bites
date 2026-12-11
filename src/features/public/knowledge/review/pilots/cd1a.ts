import type { Pilot } from "./types";
import { article } from "./sources";

/** CD1a (/m/protein-cd1a): a drafted marker review, not yet reviewed. */
export const CD1a: Pilot = {
  slug: "protein-cd1a",
  gene: "CD1A",
  markdown: `## Overview
CD1a is a transmembrane glycoprotein of the CD1 family, encoded by *CD1A* in the CD1 gene cluster on 1q23. Like MHC class I molecules it pairs with beta-2 microglobulin, but it presents lipid and glycolipid antigens rather than peptides. In tissue sections it marks two cell types: Langerhans cells and cortical thymocytes. Staining is membranous with variable cytoplasmic accentuation. CD1a is used with langerin and S100 to establish Langerhans cell lineage, and with TdT, CD99 and CD34 to show the immaturity of T lymphoblasts. For langerin-specific points (Birbeck granules, sinus lining cells, littoral cells) see langerin; for S100 in dendritic cells see S100.

## Normal tissue
Langerhans cells of the epidermis and of squamous mucosa (oral cavity, oesophagus, ectocervix, vagina) are positive and show dendritic processes between keratinocytes. Cortical thymocytes are strongly positive, while medullary thymocytes lose CD1a as they mature; scattered Langerhans cells in the thymic medulla coexpress CD1a and langerin.{15630529} In formalin-fixed tissue, clone O10 labelled Langerhans cells, cortical thymocytes and their neoplastic counterparts, and also stained some dermal and interdigitating dendritic cells in reactive lymphoid tissue.{7506772} Mature T cells, B cells, macrophages and most interdigitating dendritic cells of the nodal paracortex are negative. Lymph node sinus lining cells and hepatic sinusoidal cells, which can be langerin positive, are CD1a negative.{15630529}

> Intraepidermal Langerhans cells are the internal positive control in skin and mucosa. In a thymus or anterior mediastinal mass, cortical thymocytes serve the same purpose.

## Diagnostic use
### Langerhans cell histiocytosis
- In 34 paraffin-embedded biopsies, clone O10 stained the lesional cells in 33. Nevi, melanomas, neurofibromas, juvenile xanthogranulomas and Rosai-Dorfman disease were negative.{7755150}
- CD1a and langerin were both expressed in all 24 paediatric cases in one series,{15630529} and in all but one of 17 cases in another (that case was langerin positive and CD1a negative). CD1a was negative in all 64 non-Langerhans histiocytic disorders in the second series.{18277880}
- The WHO 5th edition requires a Langerhans cell phenotype (CD1a, langerin and S100) in cells with grooved, folded nuclei, usually with eosinophils. Staining is strong and membranous in most lesional cells. The same name is used in the ICC 2022 (not checked).
- *BRAF* V600E, cyclin D1 and the distinction from reactive Langerhans cells are covered under BRAF V600E, cyclin D1 and langerin.

### Langerhans cell sarcoma
The WHO 5th edition defines Langerhans cell sarcoma by high-grade cytology and increased mitoses together with CD1a, S100 and langerin, any of which may be only focal. Focal or weak CD1a therefore does not exclude the diagnosis. Histiocytic sarcoma, interdigitating dendritic cell sarcoma and melanoma are CD1a negative and are separated by CD163, S100 pattern and SOX10.

### Indeterminate dendritic cell tumour
In the WHO 5th edition this tumour is a clonal proliferation of cells positive for CD1a and S100 and negative for langerin, mostly confined to the skin; about a fifth of cases are associated with a lymphoma or myeloid neoplasm. Langerin is therefore required whenever CD1a is positive in a histiocytic lesion. Interdigitating dendritic cell sarcoma differs by lacking CD1a.

### Non-Langerhans histiocytic lesions
Rosai-Dorfman disease was negative for CD1a and langerin in all 33 cases of one series, while S100 was positive in all.{33177341} Erdheim-Chester disease, juvenile xanthogranuloma and ALK-positive histiocytosis have a macrophage phenotype (CD68, CD163, factor XIIIa) and are CD1a negative; see factor XIIIa and ALK1. In mixed Erdheim-Chester disease and Langerhans cell histiocytosis, only the Langerhans cell component is CD1a positive.

### T-lymphoblastic leukaemia/lymphoma
- The European Group for the Immunological Characterization of Leukemias (EGIL) divided T-lymphoblastic leukaemia into groups by stage of intrathymic differentiation.{7564526} CD1a defines the cortical (T-III) stage, in which blasts often coexpress CD4 and CD8. Lymphoblastic lymphoma of the mediastinum more often has this cortical phenotype than leukaemic presentations.
- In the WHO 5th edition, CD1a with TdT, CD34, CD99 or CD117 shows immaturity once cytoplasmic CD3 has assigned T lineage (see CD3 and TdT). Mature T-cell neoplasms such as T-prolymphocytic leukaemia lack CD1a.
- Early T-precursor lymphoblastic leukaemia/lymphoma (a type of T-ALL in the WHO 5th edition; early T-cell precursor ALL, a separate entity, in the ICC 2022, not checked) lacks CD1a. It was described in 30 of 239 T-ALLs (12.6%) with a CD1a-negative, CD8-negative, CD5-weak phenotype and stem cell or myeloid markers.{19147408} The WHO 5th edition sets the cut-off for CD1a and CD8 at fewer than 5% positive blasts.

### Thymoma
The lymphocytes of type B1 and B2 thymoma, and of the lymphoid areas of type AB thymoma, are immature cortical-type T cells that express CD1a, TdT and CD99. CD1a does not separate a lymphocyte-rich thymoma from T-lymphoblastic lymphoma; keratin shows the epithelial network, and polyclonal T-cell receptor genes favour thymoma (see TdT).

### Reactive Langerhans cell proliferations
CD1a-positive Langerhans cells collect in the pale paracortical nodules of dermatopathic lymphadenopathy (all 12 nodes in one series),{15630529} in eczematous and arthropod bite reactions, in smokers' lungs and around many tumours. Their phenotype is the same as that of Langerhans cell histiocytosis. Architecture, sheets of lesional cells with eosinophils and cyclin D1 or *BRAF* V600E support a neoplasm (see langerin and cyclin D1).

## Negative or weak staining
| Diagnosis | CD1a | Other markers |
|---|---|---|
| **Histiocytic and dendritic cell neoplasms** | | |
| Rosai-Dorfman disease | Negative{33177341}{7755150} | S100, OCT2, CD163 |
| Juvenile xanthogranuloma | Negative{7755150} | CD163, factor XIIIa |
| Erdheim-Chester disease | Negative | CD163, factor XIIIa, *BRAF* V600E |
| Histiocytic sarcoma | Negative{18277880} | CD163, CD68 |
| Interdigitating dendritic cell sarcoma | Negative | S100 |
| Langerhans cell sarcoma | Can be focal | Langerin, S100 |
| **Lymphoid neoplasms** | | |
| Early T-precursor lymphoblastic leukaemia/lymphoma | Negative, fewer than 5% of blasts{19147408} | CD7, CD34, CD117, cCD3 |
| Mature T-cell lymphomas and T-prolymphocytic leukaemia | Negative | TCL1 (T-prolymphocytic leukaemia) |
| **Melanocytic and nerve sheath tumours** | | |
| Melanoma, naevi, neurofibroma | Negative{7755150} | SOX10, melan-A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD1a-positive Langerhans cells are present in inflamed skin, dermatopathic nodes and many tumours. A few positive cells, or small clusters, do not indicate Langerhans cell histiocytosis.{15630529}
- CD1a and langerin are not interchangeable. Cortical thymocytes, T lymphoblasts and indeterminate dendritic cell tumour are CD1a positive and langerin negative; nodal sinus lining cells are langerin positive and CD1a negative; rare Langerhans cell histiocytosis lacks CD1a.{15630529}{18277880}
- Clone MTB1 stains normal adenohypophyseal epithelial cells strongly. In a sellar biopsy, add langerin and synaptophysin before diagnosing Langerhans cell histiocytosis.{26999501}
- Clone MTB1 also labels Leishmania amastigotes in about half of cutaneous leishmaniasis biopsies (9 of 16 in one series). Parasitised macrophages should not be read as CD1a-positive histiocytes.{28892183}
- Granular cytoplasmic CD1a in perivascular epithelioid cell tumours (PEComas) in one laboratory disappeared with biotin blocking or a polymer detection system, and was attributed to endogenous biotin. Only membranous staining should be accepted as true CD1a.{21194729}
- Results depend on the clone. O10 and MTB1 are the usual paraffin clones. The off-target reactions above were reported with MTB1. Decalcification in strong acid can weaken staining in bone.
- Absence of CD1a in a T-lymphoblastic neoplasm raises early T-precursor lymphoblastic leukaemia/lymphoma, which is defined by flow cytometry together with CD8, CD5 and the stem cell and myeloid markers.{19147408}

## Synonyms
[[x-names]]
`,
  sources: {
    "15630529": article({
      pmid: "15630529",
      title: "Langerin (CD207) staining in normal pediatric tissues, reactive lymph nodes, and childhood histiocytic disorders",
      journal: "Pediatr Dev Pathol",
      year: 2004,
      doi: "10.1007/s10024-004-3027-z",
    }),
    "7506772": article({
      pmid: "7506772",
      title: "Immunohistochemical detection of CD1A antigen in formalin-fixed and paraffin-embedded tissue sections with monoclonal antibody 010",
      journal: "J Pathol",
      year: 1993,
      doi: "10.1002/path.1711710206",
    }),
    "7755150": article({
      pmid: "7755150",
      title: "Langerhans' cell histiocytosis. Definitive diagnosis with the use of monoclonal antibody O10 on routinely paraffin-embedded samples",
      journal: "Am J Surg Pathol",
      year: 1995,
      doi: "10.1097/00000478-199506000-00003",
    }),
    "18277880": article({
      pmid: "18277880",
      title: "Immunohistochemical expression of Langerin in Langerhans cell histiocytosis and non-Langerhans cell histiocytic disorders",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31815b212b",
    }),
    "33177341": article({
      pmid: "33177341",
      title: "Rosai-Dorfman Disease Displays a Unique Monocyte-Macrophage Phenotype Characterized by Expression of OCT2",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001617",
    }),
    "7564526": article({
      pmid: "7564526",
      title:
        "Proposals for the immunological classification of acute leukemias. European Group for the Immunological Characterization of Leukemias (EGIL)",
      journal: "Leukemia",
      year: 1995,
      doi: null,
    }),
    "19147408": article({
      pmid: "19147408",
      title: "Early T-cell precursor leukaemia: a subtype of very high-risk acute lymphoblastic leukaemia",
      journal: "Lancet Oncol",
      year: 2009,
      doi: "10.1016/S1470-2045(08)70314-0",
    }),
    "26999501": article({
      pmid: "26999501",
      title: "CD1a Reactivity in Non-neoplastic Adenohypophysis",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000644",
    }),
    "28892183": article({
      pmid: "28892183",
      title: "Histopathologic features of cutaneous leishmaniasis and use of CD1a staining for amastigotes in Old World and New World leishmaniasis",
      journal: "J Cutan Pathol",
      year: 2017,
      doi: "10.1111/cup.13032",
    }),
    "21194729": article({
      pmid: "21194729",
      title:
        "CD1a immunopositivity in perivascular epithelioid cell neoplasms: true expression or technical artifact? A streptavidin-biotin and polymer-based detection system immunohistochemical study of perivascular epithelioid cell neoplasms and their morphologic mimics",
      journal: "Hum Pathol",
      year: 2011,
      doi: "10.1016/j.humpath.2010.09.001",
    }),
  },
};
