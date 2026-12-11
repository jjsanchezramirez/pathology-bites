import type { Pilot } from "./types";
import { article } from "./sources";

/** CD38 (/m/protein-cd38): a drafted marker review, not yet reviewed. */
export const CD38: Pilot = {
  slug: "protein-cd38",
  gene: "CD38",
  markdown: `## Overview
CD38 is a type II transmembrane glycoprotein encoded by *CD38* on 4p15. It is an ectoenzyme that converts NAD+ to cyclic ADP-ribose and ADP-ribose, which regulate intracellular calcium, and it also acts as a receptor and adhesion molecule. Expression is a feature of activation and differentiation, not of lineage. In haematopathology CD38 is used mainly by flow cytometry: bright CD38 with CD138 identifies plasma cells, CD38 on chronic lymphocytic leukaemia cells is a prognostic marker, and the intensity of CD38 helps separate normal from abnormal B-cell precursors and germinal centre cells. CD38 is also the target of daratumumab and isatuximab, which interfere with blood bank testing and with flow cytometric gating. On paraffin sections it is used with CD138 and IRF4 (MUM1) to show plasmacytic differentiation.

## Normal tissue
Plasma cells and plasmablasts are the brightest CD38-positive cells. Germinal centre B cells are strongly positive, while naive and memory B cells are weak or negative. Haematopoietic progenitors are CD38 positive, and the most primitive CD34-positive stem cells lack it (see CD34 and CD123). Normal B-cell precursors (haematogones) are CD38 bright. Activated T cells, NK cells, monocytes and myeloid precursors express CD38 at moderate levels, and red cells also carry CD38.{25764134} After daratumumab, CD38 intensity falls on NK cells as well as on plasma cells.{31679012}

> In tissue, plasma cells are the internal positive control and are stronger than any other cell on the slide. In a flow cytometry sample, NK cells and plasma cells give the reference intensity; both are dim or negative for weeks to months after daratumumab.{31679012}

## Diagnostic use
### Plasma cell neoplasms
- The European Myeloma Network recommends that CD38, CD138 and CD45 be included in at least one tube, with the primary plasma cell gate drawn on CD38 against CD138. CD19 and CD56 form the minimal panel for abnormal plasma cells, with CD20, CD117, CD28 and CD27 in a preferred panel.{18268286} The panel and the role of CD19 loss are discussed under CD19 and CD56.
- Myeloma cells usually express CD38 more weakly than normal plasma cells. In 29 marrow samples from patients with myeloma studied with the EuroFlow approach, CD38 intensity was lower on myeloma cells than on normal plasma cells, and lower again on both after daratumumab, while VS38c staining stayed strong on both.{34643211} Dim CD38 on a CD138-positive population is one of the features of an abnormal plasma cell phenotype, but it does not by itself establish clonality; light chain restriction does.
- Plasma cell myeloma is the WHO 5th edition term and multiple myeloma the ICC 2022 term. On trephine sections, CD38 stains plasma cells like CD138 (see CD138) and is useful when CD138 is weak or lost.

### Chronic lymphocytic leukaemia
- In IgM-positive chronic lymphocytic leukaemia, cases with unmutated *IGHV* genes had 30% or more CD38-positive leukaemic cells, and cases with mutated genes had less than 30%. Patients with 30% or more CD38-positive cells responded poorly to chemotherapy and had shorter survival, including those in the Rai intermediate risk group.{10477712}
- ZAP-70 is the intracellular counterpart. In 56 patients, all those with 20% or more ZAP-70-positive leukaemic cells had unmutated *IGHV*, while 21 of 24 with less than 20% had mutated genes; in Binet stage A, 20% or more ZAP-70 predicted faster progression and shorter survival.{12724482}
- The WHO 5th edition describes overexpression of CD38, ZAP-70 and CD49d as markers of activation and proliferation that tend to accompany unmutated *IGHV* and other unfavourable genetic findings. The concordance with *IGHV* status is imperfect, and laboratories use different thresholds. *IGHV* mutation status, *TP53* status and cytogenetics are the primary prognostic tests, and CD38 is supplementary. The name chronic lymphocytic leukaemia/small lymphocytic lymphoma is the same in both classifications.

### Plasmablastic and primary effusion lymphoma
Plasmablastic lymphoma and plasmablastic myeloma share a terminal B-cell phenotype. In 9 plasmablastic lymphomas and 7 plasmablastic myelomas, all were CD38, CD138 and IRF4 (MUM1) positive and CD20 negative. EBER was positive in every plasmablastic lymphoma tested and negative in every myeloma, and was the only significant difference.{15578069} Primary effusion lymphoma and ALK-positive large B-cell lymphoma are also CD38 positive and lack CD20 and PAX5; HHV8 (LANA) and ALK are required to recognise them (see CD138, HHV8 and ALK).

### Germinal centre B-cell lymphomas and B-cell precursors
Reactive germinal centre B cells are CD10 positive with bright CD38. Burkitt lymphoma is usually CD38 bright. Follicular lymphoma cells often show lower CD38 than reactive germinal centre cells by flow cytometry, which can help when the CD10-positive population is small, but this is a supporting feature and not diagnostic. Haematogones are CD38 bright, and B lymphoblasts often show reduced CD38, a feature used with CD10, CD20, CD34 and CD45 in residual disease testing for B-lymphoblastic leukaemia.

### NK-cell and T-cell neoplasms
- The WHO 5th edition lists CD38, with PD-L1 and CD30, among the therapeutic targets commonly expressed in extranodal NK/T-cell lymphoma (the ICC 2022 name, with nasal type, was not checked against the ICC text). In 94 patients, half had weak and half had strong CD38 expression; strong expression was an independent adverse factor for progression-free survival, and the authors proposed CD38 as a target for daratumumab.{25865943}
- Aggressive NK-cell leukaemia is usually CD38 positive, as are many activated cytotoxic T-cell proliferations. CD38 on T cells by flow cytometry indicates activation, often with HLA-DR, and is not a sign of neoplasia (see HLA-DR).

### Anti-CD38 therapy: blood bank and flow cytometry
- Daratumumab is an IgG1 kappa antibody to CD38. It binds CD38 on reagent red cells and makes the antibody screen and panel panreactive in treated patients. Treating reagent red cells with dithiothreitol denatures CD38 and removes the interference; because dithiothreitol also destroys Kell antigens, K-negative units are given.{25764134} The blood bank should be told before the first dose, and baseline typing and screening done.
- In treated patients, CD38 detection on NK cells and plasma cells by flow cytometry was suppressed for up to 4 months and began to recover 4 to 6 months after the last dose. VS38c identified plasma cells as well as the standard panel, and was easier to use in myeloma with dim CD38.{31679012} In minimal residual disease testing, VS38c and the CD38 multiepitope antibody gave concordant results in all 29 samples.{34643211}
- Daratumumab and isatuximab affect detection differently. After daratumumab, CD38 detection with clone HB-7 was lost on abnormal plasma cells but recovered with the anti-CD38 nanobody JK36; after isatuximab, JK36 detection was lost while HB-7 kept dim staining. A combined gate including CD319 (SLAMF7) identified abnormal plasma cells after either drug.{40538116}
- IRF4 was expressed by all plasma cells, at higher intensity than any other haematopoietic cell, and was unchanged by daratumumab in 7 paired samples.{39267340} CD229 is another alternative gating antigen.

## Negative or weak staining
| Diagnosis | CD38 | Other markers |
|---|---|---|
| **Plasma cell neoplasms** | | |
| Plasma cell myeloma, flow cytometry | Dimmer than normal plasma cells{34643211} | CD138, VS38c, CD19 and CD45 negative, CD56 |
| Plasma cells after daratumumab | Dim or undetectable for 4 to 6 months{31679012} | VS38c, CD319, IRF4, CD138{40538116}{39267340} |
| **Mature B-cell neoplasms** | | |
| Chronic lymphocytic leukaemia, *IGHV* mutated | Usually less than 30% of cells{10477712} | CD5, CD23, ZAP-70 less than 20%{12724482} |
| **Precursors** | | |
| CD34-positive haematopoietic stem cells | Negative or dim | CD34, CD90 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A patient on daratumumab has a panreactive antibody screen that can hide a real alloantibody. Use dithiothreitol-treated reagent cells and give K-negative units.{25764134}
- After anti-CD38 therapy, plasma cells and NK cells can appear CD38 negative for months. Gating on CD38 alone underestimates plasma cells; use VS38c, CD138, CD319, IRF4 or a nanobody clone, and record the drug and the date of the last dose.{31679012}{40538116}
- Different anti-CD38 drugs block different epitopes, so the clone that fails after daratumumab may work after isatuximab and the reverse.{40538116}
- CD38 is not plasma cell specific. Germinal centre B cells, precursors, activated T cells and NK cells all express it, and on paraffin sections CD38 alone does not prove plasmacytic differentiation; read it with CD138, IRF4 and light chains.
- Dim CD38 on plasma cells supports an abnormal population but overlaps with normal plasma cells; clonality requires light chain restriction or an aberrant phenotype with CD19, CD45, CD56 or CD117.{34643211}{18268286}
- The CD38 percentage in chronic lymphocytic leukaemia depends on the antibody, the gate and the threshold, and does not always match *IGHV* status.{10477712} It does not replace *IGHV* sequencing.

## Synonyms
[[x-names]]
`,
  sources: {
    "25764134": article({
      pmid: "25764134",
      title: "Resolving the daratumumab interference with blood compatibility testing",
      journal: "Transfusion",
      year: 2015,
      doi: "10.1111/trf.13069",
    }),
    "31679012": article({
      pmid: "31679012",
      title: "VS38 Identifies Myeloma Cells With Dim CD38 Expression and Plasma Cells Following Daratumumab Therapy, Which Interferes With CD38 Detection for 4 to 6 Months",
      journal: "Am J Clin Pathol",
      year: 2020,
      doi: "10.1093/ajcp/aqz153",
    }),
    "18268286": article({
      pmid: "18268286",
      title: "Report of the European Myeloma Network on multiparametric flow cytometry in multiple myeloma and related disorders",
      journal: "Haematologica",
      year: 2008,
      doi: "10.3324/haematol.11080",
    }),
    "34643211": article({
      pmid: "34643211",
      title: "VS38c and CD38-Multiepitope Antibodies Provide Highly Comparable Minimal Residual Disease Data in Patients With Multiple Myeloma",
      journal: "Am J Clin Pathol",
      year: 2022,
      doi: "10.1093/ajcp/aqab163",
    }),
    "10477712": article({
      pmid: "10477712",
      title: "Ig V gene mutation status and CD38 expression as novel prognostic indicators in chronic lymphocytic leukemia",
      journal: "Blood",
      year: 1999,
      doi: null,
    }),
    "12724482": article({
      pmid: "12724482",
      title: "ZAP-70 expression as a surrogate for immunoglobulin-variable-region mutations in chronic lymphocytic leukemia",
      journal: "N Engl J Med",
      year: 2003,
      doi: "10.1056/NEJMoa023143",
    }),
    "15578069": article({
      pmid: "15578069",
      title: "Plasmablastic lymphomas and plasmablastic plasma cell myelomas have nearly identical immunophenotypic profiles",
      journal: "Mod Pathol",
      year: 2005,
      doi: "10.1038/modpathol.3800355",
    }),
    "25865943": article({
      pmid: "25865943",
      title: "CD38 expression predicts poor prognosis and might be a potential therapy target in extranodal NK/T cell lymphoma, nasal type",
      journal: "Ann Hematol",
      year: 2015,
      doi: "10.1007/s00277-015-2359-2",
    }),
    "40538116": article({
      pmid: "40538116",
      title:
        "Daratumumab and isatuximab differentially affect CD38 detection on plasma cells in myeloma: Anti-CD38 nanobody (clone JK36) and CD319 combination improve flow cytometric identification of plasma cells after targeted therapies",
      journal: "Br J Haematol",
      year: 2025,
      doi: "10.1111/bjh.20218",
    }),
    "39267340": article({
      pmid: "39267340",
      title: "Interferon Regulatory Factor 4: An Alternative Marker for Plasma Cells in Daratumumab-Treated Patients With Multiple Myeloma",
      journal: "Int J Lab Hematol",
      year: 2025,
      doi: "10.1111/ijlh.14366",
    }),
  },
};
