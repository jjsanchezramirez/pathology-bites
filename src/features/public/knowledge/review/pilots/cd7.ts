import type { Pilot } from "./types";
import { article } from "./sources";

/** CD7 (/m/protein-cd7): a drafted marker review, not yet reviewed. */
export const CD7: Pilot = {
  slug: "protein-cd7",
  gene: "CD7",
  markdown: `## Overview
CD7 is a 40 kDa transmembrane glycoprotein of the immunoglobulin superfamily, encoded by *CD7* on 17q25. It is the earliest of the pan-T-cell antigens to appear in T-cell development, present on a subset of CD34-positive progenitors and on prothymocytes before CD2, CD5 and CD1a appear, and it persists on most mature T cells and NK cells. Its diagnostic value comes from loss rather than presence: mature T-cell neoplasms often lose CD7, while precursor T-cell neoplasms keep it at high intensity. It is read with CD3, CD2, CD5, CD4 and CD8 (see CD3, CD4 and CD8). CD7 is not lineage specific, since a subset of acute myeloid leukaemias express it. It is measured most reliably by flow cytometry; paraffin antibodies exist but give weaker staining.

## Normal tissue
Membranous staining of most T cells in the paracortex, interfollicular zones and mucosa, of NK cells, and of cortical and medullary thymocytes. A small fraction of normal CD4-positive memory T cells lack CD7, and this fraction grows with age and in chronic inflammation. B cells, plasma cells, granulocytes, histiocytes and non-haematopoietic tissues are negative.

> Background T cells are the internal positive control. Judge CD7 loss by comparing the atypical cells with reactive T cells in the same section or, by flow cytometry, with residual normal T cells in the same tube.

## Diagnostic use
### Mycosis fungoides
- Absent or reduced CD7 on epidermotropic T cells supports mycosis fungoides. In a study of 22 mycosis fungoides cases and 61 controls stained with a paraffin-reactive antibody, mean CD7-positive lymphocytes were 5% of the infiltrate in patch stage and 15% in plaque and tumour stage, against 35% in benign inflammatory dermatoses. Fewer than 10% CD7-positive lymphocytes had a sensitivity of 80% and a specificity of 93% for patch-stage mycosis fungoides.{11803274}
- Specificity is limited. In the same study spongiotic dermatitis gave false-positive results, and CD7 counts fell from acute to chronic spongiotic dermatitis (50%, 35% and 30%), reflecting expansion of reactive CD4-positive, CD7-negative T cells.{11803274}
- CD7 loss is a supporting criterion only. It is read with epidermotropism, cytological atypia, CD4:CD8 balance and TCR clonality.

### Sézary syndrome
- In an EORTC study of erythrodermic skin, loss of CD7 (fewer than 50% of T cells positive) was found in 33 of 51 Sézary syndrome biopsies (65%) and in 2 of 35 erythrodermic inflammatory dermatoses (6%). CD7 loss was one of the strongest independent indicators of Sézary syndrome in multivariate analysis.{25864856}
- In blood, expanded CD4-positive populations lacking CD7 or CD26 are used in diagnosis and staging, and flow cytometry is the standard method. Reactive CD4-positive, CD7-negative cells also increase in inflammatory erythroderma, so the size of the population and clonality matter.

### Peripheral T-cell lymphomas
In 148 PTCL, NOS and 45 angioimmunoblastic cases studied on tissue microarrays, an aberrant phenotype with frequent loss of CD5, CD7 or both was typical of both groups.{16636342} Nodal TFH cell lymphomas (WHO 5th edition; follicular helper T-cell lymphomas in ICC 2022, not checked against the ICC text) often keep CD2, CD3 and CD5 with variable loss of CD7. Loss of CD7 alone is weak evidence of neoplasia because reactive T cells can down-regulate it; loss of two or more pan-T-cell antigens, or loss of CD3, CD2 or CD5, is more convincing.

### Adult T-cell leukaemia/lymphoma
CD7 is often lost in the CD4-positive, CD25-positive tumour cells (see CD4 and CD25). In HTLV-1 carriers and patients, infected cells were concentrated in CADM1-positive populations that were CD7 dim or CD7 negative. Progression from carrier to indolent and then aggressive disease was accompanied by a shift from the CD7-dim to the CD7-negative population.{24727323} The name is the same in WHO 5th edition and ICC 2022.

### T-prolymphocytic leukaemia
In 78 cases the cells were TdT negative and positive for CD2, CD3, CD5 and CD7.{1742486} CD7 is usually strong in T-PLL, in contrast to its frequent loss in Sézary syndrome and ATLL, the two other CD4-positive mature T-cell leukaemias in the differential. TCL1 and *TCL1A* or *MTCP1* rearrangement confirm the diagnosis.

### T-lymphoblastic leukaemia/lymphoma and early T-precursor ALL
- CD7 is expressed in nearly every T-lymphoblastic leukaemia/lymphoma, usually brighter than on mature T cells. Bright CD7 with TdT, CD1a, CD34 or CD99 favours T-ALL over a mature T-cell neoplasm. Cytoplasmic CD3, not CD7, assigns T lineage (see CD3 and TdT).
- Early T-precursor ALL was defined in 239 T-ALLs as a group of 30 cases (12.6%) with a CD1a-negative, CD8-negative, CD5-weak phenotype and stem cell or myeloid markers, and it carried a high risk of remission failure or relapse with the treatment used at the time.{19147408} The blasts are CD7 positive. WHO 5th edition treats ETP-ALL as a type of T-ALL, and ICC 2022 as a separate entity.
- Blasts with CD7, CD34 and myeloid antigens but without cytoplasmic CD3 are not ETP-ALL; depending on the other markers they are AML with minimal differentiation or acute undifferentiated leukaemia.

### Acute myeloid leukaemia
Aberrant CD7 is found on myeloblasts in a subset of AML. Of 207 consecutive de novo AMLs studied by flow cytometry, 53 were CD7 positive, across FAB types M0 to M5; all were negative for surface CD3 and the TCR. CD7 was associated with CD34, a white cell count above 100 x 10^9/L, a lower complete remission rate (32% against 74%) and shorter survival.{7539657} CD7 on myeloid blasts is used to follow measurable residual disease and does not indicate T-lineage differentiation.

### CD7 as a therapeutic target
Because nearly all T-ALLs express CD7, it is a target for chimeric antigen receptor T cells. In a phase I trial of donor-derived anti-CD7 CAR T cells in 20 patients with relapsed or refractory T-ALL, 18 (90%) achieved complete remission. The patients' CD7-positive normal T cells were depleted, while CD7-negative T cells expanded.{34324392} After such therapy, normal T cells and residual blasts may be CD7 negative, so post-treatment marrow needs other T-cell markers for assessment.

## Negative or weak staining
| Diagnosis | CD7 | Other markers |
|---|---|---|
| **Mature T-cell neoplasms** | | |
| Mycosis fungoides, patch stage | Mean 5% of lymphocytes{11803274} | CD4, CD3; CD8 low |
| Sézary syndrome (skin) | Less than 50% in 65% of 51{25864856} | CD4, PD-1, Ki-67 |
| PTCL, NOS and angioimmunoblastic type | Frequently lost{16636342} | CD3, CD5 (often lost) |
| Adult T-cell leukaemia/lymphoma | Dim or negative, lower with progression{24727323} | CD4, CD25, CCR4, CADM1 |
| **Reactive** | | |
| Chronic spongiotic dermatitis | Mean 30% of lymphocytes{11803274} | Polyclonal TCR |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD7 loss is not specific for lymphoma. Normal skin-homing and memory CD4-positive T cells include a CD7-negative subset that expands in chronic dermatitis and erythroderma.{11803274}{25864856}
- Weak paraffin staining can be mistaken for loss. Score CD7 against the reactive T cells in the same section, and confirm doubtful loss by flow cytometry.
- CD7 does not assign T lineage. AML, especially immature cases with CD34, can be CD7 positive.{7539657} Use cytoplasmic CD3 for T lineage and myeloperoxidase or monocytic markers for myeloid lineage.
- NK cells and NK-cell neoplasms are CD7 positive. Retained CD7 does not exclude an NK-cell or NK-like T-cell lymphoma; see CD56 and CD3.
- After anti-CD7 therapy, a CD7-negative T-cell population may be therapeutic selection, not disease.{34324392}

## Synonyms
[[x-names]]
`,
  sources: {
    "11803274": article({
      pmid: "11803274",
      title: "Low CD7 expression in benign and malignant cutaneous lymphocytic infiltrates: experience with an antibody reactive with paraffin-embedded tissue",
      journal: "Am J Dermatopathol",
      year: 2002,
      doi: "10.1097/00000372-200202000-00002",
    }),
    "25864856": article({
      pmid: "25864856",
      title:
        "Histopathological and immunophenotypical criteria for the diagnosis of Sézary syndrome in differentiation from other erythrodermic skin diseases: a European Organisation for Research and Treatment of Cancer (EORTC) Cutaneous Lymphoma Task Force Study of 97 cases",
      journal: "Br J Dermatol",
      year: 2015,
      doi: "10.1111/bjd.13832",
    }),
    "16636342": article({
      pmid: "16636342",
      title: "Marker expression in peripheral T-cell lymphoma: a proposed clinical-pathologic prognostic score",
      journal: "J Clin Oncol",
      year: 2006,
      doi: "10.1200/JCO.2005.03.6327",
    }),
    "24727323": article({
      pmid: "24727323",
      title:
        "CADM1 expression and stepwise downregulation of CD7 are closely associated with clonal expansion of HTLV-I-infected cells in adult T-cell leukemia/lymphoma",
      journal: "Clin Cancer Res",
      year: 2014,
      doi: "10.1158/1078-0432.CCR-13-3169",
    }),
    "1742486": article({
      pmid: "1742486",
      title: "Clinical and laboratory features of 78 cases of T-prolymphocytic leukemia",
      journal: "Blood",
      year: 1991,
      doi: null,
    }),
    "19147408": article({
      pmid: "19147408",
      title: "Early T-cell precursor leukaemia: a subtype of very high-risk acute lymphoblastic leukaemia",
      journal: "Lancet Oncol",
      year: 2009,
      doi: "10.1016/S1470-2045(08)70314-0",
    }),
    "7539657": article({
      pmid: "7539657",
      title: "CD7 expression in acute myeloid leukemia",
      journal: "Leuk Lymphoma",
      year: 1995,
      doi: "10.3109/10428199509051710",
    }),
    "34324392": article({
      pmid: "34324392",
      title: "Donor-Derived CD7 Chimeric Antigen Receptor T Cells for T-Cell Acute Lymphoblastic Leukemia: First-in-Human, Phase I Trial",
      journal: "J Clin Oncol",
      year: 2021,
      doi: "10.1200/JCO.21.00389",
    }),
  },
};
