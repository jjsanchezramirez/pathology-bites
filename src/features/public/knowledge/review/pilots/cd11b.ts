import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** CD11b (/m/cd11b): a drafted marker review, not yet reviewed. */
export const CD11b: Pilot = {
  slug: "cd11b",
  gene: "ITGAM",
  markdown: `## Overview
CD11b is integrin alpha M, encoded by *ITGAM* on 16p11.2. It pairs with the beta 2 integrin CD18 to form Mac-1, also called complement receptor 3 (CR3), which binds iC3b-coated particles, ICAM-1 and fibrinogen and mediates adhesion, migration and phagocytosis of myeloid cells. Much of the neutrophil pool of CD11b is stored in intracellular granules and secretory vesicles and moves to the surface when the cell is activated. In haematopathology CD11b is a flow cytometry marker of myelomonocytic maturation. It is read with CD13 and CD16 to plot neutrophil maturation (see CD13), with HLA-DR, CD34 and CD11c in the screen for acute promyelocytic leukaemia (see HLA-DR and CD11c), and with CD14, CD64 and CD36 for monocytic differentiation (see CD14). It is not part of routine paraffin panels.

## Normal tissue
In the neutrophil series, myeloblasts and promyelocytes lack CD11b. It appears at the myelocyte stage and increases through the metamyelocyte and band stages to reach its highest level on segmented neutrophils, slightly ahead of CD16. Multiparameter flow cytometry with CD11b, CD15, CD16 and light scatter divided normal marrow neutrophils into six maturational stages, from myeloblasts to segmented neutrophils, that matched the morphology of sorted cells.{2395385} Monocytes, eosinophils and most NK cells are positive. A subset of cytotoxic CD8-positive T cells expresses CD11b, while most B cells and CD4-positive T cells are negative. Erythroid precursors and megakaryocytes are negative.

> In a marrow sample, mature neutrophils and monocytes are the internal positive population, and lymphocytes, blasts and promyelocytes are the internal negative populations. A CD11b-negative compartment between the blasts and the CD11b-positive myelocytes is expected and is not a maturation arrest.

## Diagnostic use
### Neutrophil maturation and myelodysplasia
- Plots of CD11b against CD13 and CD16 show a reproducible path in normal marrow: CD13 falls as CD11b is acquired at the myelocyte stage, and both CD13 and CD16 rise in the late stages. Frequencies of abnormal patterns in myelodysplastic neoplasms (WHO 5th edition; myelodysplastic syndromes in the ICC 2022) are given under CD13.
- In 31 patients with myelodysplasia, quantitative assessment of CD11b, CD13, CD16, CD10, CD64 and CD45 on granulocytes and monocytes found at least one abnormality in every case, while non-clonal cytopenias kept the normal pattern of antigen change. Side scatter of immature cells separated the two groups best.{16750852}
- A flow cytometric score built on granulocytic and monocytic abnormalities correlated with the IPSS and, in 111 transplanted patients, with relapse and survival after allogeneic transplantation.{12649150} Asynchronous CD11b acquisition contributes to such scores but is never diagnostic alone.

### Acute promyelocytic leukaemia
Acute promyelocytic leukaemia (WHO 5th edition: APL with *PML*::*RARA* fusion; ICC 2022: APL with t(15;17)(q24.1;q21.2)/*PML*::*RARA*) lacks the leucocyte integrins CD11a, CD11b and CD18.{WHO-APL} In 149 cases, every APL had a CD11b-negative myeloid population and lacked CD11c on all myeloid populations, and this profile identified all 19 cases with variant or cryptic translocations. Against 107 other AMLs, 51 of them HLA-DR negative, specificity and positive predictive value were 98%.{21173127} CD11b separates the leukaemic promyelocytes from normal maturing neutrophils, which share HLA-DR and CD34 negativity but acquire CD11b.

### APL-like AML
- Some AMLs with *NPM1* mutation (WHO 5th edition; AML with mutated *NPM1* in the ICC 2022, not checked against the ICC text) imitate APL. In one series, all cases expressed CD33, CD13 and MPO and lacked CD34, HLA-DR and CD11b, but every case expressed CD4, and the blasts had lower side scatter than APL.{33099879}
- In 34 AMLs with *RARG* rearrangement, the blasts were CD33, CD13 and MPO positive and CD38, CD11b, CD34 and HLA-DR negative, and no patient responded to ATRA or arsenic trioxide.{36799929} The WHO 5th edition places these cases among AML with other defined genetic alterations.

### Monocytic differentiation
- Monocytic leukaemias usually express CD11b with CD64, CD14, CD36, CD4 and lysozyme. In 160 AMLs with *NPM1* mutation, CD11b, HLA-DR, CD64, CD14, CD15, CD4 and CD10 were more frequent in cases with monocytic differentiation than in those with myeloid differentiation.{23601747}
- CD11b alone does not show monocytic lineage. In 382 adults in ECOG trials, 95 AMLs had CD11b on at least 32% of blasts but lacked CD14, often expressed CD117 and rarely expressed CD15; only 41% were FAB M4 or M5.{9488612}
- For mixed-phenotype acute leukaemia, the WHO 5th edition accepts monocytic differentiation shown by more than one of CD11c, CD14, CD36, CD64 and lysozyme, or diffuse nonspecific esterase. CD11b is not on that list.{WHO-MPAL} The ICC 2022 also relies on MPO or monocytic differentiation (not checked against the ICC text).

### Prognosis in AML
- In the ECOG series, CD11b-positive AML had a complete remission rate of 54%, against 82% for acute monocytic leukaemia and 68% for AML overall, independent of age, cytogenetics and P-glycoprotein.{9488612}
- A meta-analysis of 13 studies and 2,619 patients linked CD11b positivity to a lower complete remission rate (odds ratio 0.44) and shorter overall survival, with no effect on disease-free survival.{26309131} Cut-offs varied between studies, and CD11b is not used in current genetic risk classification.

### Lymphoblastic leukaemia and mature T and NK cells
- Early T-precursor lymphoblastic leukaemia/lymphoma (WHO 5th edition name; ICC 2022 name not checked against the ICC text) requires one or more myeloid or stem cell markers on at least 25% of blasts, and CD11b is one of the myeloid markers listed, with CD13, CD33, CD65 and CD117.{WHO-ETP}
- In 44 clonal TCR gamma delta T-large granular lymphocytic proliferations, the cells were mostly CD2, CD5, CD7, CD8 and CD57 positive, with variable CD16, CD56, CD11b and CD11c.{16437145} Clonal CD4-positive T-LGL in 34 patients showed a cytotoxic phenotype with CD11b positive or negative.{12875995} CD11b reflects cytotoxic effector differentiation in these cells and does not define clonality.

## Negative or weak staining
| Diagnosis | CD11b | Other markers |
|---|---|---|
| **Myeloid** | | |
| APL with *PML*::*RARA* | Negative on the myeloid population in 149 of 149{21173127} | HLA-DR and CD11c negative; CD13, CD33, CD117 |
| AML with *RARG* rearrangement | Negative{36799929} | CD13, CD33, MPO; CD34 and HLA-DR negative |
| AML with *NPM1* mutation, APL-like | Negative{33099879} | CD4; CD34 and HLA-DR negative |
| AML with minimal differentiation | Usually negative | CD34, CD117, CD13, CD33 |
| **Lymphoid** | | |
| B-lymphoblastic leukaemia/lymphoma | Usually negative | CD19, CD10, CD79a, TdT |
| T-LGL, TCR gamma delta | Variable{16437145} | CD8, CD57, CD16 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Negative CD11b on an HLA-DR-negative, CD34-negative population suggests APL but does not prove it. AMLs with *NPM1* mutation and with *RARG* rearrangement share the profile.{33099879}{36799929} Check morphology, coagulation, CD4, CD2, CD11c and *PML*::*RARA*.
- CD11b on blasts does not establish monocytic lineage and is not a criterion for mixed-phenotype acute leukaemia.{9488612}{WHO-MPAL}
- Neutrophils raise surface CD11b when activated, so sample handling, delayed processing, infection and growth factor therapy change its intensity. Compare with the patient's mature neutrophils and with internal standards, not with a fixed fluorescence value.
- A left-shifted marrow in regeneration or after G-CSF has many CD11b-negative promyelocytes and myelocytes and can look abnormal on CD11b and CD16 plots. Read maturation patterns with the clinical setting and other findings.{16750852}
- Haemodilution with blood enriches mature CD11b-positive neutrophils and hides immature stages.
- CD11b on CD8-positive T cells and NK cells is a feature of normal cytotoxic effector cells. It is not by itself evidence of a large granular lymphocytic leukaemia.

## Synonyms
[[x-names]]
`,
  sources: {
    "2395385": article({
      pmid: "2395385",
      title: "Flow cytometric analysis of human bone marrow. III. Neutrophil maturation",
      journal: "Leukemia",
      year: 1990,
      doi: null,
    }),
    "16750852": article({
      pmid: "16750852",
      title:
        "Detection of hematopoietic maturation abnormalities by flow cytometry in myelodysplastic syndromes and its utility for the differential diagnosis with non-clonal disorders",
      journal: "Leuk Res",
      year: 2007,
      doi: "10.1016/j.leukres.2006.04.010",
    }),
    "12649150": article({
      pmid: "12649150",
      title:
        "Myeloid and monocytic dyspoiesis as determined by flow cytometric scoring in myelodysplastic syndrome correlates with the IPSS and with outcome after hematopoietic stem cell transplantation",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2002-09-2768",
    }),
    "WHO-APL": whoChapter(
      "WHO-APL",
      "Acute promyelocytic leukaemia with PML::RARA fusion",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/38"
    ),
    "21173127": article({
      pmid: "21173127",
      title: "Flow cytometry rapidly identifies all acute promyelocytic leukemias with high specificity independent of underlying cytogenetic abnormalities",
      journal: "Am J Clin Pathol",
      year: 2011,
      doi: "10.1309/AJCPW9TSLQNCZAVT",
    }),
    "33099879": article({
      pmid: "33099879",
      title: "Acute myeloid leukemia with mutated NPM1 mimics acute promyelocytic leukemia presentation",
      journal: "Int J Lab Hematol",
      year: 2021,
      doi: "10.1111/ijlh.13357",
    }),
    "36799929": article({
      pmid: "36799929",
      title: "A global study for acute myeloid leukemia with RARG rearrangement",
      journal: "Blood Adv",
      year: 2023,
      doi: "10.1182/bloodadvances.2022008364",
    }),
    "23601747": article({
      pmid: "23601747",
      title: "NPM1-mutated acute myeloid leukemia of monocytic or myeloid origin exhibit distinct immunophenotypes",
      journal: "Leuk Res",
      year: 2013,
      doi: "10.1016/j.leukres.2013.03.009",
    }),
    "9488612": article({
      pmid: "9488612",
      title:
        "Acute myeloid leukaemia expressing the leucocyte integrin CD11b: a new leukaemic syndrome with poor prognosis: result of an ECOG database analysis. Eastern Cooperative Oncology Group",
      journal: "Br J Haematol",
      year: 1998,
      doi: "10.1046/j.1365-2141.1998.00561.x",
    }),
    "WHO-MPAL": whoChapter(
      "WHO-MPAL",
      "Acute leukaemias of mixed or ambiguous lineage: Introduction",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/77"
    ),
    "26309131": article({
      pmid: "26309131",
      title: "Prognostic Value of CD11b Expression Level for Acute Myeloid Leukemia Patients: A Meta-Analysis",
      journal: "PLoS One",
      year: 2015,
      doi: "10.1371/journal.pone.0135981",
    }),
    "WHO-ETP": whoChapter(
      "WHO-ETP",
      "Early T-precursor lymphoblastic leukaemia/lymphoma",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/205"
    ),
    "16437145": article({
      pmid: "16437145",
      title: "TCRgammadelta+ large granular lymphocyte leukemias reflect the spectrum of normal antigen-selected TCRgammadelta+ T-cells",
      journal: "Leukemia",
      year: 2006,
      doi: "10.1038/sj.leu.2404112",
    }),
    "12875995": article({
      pmid: "12875995",
      title: "TCRalphabeta+/CD4+ large granular lymphocytosis: a new clonal T-cell lymphoproliferative disorder",
      journal: "Am J Pathol",
      year: 2003,
      doi: "10.1016/s0002-9440(10)63703-0",
    }),
  },
};
