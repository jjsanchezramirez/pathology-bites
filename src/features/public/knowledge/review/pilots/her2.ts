import type { Pilot } from "./types";
import { article } from "./sources";

/** HER2 (/m/her2): a drafted marker review, not yet reviewed. */
export const HER2: Pilot = {
  slug: "her2",
  gene: "ERBB2",
  markdown: `## Overview
HER2 is a transmembrane receptor tyrosine kinase of the epidermal growth factor receptor family, encoded by *ERBB2* on 17q12. It has no known ligand and signals by pairing with other family members, mainly HER3. Amplification of *ERBB2* produces protein overexpression on the cell membrane. HER2 immunohistochemistry is a predictive test: it selects patients for trastuzumab, pertuzumab and HER2-directed antibody-drug conjugates. Only membrane staining is scored, and the scoring rules differ between breast, gastric, colorectal and endometrial carcinoma. Equivocal results are resolved by in situ hybridisation (ISH).

## Normal tissue
Normal epithelia carry low levels of HER2 that the diagnostic assays detect weakly or not at all. Normal breast ducts show no staining or faint, incomplete membrane staining. Stroma, lymphocytes and endothelium are negative.

> Strong membrane staining of normal epithelium next to the tumour suggests overstaining. External controls should cover the low end of the range as well as 3+, because the distinction between IHC 0 and 1+ now decides eligibility for trastuzumab deruxtecan.{37284804}

## Diagnostic use
### Breast carcinoma: ASCO/CAP scoring
HER2 is tested on every newly diagnosed invasive breast carcinoma, scoring only the invasive tumour cells. The categories are:{29846122}
- **0**: no staining, or faint, barely perceptible, incomplete membrane staining in 10% of tumour cells or fewer. Negative.
- **1+**: faint, barely perceptible, incomplete membrane staining in more than 10% of tumour cells. Negative.
- **2+**: weak to moderate complete membrane staining in more than 10% of tumour cells. Equivocal; ISH is performed on the same or a new specimen.
- **3+**: complete, circumferential, intense membrane staining in more than 10% of tumour cells. Positive.

With a dual-probe ISH assay, a HER2/CEP17 ratio of 2.0 or more with an average of 4.0 or more HER2 signals per cell is positive. The less common ISH groups 2 to 4 (discordant ratio and copy number) are assigned a final status only after review of the IHC slide. If a core biopsy is negative, testing may be repeated on the excision specimen when clinical criteria suggest a false negative.{29846122}

### HER2-low and HER2-ultralow breast carcinoma
- In DESTINY-Breast04, 557 patients with HER2-low metastatic breast cancer (IHC 1+, or IHC 2+ without amplification) were randomised after one or two lines of chemotherapy. Trastuzumab deruxtecan gave a median progression-free survival of 9.9 against 5.1 months and an overall survival of 23.4 against 16.8 months.{35665782}
- DESTINY-Breast06 enrolled 866 patients with hormone receptor positive disease after endocrine therapy: 713 HER2-low and 153 HER2-ultralow (IHC 0 with some membrane staining). Progression-free survival in the HER2-low group was 13.2 against 8.1 months with chemotherapy, and results were consistent in the ultralow group.{39282896}
- The 2023 ASCO/CAP update affirmed the 2018 scoring rules and did not create formal HER2-low or ultralow result categories. It added a report comment on the relevance of IHC 0 against 1+ and best practices for separating them, noting that IHC 0 tumours were excluded from DESTINY-Breast04.{37284804}
- In practice, an IHC 0 result is described as either null (no membrane staining) or ultralow (faint, incomplete staining in 10% of cells or fewer), since only the second group was enrolled in DESTINY-Breast06.{39282896}

### Gastric and gastro-oesophageal junction adenocarcinoma
Gastric tumours need their own scoring rules. In the pre-trial validation study, IHC and FISH agreed in 93.5% of 168 samples; the discordant cases were explained by basolateral (U-shaped) membrane staining of glandular cells, which leaves the luminal membrane unstained, and by greater tumour heterogeneity than in breast carcinoma.{18422971} The CAP, ASCP and ASCO guideline adopted this system, recommends HER2 testing of all advanced gastro-oesophageal adenocarcinomas before HER2-directed therapy, and gives separate criteria for biopsies and resections.{28129524}

| Score | Resection specimen | Biopsy specimen | Status |
|---|---|---|---|
| 0 | No reactivity, or membrane reactivity in less than 10% of tumour cells | No reactivity in any tumour cell | Negative |
| 1+ | Faint, barely perceptible reactivity in 10% or more of tumour cells, covering only part of the membrane | A cluster of 5 or more tumour cells with faint, barely perceptible reactivity | Negative |
| 2+ | Weak to moderate complete, basolateral or lateral reactivity in 10% or more | A cluster of 5 or more cells with weak to moderate complete, basolateral or lateral reactivity | Equivocal, ISH |
| 3+ | Strong complete, basolateral or lateral reactivity in 10% or more | A cluster of 5 or more cells with strong complete, basolateral or lateral reactivity | Positive |

In biopsies the cluster rule applies whatever the percentage of positive cells, so one positive fragment makes the biopsy positive. Several biopsy fragments are submitted to offset heterogeneity, and an ISH ratio of 2.0 or more is positive.{28129524}

### Other tumours
- **Colorectal carcinoma**: the HERACLES criteria require intense membrane staining in more than 50% of tumour cells, which corresponded to homogeneous amplification. About 5% of *KRAS* wild-type metastatic colorectal carcinomas were positive in cohorts of 256 and 830 patients, and no IHC 0 or 1+ case was amplified.{26449765}
- **Salivary duct carcinoma**: in a phase II trial of 57 patients with HER2-positive salivary duct carcinoma, trastuzumab with docetaxel gave a response rate of 70.2% and a median progression-free survival of 8.9 months.{30452336} Androgen receptor is tested alongside HER2.
- **Endometrial serous carcinoma**: 25% to 30% of tumours show overexpression or amplification, and adding trastuzumab to chemotherapy prolonged progression-free survival in advanced and recurrent HER2-positive disease. Endometrial-specific scoring criteria have been proposed.{32649220}
- **Urothelial and other carcinomas**: in DESTINY-PanTumor02, trastuzumab deruxtecan was tested in 267 patients with IHC 2+ or 3+ tumours, including bladder, cervical, endometrial, ovarian, biliary and pancreatic cohorts. The response rate was 37.1% overall and 61.3% in tumours that were IHC 3+ on central testing.{37870536}

## Negative or weak staining
| Category | Result | Clinical relevance |
|---|---|---|
| **Breast** | | |
| HER2 positive | IHC 3+, or IHC 2+ with amplification{29846122} | HER2-directed therapy |
| HER2-low | IHC 1+, or IHC 2+ without amplification{35665782} | Trastuzumab deruxtecan{35665782}{39282896} |
| HER2-ultralow | IHC 0 with faint, incomplete staining in 10% of cells or fewer{39282896} | Hormone receptor positive disease after endocrine therapy{39282896} |
| HER2 0, null | No membrane staining | Not enrolled in DESTINY-Breast04 or 06{37284804}{39282896} |
| **Gastrointestinal** | | |
| Gastric adenocarcinoma, IHC 1+ | Partial membrane staining{28129524} | Negative for trastuzumab |
| Colorectal carcinoma, IHC 0 or 1+ | Not amplified in the HERACLES cohorts{26449765} | ISH not needed |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Cold ischaemia of more than 1 hour and fixation in 10% neutral buffered formalin outside 6 to 72 hours can lower staining and cause false negative results.{29846122}
- Edge artefact and crush in core biopsies produce strong peripheral staining. Score the well-fixed centre of the sample.
- Cytoplasmic staining is not counted, however strong. Only membrane staining is scored.
- Ductal carcinoma in situ is often strongly HER2 positive. Exclude it from the score, and do not call a small invasive focus 3+ because of adjacent in situ disease.
- Breast criteria require circumferential staining for 3+. Applying them to gastric adenocarcinoma under-calls tumours with strong basolateral or lateral staining.{18422971}
- Heterogeneity is common in gastric and endometrial serous carcinoma. A negative small biopsy does not exclude a positive tumour, and a breast core that is negative may be retested on the excision.{18422971}{29846122}
- The boundary between 0, ultralow and 1+ lies at the detection limit of the assay. Read borderline cases at high magnification with well-calibrated low-level controls, and add the recommended report comment.{37284804}

## Synonyms
[[x-names]]
`,
  sources: {
    "29846122": article({
      pmid: "29846122",
      title:
        "Human Epidermal Growth Factor Receptor 2 Testing in Breast Cancer: American Society of Clinical Oncology/College of American Pathologists Clinical Practice Guideline Focused Update",
      journal: "J Clin Oncol",
      year: 2018,
      doi: "10.1200/JCO.2018.77.8738",
    }),
    "37284804": article({
      pmid: "37284804",
      title: "Human Epidermal Growth Factor Receptor 2 Testing in Breast Cancer: ASCO-College of American Pathologists Guideline Update",
      journal: "J Clin Oncol",
      year: 2023,
      doi: "10.1200/JCO.22.02864",
    }),
    "35665782": article({
      pmid: "35665782",
      title: "Trastuzumab Deruxtecan in Previously Treated HER2-Low Advanced Breast Cancer",
      journal: "N Engl J Med",
      year: 2022,
      doi: "10.1056/NEJMoa2203690",
    }),
    "39282896": article({
      pmid: "39282896",
      title: "Trastuzumab Deruxtecan after Endocrine Therapy in Metastatic Breast Cancer",
      journal: "N Engl J Med",
      year: 2024,
      doi: "10.1056/NEJMoa2407086",
    }),
    "18422971": article({
      pmid: "18422971",
      title: "Assessment of a HER2 scoring system for gastric cancer: results from a validation study",
      journal: "Histopathology",
      year: 2008,
      doi: "10.1111/j.1365-2559.2008.03028.x",
    }),
    "28129524": article({
      pmid: "28129524",
      title:
        "HER2 Testing and Clinical Decision Making in Gastroesophageal Adenocarcinoma: Guideline From the College of American Pathologists, American Society for Clinical Pathology, and the American Society of Clinical Oncology",
      journal: "J Clin Oncol",
      year: 2017,
      doi: "10.1200/JCO.2016.69.4836",
    }),
    "26449765": article({
      pmid: "26449765",
      title: "Assessment of a HER2 scoring system for colorectal cancer: results from a validation study",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2015.98",
    }),
    "30452336": article({
      pmid: "30452336",
      title: "Phase II Trial of Trastuzumab and Docetaxel in Patients With Human Epidermal Growth Factor Receptor 2-Positive Salivary Duct Carcinoma",
      journal: "J Clin Oncol",
      year: 2019,
      doi: "10.1200/JCO.18.00545",
    }),
    "32649220": article({
      pmid: "32649220",
      title: "HER2 Testing in Endometrial Serous Carcinoma: Time for Standardized Pathology Practice to Meet the Clinical Demand",
      journal: "Arch Pathol Lab Med",
      year: 2021,
      doi: "10.5858/arpa.2020-0207-RA",
    }),
    "37870536": article({
      pmid: "37870536",
      title:
        "Efficacy and Safety of Trastuzumab Deruxtecan in Patients With HER2-Expressing Solid Tumors: Primary Results From the DESTINY-PanTumor02 Phase II Trial",
      journal: "J Clin Oncol",
      year: 2024,
      doi: "10.1200/JCO.23.02005",
    }),
  },
};
