import type { Pilot } from "./types";
import { article } from "./sources";

/** Granzyme B (/m/granzyme-b): a drafted marker review, not yet reviewed. */
export const GRANZYMEB: Pilot = {
  slug: "granzyme-b",
  gene: "GZMB",
  markdown: `## Overview
Granzyme B is a serine protease stored in the cytotoxic granules of NK cells and cytotoxic T cells, encoded by *GZMB* on 14q12. After degranulation it enters the target cell through pores formed by perforin and cleaves caspases and other substrates, which leads to apoptosis. Antibodies give a granular cytoplasmic stain. In haematopathology granzyme B is read with TIA-1 and perforin to assign a mature T-cell or NK-cell neoplasm to the cytotoxic group. TIA-1 is present in resting and activated cytotoxic cells, whereas granzyme B and perforin mark the activated state, so the three markers together give both the lineage programme and its stage of activation.{9363445}

## Normal tissue
Granular cytoplasmic staining of NK cells and of a subset of CD8-positive and gamma delta T cells in splenic red pulp, lymph node paracortex, tonsil, intestinal mucosa and bone marrow. Most CD4-positive T cells, naive T cells, B cells, histiocytes and epithelia are negative. Plasmacytoid dendritic cells are a non-lymphoid source and can contain abundant granzyme B.{19965634} They are increased in Kikuchi lymphadenitis, lupus and other inflammatory settings (see CD123).

> Scattered NK cells and cytotoxic T cells in splenic red pulp, tonsil or reactive lymph node are the internal positive control. Positive cells show discrete cytoplasmic granules rather than a diffuse blush.

## Diagnostic use
### Defining a cytotoxic phenotype
A lymphoma is classed as cytotoxic when the tumour cells express at least one of TIA-1, granzyme B or perforin. In 8 enteropathy-associated T-cell lymphomas, TIA-1 stained most tumour cells in every case, while granzyme B was present in 6 cases and usually in fewer cells. The authors linked this difference to arrest of the tumour cells at different stages of activation.{9363445} A TIA-1-positive, granzyme B-negative tumour therefore has a non-activated cytotoxic phenotype; it is not a non-cytotoxic tumour. See CD8 and CD56 for the lineage antigens that go with these markers.

### Extranodal NK/T-cell lymphoma
WHO 5th edition uses extranodal NK/T-cell lymphoma; ICC 2022 retains extranodal NK/T-cell lymphoma, nasal type. In a tissue microarray of 84 cases, granzyme B was positive in 83%, perforin in 86% of 77 tested, TIA-1 in 90% and EBER in 87%, while CD56 was positive in only 58% of 79.{18701406} In a CD56-negative angiocentric lymphoma, cytotoxic markers with EBER and cytoplasmic CD3 support the diagnosis; see CD56, CD3 and EBV.

### Anaplastic large cell lymphoma
- In 25 ALCLs of T-cell or null-cell phenotype, 23 contained granzyme B protein or perforin transcripts in the tumour cells. Most null-cell cases had a clonal *TRB* rearrangement. None of 7 anaplastic large B-cell lymphomas expressed cytotoxic molecules.{8916967} Granzyme B therefore supports T lineage in an ALCL that has lost CD3 and other T-cell antigens.
- ALK-positive ALCL is cytotoxic in most cases. ALK-negative ALCL varies with its genetic group: tumours lacking both *ALK* and *DUSP22* rearrangement with phospho-STAT3 expression frequently expressed cytotoxic molecules,{36315833} whereas *DUSP22*-rearranged tumours often lack them (see CD30 and ALK1).
- Breast implant-associated ALCL has the same name in WHO 5th edition and ICC 2022. In 4 seroma-associated cases the tumour cells expressed CD30, EMA, clusterin and cytotoxic granule proteins and were ALK negative.{18223553}

### Hepatosplenic T-cell lymphoma
This tumour is the model of the non-activated cytotoxic phenotype: TIA-1 positive and granzyme B negative in a series of 21 patients{12907441} (see CD8 for the full phenotype). The WHO 5th edition records granzyme B in a minority of cases, so a few positive cells do not exclude the diagnosis when morphology, sinusoidal distribution and TCR delta fit.

### Cutaneous cytotoxic lymphomas
- Subcutaneous panniculitis-like T-cell lymphoma (CD8-positive, alpha beta) typically expresses TIA-1, granzyme B and perforin.
- Primary cutaneous gamma delta T-cell lymphoma expresses at least one cytotoxic protein and is usually CD4 and CD8 negative.
- Primary cutaneous CD8-positive aggressive epidermotropic cytotoxic T-cell lymphoma is cytotoxic, whereas primary cutaneous acral CD8-positive T-cell lymphoproliferative disorder is TIA-1 positive and granzyme B negative (see CD8).
- Cytotoxic markers are also expressed by lymphomatoid papulosis type D and by CD8-positive mycosis fungoides, so a cytotoxic profile in skin is interpreted with the clinical presentation.

### Aggressive NK-cell leukaemia
WHO 5th edition uses aggressive NK-cell leukaemia (ICC 2022: aggressive NK-cell leukemia). In 22 cases the leukaemic cells were CD2 positive, surface CD3 negative, CD16 and CD56 positive and TCR negative; EBV was present in 11 of 13 tested and median survival was 58 days.{14961041} Cytotoxic molecules are positive, as they are in T-cell and NK-cell large granular lymphocytic leukaemia, so granzyme B does not separate these diseases. Clinical presentation, EBER, CD16 and clonality do.

### Intestinal T-cell lymphomas
Enteropathy-associated T-cell lymphoma and monomorphic epitheliotropic intestinal T-cell lymphoma have the same names in WHO 5th edition and ICC 2022. Both are cytotoxic: the former is usually CD4 and CD8 negative and expresses TIA-1, granzyme B and perforin, and the latter is usually CD8 and CD56 positive, with perforin less consistent than TIA-1 and granzyme B.

### Peripheral T-cell lymphoma, NOS
In 100 nodal cases, 41 expressed TIA-1 or granzyme B. Cytotoxic cases had more B symptoms (68% against 35%), more marrow involvement (33% against 9%), more EBV positivity (51% against 2%), a lower complete remission rate (30% against 63%) and shorter overall survival, which held on multivariate analysis.{16160469} WHO 5th edition lists a cytotoxic profile among adverse factors and describes an aggressive cytotoxic subset within the PTCL-TBX21 group. EBV-positive cytotoxic nodal tumours are now a separate entity: EBV-positive nodal T- and NK-cell lymphoma in WHO 5th edition (primary nodal EBV-positive T-cell/NK-cell lymphoma in ICC 2022).

### Plasmacytoid dendritic cell neoplasms
Plasmacytoid dendritic cells contain granzyme B,{19965634} and a cutaneous infiltrate of mature plasmacytoid dendritic cells in acute myeloid leukaemia expressed granzyme B with CD123, CD303, CD2AP and TCL1.{21883371} Granzyme B is also reported in a subset of blastic plasmacytoid dendritic cell neoplasms (same name in WHO 5th edition and ICC 2022). In a CD4-positive, CD56-positive blastic infiltrate, granzyme B therefore does not indicate NK-cell lineage; CD123, TCF4 and TCL1 identify the plasmacytoid dendritic cell origin (see CD123).

## Negative or weak staining
| Diagnosis | Granzyme B | Other markers |
|---|---|---|
| **Cytotoxic lymphomas with a non-activated phenotype** | | |
| Hepatosplenic T-cell lymphoma | Usually negative{12907441} | TIA-1, CD56, TCR delta |
| Primary cutaneous acral CD8-positive T-cell lymphoproliferative disorder | Negative | TIA-1, CD8, dot-like CD68 |
| **Non-cytotoxic T-cell lymphomas** | | |
| Peripheral T-cell lymphoma, NOS, subset | Negative for both granzyme B and TIA-1 in 59 of 100{16160469} | CD3, CD4, GATA3 |
| ALK-negative ALCL with *DUSP22* rearrangement | Often negative | CD30, *DUSP22* FISH |
| Nodal T follicular helper cell lymphoma, angioimmunoblastic type | Negative in tumour cells | PD1, CXCL13, ICOS, CD10 |
| Mycosis fungoides, classic | Negative | CD4, loss of CD7 |
| **Other** | | |
| Classic Hodgkin lymphoma | Usually negative; cytotoxic molecules in 5 of 57{8916967} | CD30, CD15, weak PAX5 |
| Anaplastic large B-cell lymphoma | Negative in 7 of 7{8916967} | CD20, PAX5, CD30 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive cytotoxic T cells and NK cells are abundant in infectious mononucleosis and other viral infections, drug reactions, Kikuchi lymphadenitis, coeliac disease and around many carcinomas and lymphomas. Score only cells with tumour morphology, ideally on a double stain or by comparison with CD3, CD8 and CD56.
- A negative granzyme B stain does not exclude a cytotoxic lymphoma. TIA-1 is more sensitive and was positive in all 8 enteropathy-associated T-cell lymphomas when granzyme B was positive in 6.{9363445} Use TIA-1, granzyme B and perforin together.
- Plasmacytoid dendritic cells express granzyme B.{19965634}{21883371} Clusters of these cells in lupus, Kikuchi lymphadenitis or a myeloid neoplasm can be mistaken for cytotoxic lymphocytes.
- Hodgkin-like cells that express cytotoxic molecules raise the possibility of a T-cell lymphoma with Hodgkin-like cells or ALCL; such expression was found in a minority of cases called Hodgkin lymphoma.{8916967}
- A cytotoxic profile in PTCL, NOS is an adverse prognostic finding{16160469} but has no agreed scoring threshold. Report which markers were positive and in what proportion of tumour cells.

## Synonyms
[[x-names]]
`,
  sources: {
    "9363445": article({
      pmid: "9363445",
      title: "Enteropathy-associated T-cell lymphomas have a cytotoxic T-cell phenotype",
      journal: "Histopathology",
      year: 1997,
      doi: "10.1046/j.1365-2559.1997.2660862.x",
    }),
    "19965634": article({
      pmid: "19965634",
      title: "Granzyme B produced by human plasmacytoid dendritic cells suppresses T-cell expansion",
      journal: "Blood",
      year: 2010,
      doi: "10.1182/blood-2009-07-235382",
    }),
    "18701406": article({
      pmid: "18701406",
      title: "Immunohistochemical characterization of nasal-type extranodal NK/T-cell lymphoma using a tissue microarray: an analysis of 84 cases",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/V561QTM6854W4WAV",
    }),
    "8916967": article({
      pmid: "8916967",
      title: "Anaplastic large-cell lymphomas of T-cell and null-cell phenotype express cytotoxic molecules",
      journal: "Blood",
      year: 1996,
      doi: null,
    }),
    "36315833": article({
      pmid: "36315833",
      title:
        "JAK/STAT3 Signaling Activation Related to Distinct Clinicopathologic Features in Systemic ALK- Anaplastic Large Cell Lymphomas: New Insights into Their Heterogeneity",
      journal: "Am J Surg Pathol",
      year: 2023,
      doi: "10.1097/PAS.0000000000001995",
    }),
    "18223553": article({
      pmid: "18223553",
      title: "Seroma-associated primary anaplastic large-cell lymphoma adjacent to breast implants: an indolent T-cell lymphoproliferative disorder",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.3801024",
    }),
    "12907441": article({
      pmid: "12907441",
      title: "Hepatosplenic gammadelta T-cell lymphoma is a rare clinicopathologic entity with poor outcome: report on a series of 21 patients",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2003-05-1675",
    }),
    "14961041": article({
      pmid: "14961041",
      title: "Aggressive natural killer-cell leukemia revisited: large granular lymphocyte leukemia of cytotoxic NK cells",
      journal: "Leukemia",
      year: 2004,
      doi: "10.1038/sj.leu.2403262",
    }),
    "16160469": article({
      pmid: "16160469",
      title: "Clinicopathologic and prognostic significance of cytotoxic molecule expression in nodal peripheral T-cell lymphoma, unspecified",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000173238.17331.6b",
    }),
    "21883371": article({
      pmid: "21883371",
      title:
        "Cutaneous accumulation of plasmacytoid dendritic cells associated with acute myeloid leukemia: a rare condition distinct from blastic plasmacytoid dendritic cell neoplasm",
      journal: "J Cutan Pathol",
      year: 2011,
      doi: "10.1111/j.1600-0560.2011.01777.x",
    }),
  },
};
