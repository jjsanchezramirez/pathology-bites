import type { Pilot } from "./types";
import { article } from "./sources";

/** SOX11 (/m/protein-sox11): a drafted marker review, not yet reviewed. */
export const SOX11: Pilot = {
  slug: "protein-sox11",
  gene: "SOX11",
  markdown: `## Overview
SOX11 is a transcription factor of the SRY-related HMG box C group (with SOX4 and SOX12), encoded by *SOX11* on 2p25. It is active in the developing central nervous system and other embryonic tissues and is not expressed by normal or reactive lymphocytes.{17934069} In lymphoid pathology its main use is the recognition of mantle cell lymphoma (MCL), including cyclin D1-negative and CD5-negative cases. It is also expressed in lymphoblastic neoplasms, a subset of Burkitt lymphoma and hairy cell leukaemia, and several neuroectodermal and other solid tumours. Only nuclear staining is read. Cyclin D1 and the *CCND1* and *CCND2* rearrangements of MCL are covered under cyclin D1; CD5 and CD23 in small B-cell lymphomas are covered under those markers.

## Normal tissue
Lymph node, tonsil, spleen and bone marrow lymphocytes are negative, including mantle zone, germinal centre and marginal zone B cells and T cells.{17934069} Expression is high in the embryonic brain and declines with maturation; in the cerebellum it follows the stages of neuronal precursor development.{12125983} Adult tissues show little or no nuclear staining.

> Normal lymphoid tissue contains no SOX11-positive cells, so there is no internal positive control in a lymph node or marrow. A known MCL should be run as an external control, and weak tumour staining judged against it.

## Diagnostic use
### Mantle cell lymphoma
- SOX11 was first shown to be expressed in the nucleus of MCL and not in other lymphomas or benign lymphoid tissue, in both cyclin D1-positive and cyclin D1-negative cases.{17934069}
- Nuclear SOX11 was detected in 50 of 54 (93%) conventional MCLs and in all 12 cyclin D1-negative MCLs. Of 209 other lymphoid neoplasms, the only positive cases were lymphoblastic lymphomas, Burkitt lymphomas and T-prolymphocytic leukaemias.{19880778}
- In 211 B-cell neoplasms, nuclear SOX11 was found in 54 of 57 (95%) MCLs: 52 of 53 classic and 2 of 4 variant cases. No other B-cell lymphoma showed nuclear staining.{19801969}
- A meta-analysis of 14 studies gave a pooled sensitivity of 0.90 and specificity of 0.95 for MCL.{31714947}
- In the WHO 5th edition SOX11 helps identify CD5-negative and cyclin D1-negative MCL, and its expression is an essential criterion when cyclin D1 is negative. The ICC 2022 uses the same approach (not checked). See cyclin D1 for *CCND2* rearrangement in cyclin D1-negative MCL.

### Leukaemic non-nodal mantle cell lymphoma
Leukaemic non-nodal MCL (the same name in the WHO 5th edition; ICC name not checked) presents with lymphocytosis and splenomegaly without significant lymphadenopathy, and SOX11 is absent or very weak. Among 112 MCLs, the 15 SOX11-negative cases more often had a non-nodal presentation, and 5-year overall survival was 78% against 36% for the 97 SOX11-positive cases. Indolent non-nodal cases in the same study had mostly hypermutated *IGHV* and non-complex karyotypes.{20124476} Cyclin D1 positivity or *CCND1* rearrangement makes the diagnosis; CD200 is often positive, which overlaps with chronic lymphocytic leukaemia (CLL) by flow cytometry.

### Lymphoblastic neoplasms
Strong nuclear SOX11 was found in most B-lymphoblastic (B-ALL in the ICC 2022) and T-lymphoblastic leukaemias/lymphomas in a survey of 172 lymphoid specimens.{19880779} All 6 lymphoblastic lymphomas were positive in another series.{19880778} SOX11 therefore does not separate blastoid MCL from lymphoblastic lymphoma. TdT, CD34, CD99 and CD1a show immaturity (see TdT), and cyclin D1 with *CCND1* FISH identifies MCL.

### Burkitt lymphoma
SOX11 was strongly expressed in about half of childhood Burkitt lymphomas{19880779} and in 2 of 8 Burkitt lymphomas in another series.{19880778} In 162 sporadic Burkitt lymphomas, expression fell with increasing patient age.{34617271} Burkitt lymphoma is CD10 and BCL6 positive, BCL2 negative, has a Ki-67 index near 100% and carries *MYC* rearrangement; cyclin D1 is negative.

### Hairy cell leukaemia
Intense nuclear SOX11 was found in 5 of 10 hairy cell leukaemias and was associated with cyclin D1 overexpression.{19801969} Another study found only weak staining in some cases.{19880779} The combination of SOX11 and cyclin D1 in hairy cell leukaemia does not indicate MCL; annexin A1, CD25, CD103 and BRAF V600E identify it.

### T-cell neoplasms
Mature T-cell and NK/T-cell lymphomas were SOX11 negative in a lymphoma survey.{19880779} Two of 3 T-prolymphocytic leukaemias were positive in another series, a small number that needs confirmation.{19880778} T-lymphoblastic neoplasms are positive, as above.

### Solid tumours
- Medulloblastoma: SOX11 and SOX4 were strongly expressed in most classic medulloblastomas and only weakly in desmoplastic tumours.{12125983}
- Solid pseudopapillary neoplasm of the pancreas: nuclear SOX11 was present in all 31 tumours and in 5 of 31 mimics (neuroendocrine tumours, acinar cell carcinomas and pancreatoblastomas). It was used with TFE3 and nuclear beta-catenin.{29272888}

## Negative or weak staining
| Diagnosis | SOX11 | Other markers |
|---|---|---|
| **Small B-cell neoplasms** | | |
| Chronic lymphocytic leukaemia/small lymphocytic lymphoma | Negative{19880779}{19801969} | CD5, CD23, LEF1, CD200 |
| Marginal zone and follicular lymphoma | Negative{19880779} | CD10, BCL6 (follicular) |
| Leukaemic non-nodal MCL | Negative or very weak{20124476} | Cyclin D1, CD200 |
| Hairy cell leukaemia | Negative, weak, or strong in a subset{19801969}{19880779} | Annexin A1, CD103, BRAF V600E |
| **Plasma cell and large cell neoplasms** | | |
| Plasma cell myeloma, including with t(11;14) | Negative in 30 of 30{19801969} | CD138, cyclin D1 in t(11;14) |
| Diffuse large B-cell lymphoma | Negative{19880779} | CD10, BCL6, MUM1 |
| Classic Hodgkin lymphoma | Negative{19880779} | CD30, CD15 |
| **T and NK cells** | | |
| Mature T-cell and NK/T-cell lymphomas | Negative{19880779} | CD3, TCR, EBER (NK/T) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Read only nuclear staining. Non-MCL B-cell lymphomas showed variable cytoplasmic staining without nuclear positivity in one study.{19801969}
- Clone matters. In the meta-analysis, specificity varied between studies, and among those using rabbit polyclonal antibodies the variation was explained by the proportions of Burkitt lymphoma, lymphoblastic lymphoma and hairy cell leukaemia tested. The mouse monoclonal MRQ-58 performed most robustly.{31714947}
- SOX11 is not MCL-specific. A blastoid or high-grade SOX11-positive lymphoma may be lymphoblastic or Burkitt lymphoma; check TdT, CD34, CD10, BCL2, cyclin D1 and *MYC*.{19880779}
- A SOX11-negative MCL is not excluded. Leukaemic non-nodal MCL is negative or very weak,{20124476} and in MCL with *MYC* breakpoints 4 of 14 samples lacked SOX11 or expressed it only focally, while 3 of 13 were TdT positive.{33528622}
- Weak or patchy staining is difficult to interpret on small biopsies and decalcified marrow trephines. Compare with an MCL control on the same run before calling a case negative.
- SOX11 with cyclin D1 in a CD5-negative, CD103-positive splenic or marrow infiltrate fits hairy cell leukaemia, not MCL.{19801969}
- Plasma cell myeloma with t(11;14) is cyclin D1 positive and SOX11 negative, which helps when a lymphoplasmacytoid myeloma mimics MCL.{19801969}

## Synonyms
[[x-names]]
`,
  sources: {
    "17934069": article({
      pmid: "17934069",
      title: "Nuclear expression of the non B-cell lineage Sox11 transcription factor identifies mantle cell lymphoma",
      journal: "Blood",
      year: 2008,
      doi: "10.1182/blood-2007-06-093401",
    }),
    "12125983": article({
      pmid: "12125983",
      title: "Differential expression of SOX4 and SOX11 in medulloblastoma",
      journal: "J Neurooncol",
      year: 2002,
      doi: "10.1023/a:1015773818302",
    }),
    "19880778": article({
      pmid: "19880778",
      title: "SOX11 expression is highly specific for mantle cell lymphoma and identifies the cyclin D1-negative subtype",
      journal: "Haematologica",
      year: 2009,
      doi: "10.3324/haematol.2009.010264",
    }),
    "19801969": article({
      pmid: "19801969",
      title:
        "Nuclear expression of sox11 is highly associated with mantle cell lymphoma but is independent of t(11;14)(q13;q32) in non-mantle cell B-cell neoplasms",
      journal: "Mod Pathol",
      year: 2010,
      doi: "10.1038/modpathol.2009.140",
    }),
    "31714947": article({
      pmid: "31714947",
      title: "Diagnostic accuracy of SOX11 immunohistochemistry in mantle cell lymphoma: A meta-analysis",
      journal: "PLoS One",
      year: 2019,
      doi: "10.1371/journal.pone.0225096",
    }),
    "20124476": article({
      pmid: "20124476",
      title: "Genomic and gene expression profiling defines indolent forms of mantle cell lymphoma",
      journal: "Cancer Res",
      year: 2010,
      doi: "10.1158/0008-5472.CAN-09-3419",
    }),
    "19880779": article({
      pmid: "19880779",
      title:
        "Strong lymphoid nuclear expression of SOX11 transcription factor defines lymphoblastic neoplasms, mantle cell lymphoma and Burkitt's lymphoma",
      journal: "Haematologica",
      year: 2009,
      doi: "10.3324/haematol.2009.008474",
    }),
    "34617271": article({
      pmid: "34617271",
      title: "Epstein-Barr virus status of sporadic Burkitt lymphoma is associated with patient age and mutational features",
      journal: "Br J Haematol",
      year: 2022,
      doi: "10.1111/bjh.17874",
    }),
    "29272888": article({
      pmid: "29272888",
      title: "Overexpression of SOX11 and TFE3 in Solid-Pseudopapillary Neoplasms of the Pancreas",
      journal: "Am J Clin Pathol",
      year: 2017,
      doi: "10.1093/ajcp/aqx142",
    }),
    "33528622": article({
      pmid: "33528622",
      title:
        "Mantle cell lymphomas with concomitant MYC and CCND1 breakpoints are recurrently TdT positive and frequently show high-grade pathological and genetic features",
      journal: "Virchows Arch",
      year: 2021,
      doi: "10.1007/s00428-021-03022-8",
    }),
  },
};
