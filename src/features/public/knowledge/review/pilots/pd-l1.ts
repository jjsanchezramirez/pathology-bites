import type { Pilot } from "./types";
import { article } from "./sources";

/** PD-L1 (/m/pd-l1): a drafted marker review, not yet reviewed. */
export const PDL1: Pilot = {
  slug: "pd-l1",
  gene: "CD274",
  markdown: `## Overview
PD-L1 (programmed death ligand 1, B7-H1, CD274) is a transmembrane protein that binds the PD-1 receptor on T cells and dampens their activation. It is encoded by *CD274* on 9p24.1, beside *PDCD1LG2* (PD-L2) and *JAK2*. Interferon gamma induces it, so expression is often strongest where tumour meets an inflammatory infiltrate. PD-L1 immunohistochemistry is a predictive biomarker for PD-1 and PD-L1 inhibitors. Each assay was developed with a particular drug, tumour type, scoring system and cut-off, and a result applies only to that combination. In haematopathology the stain also supports the diagnosis of classic Hodgkin lymphoma, primary mediastinal large B-cell lymphoma and EBV-associated lymphomas.

## Normal tissue
Membrane staining of macrophages and dendritic cells, of the reticulated crypt epithelium of the tonsil and of placental trophoblast. Most other normal epithelia are negative or weak.

> Tonsil is the usual external control: crypt epithelium stains strongly and germinal centre macrophages weakly to moderately. Tumour-associated macrophages are a useful internal positive control but are not counted as tumour cells.

## Diagnostic use
### Assays and scoring systems
| Clone | Drug it was developed with | Main readout |
|---|---|---|
| 22C3 | Pembrolizumab | TPS in lung; CPS in most other tumours |
| 28-8 | Nivolumab | Percentage of tumour cells |
| SP263 | Durvalumab | Percentage of tumour cells |
| SP142 | Atezolizumab | Tumour cells and immune cell area (IC) |

- **Tumour proportion score (TPS)**: the percentage of viable tumour cells with partial or complete membrane staining at any intensity.{25891174}
- **Combined positive score (CPS)**: the number of stained tumour cells, lymphocytes and macrophages divided by the number of viable tumour cells, multiplied by 100 and capped at 100. It was developed because immune cell staining added predictive value in gastric cancer.{30028179}
- **Immune cell score (IC)**: the proportion of tumour area occupied by stained immune cells, used with SP142.

In the Blueprint comparison of 39 lung carcinomas, 22C3, 28-8 and SP263 stained similar proportions of tumour cells, while SP142 stained fewer. Immune cell staining varied more between assays than tumour cell staining, and 14 of 38 cases (37%) would have been classified differently depending on the assay and cut-off.{27913228}

### Non-small cell lung carcinoma
- In KEYNOTE-001, a cut-off of 50% of tumour cells was chosen in a training set of 182 patients. In the validation set, patients with a TPS of 50% or more had a response rate of 45.2% to pembrolizumab.{25891174}
- KEYNOTE-010 enrolled previously treated patients with a TPS of 1% or more. Pembrolizumab prolonged overall survival over docetaxel in the whole group, and the benefit was larger with a TPS of 50% or more (median 14.9 against 8.2 months at 2 mg/kg).{26712084}
- Results are therefore reported as TPS less than 1%, 1% to 49%, or 50% or more.

### CPS-based indications
- **Gastric and gastro-oesophageal junction adenocarcinoma**: in KEYNOTE-059, 57.6% of 257 patients had a CPS of 1 or more but only 12.5% had a TPS of 1% or more, and CPS enriched for responders better (odds ratio 2.8 against 1.4). Interpathologist agreement was 96.6%.{30028179}
- **Head and neck squamous cell carcinoma**: in KEYNOTE-048, 85% of 882 patients had a CPS of 1 or more and 43% a CPS of 20 or more. Pembrolizumab alone improved overall survival over cetuximab with chemotherapy in both groups (median 14.9 against 10.7 months at CPS 20 or more).{31679945}
- **Triple-negative breast carcinoma**: in KEYNOTE-355, adding pembrolizumab to chemotherapy improved progression-free survival in tumours with a CPS of 10 or more (9.7 against 5.6 months); the effect grew with PD-L1 enrichment.{33278935} In IMpassion130, atezolizumab with nab-paclitaxel improved progression-free survival in the PD-L1-positive subgroup, defined by SP142 staining of immune cells (7.5 against 5.0 months).{30345906} The two assays and scores identify different patient groups.
- CPS with 22C3 is also used in other carcinomas, including oesophageal, cervical and urothelial. Cut-offs differ by indication and change with new approvals.

### Classic Hodgkin lymphoma and primary mediastinal large B-cell lymphoma
- Hodgkin and Reed-Sternberg cells show strong membrane PD-L1, often with positive background macrophages. In 108 classic Hodgkin lymphomas, 97% had 9p24.1 alterations (polysomy 5%, copy gain 56%, amplification 36%), and PD-L1 expression rose with the level of alteration. Amplification was more frequent in advanced stage disease and was associated with shorter progression-free survival.{27069084}
- Amplification of 9p24.1 increases both the dose of the PD-1 ligand genes and their induction through JAK2. Among classic Hodgkin lymphoma subtypes it was restricted to nodular sclerosis, and it was also found in primary mediastinal large B-cell lymphoma.{20628145}
- PD-L1 on tumour cells helps separate primary mediastinal large B-cell lymphoma from diffuse large B-cell lymphoma, NOS on small biopsies, together with CD23, CD30 and MAL.
- PD-1 blockade is used in relapsed classic Hodgkin lymphoma and primary mediastinal large B-cell lymphoma without a PD-L1 threshold.

### EBV-associated and other lymphomas
In 237 tumours, strong PD-L1 was found on tumour cells or tumour-associated macrophages in most cases of T-cell/histiocyte-rich large B-cell lymphoma, EBV-positive and EBV-negative post-transplant lymphoproliferative disorders, EBV-positive diffuse large B-cell lymphoma, plasmablastic lymphoma, extranodal NK/T-cell lymphoma, primary effusion lymphoma and nasopharyngeal carcinoma.{23674495} See EBV and HHV8 for the viral stains.

## Negative or weak staining
| Diagnosis or setting | PD-L1 | Comment |
|---|---|---|
| **Haematolymphoid** | | |
| Nodular lymphocyte predominant Hodgkin lymphoma | Not detected in tumour or background cells{23674495} | Contrast with classic Hodgkin lymphoma |
| Diffuse large B-cell lymphoma, NOS | Not detected in that series{23674495} | Positive tumour cells raise primary mediastinal or EBV-positive lymphoma |
| Burkitt lymphoma | Not detected{23674495} | |
| **Solid tumours** | | |
| Kaposi sarcoma | Not detected{23674495} | |
| Lung carcinoma stained with SP142 | Fewer stained tumour cells than with 22C3, 28-8 or SP263{27913228} | Not a substitute for a TPS assay |
| Gastric adenocarcinoma scored by TPS | 1% or more in 12.5%{30028179} | CPS of 1 or more in 57.6% |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Assays and scores are not interchangeable. Use the companion assay for the drug and tumour in question, or a laboratory test validated against it for that purpose; a result from one clone and cut-off cannot be carried over to another.{27913228}
- Macrophages wrap around tumour cells and line alveolar spaces, and can be mistaken for membrane-positive tumour cells. They are excluded from TPS but counted in CPS.
- Tumour cells count only with membrane staining; cytoplasmic staining alone is not scored. In CPS, lymphocytes and macrophages count with membrane or cytoplasmic staining, while neutrophils, eosinophils and plasma cells are not counted.
- Immune cell scoring is less reproducible than tumour cell scoring, which affects CPS and IC more than TPS.{27913228}
- Small biopsies and cytology samples may not represent a heterogeneous tumour. Expression can differ between primary and metastasis and can change after treatment. The 22C3 assay requires at least 100 viable tumour cells.
- Acid decalcification can weaken or abolish staining. Treat a negative result on decalcified bone with caution and test soft tissue when available.
- Necrosis, crush artefact, normal epithelium and in situ carcinoma are excluded from the score.

## Synonyms
[[x-names]]
`,
  sources: {
    "25891174": article({
      pmid: "25891174",
      title: "Pembrolizumab for the treatment of non-small-cell lung cancer",
      journal: "N Engl J Med",
      year: 2015,
      doi: "10.1056/NEJMoa1501824",
    }),
    "26712084": article({
      pmid: "26712084",
      title:
        "Pembrolizumab versus docetaxel for previously treated, PD-L1-positive, advanced non-small-cell lung cancer (KEYNOTE-010): a randomised controlled trial",
      journal: "Lancet",
      year: 2016,
      doi: "10.1016/S0140-6736(15)01281-7",
    }),
    "27913228": article({
      pmid: "27913228",
      title: "PD-L1 Immunohistochemistry Assays for Lung Cancer: Results from Phase 1 of the Blueprint PD-L1 IHC Assay Comparison Project",
      journal: "J Thorac Oncol",
      year: 2017,
      doi: "10.1016/j.jtho.2016.11.2228",
    }),
    "30028179": article({
      pmid: "30028179",
      title:
        "Clinical Utility of the Combined Positive Score for Programmed Death Ligand-1 Expression and the Approval of Pembrolizumab for Treatment of Gastric Cancer",
      journal: "Arch Pathol Lab Med",
      year: 2019,
      doi: "10.5858/arpa.2018-0043-OA",
    }),
    "31679945": article({
      pmid: "31679945",
      title:
        "Pembrolizumab alone or with chemotherapy versus cetuximab with chemotherapy for recurrent or metastatic squamous cell carcinoma of the head and neck (KEYNOTE-048): a randomised, open-label, phase 3 study",
      journal: "Lancet",
      year: 2019,
      doi: "10.1016/S0140-6736(19)32591-7",
    }),
    "33278935": article({
      pmid: "33278935",
      title:
        "Pembrolizumab plus chemotherapy versus placebo plus chemotherapy for previously untreated locally recurrent inoperable or metastatic triple-negative breast cancer (KEYNOTE-355): a randomised, placebo-controlled, double-blind, phase 3 clinical trial",
      journal: "Lancet",
      year: 2020,
      doi: "10.1016/S0140-6736(20)32531-9",
    }),
    "30345906": article({
      pmid: "30345906",
      title: "Atezolizumab and Nab-Paclitaxel in Advanced Triple-Negative Breast Cancer",
      journal: "N Engl J Med",
      year: 2018,
      doi: "10.1056/NEJMoa1809615",
    }),
    "27069084": article({
      pmid: "27069084",
      title: "PD-L1 and PD-L2 Genetic Alterations Define Classical Hodgkin Lymphoma and Predict Outcome",
      journal: "J Clin Oncol",
      year: 2016,
      doi: "10.1200/JCO.2016.66.4482",
    }),
    "20628145": article({
      pmid: "20628145",
      title:
        "Integrative analysis reveals selective 9p24.1 amplification, increased PD-1 ligand expression, and further induction via JAK2 in nodular sclerosing Hodgkin lymphoma and primary mediastinal large B-cell lymphoma",
      journal: "Blood",
      year: 2010,
      doi: "10.1182/blood-2010-05-282780",
    }),
    "23674495": article({
      pmid: "23674495",
      title: "PD-L1 expression is characteristic of a subset of aggressive B-cell lymphomas and virus-associated malignancies",
      journal: "Clin Cancer Res",
      year: 2013,
      doi: "10.1158/1078-0432.CCR-13-0855",
    }),
  },
};
