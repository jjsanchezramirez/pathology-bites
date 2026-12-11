import type { Pilot } from "./types";
import { article } from "./sources";

/** IgD (/m/igd): a drafted marker review, not yet reviewed. */
export const IGD: Pilot = {
  slug: "igd",
  gene: "IGHD",
  markdown: `## Overview
Immunoglobulin D (IgD) is the immunoglobulin isotype defined by the delta heavy chain, encoded by the constant delta gene (*IGHD*) in the heavy chain locus on 14q32.33, directly downstream of the constant mu gene (*IGHM*). Mature naive B cells transcribe the rearranged variable region with both constant genes and make IgM and IgD by alternative splicing, so the two isotypes share one antigen receptor and one light chain. IgD is switched off when a B cell enters the germinal centre or undergoes class switch recombination, and serum IgD is present only at trace levels. In tissue sections IgD is a marker of naive mantle zone B cells and is used mainly to display follicle architecture. In plasma cell neoplasms it identifies the rare IgD isotype. IgM is covered on its own page, and light chain restriction on the kappa light chain and lambda light chain pages.

## Normal tissue
Small B cells of primary follicles and of the mantle zones of secondary follicles show strong membranous and weaker cytoplasmic staining. Scattered naive B cells in the interfollicular areas and in blood are also positive. Germinal centre B cells are negative. Marginal zone B cells, which express bright IgM, show little or no IgD. Most plasma cells in lymph node, marrow and mucosa are IgD negative.

> The mantle zones of residual follicles are the internal positive control. Germinal centres in the same section should be negative apart from a few cells.

## Diagnostic use
### Follicle architecture
- In reactive follicular hyperplasia IgD outlines a complete, sharply bordered mantle around each germinal centre.
- In follicular colonisation by marginal zone lymphoma the IgD-negative neoplastic cells replace part of the follicle, and the IgD-positive mantle is broken, displaced or reduced to residual clusters. IgD is often the clearest stain for this pattern, read with CD21 or CD23 for the follicular dendritic cell meshwork (see CD21 and CD23).
- In progressive transformation of germinal centres, IgD-positive mantle cells migrate into the germinal centre and break it into fragments, so the enlarged nodule is composed mostly of IgD-positive small B cells.
- In paediatric nodal marginal zone lymphoma (WHO 5th edition name), enlarged follicles with IgD-positive mantle cells extending into the germinal centres resemble progressive transformation, but the outer IgD-positive rim is irregular where marginal zone cells infiltrate it. Polyclonal paediatric nodal marginal zone hyperplasia mimics this pattern: in 7 children and adolescents the expanded germinal centres and marginal zones were colonised by activated B cells with weak IgD and no CD10 or BCL6, with *Haemophilus influenzae* detected in all 6 cases tested. Some strains of this bacterium bind the constant region of IgD.{25722108} Clonality testing separates the two.

### Small B-cell lymphomas
- Chronic lymphocytic leukaemia/small lymphocytic lymphoma usually carries dim surface IgM and IgD by flow cytometry. Mantle cell lymphoma usually expresses surface IgM and IgD, in keeping with its derivation from naive-type B cells (see cyclin D1 and SOX11).
- Splenic marginal zone lymphoma (same name in WHO 5th edition and ICC 2022) is listed as IgM and IgD positive in the WHO 5th edition essential criteria. Expression is not uniform: in 42 splenectomy specimens, surface IgD was found in 17 of 37 cases, and 12 of 21 IgM-positive cases coexpressed IgD. IgD was present in 8 of 11 cases with unmutated *IGHV* genes but absent in 14 of 20 mutated cases.{17325486}
- Extranodal marginal zone lymphoma of mucosa-associated lymphoid tissue is usually IgM positive and IgD negative. Nodal marginal zone lymphoma is heterogeneous: a series of 27 cases varied in *IGHV* mutation status and in expression of IgD, CD43, IRF4 and CD38.{12766579}
- In cold agglutinin disease (WHO 5th edition; primary cold agglutinin disease in ICC 2022), the monoclonal B cells in marrow nodules were IgM and IgD positive in 54 patients, while the scattered plasma cells outside the nodules were IgM positive and IgD negative.{24143001} See IgM.

### Nodular lymphocyte predominant Hodgkin lymphoma
The WHO 5th edition retains the name nodular lymphocyte predominant Hodgkin lymphoma. ICC 2022 renamed it nodular lymphocyte predominant B-cell lymphoma and grades Fan patterns A to C as grade 1 and D to F as grade 2.{36274093}
- The small B cells of the nodules have a mantle zone phenotype and are IgD positive. This background staining is expected and does not depend on the phenotype of the LP cells.
- In 180 cases, the LP cells were IgD positive in 27%. Patients with IgD-positive LP cells were younger (median 21 versus 44 years), had a male to female ratio of 23:1 (versus 1.5:1) and more often had cervical lymph node involvement (56% versus 18.2%). LP cells lay mostly outside the nodules in 69% of IgD-positive cases. IgD-positive LP cells lacked IgM and CD27, and 19 of 20 de novo T-cell/histiocyte-rich large B-cell lymphomas were IgD negative.{16699312}
- In 168 children with localised disease treated on a Children's Oncology Group trial, cytoplasmic IgD was present in LP cells in 65 of 130 cases tested (50%). It correlated with extranodular LP cells (pattern C) and diffuse T-cell-rich growth (pattern E) and did not affect event-free survival.{28802087}
- The IgD-positive subset has been linked to stimulation of LP cells by antigens of *Moraxella catarrhalis*.

### IgD myeloma
- IgD myeloma made up 31 of 1,239 symptomatic myelomas (2.5%) in the Greek Myeloma Study Group database, and 84% were lambda compared with 38% of other isotypes. Patients more often had advanced stage, renal impairment and heavy Bence Jones proteinuria, but survival with novel agents was similar to other isotypes.{24460646}
- In UK phase 3 trials, IgD myeloma accounted for 44 of 2,789 patients (1.6%) in older trials and 70 of 5,773 (1.2%) in recent ones, with male predominance, a paraprotein usually below 10 g/L and a lambda preference.{35790108}
- t(11;14) was found by FISH in 2 of 9 IgD myelomas, compared with 7 of 8 IgM myelomas.{12393502}
- On a trephine, IgD staining of CD138-positive plasma cells (see CD138) identifies the isotype when the plasma cells are light chain restricted and negative for IgG, IgA and IgM. Plasma cell myeloma has the name multiple myeloma in ICC 2022.

## Negative or weak staining
| Diagnosis or cell | IgD | Other markers |
|---|---|---|
| **Normal cells** | | |
| Germinal centre B cells | Negative | BCL6, CD10 |
| Marginal zone B cells | Weak or negative | IgM |
| Plasma cells | Negative except in IgD myeloma | CD138, IgG, IgA |
| **B-cell lymphomas** | | |
| Splenic marginal zone lymphoma | Negative in 20 of 37{17325486} | IgM, CD27; annexin A1, CD103 negative |
| Nodal marginal zone lymphoma | Variable{12766579} | MNDA, IRTA1 |
| Extranodal marginal zone lymphoma | Usually negative | IgM |
| T-cell/histiocyte-rich large B-cell lymphoma | Negative in 19 of 20{16699312} | CD20, BCL6 |
| Nodular lymphocyte predominant Hodgkin lymphoma, LP cells | Negative in 73% of 180{16699312} | CD20, OCT2, BOB1 |
| Classic Hodgkin lymphoma | Negative | CD30, CD15, PAX5 (weak) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A nodule of IgD-positive small B cells is common to progressive transformation of germinal centres and nodular lymphocyte predominant Hodgkin lymphoma. The diagnosis of lymphoma rests on finding LP cells and their T-cell rosettes (see CD57 and PD-1), not on the IgD pattern.
- Score LP cells only. The IgD-positive mantle cells that surround and mix with LP cells make weak staining of the large cells hard to read; compare with CD20 or OCT2 on a serial section.
- IgD negativity does not exclude splenic marginal zone lymphoma, since about half of cases lacked surface IgD in one series.{17325486}
- A disrupted IgD-positive mantle is not specific for lymphoma. Reactive marginal zone hyperplasia with weak IgD and skewed light chains occurs in children with *H. influenzae* infection.{25722108}
- The paraprotein in IgD myeloma is usually small, and IgD myeloma was associated with paraprotein levels below 10 g/L in UK trials.{35790108} Routine immunofixation panels test IgG, IgA and IgM, so an IgD paraprotein can be missed and the case mistaken for light chain myeloma. Request IgD immunofixation or stain the plasma cells for IgD.
- The IMGT nomenclature also uses IGHD for the diversity (D) gene segments of the heavy chain locus. In HGNC nomenclature *IGHD* is the constant delta gene.

## Synonyms
[[x-names]]
`,
  sources: {
    "25722108": article({
      pmid: "25722108",
      title: "Paediatric nodal marginal zone B-cell lymphadenopathy of the neck: a Haemophilus influenzae-driven immune disorder?",
      journal: "J Pathol",
      year: 2015,
      doi: "10.1002/path.4524",
    }),
    "17325486": article({
      pmid: "17325486",
      title: "Splenic marginal-zone lymphoma: one or more entities? A histologic, immunohistochemical, and molecular study of 42 cases",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/01.pas.0000213419.08009.b0",
    }),
    "12766579": article({
      pmid: "12766579",
      title: "Nodal marginal zone lymphoma: a heterogeneous tumor: a comprehensive analysis of a series of 27 cases",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200306000-00006",
    }),
    "24143001": article({
      pmid: "24143001",
      title: "Primary cold agglutinin-associated lymphoproliferative disease: a B-cell lymphoma of the bone marrow distinct from lymphoplasmacytic lymphoma",
      journal: "Haematologica",
      year: 2014,
      doi: "10.3324/haematol.2013.091702",
    }),
    "36274093": article({
      pmid: "36274093",
      title: "Evolution in the definition and diagnosis of the Hodgkin lymphomas and related entities",
      journal: "Virchows Arch",
      year: 2023,
      doi: "10.1007/s00428-022-03427-z",
    }),
    "16699312": article({
      pmid: "16699312",
      title: "IgD positive L&H cells identify a unique subset of nodular lymphocyte predominant Hodgkin lymphoma",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000194741.87798.45",
    }),
    "28802087": article({
      pmid: "28802087",
      title:
        "Variant histology, IgD and CD30 expression in low-risk pediatric nodular lymphocyte predominant Hodgkin lymphoma: A report from the Children's Oncology Group",
      journal: "Pediatr Blood Cancer",
      year: 2018,
      doi: "10.1002/pbc.26753",
    }),
    "24460646": article({
      pmid: "24460646",
      title: "Immunoglobulin D myeloma: clinical features and outcome in the era of novel agents",
      journal: "Eur J Haematol",
      year: 2014,
      doi: "10.1111/ejh.12255",
    }),
    "35790108": article({
      pmid: "35790108",
      title: "Clinical characteristics and outcomes of IgD myeloma: experience across UK national trials",
      journal: "Blood Adv",
      year: 2022,
      doi: "10.1182/bloodadvances.2022007608",
    }),
    "12393502": article({
      pmid: "12393502",
      title: "Translocation t(11;14)(q13;q32) is the hallmark of IgM, IgE, and nonsecretory multiple myeloma variants",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2002-08-2436",
    }),
  },
};
