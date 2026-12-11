import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** CD33 (/m/protein-cd33): a drafted marker review, not yet reviewed. */
export const CD33: Pilot = {
  slug: "protein-cd33",
  gene: "CD33",
  markdown: `## Overview
CD33 is sialic acid-binding immunoglobulin-like lectin 3 (Siglec-3), a transmembrane glycoprotein encoded by *CD33* on 19q13.41. Its extracellular part has an N-terminal IgV domain that binds sialic acid and a second IgC2 domain, and its cytoplasmic tail carries immunoreceptor tyrosine-based inhibitory motifs. In haematopathology CD33 is a myeloid-associated antigen read by flow cytometry together with CD13, CD117, CD34, HLA-DR and MPO (see CD13, CD117, CD34, HLA-DR and MPO). It is also the target of the antibody-drug conjugate gemtuzumab ozogamicin. A paraffin-reactive antibody allows staining of trephines and extramedullary tumours. Like CD13, CD33 supports myeloid differentiation but does not by itself assign lineage. CD14 is the companion page for monocytic maturation (see CD14).

## Normal tissue
On flow cytometry CD33 appears on committed myeloid progenitors and persists through granulocytic and monocytic maturation. Monocytes are the brightest population. Promyelocytes are bright, expression falls as granulocytes mature, and segmented neutrophils are dim. Mast cells are positive. The most primitive CD34-positive stem cells, lymphocytes, plasma cells and late erythroid precursors are negative. On paraffin sections, a monoclonal CD33 antibody stained granulocytic and monocytic cells across a multi-tissue microarray and showed no unexpected staining in a wide range of haematolymphoid and non-haematolymphoid lesions.{18208813}

> In blood and marrow, monocytes are the bright positive reference and lymphocytes the negative population. In tissue, intravascular neutrophils and monocytes, or residual marrow myeloid cells, serve as the internal positive control.

## Diagnostic use
### Acute myeloid leukaemia and lineage assignment
- Most acute myeloid leukaemias (AMLs) express CD33, usually with CD13. Monocytic leukaemias tend to be bright, and erythroid and megakaryoblastic leukaemias are often weak or negative.
- CD33 does not establish myeloid lineage when lineage is ambiguous. In the WHO 5th edition, myeloid lineage for mixed-phenotype acute leukaemia rests on MPO, or on monocytic differentiation shown by more than one monocytic antigen (CD11c, CD14, CD36, CD64 or lysozyme) or diffuse nonspecific esterase. Bright CD13 or CD33 on a distinct blast subset only strengthens a dim, variable MPO.{WHO-MPAL} The ICC 2022 likewise relies on MPO or monocytic differentiation (see MPO).
- Early T-precursor lymphoblastic leukaemia/lymphoma expresses one or more myeloid or stem cell markers, CD33 among them, with MPO in fewer than 3% of blasts (see CD13).

### Acute promyelocytic leukaemia
- The abnormal promyelocytes of acute promyelocytic leukaemia (APL) with *PML*::*RARA* are typically CD33 positive and CD13 positive with high side scatter, and lack HLA-DR and CD34. In 50 cases confirmed by RT-PCR, HLA-DR was absent in all, CD13 showed heterogeneous intensity, and CD33 was homogeneous in 76% of 34 hypergranular cases and in all 16 microgranular cases. Two cases with *ZBTB16*::*RARA* had the same profile.{15114596}
- In 149 APLs, every case had a CD11b-negative myeloid population and no CD11c expression on any myeloid population, and 96.6% lacked HLA-DR. Against 107 other AMLs, 51 of them HLA-DR negative, this profile had a specificity and positive predictive value of 98%.{21173127}
- The microgranular variant more often expresses CD34 and CD2. AML with *NPM1* mutation can share the CD34-negative, HLA-DR-negative pattern, and differences in CD2, CD13 and CD33 expression help separate the two before genetic results are available.

### Myeloid sarcoma and paraffin CD33
- On paraffin sections, CD33 immunohistochemistry agreed with flow cytometry in acute leukaemias and was useful in the work-up of myeloid sarcoma.{18208813}
- In 57 cutaneous myeloid sarcomas, lysozyme was positive in 91%, CD33 in 60%, MPO in 54%, CD34 in 39% and CD117 in 36%. A panel of lysozyme, CD117 and CD33 identified every case.{22050091}
- CD33 helps in myeloid sarcomas that lack MPO, CD34 and CD117, which are often monoblastic (see lysozyme). It is read with CD43, CD68 and CD163 (see CD43, CD68 and CD163).

### Gemtuzumab ozogamicin and the CD33 splice polymorphism
- Gemtuzumab ozogamicin is an anti-CD33 antibody linked to calicheamicin. In an individual patient data meta-analysis of 5 randomised trials with 3325 adults, adding it to induction did not raise the complete remission rate but lowered relapse (odds ratio 0.81) and improved overall survival at 5 years. The absolute survival gain at 6 years was 20.7% in favourable cytogenetic risk and 5.7% in intermediate risk, with no benefit in adverse risk. Doses of 3 mg/m2 caused fewer early deaths than 6 mg/m2 with equal efficacy.{25008258}
- The single nucleotide polymorphism rs12459419 (C>T) in a splice enhancer increases a CD33 isoform lacking exon 2, which removes the IgV domain that carries both the gemtuzumab binding site and the epitope of diagnostic antibodies. In 816 children in the AAML0531 trial, the genotype was CC in 51%, CT in 39% and TT in 10%, and the T allele was associated with lower leukaemic surface CD33 intensity. Gemtuzumab lowered relapse in CC patients (26% against 49%) but not in CT or TT patients (39% against 40%).{28644774}

### Aberrant CD33 on lymphoid neoplasms
- B-lymphoblastic leukaemia/lymphoma (WHO 5th edition) can express CD13, CD33 and CD66c, particularly with *BCR*::*ABL1*, without implying myeloid lineage. In 80 adults with B-lineage ALL, myeloid antigens were found in 52.5% (CD13 36.3%, CD33 28.8%) and had no effect on complete remission or 3-year overall survival.{23790175}
- ALK-positive anaplastic large cell lymphoma (WHO 5th edition name; ICC 2022 name not checked against the ICC text) expressed CD13, CD33 or both by flow cytometry in all 9 cases tested, compared with 1 of 11 ALK-negative cases.{18794057} This can be mistaken for myeloid sarcoma when CD30 and ALK are not tested (see CD30 and ALK).

### Mast cells
Mast cells express CD33. In a patient with aggressive systemic mastocytosis followed by flow cytometry, marrow mast cells strongly expressed CD33 together with CD117, CD11c and CD13, and circulating mast cells expressed less CD33.{9149916} CD33 does not separate neoplastic from reactive mast cells; CD25, CD2 and CD30 do (see CD117 and CD25). Mast cells in a marrow or tissue section can account for scattered CD33-positive cells.

## Negative or weak staining
| Diagnosis | CD33 | Other markers |
|---|---|---|
| **Myeloid neoplasms** | | |
| Cutaneous myeloid sarcoma | Negative in 40%{22050091} | Lysozyme, CD117, MPO, CD43 |
| AML in carriers of the rs12459419 T allele | Lower surface intensity{28644774} | CD13, CD117, MPO |
| Acute erythroid leukaemia, acute megakaryoblastic leukaemia | Often weak or negative | CD71, E-cadherin; CD41, CD61 |
| **Lymphoid neoplasms** | | |
| Adult B-lineage ALL | Positive in 28.8%{23790175} | CD19, CD79a, CD10, TdT |
| ALK-negative anaplastic large cell lymphoma | CD13 or CD33 in 1 of 11{18794057} | CD30, T-cell antigens |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD33 on blasts is not proof of myeloid lineage. Lymphoblastic leukaemias express it,{23790175} and for mixed-phenotype acute leukaemia it only supports a dim MPO.{WHO-MPAL}
- A CD33-positive, CD30-positive large cell tumour in a lymph node can be ALK-positive anaplastic large cell lymphoma rather than myeloid sarcoma.{18794057}
- Weak or absent CD33 by flow cytometry does not exclude AML. Splice variants that lack the IgV domain lower the signal of antibodies directed at that domain.{28644774} Check CD13, CD117 and MPO.
- A negative paraffin CD33 does not exclude myeloid sarcoma; 40% of cutaneous cases were negative.{22050091} Use it in a panel with lysozyme, MPO, CD117 and CD43.
- Background neutrophils, monocytes and mast cells are CD33 positive. Score only the atypical cells.
- A CD33-positive, CD34-negative, HLA-DR-negative myeloid population suggests APL, but some AMLs with *NPM1* mutation and regenerating promyelocytes look similar. Adding CD11b and CD11c separated APL from 51 HLA-DR-negative AMLs in one series.{21173127} Correlate with morphology, coagulation studies and *PML*::*RARA* testing.

## Synonyms
[[x-names]]
`,
  sources: {
    "WHO-MPAL": whoChapter(
      "WHO-MPAL",
      "Acute leukaemias of mixed or ambiguous lineage: Introduction",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/77"
    ),
    "15114596": article({
      pmid: "15114596",
      title:
        "Microgranular and t(11;17)/PLZF-RARalpha variants of acute promyelocytic leukemia also present the flow cytometric pattern of CD13, CD34, and CD15 expression characteristic of PML-RARalpha gene rearrangement",
      journal: "Am J Hematol",
      year: 2004,
      doi: "10.1002/ajh.20055",
    }),
    "21173127": article({
      pmid: "21173127",
      title: "Flow cytometry rapidly identifies all acute promyelocytic leukemias with high specificity independent of underlying cytogenetic abnormalities",
      journal: "Am J Clin Pathol",
      year: 2011,
      doi: "10.1309/AJCPW9TSLQNCZAVT",
    }),
    "18208813": article({
      pmid: "18208813",
      title:
        "CD33 detection by immunohistochemistry in paraffin-embedded tissues: a new antibody shows excellent specificity and sensitivity for cells of myelomonocytic lineage",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/E36008Y2H08Q1AYY",
    }),
    "22050091": article({
      pmid: "22050091",
      title: "Use of classic and novel immunohistochemical markers in the diagnosis of cutaneous myeloid sarcoma",
      journal: "J Cutan Pathol",
      year: 2011,
      doi: "10.1111/j.1600-0560.2011.01809.x",
    }),
    "25008258": article({
      pmid: "25008258",
      title:
        "Addition of gemtuzumab ozogamicin to induction chemotherapy in adult patients with acute myeloid leukaemia: a meta-analysis of individual patient data from randomised controlled trials",
      journal: "Lancet Oncol",
      year: 2014,
      doi: "10.1016/S1470-2045(14)70281-5",
    }),
    "28644774": article({
      pmid: "28644774",
      title:
        "CD33 Splicing Polymorphism Determines Gemtuzumab Ozogamicin Response in De Novo Acute Myeloid Leukemia: Report From Randomized Phase III Children's Oncology Group Trial AAML0531",
      journal: "J Clin Oncol",
      year: 2017,
      doi: "10.1200/JCO.2016.71.2513",
    }),
    "23790175": article({
      pmid: "23790175",
      title: "Clinical importance of myeloid antigen expression in Moroccan patients with adult B-lineage acute lymphoblastic leukemia",
      journal: "Neoplasma",
      year: 2013,
      doi: "10.4149/neo_2013_072",
    }),
    "18794057": article({
      pmid: "18794057",
      title: "The expression of myeloid antigens CD13 and/or CD33 is a marker of ALK+ anaplastic large cell lymphomas",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/PLN1NA4QB2PC1CMQ",
    }),
    "9149916": article({
      pmid: "9149916",
      title: "Sequential immunophenotypic analysis of mast cells in a case of systemic mast cell disease evolving to a mast cell leukemia",
      journal: "Cytometry",
      year: 1997,
      doi: "10.1002/(sici)1097-0320(19970415)30:2<98::aid-cyto4>3.0.co;2-9",
    }),
  },
};
