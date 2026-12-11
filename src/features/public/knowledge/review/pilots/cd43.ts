import type { Pilot } from "./types";
import { article } from "./sources";

/** CD43 (/m/cd43): a drafted marker review, not yet reviewed. */
export const CD43: Pilot = {
  slug: "cd43",
  gene: "SPN",
  markdown: `## Overview
CD43 (leukosialin, sialophorin) is a heavily sialylated transmembrane glycoprotein encoded by *SPN* on 16p11.2. It is one of the most abundant surface molecules of leucocytes, and its long, negatively charged extracellular domain reduces cell adhesion and contributes to signalling. In paraffin sections CD43 marks T cells and myeloid cells, but it is not lineage specific. It is read with CD20 and CD3 (see CD20, CD3) in two main settings: aberrant coexpression by small B cells as evidence of a B-cell neoplasm, and expression by an infiltrate negative for CD3 and CD20 that suggests myeloid sarcoma. Widely used clones include DF-T1, L60 (Leu-22) and MT1.

## Normal tissue
Membranous staining of nearly all T cells and NK cells, granulocytes and their precursors, monocytes, macrophages, mast cells and plasma cells. Most mature B cells in mantle zones, germinal centres and marginal zones are negative or weak, and only a small subset of normal B cells expresses CD43. Epithelial, mesenchymal and neural tissues are negative.

> Interfollicular T cells, neutrophils and histiocytes are the internal positive control. The mantle zone and germinal centre B cells of a reactive follicle are the internal negative control when B-cell coexpression is assessed.

## Diagnostic use
### Aberrant CD43 on B cells
A B-cell population that coexpresses CD43 favours lymphoma over a reactive infiltrate. In a survey of 742 non-Hodgkin lymphomas stained after heat-induced epitope retrieval, CD43 was positive in more than 90% of small lymphocytic lymphoma, mantle cell lymphoma, Burkitt lymphoma and T-cell lymphoma. It was positive in 20% to 40% of nodal and extranodal marginal zone lymphoma, diffuse large B-cell lymphoma and lymphoplasmacytoid lymphoma, and in 0% to 6% of splenic marginal zone lymphoma and follicular lymphoma.{10191768} Among small B-cell lymphomas, CD43 therefore groups chronic lymphocytic leukaemia/small lymphocytic lymphoma (CLL/SLL) and mantle cell lymphoma apart from follicular lymphoma. It is interpreted with CD5, CD10, CD23, cyclin D1, LEF1 and SOX11 (see CD10, cyclin D1).

### Follicular lymphoma
CD43 expression is rare in follicular lymphoma. In the same survey most CD43-positive follicular lymphomas were predominantly large cell type with focal diffuse areas, and follicle centre origin was supported by CD10 or t(14;18) in 4 of 8.{10191768} A CD43-positive small B-cell lymphoma with a nodular pattern is more likely to be mantle cell lymphoma or CLL/SLL with proliferation centres than low-grade follicular lymphoma.

### Extranodal marginal zone lymphoma versus reactive infiltrates
Extranodal marginal zone lymphoma of mucosa-associated lymphoid tissue (MALT lymphoma; same name in WHO 5th edition and ICC 2022) expresses CD43 in a minority of cases.{10191768} When present, coexpression supports lymphoma. In 46 gastric biopsies with *Helicobacter pylori* chronic active gastritis, none showed CD43 on B cells, including six with a monoclonal IGH PCR result.{8600045} In skin, CD20 and CD43 coexpression was absent in all 16 cutaneous marginal zone lymphomas and all 16 cases of cutaneous lymphoid hyperplasia; a B:T cell ratio of 3:1 or more and light chain restriction in plasma cells were more useful.{9888708} WHO 5th edition retains primary cutaneous marginal zone lymphoma, and ICC 2022 calls it primary cutaneous marginal zone lymphoproliferative disorder.

### Burkitt lymphoma
More than 90% of Burkitt lymphomas were CD43 positive in the 742-case survey.{10191768} CD43 is read with CD10, BCL6, absent or weak BCL2, a Ki-67 index close to 100% and *MYC* rearrangement.

### Myeloid sarcoma
CD43 stained all 28 extramedullary myeloid tumours in one series, always intensely and diffusely, and was the only antibody positive in every case. Myeloperoxidase was negative in two tumours with blastic morphology.{8372941} In a second series of 26 tumours, CD43 was positive in all, while CD3, CD20, CD79a and CD30 were negative in all. Every tumour that presented without a known myeloid neoplasm had first been misdiagnosed, most often as lymphoma.{10231412} An infiltrate positive for CD43 and negative for CD3 and B-cell markers therefore needs myeloperoxidase, lysozyme, CD68, CD33, CD117 (see CD117) and CD34.

### Diffuse large B-cell lymphoma: prognosis
- CD43 was expressed in 31 of 119 diffuse large B-cell lymphomas (26%). Patients with CD43-positive tumours had lower complete response rates (59% versus 80%), 2-year event-free survival (34% versus 64%) and overall survival (45% versus 76%). CD43 remained independent in multivariate analysis, and the effect was significant in patients treated with rituximab.{19406723}
- In 160 cases of diffuse large B-cell lymphoma, NOS, CD43 was positive in 47 (29.4%) and was associated with age over 60 years, high lactate dehydrogenase, B symptoms and the non-germinal centre type. It was an independent adverse factor for event-free and overall survival.{25682152}
- In 200 patients, CD5 was expressed in 9%, CD43 in 27% and both in 5%. Coexpression of CD5 and CD43 carried a worse prognosis than either marker alone.{30019388}

CD43 is not a criterion for any large B-cell lymphoma in WHO 5th edition or ICC 2022, and the prognostic data come from retrospective series.

## Negative or weak staining
| Diagnosis | CD43 | Other markers |
|---|---|---|
| **B-cell lymphomas** | | |
| Follicular lymphoma | Positive in 0% to 6%{10191768} | CD10, BCL6, BCL2, t(14;18) |
| Splenic marginal zone lymphoma | Positive in 0% to 6%{10191768} | IgD, IgM; CD5 and CD10 usually negative |
| Nodal and extranodal marginal zone lymphoma | Positive in 20% to 40%{10191768} | Light chain restriction in plasma cells |
| Primary cutaneous marginal zone lymphoma | No CD20 and CD43 coexpression in 16 cases{9888708} | B:T cell ratio, plasma cell light chains{9888708} |
| Diffuse large B-cell lymphoma | Positive in 26% to 29%{19406723}{25682152} | CD10, BCL6, MUM1 |
| **Reactive infiltrates** | | |
| *Helicobacter pylori* gastritis | No B-cell coexpression in 46 biopsies{8600045} | Light chains, IGH clonality with caution{8600045} |
| Cutaneous lymphoid hyperplasia | No B-cell coexpression in 16 cases{9888708} | T cells outnumber B cells{9888708} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- T cells, histiocytes, granulocytes and plasma cells are CD43 positive. In a mixed infiltrate, CD43 staining on a serial section can reflect admixed T cells rather than B-cell coexpression. Compare CD43 with CD3 on adjacent sections: CD43-positive cells clearly outnumbering CD3-positive cells within B-cell areas indicate coexpression. Confirm doubtful cases with CD20 and CD43 double labelling or with flow cytometry.
- Plasma cells are CD43 positive. Plasmacytic differentiation in a reactive infiltrate or in marginal zone lymphoma is not B-cell coexpression.
- CD43 is not a T-cell marker. A tumour that is CD43 positive and CD3 negative may be myeloid sarcoma,{8372941}{10231412} anaplastic large cell lymphoma, blastic plasmacytoid dendritic cell neoplasm or a CD20-negative B-cell or plasmablastic neoplasm.
- After rituximab, CD20 may be lost. Establish B lineage with PAX5 or CD79a before reading CD43 coexpression.
- A negative result does not exclude lymphoma. Most marginal zone lymphomas and nearly all follicular lymphomas lack CD43.{10191768}{9888708}

## Synonyms
[[x-names]]
`,
  sources: {
    "10191768": article({
      pmid: "10191768",
      title: "Frequency of CD43 expression in non-Hodgkin lymphoma. A survey of 742 cases and further characterization of rare CD43+ follicular lymphomas",
      journal: "Am J Clin Pathol",
      year: 1999,
      doi: "10.1093/ajcp/111.4.488",
    }),
    "8600045": article({
      pmid: "8600045",
      title:
        "Detection of immunoglobulin heavy chain gene rearrangement by polymerase chain reaction in chronic active gastritis associated with Helicobacter pylori",
      journal: "Hum Pathol",
      year: 1996,
      doi: "10.1016/s0046-8177(96)90071-4",
    }),
    "9888708": article({
      pmid: "9888708",
      title: "Cutaneous lymphoid hyperplasia and cutaneous marginal zone lymphoma: comparison of morphologic and immunophenotypic features",
      journal: "Am J Surg Pathol",
      year: 1999,
      doi: "10.1097/00000478-199901000-00010",
    }),
    "8372941": article({
      pmid: "8372941",
      title: "Extramedullary myeloid cell tumors. An immunohistochemical and morphologic study of 28 cases",
      journal: "Am J Surg Pathol",
      year: 1993,
      doi: "10.1097/00000478-199310000-00006",
    }),
    "10231412": article({
      pmid: "10231412",
      title: "Extra-medullary myeloid tumour (granulocytic sarcoma) is often misdiagnosed: a study of 26 cases",
      journal: "Histopathology",
      year: 1999,
      doi: "10.1046/j.1365-2559.1999.00651.x",
    }),
    "19406723": article({
      pmid: "19406723",
      title: "CD43 expression is an adverse prognostic factor in diffuse large B-Cell lymphoma",
      journal: "Clin Lymphoma Myeloma",
      year: 2009,
      doi: "10.3816/CLM.2009.n.033",
    }),
    "25682152": article({
      pmid: "25682152",
      title: "CD43 expression in diffuse large B-cell lymphoma, not otherwise specified: CD43 is a marker of adverse prognosis",
      journal: "Hum Pathol",
      year: 2015,
      doi: "10.1016/j.humpath.2015.01.002",
    }),
    "30019388": article({
      pmid: "30019388",
      title: "Coexpression of CD5 and CD43 predicts worse prognosis in diffuse large B-cell lymphoma",
      journal: "Cancer Med",
      year: 2018,
      doi: "10.1002/cam4.1674",
    }),
  },
};
