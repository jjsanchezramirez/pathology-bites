import type { Pilot } from "./types";
import { article } from "./sources";

/** CD20 (/m/cd20): a drafted marker review, not yet reviewed. */
export const CD20: Pilot = {
  slug: "cd20",
  gene: "MS4A1",
  markdown: `## Overview
CD20 is a membrane protein of B cells, made by the *MS4A1* gene on chromosome 11q12. B cells gain it partway through maturation, after CD19 and CD79a, keep it as mature B cells and lose it as they turn into plasma cells.{34384709}

It is the first B-cell stain most pathologists order, and it is also the target of rituximab and the other anti-CD20 antibodies. So a CD20 result answers two questions: is this a B-cell process, and can the patient get anti-CD20 therapy?

## Normal tissue
Strong, even membrane staining of B cells: the mantle zone and germinal centre of follicles, the marginal zone, scattered interfollicular B cells and the small B-cell population of the thymic medulla.{1384372} Plasma cells, T cells, histiocytes and nearly all non-lymphoid cells are negative.

> Reactive B cells are a built-in positive control. In a T-cell lymphoma or in classic Hodgkin lymphoma they sit in the background and should not be read as tumour.

## Uses
### Confirming B-cell lineage
- In a large-cell lymphoma, diffuse strong CD20 with the other B-cell markers settles the lineage; the table below gives the counts by diagnosis.
- Pair it with PAX5 and CD79a, because several B-cell lymphomas are CD20 negative or weak (see the table under Where it is negative).
- Clonality still needs light chains or a gene rearrangement study: CD20 marks benign and malignant B cells alike.

### Before anti-CD20 therapy
A lymphoma that was CD20 positive at diagnosis can lose CD20 after rituximab-containing treatment. In one series of rebiopsied relapses, 5 of 19 had become CD20 negative, and all five patients died within a year.{19246561} State the CD20 result plainly on a relapse biopsy, and confirm the B-cell lineage with PAX5 or CD79a when CD20 is gone.

### Hodgkin lymphoma and its mimics
Hodgkin and Reed-Sternberg cells are CD20 positive in about one in five cases of classic Hodgkin lymphoma, usually weakly and in a minority of the cells; it does not change the diagnosis or the outcome.{11870170} Strong, uniform CD20 in the large cells points instead to nodular lymphocyte predominant Hodgkin lymphoma or a large B-cell lymphoma.

## Where it is negative
| Setting | CD20 | Confirm lineage with |
|---|---|---|
| **Mature B-cell neoplasms** | | |
| Chronic lymphocytic leukaemia / small lymphocytic lymphoma | Dim | Flow cytometry; CD5, CD23, LEF1 |
| Relapse after anti-CD20 therapy | May be lost{19246561} | PAX5, CD79a |
| **Plasmablastic and plasma cell neoplasms** | | |
| Plasmablastic lymphoma, primary effusion lymphoma, ALK-positive large B-cell lymphoma | Usually negative | CD138, MUM1, light chains |
| Plasma cell myeloma | Usually negative; a subset is positive, often with t(11;14){16447802} | CD138, CD38, light chains |
| **Precursor B cells** | | |
| B-lymphoblastic leukaemia / lymphoma | Variable, often negative | CD19, PAX5, TdT, CD34 |

## Reported in
Counted from the knowledge base: each row is one diagnosis with a verified CD20 result. Open the diagnosis page for the sentences and sources behind it.

[[x-reported-in]]

## Pitfalls
- Spindle epithelial cells in a subset of thymomas, mostly those with spindle-cell areas, stain with CD20. Keratin shows they are epithelial, not a lymphoma.{1384372}
- Rare T-cell lymphomas express CD20 aberrantly. A T-cell phenotype otherwise, absent PAX5 and a clonal T-cell receptor rearrangement settle it.

## Names and antibodies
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
