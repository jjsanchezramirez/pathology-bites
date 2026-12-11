import type { Pilot } from "./types";
import { article } from "./sources";

/** CD11c (/m/cd11c): a drafted marker review, not yet reviewed. */
export const CD11C: Pilot = {
  slug: "cd11c",
  gene: "ITGAX",
  markdown: `## Overview
CD11c is integrin alpha X, encoded by *ITGAX* on 16p11.2. It pairs with the beta 2 integrin CD18 to form complement receptor 4 (p150,95), which binds iC3b-coated particles and mediates adhesion of myeloid cells. It is a myelomonocytic and dendritic cell antigen that is also expressed by NK cells and by small subsets of B and T cells. In haematopathology its main use is in the work-up of small B-cell neoplasms with splenomegaly, where bright CD11c is part of the hairy cell leukaemia phenotype. It is read with CD25, CD103 and CD123 (see those pages), annexin A1 and BRAF V600E. Flow cytometry measures its intensity; a paraffin antibody (clone 5D11) allows tissue staining.{18580071}

## Normal tissue
Monocytes, macrophages and myeloid (conventional) dendritic cells are positive, including alveolar macrophages and the dendritic cells of the lymph node paracortex. Neutrophils are weakly positive. NK cells and subsets of activated cytotoxic T cells express CD11c. Most resting B cells are negative, but small subsets, including memory B cells, are positive. Plasmacytoid dendritic cells lack or only weakly express CD11c.

> Monocytes and macrophages in blood, marrow and spleen are the internal positive control. By flow cytometry, they also give a reference intensity against which a bright B-cell population is judged.

## Diagnostic use
### Hairy cell leukaemia
Hairy cell leukaemia has the same name in the WHO 5th edition and the ICC 2022. The cells express bright CD11c with bright CD20 and CD22, CD25, CD103 and CD123.
- In two-colour flow cytometry of blood, CD11c and CD22 were co-expressed on more than 10% of lymphocytes in all 11 hairy cell leukaemias, with uniformly intense staining for both antigens. Co-expression also occurred in 9 of 41 chronic lymphocytic leukaemias and 8 of 14 other B-cell lymphomas, but without the bright pattern.{2069128}
- In 169 hairy cell leukaemias, flow cytometry showed bright CD11c, bright CD25, CD103 and bright homogeneous CD123 in every case.{23347903}
- On formalin-fixed and decalcified tissue, the 5D11 antibody was evaluated in 196 small B-cell lymphomas, 104 of them hairy cell leukaemia, and was reported as sensitive and specific for hairy cell leukaemia even with minimal infiltration.{18580071}
- For residual disease after pentostatin, a frozen-section and flow panel of CD11c, CD25, CD103 and HC2 found residual hairy cells in 10 of 23 patients in complete remission; in the 6 cases tested, these cells were not seen on haematoxylin and eosin or paraffin immunohistochemistry. Residual disease did not predict relapse in that series.{9266936}

### Splenic B-cell lymphoma/leukaemia with prominent nucleoli and hairy cell leukaemia variant
The WHO 5th edition removed hairy cell leukaemia variant and places most such cases in splenic B-cell lymphoma/leukaemia with prominent nucleoli. The ICC 2022 retains hairy cell leukaemia variant (ICC name not checked against the ICC text). In 35 hairy cell leukaemia variants, CD11c and CD103 were positive in every case, CD25 was negative in every case, and CD123 was dim in 40% and negative in 60%.{23347903} CD11c therefore does not separate this group from hairy cell leukaemia.

### Splenic marginal zone lymphoma and splenic diffuse red pulp small B-cell lymphoma
Splenic marginal zone lymphoma has the same name in the WHO 5th edition and the ICC 2022, and the WHO describes CD11c in a small subset of cases. Small flow cytometry series report higher rates. CD11c was expressed in 4 of 7 splenic marginal zone lymphomas (57%) compared with 8% of nodal and extranodal marginal zone lymphomas,{18500740} and in 4 of 10 CD5-positive splenic marginal zone lymphomas with leukaemic spread.{21123968} In 9 splenic marginal zone lymphomas studied with hairy cell leukaemia, CD103 was negative in all and CD123 in all but one dim case,{23347903} and the WHO lists annexin A1 negativity among the essential criteria. The WHO 5th edition records CD11c in only a few cases of splenic diffuse red pulp small B-cell lymphoma (ICC 2022 name not checked against the ICC text).

### Chronic lymphocytic leukaemia and mantle cell lymphoma
Chronic lymphocytic leukaemia often expresses dim CD11c on part of the clone. In 260 CD5-positive B-cell neoplasms, CD11c was positive in 51.1% of 186 chronic lymphocytic leukaemias but in only 5.3% of 40 mantle cell lymphomas, a difference that helped separate the two.{24759024} Dim, partial CD11c on a CD5-positive, CD23-positive clone does not suggest hairy cell leukaemia.

### Histiocytic and dendritic cell neoplasms
CD11c marks monocyte-derived and dendritic cells and helps place malignant histiocytic tumours on that lineage. In 22 malignant histiocytoses (histiocytic sarcoma, interdigitating dendritic cell sarcoma and Langerhans cell sarcoma), immunohistochemistry divided the tumours into macrophage, monocyte-macrophage, dendritic cell and Langerhans cell types. CD11c was part of the profile of the dendritic cell type (CD68, CD11c, S100, lysozyme and ZBTB46 positive, CD1a and langerin under 5%) and of the Langerhans cell type, and 8 of the 22 tumours were clonally related to a prior B-cell lymphoma.{37406859} The WHO 5th edition defines these tumours by other markers (CD68, CD163, CD1a, langerin, S100, CD21 and CD35; see langerin and S100), so CD11c is supportive only.

### Age-associated B cells
CD11c-positive B cells accumulate with age and in autoimmunity. In mice, a TLR7-driven population of CD11c-positive B cells appeared in aged females and in young lupus-prone animals, secreted autoantibodies and, when depleted, lowered autoantibody levels; a similar population was found in the blood of some elderly women with autoimmune disease.{21543762} These polytypic cells can form a small CD11c-positive B-cell subset on flow cytometry.

## Negative or weak staining
| Diagnosis | CD11c | Other markers |
|---|---|---|
| **Small B-cell neoplasms** | | |
| Mantle cell lymphoma | Usually negative (5.3% positive){24759024} | CD5, cyclin D1, SOX11 |
| Chronic lymphocytic leukaemia | Dim or partial in about half{24759024} | CD5, CD23, LEF1, CD200 |
| Splenic marginal zone lymphoma | Subset{18500740}{21123968} | CD103 and CD123 negative{23347903}; annexin A1 negative |
| Splenic diffuse red pulp small B-cell lymphoma | Rarely positive | Cyclin D3, CD180; CD25 and annexin A1 negative |
| **Other** | | |
| Blastic plasmacytoid dendritic cell neoplasm | Usually negative | CD123, TCF4, TCL1, CD4, CD56 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD11c is not specific for hairy cell leukaemia. It is shared by hairy cell leukaemia variant or splenic B-cell lymphoma/leukaemia with prominent nucleoli, a subset of splenic marginal zone lymphoma and many chronic lymphocytic leukaemias.{23347903}{18500740}{24759024} Intensity and the full CD25, CD103 and CD123 profile carry the diagnosis.{2069128}
- Monocytes, macrophages and dendritic cells are strongly CD11c positive. On marrow sections, a CD11c stain must be read with morphology and a B-cell marker, or as a double stain, so that histiocytes are not counted as hairy cells.
- Gate on B cells before judging CD11c by flow cytometry. Small polytypic CD11c-positive B-cell subsets occur in older people and in autoimmune disease.{21543762}
- A small residual hairy cell population found by sensitive methods after therapy does not by itself predict relapse.{9266936}
- In a histiocytic or dendritic cell tumour, CD11c supports lineage but does not separate histiocytic sarcoma, interdigitating dendritic cell sarcoma and Langerhans cell sarcoma; CD1a, langerin, S100, CD163 and the follicular dendritic cell markers do.{37406859}

## Synonyms
[[x-names]]
`,
  sources: {
    "18580071": article({
      pmid: "18580071",
      title: "A novel CD11c monoclonal antibody effective in formalin-fixed tissue for the diagnosis of hairy cell leukemia",
      journal: "Pathobiology",
      year: 2008,
      doi: "10.1159/000132386",
    }),
    "2069128": article({
      pmid: "2069128",
      title: "The expression of CD22 (Leu 14) and CD11c (LeuM5) in chronic lymphoproliferative disorders using two-color flow cytometric analysis",
      journal: "Am J Clin Pathol",
      year: 1991,
      doi: "10.1093/ajcp/96.1.100",
    }),
    "23347903": article({
      pmid: "23347903",
      title: "Distinguishing hairy cell leukemia variant from hairy cell leukemia: development and validation of diagnostic criteria",
      journal: "Leuk Res",
      year: 2013,
      doi: "10.1016/j.leukres.2012.11.021",
    }),
    "9266936": article({
      pmid: "9266936",
      title: "The significance of minimal residual disease in hairy cell leukaemia treated with deoxycoformycin: a long-term follow-up study",
      journal: "Br J Haematol",
      year: 1997,
      doi: "10.1046/j.1365-2141.1997.2273044.x",
    }),
    "18500740": article({
      pmid: "18500740",
      title: "Marginal zone B-cell lymphoma: a retrospective immunophenotypic analysis",
      journal: "Cytometry B Clin Cytom",
      year: 2008,
      doi: "10.1002/cyto.b.20426",
    }),
    "21123968": article({
      pmid: "21123968",
      title:
        "Characteristics of CD5-positive splenic marginal zone lymphoma with leukemic manifestation ; clinical, flow cytometry, and histopathological findings of 11 cases",
      journal: "J Clin Exp Hematop",
      year: 2010,
      doi: "10.3960/jslrt.50.107",
    }),
    "24759024": article({
      pmid: "24759024",
      title: "The immunophenotypic characteristics of 260 patients with CD5 + B cell lymphoproliferative disorders",
      journal: "Zhonghua Xue Ye Xue Za Zhi",
      year: 2014,
      doi: "10.3760/cma.j.issn.0253-2727.2014.04.019",
    }),
    "37406859": article({
      pmid: "37406859",
      title:
        "Malignant Histiocytosis Comprises a Phenotypic Spectrum That Parallels the Lineage Differentiation of Monocytes, Macrophages, Dendritic Cells, and Langerhans Cells",
      journal: "Mod Pathol",
      year: 2023,
      doi: "10.1016/j.modpat.2023.100268",
    }),
    "21543762": article({
      pmid: "21543762",
      title: "Toll-like receptor 7 (TLR7)-driven accumulation of a novel CD11c⁺ B-cell population is important for the development of autoimmunity",
      journal: "Blood",
      year: 2011,
      doi: "10.1182/blood-2011-01-331462",
    }),
  },
};
