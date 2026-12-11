import type { Pilot } from "./types";
import { article } from "./sources";

/** CD4 (/m/protein-cd4): a drafted marker review, not yet reviewed. */
export const CD4: Pilot = {
  slug: "protein-cd4",
  gene: "CD4",
  markdown: `## Overview
CD4 is a transmembrane glycoprotein of the immunoglobulin superfamily, encoded by *CD4* on 12p13. It is the co-receptor that binds MHC class II and defines the helper T-cell lineage, and it is the main receptor for HIV. CD4 is also expressed at lower levels by monocytes, macrophages, myeloid and plasmacytoid dendritic cells and Langerhans cells, so the marker is not T-cell specific. In haematopathology it is read with CD8 (see CD8) and the pan-T-cell antigens CD3, CD2, CD5 and CD7 (see CD3 and CD7). Its main uses are to assign a T-cell neoplasm to the helper, cytotoxic, double-positive or double-negative group, to judge the CD4:CD8 balance of an infiltrate, and to recognise monocytic, histiocytic and plasmacytoid dendritic cell neoplasms.

## Normal tissue
Membranous staining of most paracortical and interfollicular T cells in lymph node and tonsil, of the T cells associated with germinal centres, and of the periarteriolar sheaths of the spleen. CD4-positive T cells usually outnumber CD8-positive T cells by about two to one in blood and nodes. Cortical thymocytes co-express CD4 and CD8, and medullary thymocytes are single positive. Monocytes, tissue macrophages, interdigitating dendritic cells and plasmacytoid dendritic cells stain more weakly than T cells. B cells, plasma cells, granulocytes and non-haematopoietic tissues are negative.

> Reactive helper T cells and macrophages are present in almost every lymphoid and inflammatory biopsy and are the internal positive controls. Because macrophages stain more weakly than T cells, a stain that shows macrophages but not T cells is under-developed.

## Diagnostic use
### Mycosis fungoides and Sézary syndrome
- Classic mycosis fungoides is a CD4-positive, CD8-negative lymphoma of skin-homing memory T cells. A CD8-positive phenotype occurs, mainly in hypopigmented and paediatric disease, and pagetoid reticulosis is usually CD8 positive (see CD8). Advanced disease can show reduced CD4 with loss of CD2, CD5 or CD7.
- Sézary syndrome cells are CD3 and CD4 positive and CD8 negative. The International Society for Cutaneous Lymphomas accepted a blood CD4:CD8 ratio of 10 or higher, caused by an increase in circulating T cells, as one of the haematological criteria for Sézary syndrome, alongside an absolute Sézary cell count of at least 1000 per mm3, loss or aberrant expression of pan-T-cell antigens and a blood T-cell clone.{11756953}
- In skin, the CD4:CD8 balance helps less. In an EORTC study of 57 Sézary syndrome and 40 erythrodermic inflammatory dermatosis biopsies, Sézary skin had significantly fewer CD8-positive lymphocytes, and low CD8 counts were one of the strongest independent indicators of Sézary syndrome together with CD7 loss and proliferation.{25864856} Erythrodermic dermatoses are also CD4 rich, so the ratio supports the diagnosis only with morphology, antigen loss and clonality.

### Peripheral T-cell lymphoma, NOS
CD4 and CD8 are used to place the tumour cells, not the background. In 101 nodal PTCL, NOS studied with CD4 and Ki-67 or CD8 and Ki-67 double stains, the atypical cells were CD4 positive in 43, CD8 positive in 38, double negative in 15 and double positive in 2. Fifteen of 17 lymphoepithelioid (Lennert) lymphomas were CD8 positive.{15480768} A CD4-positive nodal T-cell lymphoma is therefore not a TFH lymphoma by default; PD-1, ICOS, CXCL13, BCL6 and CD10 are needed (see PD-1).

### Nodal TFH cell lymphomas
The neoplastic cells of the angioimmunoblastic, follicular and NOS types (WHO 5th edition names; ICC 2022 uses follicular helper T-cell lymphoma, angioimmunoblastic, follicular and NOS types, not checked against the ICC text) are almost always CD4 positive and CD8 negative, with variable loss of CD7. In the angioimmunoblastic type the atypical cells are often clear and perivascular and are mixed with many reactive CD4-positive and CD8-positive T cells, so CD4 alone does not identify the tumour population.

### Adult T-cell leukaemia/lymphoma
The tumour cells usually have a CD4-positive, CD25-positive phenotype, resembling regulatory T cells, and FOXP3 was detected in 10 of 17 cases.{15198736} CD7 is often lost. The name is the same in WHO 5th edition and ICC 2022, and HTLV-1 infection must be shown (see CD25).

### T-prolymphocytic leukaemia
In 78 cases the cells were TdT negative and positive for CD2, CD3, CD5 and CD7. They were CD4 positive and CD8 negative in 65%, co-expressed CD4 and CD8 in 21% and were CD4 negative and CD8 positive in 13%. Responses to deoxycoformycin were more frequent in the CD4-positive, CD8-negative group.{1742486} Co-expression of CD4 and CD8 in a mature, TdT-negative T-cell leukaemia favours T-PLL; TCL1 expression or a *TCL1A* or *MTCP1* rearrangement confirms it.

### Double-positive and double-negative patterns
- CD4 and CD8 are co-expressed in about half of T-lymphoblastic leukaemias/lymphomas, usually of cortical type with CD1a. Early T-precursor ALL lacks CD8 by definition (see CD3 and TdT).
- A CD4-negative, CD8-negative mature T-cell population suggests a gamma delta T-cell lymphoma (hepatosplenic, primary cutaneous gamma delta), extranodal NK/T-cell lymphoma or a subset of PTCL, NOS and ALCL (see TCR and CD8). Reactive double-negative T cells are few in normal tissue.

### Primary cutaneous CD4-positive small or medium T-cell lymphoproliferative disorder
In WHO 5th edition this is a solitary skin lesion composed mainly of CD4-positive small to medium pleomorphic T cells with a TFH phenotype (strong PD-1), admixed B cells and a minority of CD8-positive T cells (ICC 2022 uses primary cutaneous CD4-positive small/medium T-cell lymphoproliferative disorder, not checked against the ICC text). In 136 such patients, all but 3 had a solitary nodule, 75% on the head and neck, and a clonal TCR gamma rearrangement was found in 60%. Of 45 with follow-up, 41 were alive without lymphoma after a median of 63 months.{19461234} Multiple lesions, more than 40% large cells or a high proliferation index point instead to a cutaneous PTCL, NOS.

### Blastic plasmacytoid dendritic cell neoplasm
BPDCN was first defined as a CD4-positive, CD56-positive neoplasm lacking B-cell, T-cell and myeloid markers. In 23 such cases most patients had skin nodules and 20 had heavy marrow infiltration.{11861268} CD4 is part of the WHO criteria together with CD56 and plasmacytoid dendritic cell markers; the combination, not CD4, makes the diagnosis (see CD123 and CD56).

### Histiocytic neoplasms
Histiocytic sarcoma commonly expresses CD4 together with CD68, CD163 and lysozyme. In 14 extranodal histiocytic sarcomas, 13 (93%) were CD4 positive, and all were CD45, CD45RO and CD68 positive and CD3, CD20, CD21, CD35, myeloperoxidase and keratin negative.{15316312} CD4 is one of the histiocytic markers that can be counted, but it is weaker and less specific than CD163 (see CD163 and CD68).

### Monocytic leukaemia and myeloid sarcoma
- Monocytes and monoblasts express CD4 at low intensity. By flow cytometry, dim CD4 was present in 80% to 100% of myelomonocytic and monocytic AMLs with 11q23 translocations, at the same frequency as in other such AMLs.{9529125}
- In 12 myeloid leukaemia cutis biopsies tested, CD4 was positive in 67%, CD56 in 33%, and CD68 and lysozyme in all cases, while myeloperoxidase, CD117 and CD34 were less sensitive.{18190442} A CD4-positive, CD3-negative dermal infiltrate of blasts therefore needs lysozyme, myeloperoxidase, CD163, CD123 and TCF4 to separate monocytic leukaemia cutis from BPDCN.

## Negative or weak staining
| Diagnosis | CD4 | Other markers |
|---|---|---|
| **Mature T-cell neoplasms** | | |
| T-PLL | Negative in 13% (CD8 positive){1742486} | CD7 (strong), TCL1, CD2, CD3, CD5 |
| PTCL, NOS | Negative in 53 of 98 lineage-assigned cases{15480768} | CD8, cytotoxic markers, TFH markers |
| Lymphoepithelioid (Lennert) lymphoma | Usually negative (CD8 in 15 of 17){15480768} | CD8, TIA-1 |
| Gamma delta and NK-cell lymphomas | Usually negative | TCR delta, CD56, EBER |
| **Non-T-cell neoplasms** | | |
| Myeloid leukaemia cutis | Negative in a third{18190442} | Lysozyme, CD68, MPO |
| Histiocytic sarcoma | Occasionally negative{15316312} | CD163, CD68, lysozyme |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Macrophages, dendritic cells and Langerhans cells are CD4 positive. In granulomas, histiocyte-rich lymphomas and dermatitis, weak membranous staining of histiocytes inflates the apparent CD4 count. Compare with CD3 and CD163, and count only cells with lymphoid morphology.
- Reactive CD4-rich infiltrates are common. Erythrodermic dermatoses, drug reactions, lichenoid and spongiotic dermatitis and reactive lymph nodes can have a high CD4:CD8 ratio without lymphoma. Antigen loss confined to the atypical cells and clonality are needed.
- A high blood CD4:CD8 ratio is not specific for Sézary syndrome when it reflects CD8 lymphopenia rather than an increase in CD4-positive cells; the ISCL criterion refers to an increase in circulating T cells.{11756953}
- CD4 does not establish T lineage. A CD4-positive, CD3-negative tumour may be monocytic AML, BPDCN or histiocytic sarcoma.{18190442}{15316312} Conversely, ALCL frequently loses CD3 but often keeps CD4, which helps assign T lineage (see CD3 and CD30).
- In HIV infection CD4-positive T cells are depleted. A CD8-rich cutaneous or nodal infiltrate in this setting is not evidence of a cytotoxic lymphoma (see CD8).
- CD4 and CD8 co-expression in a mature-appearing T-cell population is easier to prove by flow cytometry than on single-stained sections, where adjacent CD4 and CD8 cells can mimic co-expression.

## Synonyms
[[x-names]]
`,
  sources: {
    "11756953": article({
      pmid: "11756953",
      title: "Update on erythrodermic cutaneous T-cell lymphoma: report of the International Society for Cutaneous Lymphomas",
      journal: "J Am Acad Dermatol",
      year: 2002,
      doi: "10.1067/mjd.2002.118538",
    }),
    "25864856": article({
      pmid: "25864856",
      title:
        "Histopathological and immunophenotypical criteria for the diagnosis of Sézary syndrome in differentiation from other erythrodermic skin diseases: a European Organisation for Research and Treatment of Cancer (EORTC) Cutaneous Lymphoma Task Force Study of 97 cases",
      journal: "Br J Dermatol",
      year: 2015,
      doi: "10.1111/bjd.13832",
    }),
    "15480768": article({
      pmid: "15480768",
      title: "Nodal peripheral T-cell lymphomas and, in particular, their lymphoepithelioid (Lennert's) variant are often derived from CD8(+) cytotoxic T-cells",
      journal: "Virchows Arch",
      year: 2004,
      doi: "10.1007/s00428-004-1077-2",
    }),
    "15198736": article({
      pmid: "15198736",
      title: "Expression of FoxP3, a key molecule in CD4CD25 regulatory T cells, in adult T-cell leukaemia/lymphoma cells",
      journal: "Br J Haematol",
      year: 2004,
      doi: "10.1111/j.1365-2141.2004.04999.x",
    }),
    "1742486": article({
      pmid: "1742486",
      title: "Clinical and laboratory features of 78 cases of T-prolymphocytic leukemia",
      journal: "Blood",
      year: 1991,
      doi: null,
    }),
    "19461234": article({
      pmid: "19461234",
      title:
        "Primary cutaneous CD4+ small-/medium-sized pleomorphic T-cell lymphoma: a cutaneous nodular proliferation of pleomorphic T lymphocytes of undetermined significance? A study of 136 cases",
      journal: "Am J Dermatopathol",
      year: 2009,
      doi: "10.1097/DAD.0b013e31819f19bb",
    }),
    "11861268": article({
      pmid: "11861268",
      title: "Clinical and biologic features of CD4(+)CD56(+) malignancies",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.5.1556",
    }),
    "15316312": article({
      pmid: "15316312",
      title: "Extranodal histiocytic sarcoma: clinicopathologic analysis of 14 cases of a rare epithelioid malignancy",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000131541.95394.23",
    }),
    "9529125": article({
      pmid: "9529125",
      title: "Acute myeloid leukemia with 11q23 translocations: myelomonocytic immunophenotype by multiparameter flow cytometry",
      journal: "Leukemia",
      year: 1998,
      doi: "10.1038/sj.leu.2400933",
    }),
    "18190442": article({
      pmid: "18190442",
      title: "Myeloid leukemia cutis: a histologic and immunohistochemical review",
      journal: "J Cutan Pathol",
      year: 2008,
      doi: "10.1111/j.1600-0560.2007.00784.x",
    }),
  },
};
