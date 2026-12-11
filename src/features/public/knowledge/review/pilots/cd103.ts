import type { Pilot } from "./types";
import { article } from "./sources";

/** CD103 (/m/cd103): a drafted marker review, not yet reviewed. */
export const CD103: Pilot = {
  slug: "cd103",
  gene: "ITGAE",
  markdown: `## Overview
CD103 is integrin alpha E, encoded by *ITGAE* on 17p13. It pairs with integrin beta 7 to form alpha E beta 7, which binds E-cadherin on epithelial cells and holds intraepithelial T cells in the epithelium.{7969453} The first antibody to it was HML-1, raised against human mucosal lymphocytes. In haematopathology CD103 is a defining marker of hairy cell leukaemia, read with CD11c, CD25 and CD123, and a marker of intestinal intraepithelial T cells and their neoplasms. For years it could be detected only by flow cytometry or on frozen sections; antibodies that work on paraffin sections are now available.{23355207} Staining is membranous.

## Normal tissue
Most intraepithelial T cells of the small and large intestine are positive, as are some lamina propria T cells. Tissue-resident memory T cells in other epithelia, such as skin, lung and the female genital tract, express CD103, and so do a subset of dendritic cells in the gut and its draining lymph nodes and a subset of regulatory T cells. Circulating B cells and most blood T cells are negative. Normal bone marrow contains CD103-positive cells that are not B cells.{28418282}

> Intraepithelial lymphocytes of small intestine or colon are a convenient positive control. In marrow trephines, scattered CD103-positive non-B cells are present and should not be counted as hairy cells.

## Diagnostic use
### Hairy cell leukaemia
Hairy cell leukaemia has the same name in the WHO 5th edition and the ICC 2022. The tumour cells express CD103 with CD11c, CD25 and CD123, together with bright CD20 and CD22, annexin A1, TBX21 and BRAF V600E.
- By flow cytometry, all 114 hairy cell leukaemias in one study showed uniform CD103 and bright CD123, while CD103 was negative in every chronic lymphocytic leukaemia, mantle cell lymphoma, follicular lymphoma and splenic marginal zone lymphoma tested.{21917686}
- In 169 hairy cell leukaemias, the flow phenotype was bright CD11c, bright CD25, CD103 and bright homogeneous CD123 in every case.{23347903}
- On paraffin sections, a rabbit monoclonal antibody stained 68 hairy cell leukaemias and hairy cell leukaemia variants with a membranous pattern that outlined the cytoplasmic projections. Chronic lymphocytic leukaemia (32 cases), mantle cell lymphoma (23), lymphoplasmacytic lymphoma (27), follicular lymphoma (7) and marginal zone lymphoma (13) were negative.{23355207}
- In a tissue microarray of marrow trephines from 32 hairy cell leukaemias, CD103 was positive in all cases. Annexin A1 showed 100% specificity, and in the study's ranking of diagnostic value CD103 came after annexin A1, CD123 and phospho-ERK.{24903677}
- Double staining for PAX5 and CD103 confirmed that only hairy cells co-expressed both antigens, which helps at low-level infiltration and in residual disease.{28418282}

### Splenic B-cell lymphoma/leukaemia with prominent nucleoli and hairy cell leukaemia variant
The WHO 5th edition removed hairy cell leukaemia variant and places most such cases in splenic B-cell lymphoma/leukaemia with prominent nucleoli. The ICC 2022 retains hairy cell leukaemia variant (ICC name not checked against the ICC text). These cases are CD103 positive but lack the other hairy cell markers.
- All 20 hairy cell leukaemia variants in one series were CD103 positive, and 8 (40%) showed partial or dim CD123.{21917686}
- In 35 hairy cell leukaemia variants, CD11c and CD103 were positive in every case and CD25 in none; CD123 was dim in 40% and negative in 60%. Annexin A1 and BRAF V600E were negative in all cases tested.{23347903}
- CD103 therefore does not separate hairy cell leukaemia from this group. CD25, CD123, annexin A1 and BRAF V600E do (see CD25 and CD123).

### Splenic marginal zone lymphoma and splenic diffuse red pulp lymphoma
Splenic marginal zone lymphoma is usually CD103 negative, and the WHO 5th edition lists CD103 negativity among its essential criteria. Cases were CD103 negative in two flow cytometry series.{21917686}{23347903} Occasional CD103-positive cases have been described in older series; a CD103-positive splenic B-cell lymphoma should be reassessed with annexin A1, CD25, CD123 and BRAF V600E. The WHO 5th edition reports CD103 in only a few cases of splenic diffuse red pulp small B-cell lymphoma.

### Intestinal T-cell lymphomas
Enteropathy-associated T-cell lymphoma and monomorphic epitheliotropic intestinal T-cell lymphoma have the same names in the WHO 5th edition and the ICC 2022 and are thought to arise from intraepithelial T cells. In 184 T-cell neoplasms stained on paraffin sections, 22 (12%) were CD103 positive. Positivity was seen in 7 of 15 gastrointestinal T-cell lymphomas (46%) and did not correlate with morphology, enteropathy or phenotype. Adult T-cell leukaemia/lymphoma was positive in 4 of 10 cases, and the remaining entities in 11 of 159 (6.9%).{25025448} CD103 supports an intraepithelial origin but does not distinguish the two intestinal lymphomas; CD8, CD56, MATK and the state of the adjacent mucosa do (see CD8 and CD56).

### Refractory coeliac disease type II
In refractory coeliac disease type II, the villous atrophy persists on a gluten-free diet and the intraepithelial lymphocytes are replaced by an aberrant population that lacks surface CD3 and the T-cell receptor.{21525383} In 19 assessed patients with refractory sprue, 16 (84%) had intraepithelial lymphocytes with cytoplasmic CD3 but without surface CD8, 13 of 17 had clonal *TRG* rearrangement, and 3 developed overt T-cell lymphoma.{10963198} By flow cytometry the aberrant cells are CD103 positive, cytoplasmic CD3 positive and surface CD3 negative, which separates them from the normal CD103-positive surface CD3-positive intraepithelial lymphocytes. The WHO 5th edition describes this condition as a precursor of enteropathy-associated T-cell lymphoma, recommends a flow cytometry threshold of more than 20% aberrant cells, and on immunohistochemistry more than 50% CD8-negative cells among CD3-positive intraepithelial lymphocytes.

## Negative or weak staining
| Diagnosis | CD103 | Other markers |
|---|---|---|
| **Small B-cell neoplasms** | | |
| Chronic lymphocytic leukaemia/small lymphocytic lymphoma | Negative{21917686}{23355207} | CD5, CD23, LEF1 |
| Mantle cell lymphoma | Negative{21917686}{23355207} | Cyclin D1, SOX11 |
| Follicular lymphoma | Negative{21917686}{23355207} | CD10, BCL6, BCL2 |
| Lymphoplasmacytic lymphoma | Negative in 27 of 27{23355207} | MYD88 L265P |
| Splenic marginal zone lymphoma | Negative{21917686}{23347903} | IgD; annexin A1 negative |
| **T-cell neoplasms** | | |
| T-cell neoplasms other than gastrointestinal lymphomas and adult T-cell leukaemia/lymphoma | Positive in 6.9% of 159{25025448} | CD3, CD4, CD8 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD103-positive cells in marrow are not all hairy cells. Normal marrow contains CD103-positive non-B cells, so confirm B-cell lineage with PAX5 or CD20 on a double stain or serial sections.{28418282}
- CD103 is shared by hairy cell leukaemia and hairy cell leukaemia variant or splenic B-cell lymphoma/leukaemia with prominent nucleoli.{21917686}{23347903} A CD103-positive B-cell neoplasm is not hairy cell leukaemia without CD25, CD123 and annexin A1 or BRAF V600E.
- Intraepithelial T cells in coeliac disease, other enteropathies and normal mucosa are CD103 positive. CD103 on intraepithelial lymphocytes is not evidence of lymphoma; refractory coeliac disease type II is recognised by loss of surface CD3 and CD8 and by clonality.{10963198}
- CD103 positivity in a T-cell lymphoma does not prove intestinal origin. Adult T-cell leukaemia/lymphoma and sporadic cases of other entities are positive, and fewer than half of gastrointestinal T-cell lymphomas stained in one paraffin series.{25025448}
- Paraffin CD103 performs differently from flow cytometry, and dim expression may be missed. Antibody, clone and retrieval should be validated against flow cytometry when possible.

## Synonyms
[[x-names]]
`,
  sources: {
    "7969453": article({
      pmid: "7969453",
      title: "Adhesion between epithelial cells and T lymphocytes mediated by E-cadherin and the alpha E beta 7 integrin",
      journal: "Nature",
      year: 1994,
      doi: "10.1038/372190a0",
    }),
    "23355207": article({
      pmid: "23355207",
      title: "Immunohistochemical detection of hairy cell leukemia in paraffin sections using a highly effective CD103 rabbit monoclonal antibody",
      journal: "Am J Clin Pathol",
      year: 2013,
      doi: "10.1309/AJCPHW7RULIZT2GB",
    }),
    "28418282": article({
      pmid: "28418282",
      title: "Immunohistochemical Detection of Hairy Cell Leukemia in Paraffin Sections: The Role of Pax5 and CD103 Double Staining to Improve Specificity and Sensitivity",
      journal: "Arch Pathol Lab Med",
      year: 2017,
      doi: "10.5858/arpa.2016-0215-OA",
    }),
    "21917686": article({
      pmid: "21917686",
      title:
        "Characteristic CD103 and CD123 expression pattern defines hairy cell leukemia: usefulness of CD123 and CD103 in the diagnosis of mature B-cell lymphoproliferative disorders",
      journal: "Am J Clin Pathol",
      year: 2011,
      doi: "10.1309/AJCPKUM9J4IXCWEU",
    }),
    "23347903": article({
      pmid: "23347903",
      title: "Distinguishing hairy cell leukemia variant from hairy cell leukemia: development and validation of diagnostic criteria",
      journal: "Leuk Res",
      year: 2013,
      doi: "10.1016/j.leukres.2012.11.021",
    }),
    "24903677": article({
      pmid: "24903677",
      title:
        "A comprehensive immunophenotypic marker analysis of hairy cell leukemia in paraffin-embedded bone marrow trephine biopsies: a tissue microarray study",
      journal: "Pathol Oncol Res",
      year: 2015,
      doi: "10.1007/s12253-014-9807-5",
    }),
    "25025448": article({
      pmid: "25025448",
      title: "Profile of CD103 expression in T-cell neoplasms: immunoreactivity is not restricted to enteropathy-associated T-cell lymphoma",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000296",
    }),
    "21525383": article({
      pmid: "21525383",
      title: "DNAM-1 mediates epithelial cell-specific cytotoxicity of aberrant intraepithelial lymphocyte lines from refractory celiac disease type II patients",
      journal: "J Immunol",
      year: 2011,
      doi: "10.4049/jimmunol.1003382",
    }),
    "10963198": article({
      pmid: "10963198",
      title: "Refractory sprue, coeliac disease, and enteropathy-associated T-cell lymphoma. French Coeliac Disease Study Group",
      journal: "Lancet",
      year: 2000,
      doi: "10.1016/s0140-6736(00)02481-8",
    }),
  },
};
