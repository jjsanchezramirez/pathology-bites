import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** IRF4 (/m/protein-irf4): a drafted marker review, not yet reviewed. */
export const IRF4: Pilot = {
  slug: "protein-irf4",
  gene: "IRF4",
  markdown: `## Overview
IRF4 (interferon regulatory factor 4), also known as MUM1 (multiple myeloma oncogene 1), is a transcription factor encoded by *IRF4* on 6p25.3. The gene was identified as the partner of the immunoglobulin heavy chain locus in the t(6;14)(p25;q32) of plasma cell myeloma. IRF4 directs B cells leaving the germinal centre towards plasma cell differentiation and is induced in T cells by antigen receptor activation. Staining is nuclear, sometimes with weaker cytoplasmic staining; the antibody is often referred to by its MUM1p clone. In haematopathology IRF4 is read as the non-germinal centre marker of the Hans algorithm, as a marker of late germinal centre, post-germinal centre and plasmacytic differentiation, as a marker of activated T cells and Hodgkin and Reed-Sternberg cells, and as the defining protein of large B-cell lymphoma with *IRF4* rearrangement. Protein expression does not indicate an *IRF4* rearrangement. See BCL6 and CD10 for the other Hans markers, and LEF1 for the immunohistochemical surrogate of *DUSP22* rearrangement in anaplastic large cell lymphoma.

## Normal tissue
In reactive lymph nodes the MUM1p antibody stained plasma cells and a small fraction of germinal centre B cells, mostly in the light zone, ranging in appearance from centrocytes to plasmablasts. These cells were BCL6 and Ki-67 negative, unlike the bulk of germinal centre B cells (BCL6 and Ki-67 positive); mantle zone B cells were negative for all three. Activated T cells were also positive, and their staining generally followed CD30.{10706878} In a second series the MUM1-positive germinal centre B cells made up about 7.9% of the germinal centre population, and mitogen stimulation induced MUM1 in blood B and T cells.{10720141} Resting T cells, naive and marginal zone B cells and histiocytes are negative.

> Plasma cells are the internal positive control and stain strongly. Light zone cells of a reactive germinal centre are a weaker positive control. Most germinal centre cells and the mantle zone are internal negative controls.

## Diagnostic use
### Diffuse large B-cell lymphoma: cell of origin
- In the Hans algorithm CD10, BCL6 and IRF4 (MUM1) are each scored positive when 30% or more of tumour cells stain.{WHO-DLBCL} IRF4 decides only tumours that are CD10 negative and BCL6 positive: IRF4 negative is germinal centre B-cell (GCB) type and IRF4 positive is non-GCB type. CD10-negative, BCL6-negative tumours are non-GCB whatever the IRF4 result. In the original tissue microarray series MUM1 expression was associated with worse overall survival; the GCB and non-GCB survival figures are on the CD10 page.{14504078}
- Concordance of the Hans algorithm with gene expression profiling is 72% to 86% across studies, and gene expression profiling remains the reference method.{WHO-DLBCL} In a comparison of 84 CHOP-treated cases, the Hans algorithm agreed with gene expression profiling in about 80% of cases, while an algorithm that added GCET1 and FOXP1 to CD10, BCL6 and MUM1 reached 93%. Five of 7 primary mediastinal large B-cell lymphomas were called non-GCB by the Hans algorithm.{19706817}
- IRF4 (MUM1) is positive in 35% to 65% of DLBCL NOS.{WHO-DLBCL} In the original antibody study, MUM1 was found in about 75% of DLBCLs, and about half of the positive tumours coexpressed BCL6, a combination not seen in normal germinal centre cells.{10706878}
- Primary cutaneous diffuse large B-cell lymphoma, leg type, is usually strongly IRF4 positive, which helps separate it from diffuse primary cutaneous follicle centre lymphoma (see BCL6).

### Large B-cell lymphoma with IRF4 rearrangement
- This is the WHO 5th edition name; ICC 2022 lists the same entity, but the ICC name was not checked. In a FISH screen of 427 lymphomas, 20 carried an IG::IRF4 fusion. They were mainly GCB-type DLBCL or grade 3 follicular lymphoma, shared strong IRF4 and BCL6 expression, lacked PRDM1/BLIMP1 and t(14;18), often had *BCL6* alterations, and were associated with young age and a favourable outcome.{21487109}
- The WHO 5th edition defines the tumour by strong IRF4 expression, usually due to an IG::IRF4 translocation. It typically involves Waldeyer ring or cervical nodes, less often the intestine, and is usually localised. It accounts for less than 0.1% of large B-cell lymphomas overall but for 6% to 20% of paediatric mature B-cell lymphomas with DLBCL or follicular large cell morphology. Essential criteria are a follicular and/or diffuse proliferation of intermediate or large cells, coexpression of BCL6 and IRF4, and *IRF4* translocation; when FISH cannot be done, the diagnosis is made in the right clinical setting and labelled not molecularly confirmed. *BCL2* and *MYC* are virtually never rearranged.{WHO-LBCL-IRF4}
- Paediatric-type follicular lymphoma lacks *IRF4* rearrangement, and strong IRF4 is rare in it. Follicular large cell lymphoma in adults over 40 years may express IRF4 but usually lacks the translocation.{WHO-LBCL-IRF4} Strong, uniform IRF4 with BCL6 in a tonsillar or cervical large B-cell lymphoma of a child or young adult is the indication for *IRF4* break-apart FISH.

### Plasma cell neoplasms and plasmablastic differentiation
- MUM1 was strongly expressed in lymphoplasmacytoid lymphoma and in myeloma.{10706878}
- In 1,335 tumours and normal tissues on tissue microarrays, MUM1 was expressed by a wide range of haematolymphoid neoplasms and by melanomas, and was less specific for plasmacytic differentiation than CD138 or VS38.{11455001} Read it with CD138, CD38 and light chains. The terminal B-cell phenotype of plasmablastic lymphoma, primary effusion lymphoma and ALK-positive large B-cell lymphoma is described under CD138 and CD38, and the use of IRF4 to find plasma cells after anti-CD38 therapy under CD38.

### Classic Hodgkin lymphoma
Hodgkin and Reed-Sternberg cells consistently expressed MUM1 in the original series{10706878} and in most cases of a second series.{10720141} Strong nuclear IRF4 in large cells with weak PAX5 supports classic Hodgkin lymphoma; the full profile is on the CD30 page. Reactive immunoblasts are also positive, so IRF4 does not separate classic Hodgkin lymphoma from reactive conditions or from anaplastic large cell lymphoma.

### T-cell lymphomas
MUM1 was expressed in neoplastic activated T cells, in parallel with CD30,{10706878} and stained strongly in various T-cell lymphomas, including adult T-cell leukaemia/lymphoma and anaplastic large cell lymphoma.{10720141} Most ALK-positive and ALK-negative ALCLs are positive. IRF4 is an activation marker in this setting, not a lineage marker or a subtype marker.

### Primary cutaneous CD30-positive T-cell lymphoproliferative disorders
- In 204 skin biopsies of T-cell lymphoproliferative disorders, an *IRF4* translocation by FISH was found in 9 of 45 primary cutaneous anaplastic large cell lymphomas (20%) and 1 of 32 cases of lymphomatoid papulosis, and in none of 7 systemic ALCLs, 44 cases of mycosis fungoides or Sézary syndrome (13 transformed) or 24 PTCL NOS. Specificity and positive predictive value for primary cutaneous ALCL were 99% and 90%. IRF4 protein was expressed in 65% of cases and did not distinguish the subtypes.{21169992}
- A smaller study found MUM1 in 13 of 15 cases of lymphomatoid papulosis (87%) and 2 of 10 primary cutaneous ALCLs (20%), and proposed it as a discriminator.{18410414} This has not been confirmed. MUM1 immunohistochemistry is not a surrogate for the 6p25.3 (*DUSP22* and *IRF4*) rearrangement, which requires FISH. Primary cutaneous ALCL and lymphomatoid papulosis keep these names in the WHO 5th edition (ICC 2022 names not checked).

### Small B-cell lymphomas
- In 29 biopsies of CLL/SLL, every case showed MUM1 in proliferation centres. Seven cases also stained uniformly throughout, 14 showed weaker staining of the surrounding small cells and 8 stained only in proliferation centres.{16426914} IRF4 therefore outlines proliferation centres, together with Ki-67.
- In another series MUM1 was found in 3 of 7 small lymphocytic lymphomas and 1 of 5 marginal zone lymphomas, and in none of the mantle cell or follicle centre lymphomas.{10720141} Plasmacytic cells in marginal zone lymphoma and lymphoplasmacytic lymphoma are positive and help show plasmacytic differentiation.

## Negative or weak staining
| Diagnosis | IRF4 (MUM1) | Other markers |
|---|---|---|
| **Small B-cell lymphomas** | | |
| Mantle cell lymphoma | Negative in all cases tested{10720141} | Cyclin D1, SOX11, CD5 |
| Follicular lymphoma, low grade | Negative in all cases tested{10720141} | CD10, BCL6, BCL2 |
| Paediatric-type follicular lymphoma | Strong expression rare{WHO-LBCL-IRF4} | CD10, BCL6; *IRF4* FISH negative |
| **Large B-cell lymphomas** | | |
| DLBCL, GCB type | Negative or below 30%{WHO-DLBCL} | CD10, BCL6 |
| **Normal cells** | | |
| Mantle zone B cells, most germinal centre B cells | Negative{10706878} | IgD (mantle), BCL6 (germinal centre) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Scoring at the 30% threshold is subjective, and reactive plasma cells and immunoblasts in a large B-cell lymphoma can be counted as tumour cells. Count only the large neoplastic cells.
- Algorithms based on immunohistochemistry disagree with gene expression profiling in 14% to 28% of cases, and the Hans algorithm called most primary mediastinal large B-cell lymphomas non-GCB in one series.{19706817}{WHO-DLBCL}
- IRF4 is not plasma cell specific and is expressed by melanoma.{11455001} A MUM1-positive undifferentiated tumour needs melanocytic markers (SOX10, S100) as well as CD138 and light chains.
- IRF4 protein does not predict *IRF4* rearrangement, either in large B-cell lymphoma or in cutaneous CD30-positive lymphoproliferative disorders.{21169992}{WHO-LBCL-IRF4}
- Activated T cells, reactive immunoblasts and Hodgkin and Reed-Sternberg cells are all positive. A positive large cell does not establish B lineage; confirm with CD20, PAX5 or CD3.

## Synonyms
[[x-names]]
`,
  sources: {
    "10706878": article({
      pmid: "10706878",
      title: "A monoclonal antibody (MUM1p) detects expression of the MUM1/IRF4 protein in a subset of germinal center B cells, plasma cells, and activated T cells",
      journal: "Blood",
      year: 2000,
      doi: null,
    }),
    "10720141": article({
      pmid: "10720141",
      title: "MUM1/IRF4 expression as a frequent event in mature lymphoid malignancies",
      journal: "Leukemia",
      year: 2000,
      doi: "10.1038/sj.leu.2401696",
    }),
    "WHO-DLBCL": whoChapter(
      "WHO-DLBCL",
      "Diffuse large B-cell lymphoma NOS",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/157"
    ),
    "14504078": article({
      pmid: "14504078",
      title: "Confirmation of the molecular classification of diffuse large B-cell lymphoma by immunohistochemistry using a tissue microarray",
      journal: "Blood",
      year: 2004,
      doi: "10.1182/blood-2003-05-1545",
    }),
    "19706817": article({
      pmid: "19706817",
      title: "A new immunostain algorithm classifies diffuse large B-cell lymphoma into molecular subtypes with high accuracy",
      journal: "Clin Cancer Res",
      year: 2009,
      doi: "10.1158/1078-0432.CCR-09-0113",
    }),
    "21487109": article({
      pmid: "21487109",
      title: "Translocations activating IRF4 identify a subtype of germinal center-derived B-cell lymphoma affecting predominantly children and young adults",
      journal: "Blood",
      year: 2011,
      doi: "10.1182/blood-2011-01-330795",
    }),
    "WHO-LBCL-IRF4": whoChapter(
      "WHO-LBCL-IRF4",
      "Large B-cell lymphoma with IRF4 rearrangement",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/134"
    ),
    "11455001": article({
      pmid: "11455001",
      title: "Analysis of MUM1/IRF4 protein expression using tissue microarrays and immunohistochemistry",
      journal: "Mod Pathol",
      year: 2001,
      doi: "10.1038/modpathol.3880373",
    }),
    "21169992": article({
      pmid: "21169992",
      title: "Specificity of IRF4 translocations for primary cutaneous anaplastic large cell lymphoma: a multicenter study of 204 skin biopsies",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2010.225",
    }),
    "18410414": article({
      pmid: "18410414",
      title:
        "MUM1 expression in cutaneous CD30+ lymphoproliferative disorders: a valuable tool for the distinction between lymphomatoid papulosis and primary cutaneous anaplastic large-cell lymphoma",
      journal: "Br J Dermatol",
      year: 2008,
      doi: "10.1111/j.1365-2133.2008.08566.x",
    }),
    "16426914": article({
      pmid: "16426914",
      title: "The proliferation center microenvironment and prognostic markers in chronic lymphocytic leukemia/small lymphocytic lymphoma",
      journal: "Hum Pathol",
      year: 2006,
      doi: "10.1016/j.humpath.2005.09.029",
    }),
  },
};
