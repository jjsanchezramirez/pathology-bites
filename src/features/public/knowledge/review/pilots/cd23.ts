import type { Pilot } from "./types";
import { article } from "./sources";

/** CD23 (/m/cd23): a drafted marker review, not yet reviewed. */
export const CD23: Pilot = {
  slug: "cd23",
  gene: "FCER2",
  markdown: `## Overview
CD23 is the low-affinity receptor for IgE (Fc epsilon RII), a type II membrane glycoprotein of the C-type lectin family encoded by *FCER2* on 19p13.2. It is expressed by follicular dendritic cells (FDCs), activated and naive B cells and a few myeloid cells, and its cleaved extracellular portion circulates as soluble CD23. In haematopathology it has two separate uses. On lymphoma cells it helps type small B-cell lymphomas and mediastinal large B-cell lymphoma. On FDCs it shows the shape of follicular meshworks, together with CD21 and CD35. The two patterns are read separately in every stained section.

## Normal tissue
FDCs of secondary follicles stain strongly, with the densest staining in the light zone of the germinal centre. A subset of mantle zone B cells, mostly naive IgD-positive cells, shows weaker membranous staining, and scattered activated B cells in the interfollicular areas are positive. Germinal centre B cells, T cells and plasma cells are negative. EBV-transformed B cells express CD23 strongly.

> The FDC meshwork of a residual reactive follicle is the internal positive control. Mantle zone B cells in the same section are the reference for weak lymphocyte staining.

## Diagnostic use
### Chronic lymphocytic leukaemia/small lymphocytic lymphoma
CD23 is one of the five markers in the immunophenotypic score for CLL. In 666 leukaemic B-cell disorders studied by flow cytometry, CLL was usually CD5 and CD23 positive, FMC7 negative, with weak surface immunoglobulin and weak CD22. A score of 4 or 5 was reached by 87% of CLL, while 89% of other B-cell leukaemias and 72% of lymphomas scored 0 or 1. No single marker separated CLL from the others.{7523797} A later version of the score uses CD79b in place of CD22. In tissue, the small lymphocytes and the cells of proliferation centres are CD23 positive, and FDC meshworks are absent or reduced to scattered clusters. CD23 does not exclude mantle cell lymphoma by itself; see cyclin D1.

### Mantle cell lymphoma
Mantle cell lymphoma is usually CD23 negative, but a minority express it. In 53 untreated cases studied by flow cytometry, 26% were CD23 positive at all sites and 11% differed between sites. The 4-year overall survival was 75% for CD23-positive and 51% for CD23-negative disease.{18628084} In a larger series, 103 of 798 cases (13%) were CD23 positive, and the staining was always dim or dim and partial, unlike the moderate to bright staining of CLL. CD23-positive cases more often had a leukaemic presentation (42% versus 11%), more often expressed CD200 (17% versus 5%) and less often expressed SOX11 (55% versus 74%).{31054894} These features overlap with leukaemic non-nodal mantle cell lymphoma. Cyclin D1, SOX11 and *CCND1* rearrangement remain the defining tests.

### Primary mediastinal large B-cell lymphoma
Strong CD23 staining supports primary mediastinal large B-cell lymphoma in a mediastinal large B-cell tumour. In paraffin sections, 70% of 24 mediastinal cases were strongly positive, compared with 15% of nodal and 9% of extranodal diffuse large B-cell lymphomas outside the mediastinum.{15569053} The authors linked this to a CD23-positive population of thymic B cells (asteroid cells) as the likely normal counterpart.{15569053} CD23 is read with CD30, MAL, CD200 and PD-L1, and does not separate this tumour from mediastinal grey zone lymphoma or classic Hodgkin lymphoma on its own.

### Follicular lymphoma with a predominantly diffuse growth pattern
Of 35 follicular lymphomas with a predominantly diffuse pattern, 28 of 29 analysable cases lacked t(14;18) and 27 of 29 had a deletion in 1p36. The tumours often expressed CD10, BCL6 and CD23 and usually presented as large, localised inguinal masses.{18978208} In 11 further diffuse CD23-positive cases, 10 involved inguinal nodes, 9 lacked *IGH::BCL2*, 8 had a 1p36 deletion or a *TNFRSF14* mutation, and 9 had *STAT6* mutations.{26965583} Across 55 t(14;18)-negative follicular lymphomas, *STAT6* mutation correlated with CD23 expression.{33211828} WHO 5th edition places these tumours under follicular lymphoma as the subtype with a predominantly diffuse growth pattern and accepts the term BCL2-R-negative, CD23-positive follicle centre lymphoma for some cases. ICC 2022 lists BCL2-R-negative, CD23-positive follicle centre lymphoma as a provisional entity. A firm diagnosis needs an excision specimen, since a partly diffuse pattern is common in ordinary follicular lymphoma.

### Follicular dendritic cell meshworks
After heat-induced epitope retrieval, CD21, CD23 and CD35 all detect FDCs in paraffin sections.{11396628} Meshwork patterns help in several settings.
- Angioimmunoblastic T-cell lymphoma (nodal T-follicular helper cell lymphoma, angioimmunoblastic type, in WHO 5th edition; follicular helper T-cell lymphoma, angioimmunoblastic type, in ICC 2022) shows expanded, irregular FDC meshworks outside follicles, often around high endothelial venules. All 8 cases in one series had extrafollicular meshworks positive for CD21, CD23 and CD35.{16084948}
- Nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) has large nodules held together by expanded FDC meshworks. In one study the meshworks around the neoplastic cells and their rosetting T cells were shown mainly by CD21 and CD35.{11396628} Loss of meshworks marks the diffuse, T-cell rich patterns.
- Marginal zone lymphoma colonises reactive follicles and breaks up their FDC meshworks. In 49 nodal marginal zone lymphomas, CD21 showed disrupted meshworks in 71%.{19864232} The tumour cells themselves are CD23 negative.
- Mantle cell lymphoma, MALT lymphoma and low-grade follicular lymphoma contained expanded meshworks that stained with all three antibodies, whereas T-cell/histiocyte-rich large B-cell lymphoma and follicular lymphoma with high-grade transformation had sparse or absent meshworks.{11396628}

## Negative or weak staining
| Diagnosis | CD23 on tumour cells | Other markers |
|---|---|---|
| **Small B-cell lymphomas** | | |
| Mantle cell lymphoma | Usually negative; dim in 13%{31054894} | Cyclin D1, SOX11, CD5 |
| Marginal zone lymphoma, nodal and extranodal | Negative | CD20, CD43 (variable); FDC meshworks disrupted{19864232} |
| Classic follicular lymphoma | Negative in most | CD10, BCL6, BCL2 |
| Hairy cell leukaemia | Negative | Annexin A1, CD103, BRAF V600E |
| **Large B-cell lymphomas** | | |
| Diffuse large B-cell lymphoma, NOS | Positive in a minority{15569053} | CD10, BCL6, MUM1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- FDCs stain more strongly than lymphoma cells. Judge CD23 on neoplastic B cells away from residual follicles, or an FDC-rich mantle cell lymphoma can be misread as CD23 positive.{11396628}
- CD23 positivity does not exclude mantle cell lymphoma. Dim CD23 occurs in a minority and is more common in leukaemic cases.{31054894} Stain cyclin D1 or SOX11 in every CD5-positive small B-cell lymphoma.
- CD23 status can differ between sites in the same patient. In one mantle cell lymphoma series, 6 of 53 cases (11%) were discordant between tissues.{18628084}
- A minority of CLL are CD23 dim or negative. These cases need cyclin D1 and FISH for *CCND1* rearrangement before CLL is diagnosed.
- CD23 meshwork staining can be weaker than CD21 or CD35. In one series CD35 gave the most consistent staining of FDC sarcoma, and CD21 and CD35 showed the meshworks of nodular lymphocyte predominant Hodgkin lymphoma better than CD23.{11396628} Use more than one FDC marker when the meshwork matters.
- Strong CD23 in a mediastinal large B-cell tumour supports primary mediastinal large B-cell lymphoma, but 15% of nodal diffuse large B-cell lymphomas were also positive.{15569053} Clinical and radiological correlation and the full panel are required.
- CD23 in a diffuse follicle centre lymphoma of the groin supports the predominantly diffuse subtype, but the diagnosis should not rest on a core biopsy.{18978208}

## Synonyms
[[x-names]]
`,
  sources: {
    "7523797": article({
      pmid: "7523797",
      title: "The immunological profile of B-cell disorders and proposal of a scoring system for the diagnosis of CLL",
      journal: "Leukemia",
      year: 1994,
      doi: null,
    }),
    "18628084": article({
      pmid: "18628084",
      title: "CD23+ mantle cell lymphoma: a clinical pathologic entity associated with superior outcome compared with CD23- disease",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/R94MAFJY5EA4A8C3",
    }),
    "31054894": article({
      pmid: "31054894",
      title: "CD23 expression in mantle cell lymphoma is associated with CD200 expression, leukemic non-nodal form, and a better prognosis",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2019.04.010",
    }),
    "15569053": article({
      pmid: "15569053",
      title: "CD23 expression in mediastinal large B-cell lymphomas",
      journal: "Histopathology",
      year: 2004,
      doi: "10.1111/j.1365-2559.2004.01969.x",
    }),
    "18978208": article({
      pmid: "18978208",
      title:
        "A distinctive subtype of t(14;18)-negative nodal follicular non-Hodgkin lymphoma characterized by a predominantly diffuse growth pattern and deletions in the chromosomal region 1p36",
      journal: "Blood",
      year: 2009,
      doi: "10.1182/blood-2008-07-168682",
    }),
    "26965583": article({
      pmid: "26965583",
      title:
        "Characterization of a variant of t(14;18) negative nodal diffuse follicular lymphoma with CD23 expression, 1p36/TNFRSF14 abnormalities, and STAT6 mutations",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2016.51",
    }),
    "33211828": article({
      pmid: "33211828",
      title: "Follicular lymphoma t(14;18)-negative is genetically a heterogeneous disease",
      journal: "Blood Adv",
      year: 2020,
      doi: "10.1182/bloodadvances.2020002944",
    }),
    "11396628": article({
      pmid: "11396628",
      title:
        "Follicular dendritic cells in reactive and neoplastic lymphoid tissues: a reevaluation of staining patterns of CD21, CD23, and CD35 antibodies in paraffin sections after wet heat-induced epitope retrieval",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2001,
      doi: "10.1097/00129039-200106000-00003",
    }),
    "16084948": article({
      pmid: "16084948",
      title: "CD10 and BCL6 expression in the diagnosis of angioimmunoblastic T-cell lymphoma: utility of detecting CD10+ T cells by flow cytometry",
      journal: "Hum Pathol",
      year: 2005,
      doi: "10.1016/j.humpath.2005.05.008",
    }),
    "19864232": article({
      pmid: "19864232",
      title: "Immunoarchitectural patterns in nodal marginal zone B-cell lymphoma: a study of 51 cases",
      journal: "Am J Clin Pathol",
      year: 2009,
      doi: "10.1309/AJCPZQ1GXBBNG8OG",
    }),
  },
};
