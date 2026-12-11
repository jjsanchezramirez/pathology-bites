import type { Pilot } from "./types";
import { article } from "./sources";

/** HLA-DR (/m/hla-dr): a drafted marker review, not yet reviewed. */
export const HLADR: Pilot = {
  slug: "hla-dr",
  gene: "HLA-DRA",
  markdown: `## Overview
HLA-DR is a major histocompatibility complex (MHC) class II molecule. It is a heterodimer of an invariant alpha chain encoded by *HLA-DRA* and a polymorphic beta chain encoded by *HLA-DRB1* and related genes, all in the MHC region on 6p21.3. It presents peptides from endocytosed proteins to CD4 T cells. Transcription of all class II genes depends on the class II transactivator CIITA. In haematopathology HLA-DR is used mainly by flow cytometry in acute leukaemia panels. In tissue sections, immunohistochemistry for HLA-DR (for example clone LN3) or for class II as a whole is used to assess loss of class II by large B-cell lymphomas. The marker is distinct from HLA genotyping for transplantation.

## Normal tissue
Constitutive expression by B cells from the precursor stage to mature B cells, monocytes, macrophages, dendritic cells (Langerhans, interdigitating and plasmacytoid), thymic epithelium, CD34-positive progenitors and myeloblasts. Expression is lost with granulocytic maturation from the promyelocyte stage onward, and mature neutrophils and eosinophils are negative.{21722806} Plasma cells and erythroid precursors beyond the earliest stages are usually negative. Resting T cells are negative, and activated T cells acquire HLA-DR. Interferon gamma induces class II on endothelium and some epithelia in inflamed tissue.

> In tissue sections, macrophages, dendritic cells and reactive B cells are strongly positive and are the internal positive control when tumour cells are scored as negative. In flow cytometry, monocytes and B cells are the positive control and neutrophils and T cells the negative control.

## Diagnostic use
### Flow cytometry in acute leukaemia
HLA-DR is read on the blast gate with CD34, CD117, CD13, CD33, CD11b and CD64. Blasts of acute myeloid leukaemia (AML) with minimal differentiation are positive for CD34, CD117, CD13, CD33 and HLA-DR.{21722806} Most AMLs, including monocytic leukaemias, express HLA-DR. B lymphoblasts are HLA-DR positive, and T lymphoblasts are usually negative. A blast population that lacks HLA-DR narrows the differential and calls for urgent testing in the right context.

### Acute promyelocytic leukaemia
Acute promyelocytic leukaemia (WHO 5th edition: acute promyelocytic leukaemia with *PML::RARA* fusion; ICC 2022: APL with t(15;17)(q24.1;q21.2)/*PML::RARA*) is the classic HLA-DR-negative AML. In 149 cases, all had a CD11b-negative myeloid population and lacked CD11c, and 96.6% lacked HLA-DR. The profile identified all 19 cases with variant or cryptic rearrangements. Against 107 non-APL AMLs, 51 of them HLA-DR negative, the full profile had a specificity and positive predictive value of 98%.{21173127} In another series of 92 APLs and 190 other AMLs, the combination of CD9, CD11b and HLA-DR had a sensitivity of 85% and a specificity of 95%, while HLA-DR, CD34 and CD117 together reached a sensitivity of only 39%.{30315692} Hypogranular APL has low side scatter and often coexpresses CD34 and CD2.{21722806}

### AML with NPM1 mutation
AML with *NPM1* mutation (WHO 5th edition: AML with *NPM1* mutation; ICC 2022: AML with mutated *NPM1*) often lacks CD34 and HLA-DR, and a subset also lacks CD15 and resembles APL. In 40 APLs and 12 such *NPM1*-mutated AMLs, CD2 was absent in every *NPM1*-mutated case, and CD110 was expressed in 2 of 33 APLs against 8 of 12 *NPM1*-mutated AMLs. The differences were subtle, and genetic testing remained necessary.{21812014}

### Blastic plasmacytoid dendritic cell neoplasm
Blastic plasmacytoid dendritic cell neoplasm (same name in WHO 5th edition and ICC 2022) is HLA-DR positive. The established profile, as summarised in a multicentre study, is CD4 positive, CD56 positive, lineage negative, CD123 positive, CD34 negative and HLA-DR positive. BDCA-2 (CD303) was found in 12 of 16 cases and in none of 113 other acute leukaemias.{19388928} HLA-DR is expected but does not separate this neoplasm from AML with CD4, CD56 and CD123 expression; TCF4, TCL1 and CD303 are more discriminating.

### Loss of HLA class II in diffuse large B-cell lymphoma
- In 240 diffuse large B-cell lymphomas profiled by microarray, 5-year overall survival was 24% for the lowest 10% of *HLA-DRA* expression and 55% for the highest 50%, independent of the International Prognostic Index. Messenger RNA agreed with HLA-DR protein in 20 of 22 cases, and class II-negative tumours had fewer CD8-positive tumour-infiltrating T cells (2.8% versus 11.0%).{14976040}
- Loss of HLA-DR protein was found in 56% of 39 testicular and central nervous system large B-cell lymphomas and in 5% of 21 nodal tumours. Interphase FISH showed homozygous deletions of class II genes in 11 of 18 extranodal tumours and in none of 7 nodal tumours.{11071656}
- Combining HLA class I, class II and HLA-DM, an abnormal pattern was found in 62% of 137 diffuse large B-cell lymphomas, 77% of 39 primary central nervous system lymphomas and 87% of 19 testicular lymphomas. Loss of HLA-DM leaves the invariant chain peptide CLIP on class II-positive cells, a further route of immune escape.{28507804}

WHO 5th edition groups central nervous system, vitreoretinal and testicular tumours as primary large B-cell lymphoma of immune-privileged sites. ICC 2022 lists primary diffuse large B-cell lymphoma of the CNS and of the testis as separate entities.

### Primary mediastinal large B-cell lymphoma
Primary mediastinal large B-cell lymphoma has lower average MHC class II expression than some subtypes of diffuse large B-cell lymphoma, but only 12% showed complete loss. Survival fell with each decrease in class II expression, and the lowest 10% of expressers fared as poorly as comparable diffuse large B-cell lymphomas.{16543468} Genomic breaks in *CIITA* were found in 38% of primary mediastinal large B-cell lymphomas and 15% of classic Hodgkin lymphomas. *CIITA* fusions lowered surface HLA class II and raised PD-L1 and PD-L2, and *CIITA* alterations were associated with survival in the mediastinal tumours.{21368758}

### Activated T cells
T cells acquire HLA-DR after activation, often with CD38. By flow cytometry, HLA-DR on CD3-positive cells is a sign of activation, as in viral infections, and is not a lineage or neoplastic marker.

## Negative or weak staining
| Diagnosis | HLA-DR | Other markers |
|---|---|---|
| **Acute myeloid leukaemia (flow cytometry)** | | |
| APL with *PML::RARA* | Negative in 96.6% of 149{21173127} | CD11b and CD11c negative{21173127}; CD9{30315692} |
| AML with *NPM1* mutation, APL-like subset | Negative, with CD34 and CD15 negative{21812014} | CD2 negative, CD110 more often positive{21812014} |
| Other AML | Negative in 51 of 107 non-APL AMLs{21173127} | Genetic testing |
| **Large B-cell lymphoma (immunohistochemistry)** | | |
| Testicular and central nervous system lymphoma | Lost in 56% of 39{11071656} | HLA class I, HLA-DM{28507804} |
| Nodal diffuse large B-cell lymphoma | Lost in 5% of 21{11071656} | Cell of origin markers |
| Primary mediastinal large B-cell lymphoma | Complete loss in 12%{16543468} | CD23, CD30, PD-L1 |
| **Normal cells** | | |
| Mature neutrophils and eosinophils | Negative{21722806} | CD16, CD11b |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Absence of HLA-DR is not specific for APL. In one validation set, 51 of 107 non-APL AMLs lacked HLA-DR, and 3.4% of APLs expressed it.{21173127} Morphology, CD11b, CD11c and *PML::RARA* testing are required.
- Maturing granulocytes are HLA-DR and CD34 negative and can resemble the APL profile. APL lacks CD11b on its myeloid population, which helps separate it from normal maturation.{21173127}
- Hypogranular APL may express CD34 and CD2 and can be mistaken for another AML.{21722806}
- In tissue sections, admixed macrophages, dendritic cells and reactive B cells are strongly positive and can obscure loss on tumour cells. Score only the tumour cell membranes and compare them with the internal control.
- Retained class II on the cell surface does not guarantee normal antigen presentation, since loss of HLA-DM leaves CLIP in the peptide groove.{28507804} An antibody to HLA-DR alone does not show the status of HLA-DP and HLA-DQ.
- Activated T cells and plasmacytoid dendritic cells express HLA-DR. Neither finding indicates a B-cell or myeloid population.
- Class II loss in large B-cell lymphoma is prognostic and is not part of the diagnostic criteria, and no standard scoring threshold is established.

## Synonyms
[[x-names]]
`,
  sources: {
    "21722806": article({
      pmid: "21722806",
      title: "Immunophenotypic pattern of myeloid populations by flow cytometry analysis",
      journal: "Methods Cell Biol",
      year: 2011,
      doi: "10.1016/B978-0-12-385493-3.00010-3",
    }),
    "21173127": article({
      pmid: "21173127",
      title: "Flow cytometry rapidly identifies all acute promyelocytic leukemias with high specificity independent of underlying cytogenetic abnormalities",
      journal: "Am J Clin Pathol",
      year: 2011,
      doi: "10.1309/AJCPW9TSLQNCZAVT",
    }),
    "30315692": article({
      pmid: "30315692",
      title: "The CD9+ CD11b- HLA-DR- immunophenotype can be used to diagnose acute promyelocytic leukemia",
      journal: "Int J Lab Hematol",
      year: 2019,
      doi: "10.1111/ijlh.12929",
    }),
    "21812014": article({
      pmid: "21812014",
      title: "Immunophenotype distinction between acute promyelocytic leukaemia and CD15- CD34- HLA-DR- acute myeloid leukaemia with nucleophosmin mutations",
      journal: "Hematol Oncol",
      year: 2012,
      doi: "10.1002/hon.1011",
    }),
    "19388928": article({
      pmid: "19388928",
      title: "Extended diagnostic criteria for plasmacytoid dendritic cell leukaemia",
      journal: "Br J Haematol",
      year: 2009,
      doi: "10.1111/j.1365-2141.2009.07679.x",
    }),
    "14976040": article({
      pmid: "14976040",
      title:
        "Loss of MHC class II gene and protein expression in diffuse large B-cell lymphoma is related to decreased tumor immunosurveillance and poor patient survival regardless of other prognostic factors: a follow-up study from the Leukemia and Lymphoma Molecular Profiling Project",
      journal: "Blood",
      year: 2004,
      doi: "10.1182/blood-2003-07-2365",
    }),
    "11071656": article({
      pmid: "11071656",
      title: "Extensive genetic alterations of the HLA region, including homozygous deletions of HLA class II genes in B-cell lymphomas arising in immune-privileged sites",
      journal: "Blood",
      year: 2000,
      doi: null,
    }),
    "28507804": article({
      pmid: "28507804",
      title: "HLA dependent immune escape mechanisms in B-cell lymphomas: Implications for immune checkpoint inhibitor therapy?",
      journal: "Oncoimmunology",
      year: 2017,
      doi: "10.1080/2162402X.2017.1295202",
    }),
    "16543468": article({
      pmid: "16543468",
      title:
        "Loss of major histocompatibility class II gene and protein expression in primary mediastinal large B-cell lymphoma is highly coordinated and related to poor patient survival",
      journal: "Blood",
      year: 2006,
      doi: "10.1182/blood-2005-11-4742",
    }),
    "21368758": article({
      pmid: "21368758",
      title: "MHC class II transactivator CIITA is a recurrent gene fusion partner in lymphoid cancers",
      journal: "Nature",
      year: 2011,
      doi: "10.1038/nature09754",
    }),
  },
};
