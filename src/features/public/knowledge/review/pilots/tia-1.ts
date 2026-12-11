import type { Pilot } from "./types";
import { article } from "./sources";

/** TIA-1 (/m/tia-1): a drafted marker review, not yet reviewed. */
export const TIA1: Pilot = {
  slug: "tia-1",
  gene: "TIA1",
  markdown: `## Overview
T-cell intracellular antigen 1 (TIA-1) is a protein of the cytotoxic granules of NK cells and cytotoxic T cells, encoded by *TIA1* on 2p13. The monoclonal antibody that named it recognises a 15 kDa granule-associated protein that is present in resting cytotoxic cells and forms multimers after activation.{2104899} The full-length gene product is also an RNA-binding protein expressed in many cell types and a key component of cytoplasmic stress granules.{23401021} In haematopathology TIA-1 is read with granzyme B and perforin to place a T-cell or NK-cell neoplasm in the cytotoxic group. Granzyme B and perforin mark the activated state, while TIA-1 marks cells with cytotoxic potential whether or not they are activated, so TIA-1 is the most sensitive of the three. See granzyme B and perforin for the spectrum shared by all three markers; this page covers the settings in which TIA-1 is the marker that matters.

## Normal tissue
Coarse granular cytoplasmic staining of NK cells and of a subset of CD8-positive T cells. In blood, the antibody stained 20% to 36% of T cells, comprising 49% to 64% of CD8-positive T cells, with little or no staining of resting CD4-positive T cells. NK cell clones and CD8-positive cytotoxic clones stained strongly and activated CD4-positive clones more weakly.{2104899} Gamma delta T cells and many intestinal intraepithelial lymphocytes are positive. B cells, plasma cells, monocytes and epithelia are negative for the granular pattern.

> Scattered cytotoxic T cells and NK cells in tonsil, lymph node paracortex, splenic red pulp or intestinal mucosa are the internal positive control. Only discrete cytoplasmic granules are counted.

## Diagnostic use
### Defining a cytotoxic phenotype
In 205 lymphoid neoplasms stained on paraffin sections, TIA-1-positive granules were found in the tumour cells of 6 of 6 large granular lymphocytic leukaemias, 11 of 11 hepatosplenic T-cell lymphomas, 15 of 15 intestinal T-cell lymphomas, 8 of 9 nasal NK/T-cell lymphomas, 7 of 8 subcutaneous T-cell lymphomas and 12 of 19 T-cell anaplastic large cell lymphomas. Only 2 of 12 nodal peripheral T-cell lymphomas and 5 of 38 classic Hodgkin lymphomas were positive, and all B-cell neoplasms, T-lymphoblastic neoplasms, adult T-cell leukaemia/lymphomas and CD4-positive cutaneous T-cell lymphomas were negative.{9176382} In 8 enteropathy-associated T-cell lymphomas, TIA-1 stained most tumour cells in every case and granzyme B was positive in 6, usually in fewer cells.{9363445} A tumour that is TIA-1 positive and granzyme B negative has a non-activated cytotoxic phenotype and is still classed as cytotoxic.

### Lymphomas with a non-activated cytotoxic phenotype
- Hepatosplenic T-cell lymphoma (same name in WHO 5th edition and ICC 2022). TIA-1 expression is an essential criterion in WHO 5th edition, while granzyme B and perforin are usually negative. All 11 cases in the series above were TIA-1 positive.{9176382} See CD8 for the full phenotype.
- Primary cutaneous acral CD8-positive T-cell lymphoproliferative disorder (WHO 5th edition; the ICC 2022 term, primary cutaneous acral CD8+ T-cell lymphoproliferative disorder, was not checked). The 4 index cases on the ear were dense dermal infiltrates of medium-sized CD8-positive T cells that were TIA-1 positive and granzyme B negative, clonal in all 3 cases tested and clinically indolent.{18043044}

### T-large granular lymphocytic leukaemia
WHO 5th edition uses T-large granular lymphocytic leukaemia; the ICC 2022 term, T-cell large granular lymphocytic leukemia, was not checked. On trephine biopsies from 36 patients, interstitial clusters of at least 8 TIA-1-positive lymphocytes were present in 75% compared with 12% of 25 controls with cytopenias. Linear intrasinusoidal arrays of CD8, TIA-1 or granzyme B positive cells were seen in 67% of cases and in no controls.{11756181} TIA-1 and CD8 show the infiltrate better than CD57 or CD56, which did not help in that study.

### Subcutaneous panniculitis-like T-cell lymphoma
In 16 cases, the tumour cells rimming fat spaces showed intense diffuse staining for TIA-1 and perforin; 13 were CD8 positive. Seven benign panniculitides had only occasional TIA-1-positive cells, and 2 CD4-positive peripheral T-cell lymphomas involving subcutis were negative.{9563791} The name is now reserved for the CD8-positive alpha beta tumour in WHO 5th edition and ICC 2022 (see CD8).

### Intestinal T-cell lymphomas
Enteropathy-associated T-cell lymphoma and monomorphic epitheliotropic intestinal T-cell lymphoma have the same names in WHO 5th edition and ICC 2022, and both are TIA-1 positive.{9363445}{9176382} TIA-1 also stains the intraepithelial lymphocytes of the adjacent mucosa, so a positive stain does not separate tumour from background; morphology, CD8, CD56 and clonality do (see CD8).

### Cutaneous CD30-positive and epidermotropic lymphomas
- Lymphomatoid papulosis types D and E are CD8 positive and usually express cytotoxic markers. A cytotoxic profile does not separate the types: in an earlier study, all 9 cases of lymphomatoid papulosis, which were CD4 positive, expressed TIA-1 and granzyme B in variable numbers of tumour cells, as did 10 of 14 primary cutaneous CD30-positive large T-cell lymphomas.{9347791} Type D mimics primary cutaneous CD8-positive aggressive epidermotropic cytotoxic T-cell lymphoma and type E mimics an angiocentric NK/T-cell lymphoma, so clinical history decides.
- Mycosis fungoides. With more than 10% positive tumour cells as the threshold, TIA-1 was expressed in 45% and granzyme B in 19% of 74 biopsies. TIA-1 was found in 35% of patches and plaques, 55% of tumours without blastic transformation and 75% of transformed tumours. Cytotoxic expression in early-stage disease had no effect on survival.{10233858} Cytotoxic mycosis fungoides is therefore a phenotype, not a separate entity.

### Classic Hodgkin lymphoma with cytotoxic markers
Hodgkin and Reed-Sternberg cells rarely express cytotoxic molecules; 5 of 38 classic Hodgkin lymphomas were TIA-1 positive in one series.{9176382} In 324 cases, the 27 with T-cell antigens or cytotoxic molecules (TIA-1 or granzyme B) in the Hodgkin and Reed-Sternberg cells had a significantly worse prognosis, which held on multivariate analysis.{16954517} TIA-1-positive Hodgkin-like cells should prompt exclusion of ALK-negative anaplastic large cell lymphoma and of peripheral T-cell lymphoma with Hodgkin-like cells (see CD30 and CD15).

### TIA1 outside lymphoma
Outside cytotoxic granules, TIA1 binds mRNA and collects untranslated transcripts into stress granules during cellular stress. Welander distal myopathy, a classic autosomal dominant distal myopathy, is caused by the *TIA1* p.E384K mutation. The mutant protein mildly increased stress granule abundance in cultured cells, and muscle biopsies showed focal accumulation of TIA1 in atrophic and vacuolated fibres.{23401021} The disease is of late adult onset and is found almost only in families of Swedish or Finnish descent.

## Negative or weak staining
| Diagnosis | TIA-1 | Other markers |
|---|---|---|
| **Lymphoid neoplasms** | | |
| B-cell neoplasms | Negative in tumour cells{9176382} | CD20, PAX5 |
| T-lymphoblastic leukaemia/lymphoma | Negative{9176382} | TdT, CD1a, CD34 |
| Adult T-cell leukaemia/lymphoma | Negative{9176382} | CD4, CD25, HTLV-1 |
| Nodal peripheral T-cell lymphomas, most | Positive in 2 of 12{9176382} | CD4, PD1, GATA3 |
| Mycosis fungoides, patch and plaque | Positive in 35% of 50 biopsies{10233858} | CD4, loss of CD7 |
| Classic Hodgkin lymphoma | Positive in 5 of 38{9176382} | CD30, CD15, weak PAX5 |
| **Reactive** | | |
| Benign panniculitis | Occasional positive cells{9563791} | Mixed CD4 and CD8, B-cell aggregates |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive cytotoxic T cells are abundant in viral infections, Kikuchi lymphadenitis, coeliac disease, lupus panniculitis and many tumours. Count only cells with tumour morphology, and compare with CD3, CD8 and CD56 on serial sections or a double stain.
- In marrow, scattered TIA-1-positive cells are normal; clusters were present in 12% of control trephines.{11756181} Interpret clusters with blood counts, flow cytometry and *TRG* or *TRB* clonality.
- Because the TIA1 protein is present in most cells, some antibody lots and retrieval conditions give a faint diffuse or nuclear blush in non-lymphoid cells. This is not the granular cytotoxic pattern and should not be scored.
- A TIA-1-positive, granzyme B-negative profile does not mean a tumour is non-cytotoxic. It is the expected profile of hepatosplenic T-cell lymphoma and of the acral CD8-positive lesion.{18043044}
- TIA-1 positivity in Hodgkin-like cells raises the possibility of a T-cell lymphoma, and when it occurs in classic Hodgkin lymphoma it carries an adverse prognosis.{16954517}

## Synonyms
[[x-names]]
`,
  sources: {
    "2104899": article({
      pmid: "2104899",
      title: "A monoclonal antibody reactive with a 15-kDa cytoplasmic granule-associated protein defines a subpopulation of CD8+ T lymphocytes",
      journal: "J Immunol",
      year: 1990,
      doi: null,
    }),
    "23401021": article({
      pmid: "23401021",
      title: "Welander distal myopathy is caused by a mutation in the RNA-binding protein TIA1",
      journal: "Ann Neurol",
      year: 2013,
      doi: "10.1002/ana.23831",
    }),
    "9176382": article({
      pmid: "9176382",
      title: "TIA-1 expression in lymphoid neoplasms. Identification of subsets with cytotoxic T lymphocyte or natural killer cell differentiation",
      journal: "Am J Pathol",
      year: 1997,
      doi: null,
    }),
    "9363445": article({
      pmid: "9363445",
      title: "Enteropathy-associated T-cell lymphomas have a cytotoxic T-cell phenotype",
      journal: "Histopathology",
      year: 1997,
      doi: "10.1046/j.1365-2559.1997.2660862.x",
    }),
    "18043044": article({
      pmid: "18043044",
      title: "Indolent CD8-positive lymphoid proliferation of the ear: a distinct primary cutaneous T-cell lymphoma?",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e318068b527",
    }),
    "11756181": article({
      pmid: "11756181",
      title: "Distinct bone marrow findings in T-cell granular lymphocytic leukemia revealed by paraffin section immunoperoxidase stains for CD8, TIA-1, and granzyme B",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.1.268",
    }),
    "9563791": article({
      pmid: "9563791",
      title: "Subcutaneous panniculitic T-cell lymphoma is a tumor of cytotoxic T lymphocytes",
      journal: "Hum Pathol",
      year: 1998,
      doi: "10.1016/s0046-8177(98)90122-8",
    }),
    "9347791": article({
      pmid: "9347791",
      title: "Most primary cutaneous CD30-positive lymphoproliferative disorders have a CD4-positive cytotoxic T-cell phenotype",
      journal: "J Invest Dermatol",
      year: 1997,
      doi: "10.1111/1523-1747.ep12337633",
    }),
    "10233858": article({
      pmid: "10233858",
      title: "Expression of cytotoxic proteins by neoplastic T cells in mycosis fungoides increases with progression from plaque stage to tumor stage disease",
      journal: "Am J Pathol",
      year: 1999,
      doi: "10.1016/S0002-9440(10)65372-2",
    }),
    "16954517": article({
      pmid: "16954517",
      title: "Prognostic significance of T-cell or cytotoxic molecules phenotype in classical Hodgkin's lymphoma: a clinicopathologic study",
      journal: "J Clin Oncol",
      year: 2006,
      doi: "10.1200/JCO.2006.06.5342",
    }),
  },
};
