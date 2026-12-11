import type { Pilot } from "./types";
import { article } from "./sources";

/** CD20 (/m/cd20): a drafted marker review, not yet reviewed. */
export const CD20: Pilot = {
  slug: "cd20",
  gene: "MS4A1",
  markdown: `## Overview
CD20 is a transmembrane protein of B cells encoded by *MS4A1* on 11q12. It is acquired after CD19 and CD79a during B-cell maturation, retained by mature B cells and lost with plasma cell differentiation.{34384709} It is the standard first-line B-cell marker and the target of rituximab and other anti-CD20 antibodies.

## Normal tissue
Membranous staining of B cells in the follicle mantle and germinal centre, the marginal zone, scattered interfollicular B cells and thymic medullary B cells.{1384372} Plasma cells, T cells, histiocytes and non-lymphoid cells are negative.

> Reactive B cells serve as an internal positive control. In T-cell lymphoma and classic Hodgkin lymphoma they are part of the background, not the tumour.

## Diagnostic use
### B-cell lineage
- Diffuse strong staining in a large-cell lymphoma, together with PAX5 and CD79a, supports B-cell lineage.
- Add PAX5 or CD79a, since several B-cell neoplasms are CD20 negative or weak (see below).
- CD20 does not distinguish reactive from neoplastic B cells. Clonality requires light chain restriction or IG gene rearrangement studies.

### After anti-CD20 therapy
CD20 may be lost after rituximab-containing therapy. In one series, 5 of 19 rebiopsied relapses were CD20 negative, and all 5 patients died within a year.{19246561} Report CD20 status on relapse biopsies and confirm B-cell lineage with PAX5 or CD79a.

### Classic Hodgkin lymphoma
Hodgkin and Reed-Sternberg cells are CD20 positive in about 20% of cases, usually weak and in a subset of cells, with no effect on diagnosis or outcome.{11870170} Strong, uniform CD20 in the large cells favours nodular lymphocyte predominant Hodgkin lymphoma or a large B-cell lymphoma.

## Negative or weak staining
| Diagnosis | CD20 | Other markers |
|---|---|---|
| **Mature B-cell neoplasms** | | |
| Chronic lymphocytic leukaemia / small lymphocytic lymphoma | Dim | Flow cytometry; CD5, CD23, LEF1 |
| Relapse after anti-CD20 therapy | May be lost{19246561} | PAX5, CD79a |
| **Plasmablastic and plasma cell neoplasms** | | |
| Plasmablastic lymphoma, primary effusion lymphoma, ALK-positive large B-cell lymphoma | Usually negative | CD138, MUM1, light chains |
| Plasma cell myeloma | Usually negative; positive in a subset, often with t(11;14){16447802} | CD138, CD38, light chains |
| **Precursor B-cell neoplasms** | | |
| B-lymphoblastic leukaemia / lymphoma | Variable, often negative | CD19, PAX5, TdT, CD34 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Spindle epithelial cells in some thymomas, mainly those with spindle-cell areas, are CD20 positive. Keratin confirms they are epithelial.{1384372}
- Rare T-cell lymphomas express CD20 aberrantly. Other T-cell markers, absent PAX5 and a clonal TR rearrangement confirm T lineage.

## Synonyms
[[x-names]]
`,
  sources: {
    "34384709": article({
      pmid: "34384709",
      title: "The tetraspan MS4A family in homeostasis, immunity, and disease",
      journal: "Trends Immunol",
      year: 2021,
      doi: "10.1016/j.it.2021.07.002",
    }),
    "1384372": article({
      pmid: "1384372",
      title: "Neoplastic epithelial cells in a subset of human thymomas express the B cell-associated CD20 antigen",
      journal: "Am J Surg Pathol",
      year: 1992,
      doi: "10.1097/00000478-199210000-00010",
    }),
    "19246561": article({
      pmid: "19246561",
      title:
        "Down-regulation of CD20 expression in B-cell lymphoma cells after treatment with rituximab-containing combination chemotherapies: its prevalence and clinical significance",
      journal: "Blood",
      year: 2009,
      doi: "10.1182/blood-2008-08-175208",
    }),
    "11870170": article({
      pmid: "11870170",
      title:
        "CD20 expression in Hodgkin and Reed-Sternberg cells of classical Hodgkin's disease: associations with presenting features and clinical outcome",
      journal: "J Clin Oncol",
      year: 2002,
      doi: "10.1200/JCO.2002.20.5.1278",
    }),
    "16447802": article({
      pmid: "16447802",
      title: "Close correlations between CD20 expression, a small mature plasma cell morphology and t(11;14) in multiple myeloma",
      journal: "Rinsho Ketsueki",
      year: 2005,
      doi: null,
    }),
  },
};
