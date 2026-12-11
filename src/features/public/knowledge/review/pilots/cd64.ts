import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** CD64 (/m/cd64): a drafted marker review, not yet reviewed. */
export const CD64: Pilot = {
  slug: "cd64",
  gene: "FCGR1A",
  markdown: `## Overview
CD64 is Fc gamma receptor I (FcγRI), the high-affinity receptor for monomeric IgG, encoded by *FCGR1A* on 1q21. It is a transmembrane glycoprotein with three extracellular immunoglobulin-like domains and signals through the common Fc receptor gamma chain. It is not GPI anchored, which separates it from CD14 and from CD16 on neutrophils (see CD14 and CD16). In haematopathology CD64 is a flow cytometry marker: it identifies monocytic differentiation in acute myeloid leukaemia, serves as a lineage gate for monocytes in PNH testing, and on neutrophils it is an inducible activation marker used as an index of bacterial infection. Paraffin immunohistochemistry for CD64 has no established diagnostic role.

## Normal tissue
On flow cytometry, blood monocytes are the brightest CD64-positive cells, and expression is present from the monoblast and promonocyte stages onward. Promyelocytes and myelocytes express CD64 at moderate levels, and resting mature neutrophils express little or none. Interferon gamma and G-CSF induce CD64 on neutrophils. Tissue macrophages and some myeloid dendritic cells are positive. Lymphocytes, NK cells, plasmacytoid dendritic cells, erythroid precursors and platelets are negative, and eosinophils are negative or dim.

> In blood and marrow, monocytes are the internal positive reference and lymphocytes the internal negative population. Assays that report a neutrophil CD64 index express neutrophil intensity relative to these two populations and to calibration beads.

## Diagnostic use
### Monocytic differentiation in acute myeloid leukaemia
- CD14 is often dim or absent in AML with monocytic differentiation. In 44 AMLs studied by three-colour flow cytometry, CD64 had the best combined sensitivity and specificity for FAB M4 and M5 among the monocyte-associated antigens tested, and adding CD64 and CD45 against side scatter to CD14 improved detection of monocytic leukaemia.{9844593}
- In 64 AMLs with monocytic differentiation and 57 without, CD64 was 100% sensitive but only 81% specific as a monocytic marker, while CD14 was 80% sensitive and 100% specific.{32918786} CD64 is therefore read with CD14, CD36, CD11b, CD4, HLA-DR and lysozyme (see CD14, CD4, CD11c and lysozyme).
- In acute monocytic leukaemia (WHO 5th edition; in the ICC 2022 such cases fall under AML, NOS, not checked against the ICC text), the precursor monocytes counted as promonocytes show strong CD64 and HLA-DR with weak or absent CD14 and weak, variable CD36.{WHO-AMoL} Monoblasts are typically CD64 positive and CD14 negative, and the CD64-bright, CD14-negative population is the one that is added to the blast count.
- For mixed-phenotype acute leukaemia, CD64 is one of the monocytic antigens that can establish myeloid lineage when MPO is negative, and more than one is required (see MPO).

### Acute promyelocytic leukaemia
CD64 is frequently expressed by leukaemic promyelocytes and is not specific for monocytic differentiation. It was positive in 78.4% of 132 de novo APLs,{25045197} and all 5 APLs in the series above expressed it, at lower intensity than monocytic AML.{9844593} In 36 APLs with *PML*::*RARA* compared with 29 HLA-DR-negative non-APL AMLs, CD64 intensity was significantly higher in APL, and CD64 contributed to a five-marker model with an area under the curve of 0.98.{32847610} In a comparison with *NPM1*-mutated AML, APL showed higher CD64, CD2 and CD13, while the *NPM1* group had more CD11b, CD11c, CD15, CD36 and HLA-DR positive cells.{33301193} A CD64-positive, HLA-DR-negative, CD34-negative population with high side scatter should prompt urgent *PML*::*RARA* testing (see CD13 and CD33).

### Neutrophil CD64 in infection and sepsis
- Neutrophil CD64 is upregulated in bacterial infection. A meta-analysis of 54 studies in adults gave a pooled sensitivity and specificity of 0.88 and 0.88 and an area under the curve of 0.94 for sepsis, higher than procalcitonin and interleukin-6.{33902476}
- In a prospective series of 293 medical intensive care patients, a CD64 index above 2.2 predicted bacterial infection with a sensitivity of 63% and a specificity of 89%. The authors judged the index too insensitive to use alone.{22310872}
- The index is read as a ratio of neutrophil to lymphocyte or bead fluorescence, with monocytes as the positive control. Cut-offs depend on the assay and the population and are not transferable between laboratories without validation.

### Monocyte gating in PNH testing
CD64 is a transmembrane protein and is retained on GPI-deficient monocytes, so it is used to gate monocytes in high-sensitivity PNH assays. In a single-tube assay applied to more than 40 PNH samples, CD64-gated monocyte clone sizes were virtually identical whether measured with FLAER and CD157 or with CD157 and CD14, and background PNH phenotypes in normal samples were extremely low.{29381839} A monocyte gate built on CD14 would exclude the PNH clone (see CD14).

### Chronic myelomonocytic leukaemia and other myeloid neoplasms
CMML monocytes are CD64 bright, and CD64 with CD33 and CD45 against side scatter defines the monocyte gate for the subset analysis based on CD14 and CD16 (see CD14 and CD16). Aberrant phenotypes on gated monocytes, such as CD56 expression or loss of CD13 or HLA-DR, support a myeloid neoplasm.

## Negative or weak staining
| Diagnosis | CD64 | Other markers |
|---|---|---|
| **Myeloid neoplasms** | | |
| AML without maturation, minimally differentiated AML | Often negative or dim on blasts | CD34, CD117, CD13, CD33, MPO |
| Acute erythroid and megakaryoblastic leukaemia | Usually negative | CD71, CD235a, CD61, CD42b |
| Acute promyelocytic leukaemia, subset | Negative in 21.6%{25045197} | CD13, CD33, MPO, *PML*::*RARA* |
| **Lymphoid and dendritic cell neoplasms** | | |
| B- and T-lymphoblastic leukaemia/lymphoma | Negative | TdT, CD19, CD79a, cytoplasmic CD3 |
| Blastic plasmacytoid dendritic cell neoplasm | Usually negative | CD123, TCF4, CD4, CD56 |
| **Normal cells** | | |
| Resting neutrophils | Negative or very dim; induced by infection and G-CSF{8878733} | CD16, CD15, CD10 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD64 on blasts does not prove monocytic differentiation. APL and some myeloblasts express it, so it lacks specificity on its own.{32918786}{25045197} Use the pattern of CD14, CD36, CD11b, HLA-DR, CD4 and lysozyme.
- A CD64-bright, CD14-negative population in a CMML or reactive marrow may represent promonocytes. Correlate with morphology before counting these cells as blasts or excluding them.{WHO-AMoL}
- Neutrophil CD64 is not specific for bacterial infection. G-CSF raised neutrophil FcγRI in healthy volunteers and in patients with myeloma, and myeloma neutrophils expressed more FcγRI than those of controls before treatment.{8878733} Other inflammatory states can also raise it, and the index had limited sensitivity in critically ill patients.{22310872}
- Monocytes bind immunoglobulin through CD64, which can produce nonspecific staining with directly conjugated antibodies. Fc receptor blocking and appropriate isotype or internal negative controls reduce the risk.
- Delayed processing and storage conditions can alter neutrophil activation markers. Process samples for the neutrophil CD64 index within the stability window the laboratory has validated.

## Synonyms
[[x-names]]
`,
  sources: {
    "9844593": article({
      pmid: "9844593",
      title:
        "The usefulness of CD64, other monocyte-associated antigens, and CD45 gating in the subclassification of acute myeloid leukemias with monocytic differentiation",
      journal: "Am J Clin Pathol",
      year: 1998,
      doi: "10.1093/ajcp/110.6.797",
    }),
    "32918786": article({
      pmid: "32918786",
      title:
        "Leukocyte immunoglobulin-like receptor B1 and B4 (LILRB1 and LILRB4): Highly sensitive and specific markers of acute myeloid leukemia with monocytic differentiation",
      journal: "Cytometry B Clin Cytom",
      year: 2021,
      doi: "10.1002/cyto.b.21952",
    }),
    "WHO-AMoL": whoChapter(
      "WHO-AMoL",
      "Acute monocytic leukaemia",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/56"
    ),
    "25045197": article({
      pmid: "25045197",
      title: "Immunophenotypes and immune markers associated with acute promyelocytic leukemia prognosis",
      journal: "Dis Markers",
      year: 2014,
      doi: "10.1155/2014/421906",
    }),
    "32847610": article({
      pmid: "32847610",
      title: "The diagnostic power of CD117, CD13, CD56, CD64, and MPO in rapid screening acute promyelocytic leukemia",
      journal: "BMC Res Notes",
      year: 2020,
      doi: "10.1186/s13104-020-05235-7",
    }),
    "33301193": article({
      pmid: "33301193",
      title: "Radar plots facilitate differential diagnosis of acute promyelocytic leukemia and NPM1+ acute myeloid leukemia by flow cytometry",
      journal: "Cytometry B Clin Cytom",
      year: 2021,
      doi: "10.1002/cyto.b.21979",
    }),
    "33902476": article({
      pmid: "33902476",
      title: "Diagnostic value of neutrophil CD64, procalcitonin, and interleukin-6 in sepsis: a meta-analysis",
      journal: "BMC Infect Dis",
      year: 2021,
      doi: "10.1186/s12879-021-06064-0",
    }),
    "22310872": article({
      pmid: "22310872",
      title: "The sensitivity of neutrophil CD64 expression as a biomarker of bacterial infection is low in critically ill patients",
      journal: "Intensive Care Med",
      year: 2012,
      doi: "10.1007/s00134-012-2483-6",
    }),
    "29381839": article({
      pmid: "29381839",
      title: "High-sensitivity 5-, 6-, and 7-color PNH WBC assays for both Canto II and Navios platforms",
      journal: "Cytometry B Clin Cytom",
      year: 2018,
      doi: "10.1002/cyto.b.21626",
    }),
    "8878733": article({
      pmid: "8878733",
      title: "Increased expression of the high-affinity receptor for IgG (FcRI, CD64) on neutrophils in multiple myeloma",
      journal: "Hematopathol Mol Hematol",
      year: 1996,
      doi: null,
    }),
  },
};
