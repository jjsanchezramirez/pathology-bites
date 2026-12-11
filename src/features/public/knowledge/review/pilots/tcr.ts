import type { Pilot } from "./types";
import { article } from "./sources";

/** TCR (/m/tcr): a drafted marker review, not yet reviewed. */
export const TCR: Pilot = {
  slug: "tcr",
  gene: "TRBC1",
  markdown: `## Overview
The T-cell receptor (TCR) is the antigen receptor of T cells. It is a heterodimer of either alpha and beta chains or gamma and delta chains, and it sits on the cell surface with the CD3 complex (see CD3). The beta constant region is encoded by two alternative genes, *TRBC1* and *TRBC2* on 7q34; the delta chain (*TRDC*) lies inside the alpha locus on 14q11.2, so a T cell that rearranges alpha deletes delta. In tissue sections the TCR is read with two families of antibodies: beta F1, which recognises the constant region of the beta chain, and antibodies to the constant regions of TCR gamma or TCR delta. Together they assign a T-cell lymphoma to the alpha beta or gamma delta lineage, or show that it expresses no TCR at all (TCR silent). In flow cytometry, an antibody specific for the TRBC1 constant region gives a rapid surrogate for clonality.

## Normal tissue
Most mature T cells in blood, lymph node, spleen and tonsil are alpha beta and stain with beta F1. Gamma delta T cells are a small minority in blood and lymphoid tissue but are concentrated in epithelia and in the splenic red pulp; they form a larger share of the intraepithelial lymphocytes of the gut and are present in skin. Thymocytes express TCR from the cortical stage onward. NK cells, B cells, histiocytes and epithelial cells are TCR negative. Both TCR stains are membranous and cytoplasmic.

> Background T cells are the internal control. In most biopsies nearly all reactive T cells are beta F1 positive and only scattered cells are TCR gamma or TCR delta positive. A gamma delta stain should show these scattered cells before a negative tumour result is accepted.

## Diagnostic use
### Primary cutaneous gamma delta T-cell lymphoma
The name is the same in the WHO 5th edition and the ICC 2022. The WHO essential criteria are a clonal CD3-positive, TCR gamma delta positive T-cell proliferation in skin or subcutis, absence of EBV, and exclusion of lymphomatoid papulosis and classic mycosis fungoides. The cells are beta F1 negative cytotoxic T cells and are usually CD4 and CD8 negative. Among 104 cutaneous T-cell lymphomas stained for TCR delta, the 33 gamma delta cases had much shorter survival, and TCR delta expression was the factor most closely tied to death in multivariate analysis.{12522013} Within the gamma delta group, subcutaneous involvement showed a trend toward shorter survival than an epidermotropic or dermal pattern.{12522013}

### Mycosis fungoides and other cutaneous lymphomas with a gamma delta phenotype
A gamma delta phenotype is not confined to primary cutaneous gamma delta T-cell lymphoma.
- Among 146 primary cutaneous T-cell lymphomas stained for TCR gamma, 12 (8.2%) were positive: 5 primary cutaneous gamma delta T-cell lymphomas, 2 mycosis fungoides and 5 lymphomatoid papulosis type D. All 5 patients with the lymphoma and one with mycosis fungoides died, while the other patients were alive, and 5 of the 12 positive cases also expressed beta F1.{23348211}
- In 13 patients whose gamma delta lymphoma was mainly epidermotropic, median survival was not reached, whereas all 5 followed patients with dermal and subcutaneous disease died, with a median survival of 10 months.{27879514}
- Clinical presentation, the depth of the infiltrate and the course decide the diagnosis. TCR gamma positivity alone does not mean primary cutaneous gamma delta T-cell lymphoma.

### Subcutaneous panniculitis-like T-cell lymphoma
Subcutaneous panniculitis-like T-cell lymphoma is an alpha beta lymphoma by definition in the WHO 5th edition and the ICC 2022, and absence of TCR gamma delta is an essential WHO criterion. In the EORTC study of 83 cases, the 63 alpha beta tumours were CD8 and beta F1 positive with a 5-year overall survival of 82%, while the 20 gamma delta tumours were beta F1 negative with a 5-year survival of 11%.{17934071} A panniculitic T-cell lymphoma therefore needs both beta F1 and a gamma delta stain. CD8, CD56 and survival details are on the CD8 page.

### Hepatosplenic T-cell lymphoma
The WHO 5th edition uses hepatosplenic T-cell lymphoma (ICC 2022 name not checked against the ICC text). Most cases are gamma delta, a minority are alpha beta and a few are TCR silent. In 14 hepatosplenic lymphomas of alpha beta type, the clinical and pathological picture matched the gamma delta form, apart from a female predominance and a wider age range, and 2 of 4 tested cases had isochromosome 7q.{11224598} A beta F1-positive sinusoidal cytotoxic lymphoma of liver, spleen and marrow can still be hepatosplenic T-cell lymphoma.

### Monomorphic epitheliotropic intestinal T-cell lymphoma
The WHO 5th edition uses monomorphic epitheliotropic intestinal T-cell lymphoma (ICC 2022 name not checked against the ICC text). In 60 cases from the Asia Pacific region, TCR expression was silent or could not be assessed in 40%; among the rest, alpha beta exceeded gamma delta by 1.6 to 1. Most CD8-positive cases carried the CD8 alpha alpha homodimer of normal intraepithelial lymphocytes, whatever the TCR lineage.{23399895} TCR lineage does not define this lymphoma.

### Extranodal NK/T-cell lymphoma
The WHO 5th edition uses extranodal NK/T-cell lymphoma; the ICC 2022 keeps extranodal NK/T-cell lymphoma, nasal type. Most cases are TCR silent. In 67 cases from Thailand, 70% were negative for TCR beta and gamma and, when tested, delta (presumed NK origin), 5% were gamma delta, 3% alpha beta, 1% expressed both, and 21% could not be assessed. All cases were EBV positive. The NK-type tumours were more often CD56 positive than the T-cell type (83% versus 33%), and only alpha beta cases were CD5 positive.{22314189}

### T-cell large granular lymphocytic leukaemia
The WHO 5th edition uses T-large granular lymphocytic leukaemia and the ICC 2022 T-cell large granular lymphocytic leukaemia. Most cases are alpha beta and a minority are gamma delta. Adding a TRBC1 antibody to a flow cytometry panel showed clonal T cells in all 56 cases studied, whereas restricted killer immunoglobulin-like receptor expression did so in only 27%. Five of 34 reactive lymphocytoses had small T-cell clones of uncertain significance, and all 20 chronic lymphoproliferative disorders of NK cells were TRBC1 negative.{33438036}

### TRBC1 flow cytometry for clonality
Each alpha beta T cell uses either *TRBC1* or *TRBC2*, much as a B cell uses kappa or lambda. Normal T cells are a mixture, and a clone is restricted to one. In 164 clinical samples studied with antibodies to both TRBC1 and TRBC2, every T-cell neoplasm was restricted except 8 (13%) that lacked TRBC entirely. Single TRBC1 staining produced spurious dim subsets in 15% of specimens, which dual staining resolved.{38424120} The method applies only to alpha beta T cells; gamma delta and TCR-silent populations need other assays.

## Negative or weak staining
| Diagnosis | beta F1 | TCR gamma or delta | Other markers |
|---|---|---|---|
| **Gamma delta lymphomas** | | | |
| Primary cutaneous gamma delta T-cell lymphoma | Negative{17934071} | Positive{12522013} | CD56, cytotoxic markers |
| Hepatosplenic T-cell lymphoma, gamma delta type | Negative | Positive | CD56, TIA-1; CD5 negative |
| **TCR silent** | | | |
| Extranodal NK/T-cell lymphoma, NK type | Negative{22314189} | Negative{22314189} | CD56, cytotoxic markers, EBER |
| Monomorphic epitheliotropic intestinal T-cell lymphoma, subset | Negative{23399895} | Negative{23399895} | CD8, CD56, MATK |
| Anaplastic large cell lymphoma | Often negative | Usually negative | CD30, ALK; see CD3 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive gamma delta T cells are normal in skin, gut epithelium and splenic red pulp. In 15 cases of non-neoplastic panniculitis the infiltrate was mainly alpha beta with fewer, scattered gamma delta cells, while in 2 gamma delta lymphomas the atypical cells were gamma delta and the reactive cells alpha beta.{19461088} Judge the atypical cells, not the total count.
- A TCR gamma-positive cutaneous infiltrate is not always primary cutaneous gamma delta T-cell lymphoma. Mycosis fungoides and lymphomatoid papulosis can be gamma delta, and mainly epidermotropic gamma delta lymphomas did better than dermal and subcutaneous ones, although a subset behaved more aggressively than typical mycosis fungoides.{23348211}{27879514}
- Co-expression of beta F1 and TCR gamma occurs in some cutaneous lymphomas.{23348211} Read both stains on the same population before assigning a lineage.
- Absent beta F1 and absent TCR gamma or delta means TCR silent, which suggests NK lineage, anaplastic large cell lymphoma or a TCR-silent T-cell lymphoma, not a technical failure, provided background T cells stain.{22314189}
- Small TRBC-restricted CD8-positive subsets occur without a T-cell neoplasm and should not be called lymphoma on flow cytometry alone.{33438036}{38424120}
- TCR lineage is not a diagnosis. Subcutaneous panniculitis-like T-cell lymphoma is alpha beta by definition, but hepatosplenic and intestinal T-cell lymphomas occur in both lineages.{11224598}{23399895}

## Synonyms
[[x-names]]
`,
  sources: {
    "12522013": article({
      pmid: "12522013",
      title: "Gamma-delta T-cell phenotype is associated with significantly decreased survival in cutaneous T-cell lymphoma",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2002-05-1597",
    }),
    "23348211": article({
      pmid: "23348211",
      title: "TCR-γ expression in primary cutaneous T-cell lymphomas",
      journal: "Am J Surg Pathol",
      year: 2013,
      doi: "10.1097/PAS.0b013e318275d1a2",
    }),
    "27879514": article({
      pmid: "27879514",
      title:
        "Primary Cutaneous T-Cell Lymphomas Showing Gamma-Delta (γδ) Phenotype and Predominantly Epidermotropic Pattern are Clinicopathologically Distinct From Classic Primary Cutaneous γδ T-Cell Lymphomas",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000768",
    }),
    "17934071": article({
      pmid: "17934071",
      title:
        "Subcutaneous panniculitis-like T-cell lymphoma: definition, classification, and prognostic factors: an EORTC Cutaneous Lymphoma Group Study of 83 cases",
      journal: "Blood",
      year: 2008,
      doi: "10.1182/blood-2007-04-087288",
    }),
    "11224598": article({
      pmid: "11224598",
      title: "Hepatosplenic alphabeta T-cell lymphomas: a report of 14 cases and comparison with hepatosplenic gammadelta T-cell lymphomas",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200103000-00002",
    }),
    "23399895": article({
      pmid: "23399895",
      title: "Type II EATL (epitheliotropic intestinal T-cell lymphoma): a neoplasm of intra-epithelial T-cells with predominant CD8αα phenotype",
      journal: "Leukemia",
      year: 2013,
      doi: "10.1038/leu.2013.41",
    }),
    "22314189": article({
      pmid: "22314189",
      title:
        "Extranodal NK/T-cell lymphoma, nasal type, includes cases of natural killer cell and αβ, γδ, and αβ/γδ T-cell origin: a comprehensive clinicopathologic and phenotypic study",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31824433d8",
    }),
    "33438036": article({
      pmid: "33438036",
      title:
        "Single-Antibody Evaluation of T-Cell Receptor β Constant Chain Monotypia by Flow Cytometry Facilitates the Diagnosis of T-Cell Large Granular Lymphocytic Leukemia",
      journal: "Am J Clin Pathol",
      year: 2021,
      doi: "10.1093/ajcp/aqaa214",
    }),
    "38424120": article({
      pmid: "38424120",
      title: "Dual T-cell constant β chain (TRBC)1 and TRBC2 staining for the identification of T-cell neoplasms by flow cytometry",
      journal: "Blood Cancer J",
      year: 2024,
      doi: "10.1038/s41408-024-01002-0",
    }),
    "19461088": article({
      pmid: "19461088",
      title: "Percentage of γδ T cells in panniculitis by paraffin immunohistochemical analysis",
      journal: "Am J Clin Pathol",
      year: 2009,
      doi: "10.1309/AJCPMG37MXKYPUBE",
    }),
  },
};
