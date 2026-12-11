import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** CD65 (/m/cd65): a drafted marker review, not yet reviewed. */
export const CD65: Pilot = {
  slug: "cd65",
  markdown: `## Overview
CD65 is a carbohydrate antigen, not a protein. It is a fucoganglioside: a ceramide-linked poly-N-acetyllactosamine chain that carries fucose on an internal N-acetylglucosamine. The sialylated form, designated CD65s, is the epitope of the VIM-2 antibody; other antibodies recognise the non-sialylated form. Several glycosyltransferases build the structure, so no single gene is given for it. On AML blasts CD65 acts as a minor E-selectin ligand.{11532516} In haematopathology CD65 is a flow cytometry marker of granulocytic and monocytic differentiation. Its current uses are in acute myeloid leukaemia (AML) panels, in the definition of early T-precursor lymphoblastic leukaemia/lymphoma, and in recognising the CD10-negative, CD15-positive, CD65s-positive phenotype of B-lymphoblastic leukaemia with *KMT2A* rearrangement. It was formerly scored as a myeloid antigen for biphenotypic acute leukaemia. It is read with CD15, CD13, CD33, CD117, CD34 and MPO (see CD15, CD13, CD33, CD117, CD34 and MPO).

## Normal tissue
CD65s appears on myeloid progenitors as CD34 disappears, which suggests that it marks the point where normal myeloid maturation begins.{12886241} Myeloblasts are negative or dim. Promyelocytes, myelocytes, metamyelocytes and neutrophils are positive, and monocytes are also positive. Lymphocytes, plasma cells, erythroid precursors and megakaryocytes are negative. On tissue sections, CD65 antibodies stained granulocytes and appeared more restricted to myeloid cells than earlier myeloid antigens such as CD13, which also stained skin, bile canaliculi, kidney and pancreas.{7683483}

> In a marrow sample, maturing neutrophils are the internal positive population and lymphocytes are the internal negative population. Gate on blasts before reading CD65, because the maturing granulocytes in the background are strongly positive.

## Diagnostic use
### Lineage assignment: EGIL scoring and the current classifications
- The European Group for the Immunological Characterization of Leukemias (EGIL) proposed a point-based scoring system in 1995 to define biphenotypic acute leukaemia.{7564526} In that system CD65 (then CDw65) gave 1 point toward myeloid lineage, as did CD13, CD33 and CD117, while MPO gave 2 points; more than 2 points in each of two lineages defined a biphenotypic leukaemia.
- The WHO 5th edition does not score antigens. Myeloid lineage in mixed-phenotype acute leukaemia rests on MPO, or on monocytic differentiation shown by more than one of CD11c, CD14, CD36, CD64 and lysozyme, or diffuse nonspecific esterase. CD65 is not among these markers.{WHO-MPAL} The ICC 2022 also relies on MPO or monocytic differentiation (not checked against the ICC text).
- The move from antigen counts to a few lineage-defining markers has reduced the reported frequency of mixed-lineage leukaemia.{39644014} Many cases scored as biphenotypic under EGIL because of CD13, CD33 or CD65 on lymphoblasts are now classified as B- or T-lymphoblastic leukaemia with aberrant myeloid antigens.

### Acute myeloid leukaemia
- In 711 adults in ECOG trials, 198 AMLs (28%) had low CD65s. These cases were more often FAB M0 or M1, more often expressed CD34, CD117 and TdT, had fewer MPO-positive blasts, and rarely expressed CD15 or CD11b. The proportion of CD65s-low cases rose from 20% under age 50 to 67% over age 80. Overall remission and survival did not differ, although in patients over 55 the remission rate was 33% against 44% (P = 0.055).{12886241}
- Acute promyelocytic leukaemia (WHO 5th edition: APL with *PML*::*RARA* fusion; ICC 2022: APL with t(15;17)(q24.1;q21.2)/*PML*::*RARA*) is often negative for CD15, CD65, CD66b and CD66c despite its granular cytoplasm.{WHO-APL} CD65 therefore adds little to the APL screen, which relies on HLA-DR, CD34, CD11b and CD11c (see HLA-DR and CD11b).
- In 30 AMLs, the 4 patients with extravascular infiltration had higher CD65 expression and density, and CD65 was the only independent risk factor for infiltration on multivariate analysis.{11532516} The series is small and this use has not entered practice.

### B-lymphoblastic leukaemia with *KMT2A* rearrangement
- The WHO 5th edition lists a frequent phenotype in B-lymphoblastic leukaemia/lymphoma with *KMT2A* rearrangement (B-ALL with t(v;11q23.3)/*KMT2A* rearranged in the ICC 2022, not checked against the ICC text): CD10 and CD24 negative, with expression of CD15, CD65s and NG2.{WHO-KMT2A}
- In 313 adults with ALL, NG2 was found in 57% of pro-B ALL and was associated with a CD10-negative, CD24-negative, CD65s-positive, CD15-positive phenotype. Among patients whose blasts were CD65s positive, CD15 positive or both, NG2 predicted *KMT2A* (*MLL*) rearrangement with 100% accuracy.{12886247}
- In 77 infants with ALL, *KMT2A* rearrangement was present in 61% of informative cases and in more than 90% of pro-B ALL. NG2 (antibody 7.1) detected 84% of rearranged cases, and adding CD65s and CD15 raised flow cytometric detection to 95%.{12200682}
- CD65s on B lymphoblasts does not indicate myeloid lineage. It is a pointer to genetic testing for *KMT2A*, which defines the type.

### Early T-precursor lymphoblastic leukaemia/lymphoma
CD65 is one of the myeloid markers (with CD11b, CD13, CD33 and CD117) of which at least one, or a stem cell marker (CD34 or HLA-DR), must be present on at least 25% of blasts. MPO must be below 3%.{WHO-ETP} The ICC 2022 name and criteria were not checked against the ICC text. Further details are given under CD13.

## Negative or weak staining
| Diagnosis | CD65 | Other markers |
|---|---|---|
| **Myeloid** | | |
| APL with *PML*::*RARA* | Often negative{WHO-APL} | CD13, CD33, CD117; HLA-DR and CD34 negative |
| AML with minimal differentiation | Often low (CD65s low in most FAB M0 and M1){12886241} | CD34, CD117, CD13, CD33 |
| **Lymphoid** | | |
| B-lymphoblastic leukaemia without *KMT2A* rearrangement | Usually negative | CD19, CD10, CD79a, TdT |
| T-lymphoblastic leukaemia, non-ETP | Usually negative | cCD3, CD7, CD1a, TdT |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD65 on blasts does not establish myeloid lineage. EGIL points no longer apply, and the WHO 5th edition requires MPO or monocytic differentiation for mixed-phenotype acute leukaemia.{WHO-MPAL}
- An AML can be CD65 negative, particularly an immature AML in an older adult.{12886241} Use CD13, CD33, CD117 and MPO.
- CD65s with CD15 on CD10-negative B lymphoblasts suggests *KMT2A* rearrangement, but its absence does not exclude it.{12200682}{12886247} Genetic testing is required.
- Reagents differ. Antibodies against the sialylated (CD65s) and non-sialylated forms are not interchangeable, so record which reagent was used and validate cut-offs locally.
- Maturing granulocytes are strongly positive and can contaminate a loose blast gate, especially in a hypercellular or regenerating marrow.

## Synonyms
[[x-names]]
`,
  sources: {
    "12886241": article({
      pmid: "12886241",
      title: "Low expression of the myeloid differentiation antigen CD65s, a feature of poorly differentiated AML in older adults: study of 711 patients enrolled in ECOG trials",
      journal: "Leukemia",
      year: 2003,
      doi: "10.1038/sj.leu.2402999",
    }),
    "7683483": article({
      pmid: "7683483",
      title: "Immunohistological patterns of myeloid antigens: tissue distribution of CD13, CD14, CD16, CD31, CD36, CD65, CD66 and CD67",
      journal: "Br J Haematol",
      year: 1993,
      doi: "10.1111/j.1365-2141.1993.tb04659.x",
    }),
    "7564526": article({
      pmid: "7564526",
      title: "Proposals for the immunological classification of acute leukemias. European Group for the Immunological Characterization of Leukemias (EGIL)",
      journal: "Leukemia",
      year: 1995,
      doi: null,
    }),
    "WHO-MPAL": whoChapter(
      "WHO-MPAL",
      "Acute leukaemias of mixed or ambiguous lineage: Introduction",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/77"
    ),
    "39644014": article({
      pmid: "39644014",
      title: "How to think about acute leukemia of ambiguous lineage",
      journal: "Hematology Am Soc Hematol Educ Program",
      year: 2024,
      doi: "10.1182/hematology.2024000554",
    }),
    "WHO-APL": whoChapter(
      "WHO-APL",
      "Acute promyelocytic leukaemia with PML::RARA fusion",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/38"
    ),
    "11532516": article({
      pmid: "11532516",
      title: "A minor E-selectin ligand, CD65, is critical for extravascular infiltration of acute myeloid leukemia cells",
      journal: "Leuk Res",
      year: 2001,
      doi: "10.1016/s0145-2126(01)00036-4",
    }),
    "WHO-KMT2A": whoChapter(
      "WHO-KMT2A",
      "B-lymphoblastic leukaemia/lymphoma with KMT2A rearrangement",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/289"
    ),
    "12886247": article({
      pmid: "12886247",
      title:
        "Expression of the human homologue of rat NG2 in adult acute lymphoblastic leukemia: close association with MLL rearrangement and a CD10(-)/CD24(-)/CD65s(+)/CD15(+) B-cell phenotype",
      journal: "Leukemia",
      year: 2003,
      doi: "10.1038/sj.leu.2402989",
    }),
    "12200682": article({
      pmid: "12200682",
      title: "Infant acute lymphoblastic leukemia: combined cytogenetic, immunophenotypical and molecular analysis of 77 cases",
      journal: "Leukemia",
      year: 2002,
      doi: "10.1038/sj.leu.2402595",
    }),
    "WHO-ETP": whoChapter(
      "WHO-ETP",
      "Early T-precursor lymphoblastic leukaemia/lymphoma",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/205"
    ),
  },
};
