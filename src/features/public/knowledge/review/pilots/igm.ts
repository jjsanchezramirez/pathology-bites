import type { Pilot } from "./types";
import { article } from "./sources";

/** IgM (/m/igm): a drafted marker review, not yet reviewed. */
export const IGM: Pilot = {
  slug: "igm",
  gene: "IGHM",
  markdown: `## Overview
Immunoglobulin M (IgM) is the isotype defined by the mu heavy chain, encoded by the constant mu gene (*IGHM*), the first constant gene downstream of the joining segments in the heavy chain locus on 14q32.33. Mu is the first heavy chain a developing B cell makes. Pre-B cells hold cytoplasmic mu paired with the surrogate light chain, immature B cells carry surface IgM, and mature naive B cells coexpress surface IgM and IgD (see IgD). Secreted IgM is a pentamer joined by the J chain, which explains its high avidity, its efficient complement fixation and the hyperviscosity of large IgM paraproteins. In diagnostic work IgM identifies the heavy chain isotype of a B-cell or plasma cell clone, separates class-switched from non-class-switched lymphomas, and marks the pre-B stage of B-lymphoblastic leukaemia. Light chain restriction is covered on the kappa light chain and lambda light chain pages.

## Normal tissue
Mantle zone and marginal zone B cells show membranous staining; marginal zone B cells are IgM bright and IgD weak or negative. A minority of plasma cells in lymph node, spleen and marrow contain cytoplasmic IgM, while IgG predominates in node and marrow and IgA in mucosa. Germinal centres show a fine reticular pattern from IgM-containing immune complexes held on follicular dendritic cells. Interstitial serum IgM stains plasma, vessel walls and oedematous stroma.

> Scattered IgM-positive plasma cells and mantle zone B cells are the internal control. The reticular staining of germinal centres reflects bound immune complexes and is not a cellular control.

## Diagnostic use
### Lymphoplasmacytic lymphoma and Waldenström macroglobulinaemia
- In the WHO 5th edition, Waldenström macroglobulinaemia is lymphoplasmacytic lymphoma in the marrow with a serum IgM paraprotein, and the subtypes are IgM-type and non-IgM-type lymphoplasmacytic lymphoma/Waldenström macroglobulinaemia. ICC 2022 keeps the name lymphoplasmacytic lymphoma and accepts a marrow diagnosis with lymphoplasmacytic aggregates below 10% of cellularity when clonal B cells and plasma cells are shown.{36414803}
- The small B cells, plasmacytoid lymphocytes and plasma cells share cytoplasmic or surface IgM and one light chain. IgM staining is most informative on the plasma cell component, read with CD138 and with CD19 and CD45 on plasma cells (see CD138 and CD19).
- *MYD88* L265P was found by Sanger sequencing in 49 of 54 patients with Waldenström macroglobulinaemia and in 3 of 3 with non-IgM lymphoplasmacytic lymphoma.{22931316} In a workshop series it was present in 11 of 11 lymphoplasmacytic lymphomas and in 2 of 28 other small B-cell lymphomas in the differential diagnosis.{26454445}

### IgM monoclonal gammopathy of undetermined significance
- The WHO 5th edition defines IgM MGUS by a serum IgM paraprotein below 3 g/dL, less than 10% marrow lymphoplasmacytic infiltration and no symptoms or organomegaly attributable to the clone, and recognises no subtypes.
- ICC 2022 divides it into IgM MGUS, plasma cell type, which has myeloma-type cytogenetics, no clonal B cells and no *MYD88* mutation and is the precursor of IgM myeloma, and IgM MGUS, not otherwise specified, for the remaining cases.{36414803}
- In 191 patients with IgM MGUS, clonal plasma cells were found by immunohistochemistry in 41 of 171 marrows (24%) and clonal B cells in 43 of 157 (27%). No case met the ICC criteria for the plasma cell type.{37021542}
- In long-term Mayo Clinic follow-up, IgM MGUS with both an abnormal serum free light chain ratio and a paraprotein of 1.5 g/dL or more had a 55% risk of progression at 20 years, compared with 19% when neither risk factor was present.{29342381}

### IgM myeloma
- IgM myeloma is rare and often has t(11;14). FISH found t(11;14) in 7 of 8 IgM myelomas, a rate similar to IgE and non-secretory myeloma and higher than IgG or IgA myeloma.{12393502}
- In 17 patients, *CCND1*::*IGH* fusion was present in 13 of 16 tested (81%), the marrow plasma cells were lymphoplasmacytic in 8 of 17, CD19 was negative in all, CD20 was positive in 5 of 16 and CD56 in 4 of 16, and no case had *MYD88* L265P.{30266252}
- Clonal plasma cells that are CD19 negative and cyclin D1 positive (see cyclin D1), without a clonal B-cell component, favour IgM myeloma over Waldenström macroglobulinaemia. Plasma cell myeloma has the name multiple myeloma in ICC 2022.

### Marginal zone lymphomas
- The neoplastic B cells of extranodal, nodal and splenic marginal zone lymphoma are usually IgM positive. Splenic marginal zone lymphoma often coexpresses IgD (see IgD). Plasmacytic differentiation produces IgM-positive plasma cells with the light chain of the B cells, and a small serum IgM paraprotein occurs in a subset.
- Primary cutaneous marginal zone lymphoma has a common heavy chain class-switched subtype (IgG, IgA or IgE) and an uncommon IgM-positive subtype in the WHO 5th edition; ICC 2022 names it primary cutaneous marginal zone lymphoproliferative disorder. In 61 French patients with recurrent disease, 58 tumours were class switched and 3 were IgM positive and IgD negative; all 3 IgM-positive tumours were followed by transformation to diffuse large B-cell lymphoma or spread beyond the skin.{39628350} IgM expression in a cutaneous marginal zone infiltrate also raises the possibility of secondary skin involvement by a systemic lymphoma.

### Cold agglutinin disease
Cold agglutinin disease (WHO 5th edition; primary cold agglutinin disease in ICC 2022{36414803}) is a haemolytic anaemia caused by a monoclonal IgM cold agglutinin, usually kappa and encoded by *IGHV4-34*. In marrow from 54 patients, 40 showed small intraparenchymal nodules of monoclonal B cells that were CD20, surface IgM and IgD and CD27 positive, without plasmacytoid features, and the IgM-positive plasma cells lay outside the nodules. *MYD88* L265P was absent in 17 of 17 cases tested.{24143001}

### B-lymphoblastic leukaemia/lymphoma and Burkitt lymphoma
- Cytoplasmic mu without surface immunoglobulin defines the pre-B stage. Leukaemic blasts with this phenotype were found in 4 of 22 consecutive childhood acute lymphoblastic leukaemias.{305541} Flow cytometry for cytoplasmic mu is used to stage B-lymphoblastic leukaemia/lymphoma, although the WHO 5th edition does not use maturation stage to define subtypes.
- Burkitt lymphoma usually expresses surface IgM with light chain restriction and lacks TdT, a mature B-cell phenotype that helps separate it from B-lymphoblastic lymphoma (see TdT).

## Negative or weak staining
| Diagnosis | IgM | Other markers |
|---|---|---|
| **Plasma cell neoplasms** | | |
| Non-IgM myeloma and non-IgM MGUS | Negative | IgG, IgA or IgD; CD138 |
| **B-cell lymphomas** | | |
| Non-IgM lymphoplasmacytic lymphoma | Negative; *MYD88* L265P in 3 of 3{22931316} | IgG or IgA; CD19, CD20 |
| Primary cutaneous marginal zone lymphoma, class-switched | Negative in 58 of 61{39628350} | IgG, IgA or IgE |
| Classic Hodgkin lymphoma | Negative | CD30, CD15 |
| **Precursor B cells** | | |
| Early (pro-B) B-lymphoblastic leukaemia | Cytoplasmic mu negative | TdT, CD34, CD19 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Serum IgM in plasma and oedema gives interstitial background, and germinal centres show reticular staining of immune complexes on follicular dendritic cells. Count only cells with crisp cytoplasmic or membranous staining.
- An IgM paraprotein and IgM-positive plasma cells are not specific for lymphoplasmacytic lymphoma. Plasmacytic differentiation occurs in marginal zone lymphoma, chronic lymphocytic leukaemia/small lymphocytic lymphoma, follicular lymphoma and SOX11-negative mantle cell lymphoma, and *MYD88* testing helps.{26454445}
- A negative *MYD88* result does not exclude Waldenström macroglobulinaemia, since the mutation was absent in 5 of 54 patients in the original series,{22931316} and low tumour content in marrow lowers sensitivity.
- IgM myeloma can have lymphoplasmacytic morphology and an IgM paraprotein high enough to cause hyperviscosity, and can be misclassified as Waldenström macroglobulinaemia.{30266252}
- Crystal-storing histiocytosis can accompany small B-cell lymphomas with plasmacytic differentiation, and the crystal-laden histiocytes can hide the underlying lymphoma.{26454445} It also occurs with plasma cell neoplasms. The crystals are usually kappa light chain rather than IgM, so stain the histiocytes for light chains as well as heavy chains.
- Cold agglutinins cause red cell clumping in samples kept below body temperature, with spurious blood counts and agglutinates on the smear. Warm the sample before analysis.

## Synonyms
[[x-names]]
`,
  sources: {
    "36414803": article({
      pmid: "36414803",
      title: "Plasma cell neoplasms and related entities: evolution in diagnosis and classification",
      journal: "Virchows Arch",
      year: 2023,
      doi: "10.1007/s00428-022-03431-3",
    }),
    "22931316": article({
      pmid: "22931316",
      title: "MYD88 L265P somatic mutation in Waldenström's macroglobulinemia",
      journal: "N Engl J Med",
      year: 2012,
      doi: "10.1056/NEJMoa1200710",
    }),
    "26454445": article({
      pmid: "26454445",
      title: "The many faces of small B cell lymphomas with plasmacytic differentiation and the contribution of MYD88 testing",
      journal: "Virchows Arch",
      year: 2016,
      doi: "10.1007/s00428-015-1858-9",
    }),
    "37021542": article({
      pmid: "37021542",
      title: "IgM monoclonal gammopathy of undetermined significance: clinicopathologic features with and without IgM-related disorders",
      journal: "Haematologica",
      year: 2023,
      doi: "10.3324/haematol.2022.282389",
    }),
    "29342381": article({
      pmid: "29342381",
      title: "Long-Term Follow-up of Monoclonal Gammopathy of Undetermined Significance",
      journal: "N Engl J Med",
      year: 2018,
      doi: "10.1056/NEJMoa1709974",
    }),
    "12393502": article({
      pmid: "12393502",
      title: "Translocation t(11;14)(q13;q32) is the hallmark of IgM, IgE, and nonsecretory multiple myeloma variants",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2002-08-2436",
    }),
    "30266252": article({
      pmid: "30266252",
      title: "IgM plasma cell myeloma in the era of novel therapy: a clinicopathological study of 17 cases",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2018.09.008",
    }),
    "39628350": article({
      pmid: "39628350",
      title: "Recurrent primary cutaneous marginal zone lymphoma: a comparative study of initial tumours, recurrences, and outcomes in 61 patients",
      journal: "Histopathology",
      year: 2025,
      doi: "10.1111/his.15377",
    }),
    "24143001": article({
      pmid: "24143001",
      title: "Primary cold agglutinin-associated lymphoproliferative disease: a B-cell lymphoma of the bone marrow distinct from lymphoplasmacytic lymphoma",
      journal: "Haematologica",
      year: 2014,
      doi: "10.3324/haematol.2013.091702",
    }),
    "305541": article({
      pmid: "305541",
      title: "Pre-B-cell leukemia. A new phenotype of childhood lymphoblastic leukemia",
      journal: "N Engl J Med",
      year: 1978,
      doi: "10.1056/NEJM197804202981603",
    }),
  },
};
