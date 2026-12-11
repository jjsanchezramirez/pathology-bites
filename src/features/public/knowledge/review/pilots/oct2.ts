import type { Pilot } from "./types";
import { article } from "./sources";

/** OCT2 (/m/oct2): a drafted marker review, not yet reviewed. */
export const OCT2: Pilot = {
  slug: "oct2",
  gene: "POU2F2",
  markdown: `## Overview
OCT2 is a POU-domain transcription factor encoded by *POU2F2* on 19q13. It binds the octamer motif in immunoglobulin gene promoters and enhancers and, with its B-cell coactivator BOB1, drives immunoglobulin transcription. Mice lacking OCT2 still formed B-cell precursors and IgM-positive B cells, but these B cells could not secrete immunoglobulin after mitogen stimulation.{8096198} In diagnostic work OCT2 is a nuclear B-cell marker read with BOB1, PAX5 and CD20. Its main uses are separating classic Hodgkin lymphoma from nodular lymphocyte predominant Hodgkin lymphoma and large B-cell lymphomas, confirming B-cell lineage when other B-cell antigens are lost, and identifying the histiocytes of Rosai-Dorfman disease. See BOB1 for the coactivator.

## Normal tissue
Nuclear staining of B cells in the germinal centre, mantle zone, marginal zone and interfollicular areas, usually strongest in germinal centre B cells. In reactive tissue all immunoglobulin-expressing B cells contained OCT2 and BOB1, and germinal centre centroblasts and monocytoid B cells expressed both factors although they lacked immunoglobulin.{14694522} A subset of T cells can show weak nuclear staining with some antibodies. Ordinary histiocytes, endothelium and epithelium are negative.

> Small B cells in follicles and mantle zones are the internal positive control. Grade the intensity of large atypical cells against these cells on the same slide, not against the negative T cells.

## Diagnostic use
### Classic Hodgkin lymphoma
- In 32 cases of classic Hodgkin lymphoma and 35 of nodular lymphocyte predominant Hodgkin lymphoma, the HRS cells lacked OCT2, BOB1 or both and lacked immunoglobulin, while LP cells strongly overexpressed OCT2 and expressed immunoglobulin. Returning both factors to cultured HRS cells restored immunoglobulin promoter activity.{11154228}
- In a series of 57 classic Hodgkin lymphomas, 5 NLPHL, 25 DLBCL and 8 ALCL, PAX5 with loss of OCT2 or BOB1 predicted classic Hodgkin lymphoma. PAX5, OCT2 and BOB1 together predicted NLPHL or DLBCL, and absent PAX5 predicted ALCL.{14608905}
- Loss of OCT2, BOB1 or both had a sensitivity of 86% and a specificity of 100% for classic Hodgkin lymphoma against NLPHL, primary mediastinal large B-cell lymphoma and THRLBCL. A minority of classic Hodgkin lymphomas therefore keep both factors. Absence of both J chain and MEF2B was 100% sensitive and 97% specific in the same study.{28851661}
- Decreased OCT2 and BOB1 in HRS cells is a desirable diagnostic criterion in the WHO 5th edition. Classic Hodgkin lymphoma has the same name in ICC 2022. The rest of the phenotype is covered under CD30 and CD15.
- An expert panel advises adding OCT2, BOB1, CD45, CD79a and MUM1 when HRS-like cells express B-cell antigens strongly or when a large B-cell lymphoma is in the differential diagnosis.{30802809}

### Nodular lymphocyte predominant Hodgkin lymphoma
LP cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) show strong nuclear OCT2, often brighter than the surrounding small B cells, which helps to find them among the B cells of the nodules.{11154228} The same expert panel lists OCT2 with CD21 or CD23, PD1 and EBV studies when NLPHL is considered.{30802809}

### T-cell/histiocyte-rich large B-cell lymphoma
The tumour cells keep a full B-cell programme, including OCT2 and BOB1. Loss of OCT2 or BOB1 was not seen in the 4 THRLBCL of the study cited above, which were all MEF2B positive.{28851661} OCT2 therefore helps to separate THRLBCL from mixed cellularity and lymphocyte-depleted classic Hodgkin lymphoma, but not from NLPHL with a diffuse pattern, which depends on architecture, follicular dendritic cell meshworks and the background cells (see CD21). The name is the same in the WHO 5th edition and ICC 2022.

### Primary mediastinal large B-cell lymphoma and mediastinal grey zone lymphoma
In 137 primary mediastinal large B-cell lymphomas reviewed by an international group, the tumour cells expressed OCT2, BOB1 and PU.1 despite absent immunoglobulin.{12507907} Retained OCT2 and BOB1 favour this lymphoma over nodular sclerosis classic Hodgkin lymphoma in a mediastinal biopsy. In mediastinal grey zone lymphoma (WHO 5th edition; mediastinal gray zone lymphoma in ICC 2022), the B-cell transcription factors are usually retained. In the WHO 5th edition, a tumour with classic Hodgkin morphology should show uniform strong CD20 and PAX5 and strong staining for at least one further B-cell marker, which may be OCT2 or BOB1.

### Large B-cell lymphomas without conventional B-cell markers
Diffuse large B-cell lymphoma is usually OCT2 positive. In 34 B-cell lymphomas with absent or weak CD20, CD79a and PAX5, including ALK-positive large B-cell lymphoma, plasmablastic lymphoma and primary effusion lymphoma with its extracavitary form, OCT2 was positive in 74% and BOB1 in 85%, and 94% expressed at least one of them. None of 51 non-B-cell neoplasms expressed either.{27319306} Expression in plasmablastic lymphoma is variable and often reduced, so a negative stain does not exclude it.

### Anaplastic large cell lymphoma versus classic Hodgkin lymphoma
Absent PAX5 predicted ALCL in the series above,{14608905} and ALCL usually lacks OCT2 and BOB1 as well. Because HRS cells also lose OCT2, a negative result does not separate the two. PAX5 is the more useful B-cell marker here, with ALK, T-cell antigens, cytotoxic markers and T-cell receptor studies (see CD30). Strong OCT2 in a CD30-positive anaplastic tumour favours a large B-cell lymphoma.

### Rosai-Dorfman disease
OCT2 was expressed by the lesional histiocytes in 97% of 33 cases of Rosai-Dorfman disease, compared with 0% of Erdheim-Chester disease and 6.7% of Langerhans cell histiocytosis. S100 was positive in 100% and cyclin D1 in 97%.{33177341} The WHO 5th edition lists OCT2 and cyclin D1, with absent CD1a, langerin and ALK, as desirable criteria in difficult cases. The name is the same in ICC 2022. See S100 and cyclin D1.

## Negative or weak staining
| Diagnosis | OCT2 | Other markers |
|---|---|---|
| **Lymphoid neoplasms** | | |
| Classic Hodgkin lymphoma | Absent or weak in HRS cells; retained in a minority{11154228}{28851661} | PAX5 (weak), CD30, CD15, BOB1 |
| Anaplastic large cell lymphoma | Usually negative | ALK, CD30; PAX5 negative{14608905} |
| Plasmablastic lymphoma, primary effusion lymphoma, ALK-positive large B-cell lymphoma | Positive in 74% of 34 such tumours{27319306} | BOB1, MUM1, CD138 |
| **Histiocytic neoplasms** | | |
| Erdheim-Chester disease | 0%{33177341} | CD163, factor XIIIa, BRAF V600E |
| Langerhans cell histiocytosis | 6.7%{33177341} | CD1a, langerin, S100 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Weak residual OCT2 in some HRS cells is compatible with classic Hodgkin lymphoma. Report it as reduced compared with the background small B cells. Scattered strongly positive large cells may be reactive immunoblasts rather than HRS cells.
- Classic Hodgkin lymphoma cannot be excluded by retained OCT2, since a minority of cases keep both OCT2 and BOB1.{28851661}
- In nodal T follicular helper cell lymphoma (WHO 5th edition; follicular helper T-cell lymphoma in ICC 2022), HRS-like B cells kept CD20, CD79a, CD19 or OCT2 more often than HRS cells of classic Hodgkin lymphoma. CD10 on T cells was found in 86% of these lymphomas and in none of the classic Hodgkin lymphomas, and a clonal TR rearrangement in 75% against none.{39758028}
- Reed-Sternberg-like immunoblasts in infectious mononucleosis keep OCT2 and BOB1; see CD30.
- In Rosai-Dorfman disease, engulfed and background lymphocytes are also OCT2 positive. Score the nuclei of the large histiocytes and confirm them with S100.

## Synonyms
[[x-names]]
`,
  sources: {
    "8096198": article({
      pmid: "8096198",
      title: "Oct-2, although not required for early B-cell development, is critical for later B-cell maturation and for postnatal survival",
      journal: "Genes Dev",
      year: 1993,
      doi: "10.1101/gad.7.4.570",
    }),
    "14694522": article({
      pmid: "14694522",
      title:
        "Differential Emu enhancer activity and expression of BOB.1/OBF.1, Oct2, PU.1, and immunoglobulin in reactive B-cell populations, B-cell non-Hodgkin lymphomas, and Hodgkin lymphomas",
      journal: "J Pathol",
      year: 2004,
      doi: "10.1002/path.1485",
    }),
    "11154228": article({
      pmid: "11154228",
      title:
        "Down-regulation of BOB.1/OBF.1 and Oct2 in classical Hodgkin disease but not in lymphocyte predominant Hodgkin disease correlates with immunoglobulin transcription",
      journal: "Blood",
      year: 2001,
      doi: "10.1182/blood.v97.2.496",
    }),
    "14608905": article({
      pmid: "14608905",
      title:
        "The B-cell transcription factors BSAP, Oct-2, and BOB.1 and the pan-B-cell markers CD20, CD22, and CD79a are useful in the differential diagnosis of classic Hodgkin lymphoma",
      journal: "Am J Clin Pathol",
      year: 2003,
      doi: "10.1309/YCH8-DWUF-FQBK-GPVB",
    }),
    "28851661": article({
      pmid: "28851661",
      title:
        "J chain and myocyte enhancer factor 2B are useful in differentiating classical Hodgkin lymphoma from nodular lymphocyte predominant Hodgkin lymphoma and primary mediastinal large B-cell lymphoma",
      journal: "Hum Pathol",
      year: 2017,
      doi: "10.1016/j.humpath.2017.08.015",
    }),
    "30802809": article({
      pmid: "30802809",
      title: "American Registry of Pathology Expert Opinions: Immunohistochemical evaluation of classic Hodgkin lymphoma",
      journal: "Ann Diagn Pathol",
      year: 2019,
      doi: "10.1016/j.anndiagpath.2019.02.001",
    }),
    "12507907": article({
      pmid: "12507907",
      title:
        "Primary mediastinal B-cell lymphoma: high frequency of BCL-6 mutations and consistent expression of the transcription factors OCT-2, BOB.1, and PU.1 in the absence of immunoglobulins",
      journal: "Am J Pathol",
      year: 2003,
      doi: "10.1016/s0002-9440(10)63815-1",
    }),
    "27319306": article({
      pmid: "27319306",
      title: "Oct2 and Bob1 are sensitive and specific markers in lineage determination of B cell lymphomas with no expression of conventional B cell markers",
      journal: "Histopathology",
      year: 2016,
      doi: "10.1111/his.13017",
    }),
    "33177341": article({
      pmid: "33177341",
      title: "Rosai-Dorfman Disease Displays a Unique Monocyte-Macrophage Phenotype Characterized by Expression of OCT2",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001617",
    }),
    "39758028": article({
      pmid: "39758028",
      title: "Follicular Helper T-cell Lymphoma With Hodgkin/Reed-Sternberg-Like Cells Versus Classic Hodgkin Lymphoma: A Comparative Study",
      journal: "Am J Surg Pathol",
      year: 2025,
      doi: "10.1097/PAS.0000000000002345",
    }),
  },
};
