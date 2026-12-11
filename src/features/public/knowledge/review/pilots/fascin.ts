import type { Pilot } from "./types";
import { article } from "./sources";

/** Fascin (/m/fascin): a drafted marker review, not yet reviewed. */
export const FASCIN: Pilot = {
  slug: "fascin",
  gene: "FSCN1",
  markdown: `## Overview
Fascin is a 55 kDa globular protein that cross-links actin filaments into tight parallel bundles. It is encoded by *FSCN1* on 7p22. The bundles form the core of filopodia, microspikes and the long cytoplasmic processes of dendritic cells, and they support cell migration. In lymphoid tissue its expression is largely confined to dendritic cells, and in haematopathology it is used as a sensitive marker of Hodgkin and Reed-Sternberg (HRS) cells and as part of the dendritic cell tumour panel. Outside the lymphoid system, high expression in carcinomas has been linked to invasion and metastasis. The antibody is sensitive but not specific, and it is always read with other markers.

## Normal tissue
In a survey of 364 lymphoid specimens, staining was largely restricted to dendritic cells: interdigitating dendritic cells of the T zone, medullary dendritic cells of the thymus, dendritic cells of the splenic white pulp and dendritic (veiled) cells in blood. Follicular dendritic cells stained variably. Endothelial cells and splenic sinus lining cells were reactive, and lymphocytes, plasma cells and myeloid cells were negative.{9033270} Epidermal Langerhans cells acquire fascin as they mature and extend dendrites. Some smooth muscle cells, myofibroblasts and neural cells also express it. Normal epithelia are usually negative or weak.

> Interdigitating dendritic cells in the paracortex and endothelium are the internal positive controls. Lymphocytes in the same field should be negative.

## Diagnostic use
### Classic Hodgkin lymphoma
- All or nearly all HRS cells were fascin positive in each of 187 cases of classic Hodgkin lymphoma of nodular sclerosis, mixed cellularity, lymphocyte depleted and unclassified types. Staining was strong, diffuse and cytoplasmic, and the tumour cells often took on dendritic shapes. Only 24 of 156 (15%) other lymphoid neoplasms had fascin-positive tumour cells.{9033270}
- In a comparison of 30 classic Hodgkin lymphomas, 30 anaplastic large cell lymphomas (ALCL) and 41 diffuse large B-cell lymphomas, fascin was positive in all classic Hodgkin lymphomas, in 50% of ALCLs and in 15% of diffuse large B-cell lymphomas, where staining was usually weak. A negative stain had a 100% negative predictive value for classic Hodgkin lymphoma in that series.{17488159}
- Fascin is therefore most useful as a negative result: diffuse absence in the large atypical cells argues against classic Hodgkin lymphoma. Diagnosis rests on CD30, CD15, weak PAX5, CD45 negativity and reduced OCT2 and BOB1 (see CD30 and CD15).

### Nodular lymphocyte predominant Hodgkin lymphoma
LP cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) are usually fascin negative. All 14 cases in the original survey had non-reactive LP cells.{9033270} In a comparison with lymphocyte-rich classic Hodgkin lymphoma, occasional LP cells were weakly positive in 3 of 24 cases, while HRS cells were strongly positive in all 11 lymphocyte-rich classic cases. No LP cell case was positive for both fascin and JunB, and all lymphocyte-rich classic cases were positive for both.{19550297} In this differential, fascin supports B-cell markers, OCT2, BOB1 and the T-cell rosette pattern.

### Anaplastic large cell lymphoma and other CD30-positive lymphomas
Fascin does not separate ALCL from classic Hodgkin lymphoma. It stained all 34 classic Hodgkin lymphomas and 20 of 30 (67%) ALCLs, including 10 of 11 ALK-positive tumours.{12579989} In 52 ALCLs and 85 Hodgkin lymphomas, fascin was positive in both groups, at a lower mean rate in ALCL (62% against 82%).{23454725} ALK, EMA, T-cell antigens and the pattern of PAX5 and CD15 staining are more discriminating (see ALK1 and CD30). In the skin, fascin was found in 11 of 45 (24%) cases of lymphomatoid papulosis and 11 of 17 (64%) primary cutaneous ALCLs.{12100631}

### Primary mediastinal large B-cell lymphoma and grey zone lymphoma
In a mediastinal series, fascin was positive in 22 of 22 classic Hodgkin lymphomas, 18 of 21 mediastinal grey zone lymphomas and 7 of 22 primary mediastinal large B-cell lymphomas. CD23 showed the reverse pattern, positive in 21 of 22 primary mediastinal lymphomas and 2 of 22 classic Hodgkin lymphomas.{31075666} Fascin is used here with CD23, CD30, CD15, MAL and the B-cell programme (see CD23).

### Dendritic cell and histiocytic tumours
- Interdigitating dendritic cell sarcoma is S100 positive and negative for CD1a, langerin and follicular dendritic cell markers; WHO 5th edition also requires one or more haematolymphoid markers such as CD45, CD4 or CD43. Fascin was positive in 3 of 4 cases in one series, all of which expressed S100, CD68 and lysozyme and lacked CD21.{11293908} Fascin supports dendritic differentiation but is not part of the WHO criteria (see S100).
- Fascin is also reported in follicular dendritic cell sarcoma and in Langerhans cell neoplasms, so it does not tell the dendritic cell tumours apart. CD21, CD23, CD35 and clusterin identify follicular dendritic cell sarcoma (see CD35), and CD1a and langerin identify Langerhans cell neoplasms (see langerin).
- Histiocytic sarcoma can express fascin. Diagnosis requires two or more histiocytic markers such as CD163, CD68 and lysozyme, with negative CD1a, langerin, CD21 and CD35 (see lysozyme).

### Carcinomas
Fascin is upregulated in many carcinomas and has been studied as a marker of aggressive behaviour rather than of tumour type. In a meta-analysis of resected cholangiocarcinoma, fascin expression was associated with shorter overall survival (hazard ratio 2.58).{24081803} In gastric cancer, pooled data linked fascin expression to lymph node metastasis, higher TNM stage and worse prognosis.{29285273} Similar associations have been reported in other carcinomas, including colorectal carcinoma. None of these uses is part of routine diagnostic reporting.

## Negative or weak staining
| Diagnosis | Fascin | Other markers |
|---|---|---|
| **Lymphomas** | | |
| Nodular lymphocyte predominant Hodgkin lymphoma (LP cells) | Negative or rare weak cells{9033270}{19550297} | CD20, OCT2, BOB1, PD-1 rosettes |
| Diffuse large B-cell lymphoma | Positive in 15%, usually weak{17488159} | CD20, PAX5, MUM1 |
| Primary mediastinal large B-cell lymphoma | Positive in 32%{31075666} | CD23{31075666}, CD30 (weak), MAL |
| Anaplastic large cell lymphoma | Negative in 33% to 50%{12579989}{17488159} | CD30, ALK, EMA |
| Lymphomatoid papulosis | Negative in 76%{12100631} | CD30 |
| **Normal haematopoietic cells** | | |
| Small lymphocytes, plasma cells, myeloid cells | Negative{9033270} | CD45 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Fascin has low specificity. It stains HRS cells, but also ALCL,{12579989} a subset of large B-cell lymphomas{17488159} and all types of dendritic cell tumours. A positive result never makes the diagnosis of classic Hodgkin lymphoma on its own.
- Reactive interdigitating dendritic cells are abundant in the paracortex and stain strongly, with long cytoplasmic processes. In a small biopsy they can be mistaken for scattered positive tumour cells; check that the positive cells are the atypical large cells.{9033270}
- Epstein-Barr virus infection of B cells can induce fascin, so EBV-positive large B cells and immunoblasts may stain.{9033270} In an EBV-positive lymphoproliferation, fascin does not separate classic Hodgkin lymphoma from EBV-positive large B-cell lymphoma or other EBV-driven proliferations.
- Endothelium is fascin positive.{9033270} Tumour cells closely applied to vessels should be judged away from the vascular wall.
- Hodgkin cells express several dendritic cell antigens, including fascin, but are almost always negative for CD21 and CD35.{23454725} Fascin positivity in large atypical cells does not indicate a dendritic cell tumour without the corresponding lineage markers.
- Prognostic associations in carcinoma come from pooled retrospective studies that used different antibodies and cut-offs. They do not support use of fascin for treatment decisions.

## Synonyms
[[x-names]]
`,
  sources: {
    "9033270": article({
      pmid: "9033270",
      title: "Fascin, a sensitive new marker for Reed-Sternberg cells of hodgkin's disease. Evidence for a dendritic or B cell derivation?",
      journal: "Am J Pathol",
      year: 1997,
      doi: null,
    }),
    "17488159": article({
      pmid: "17488159",
      title: "Fascin expression in diffuse large B-cell lymphoma, anaplastic large cell lymphoma, and classical Hodgkin lymphoma",
      journal: "Arch Pathol Lab Med",
      year: 2007,
      doi: "10.5858/2007-131-742-FEIDLB",
    }),
    "19550297": article({
      pmid: "19550297",
      title: "Utility of fascin and JunB in distinguishing nodular lymphocyte predominant from classical lymphocyte-rich Hodgkin lymphoma",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2010,
      doi: "10.1097/PAI.0b013e3181a307f7",
    }),
    "12579989": article({
      pmid: "12579989",
      title: "Comparison of fascin expression in anaplastic large cell lymphoma and Hodgkin disease",
      journal: "Am J Clin Pathol",
      year: 2003,
      doi: "10.1309/EAE3-TGPP-4A5R-VA92",
    }),
    "23454725": article({
      pmid: "23454725",
      title: "Frequent expression of follicular dendritic cell markers in Hodgkin lymphoma and anaplastic large cell lymphoma",
      journal: "J Clin Pathol",
      year: 2013,
      doi: "10.1136/jclinpath-2012-201425",
    }),
    "12100631": article({
      pmid: "12100631",
      title: "Fascin expression in CD30-positive cutaneous lymphoproliferative disorders",
      journal: "J Cutan Pathol",
      year: 2002,
      doi: "10.1034/j.1600-0560.2002.290507.x",
    }),
    "31075666": article({
      pmid: "31075666",
      title: "The utility of CD83, fascin and CD23 in the differential diagnosis of primary mediastinal large B-cell lymphoma versus classic Hodgkin lymphoma",
      journal: "Ann Diagn Pathol",
      year: 2019,
      doi: "10.1016/j.anndiagpath.2019.04.009",
    }),
    "11293908": article({
      pmid: "11293908",
      title: "Interdigitating dendritic cell sarcoma. A report of four cases and review of the literature",
      journal: "Am J Clin Pathol",
      year: 2001,
      doi: "10.1309/M95G-7DQ2-TLQL-7Q11",
    }),
    "24081803": article({
      pmid: "24081803",
      title: "Prognostic biomarkers in patients with resected cholangiocarcinoma: a systematic review and meta-analysis",
      journal: "Ann Surg Oncol",
      year: 2014,
      doi: "10.1245/s10434-013-3286-x",
    }),
    "29285273": article({
      pmid: "29285273",
      title: "The meta and bioinformatics analysis of fascin expression in gastric cancer: a potential marker for aggressiveness and worse prognosis",
      journal: "Oncotarget",
      year: 2017,
      doi: "10.18632/oncotarget.22325",
    }),
  },
};
