import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** BCL6 (/m/protein-bcl6): a drafted marker review, not yet reviewed. */
export const BCL6: Pilot = {
  slug: "protein-bcl6",
  gene: "BCL6",
  markdown: `## Overview
BCL6 is a zinc finger transcriptional repressor of the BTB/POZ family, encoded by *BCL6* on 3q27. It is required for the germinal centre reaction in B cells and for the differentiation of T follicular helper (TFH) cells. Staining is nuclear. In tissue sections it marks germinal centre B cells and their tumours (follicular lymphoma, Burkitt lymphoma, germinal centre type large B-cell lymphoma), the LP cells of nodular lymphocyte predominant Hodgkin lymphoma, primary cutaneous follicle centre lymphoma and TFH cells and their lymphomas. It is one of the three markers of the Hans algorithm. BCL6 protein reflects a germinal centre programme and does not indicate *BCL6* rearrangement. For the anti-apoptotic protein switched off in germinal centres see BCL2.

## Normal tissue
In lymph node and tonsil, BCL6 is restricted to germinal centre B cells and to 10% to 15% of the CD3-positive, CD4-positive T cells inside follicles; interfollicular cells are negative apart from rare CD4-positive T cells.{10208461} Mantle zone and marginal zone B cells, plasma cells and naive T cells are negative.

> Germinal centres of a reactive follicle are the internal positive control. The surrounding mantle zone is the internal negative control. Weak staining of germinal centres suggests under-retrieval or poor fixation and makes a negative tumour result unreliable.

## Diagnostic use
### Follicular lymphoma and reactive follicles
In reactive hyperplasia BCL6 was confined to follicle centre cells, whereas in follicular lymphoma it stained neoplastic B cells inside and between follicles in 34 of 36 cases. Mantle cell lymphoma and marginal zone lymphoma, nodal, splenic and extranodal, were negative in every case.{10843287} BCL6 is retained in many CD10-negative follicular lymphomas and is useful with BCL2 and CD10 when the phenotype is incomplete (see CD10). BCL6-positive B cells scattered between follicles favour follicular lymphoma over hyperplasia.

### Diffuse large B-cell lymphoma: cell of origin
- BCL6 was positive in 39 of 47 DLBCLs in one series{10843287} and in 82.8% of 442 in a trial cohort.{23335369} BCL6 is therefore positive in most DLBCLs and, unlike CD10, does not by itself indicate the germinal centre B-cell (GCB) type.
- In the Hans algorithm each of CD10, BCL6 and MUM1 (IRF4) is positive at 30% or more of tumour cells. BCL6 decides only CD10-negative cases: BCL6 positive and MUM1 negative is GCB; BCL6 negative, or BCL6 and MUM1 both positive, is non-GCB.{WHO-DLBCL} The original series and its survival data are on the CD10 page.{14504078}
- Concordance of the Hans algorithm with gene expression profiling is 72% to 86%, and gene expression profiling remains the reference method.{WHO-DLBCL}
- In the trial cohort, low BCL6 protein expression was associated with inferior survival together with high MYC and BCL2.{23335369}

### Burkitt lymphoma
All 20 Burkitt lymphomas in one series were CD10 and BCL6 positive.{10843287} BCL6 confirms the germinal centre phenotype but does not separate Burkitt lymphoma from GCB-type DLBCL or from lymphoma with *MYC* and *BCL2* rearrangements; BCL2, Ki-67 and FISH do that (see BCL2, Ki-67, MYC).

### Nodular lymphocyte predominant Hodgkin lymphoma
The LP cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022, ICC name not checked) are BCL6 positive and CD10 negative, as in 11 of 13 cases in one series.{10843287} In 23 cases, *BCL6* was rearranged in 48%, and LP cells expressed BCL6 consistently, with the most strongly stained cells in rearranged cases.{12393409} The rosetting T cells are TFH cells and are also BCL6 positive, so the large cells must be identified by size and nuclear form, or with CD20 and OCT2 (see OCT2, PD-1).

### T follicular helper cell lymphomas
BCL6 is one of the TFH markers used to classify nodal TFH cell lymphoma, angioimmunoblastic, follicular and NOS types (WHO 5th edition; follicular helper T-cell lymphoma in ICC 2022, see PD-1 for the naming). It is specific but insensitive. In 22 angioimmunoblastic and 29 PTCL NOS cases, positive percent agreement with the TFH phenotype was 29% for BCL6 against 97% for PD-1, while negative percent agreement was 100%.{31283630} In angioimmunoblastic T-cell lymphoma, some neoplastic cells were BCL6 positive and BCL6-positive T cells were increased between follicles.{10208461} Because normal intrafollicular T cells are BCL6 positive, a T-cell population should be confirmed with CD3 or CD4 on a serial or double-stained section.

### Primary cutaneous B-cell lymphomas
Primary cutaneous follicle centre lymphoma expressed BCL6 in all 24 cases, CD10 in 1 and BCL2 in 2. Primary cutaneous marginal zone lymphoma was BCL6 and CD10 negative and BCL2 positive in all 14 cases. Primary cutaneous diffuse large B-cell lymphoma, leg type, was BCL6 positive and CD10 negative in all 19 cases and usually strongly BCL2 positive.{14674895} CD10 is more often present in follicle centre lymphomas with a follicular pattern than in diffuse ones. MUM1 and FOXP1 separate leg-type lymphoma from diffuse follicle centre lymphoma.

### BCL6 rearrangement and protein expression
Rearrangement of *BCL6* at 3q27 is the most frequent translocation in DLBCL. *BCL6* was rearranged in 28.7% of 442 DLBCLs, while 82.8% expressed the protein.{23335369} In 133 cases, major breakpoint translocations occurred in 18.8%, more often in primary mediastinal (33%) and activated B-cell (24%) than in GCB tumours (10%), and they were not associated with different levels of BCL6 mRNA or protein.{17625604} Immunohistochemistry cannot screen for rearrangement; FISH is required. Lymphomas with *MYC* and *BCL6* rearrangements without *BCL2* rearrangement are classified by morphology in the WHO 5th edition, while ICC 2022 keeps a provisional category of high-grade B-cell lymphoma with *MYC* and *BCL6* rearrangements (ICC not checked; see MYC).

## Negative or weak staining
| Diagnosis | BCL6 | Other markers |
|---|---|---|
| **B-cell lymphomas** | | |
| Mantle cell lymphoma | Negative{10843287} | Cyclin D1, SOX11, CD5 |
| Marginal zone lymphoma, nodal, splenic and extranodal | Negative{10843287} | CD20; CD10 and cyclin D1 negative |
| Primary cutaneous marginal zone lymphoma | Negative in 14 of 14{14674895} | BCL2, plasma cells with light chain restriction |
| Chronic lymphocytic leukaemia / small lymphocytic lymphoma | Negative | CD5, CD23, LEF1 |
| Diffuse large B-cell lymphoma, subset | Negative in 8 of 47{10843287} | MUM1 (non-GCB) |
| **T-cell lymphomas** | | |
| PTCL NOS without TFH phenotype | Negative{31283630} | PD-1, ICOS, CXCL13 to exclude TFH |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Scoring is semiquantitative at a 30% threshold, and agreement is poor. When eight laboratories stained the same 36 DLBCLs, results for BCL6 and Ki-67 agreed poorly even after staining variation was removed, while CD10 and CD20 agreed well; harmonised methods and agreed scoring criteria improved concordance.{17327602} Cell-of-origin calls that turn on BCL6 near the threshold are unreliable.
- Hodgkin and Reed-Sternberg cells expressed BCL6 in about half of classic Hodgkin lymphomas in one series, so BCL6 alone does not separate classic Hodgkin lymphoma from nodular lymphocyte predominant Hodgkin lymphoma.{10843287} CD30, CD15, OCT2 and BOB1 are more useful.
- BCL6-positive TFH cells are normal inside follicles and around LP cells. A positive T-cell population supports a TFH lymphoma only with other TFH markers and the right morphology.
- BCL6 protein does not indicate *BCL6* rearrangement, and a negative stain does not exclude it.{17625604}
- BCL6 is a germinal centre marker, not a B-cell marker. Confirm lineage with CD20, PAX5 or CD3.

## Synonyms
[[x-names]]
`,
  sources: {
    "10208461": article({
      pmid: "10208461",
      title:
        "Bcl-6 expression in reactive follicular hyperplasia, follicular lymphoma, and angioimmunoblastic T-cell lymphoma with hyperplastic germinal centers: heterogeneity of intrafollicular T-cells and their altered distribution in the pathogenesis of angioimmunoblastic T-cell lymphoma",
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90115-6",
    }),
    "10843287": article({
      pmid: "10843287",
      title: "CD10 and BCL-6 expression in paraffin sections of normal lymphoid tissue and B-cell lymphomas",
      journal: "Am J Surg Pathol",
      year: 2000,
      doi: "10.1097/00000478-200006000-00010",
    }),
    "23335369": article({
      pmid: "23335369",
      title: "MYC status in concert with BCL2 and BCL6 expression predicts outcome in diffuse large B-cell lymphoma",
      journal: "Blood",
      year: 2013,
      doi: "10.1182/blood-2012-06-435842",
    }),
    "WHO-DLBCL": whoChapter(
      "WHO-DLBCL",
      "Diffuse large B-cell lymphoma NOS",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/157"
    ),
    "14504078": article({
      pmid: "14504078",
      title: "Confirmation of the molecular classification of diffuse large B-cell lymphoma by immunohistochemistry using a tissue microarray",
      journal: "Blood",
      year: 2004,
      doi: "10.1182/blood-2003-05-1545",
    }),
    "12393409": article({
      pmid: "12393409",
      title: "Frequent occurrence of BCL6 rearrangements in nodular lymphocyte predominance Hodgkin lymphoma but not in classical Hodgkin lymphoma",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2002-05-1592",
    }),
    "31283630": article({
      pmid: "31283630",
      title: "Application of a 5 Marker Panel to the Routine Diagnosis of Peripheral T-Cell Lymphoma With T-Follicular Helper Phenotype",
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001315",
    }),
    "14674895": article({
      pmid: "14674895",
      title:
        "Bcl-2, Bcl-6 and CD10 expression in cutaneous B-cell lymphoma: further support for a follicle centre cell origin and differential diagnostic significance",
      journal: "Br J Dermatol",
      year: 2003,
      doi: "10.1111/j.1365-2133.2003.05649.x",
    }),
    "17625604": article({
      pmid: "17625604",
      title: "Distinctive patterns of BCL6 molecular alterations and their functional consequences in different subgroups of diffuse large B-cell lymphoma",
      journal: "Leukemia",
      year: 2007,
      doi: "10.1038/sj.leu.2404856",
    }),
    "17327602": article({
      pmid: "17327602",
      title:
        "Immunohistochemical prognostic markers in diffuse large B-cell lymphoma: validation of tissue microarray as a prerequisite for broad clinical applications, a study from the Lunenburg Lymphoma Biomarker Consortium",
      journal: "J Clin Oncol",
      year: 2007,
      doi: "10.1200/JCO.2006.09.4490",
    }),
  },
};
