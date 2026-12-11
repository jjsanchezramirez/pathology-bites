import type { Pilot } from "./types";
import { article } from "./sources";

/** EBV (/m/ebv): a drafted marker review, not yet reviewed. */
export const EBV: Pilot = {
  slug: "ebv",
  markdown: `## Overview
Epstein-Barr virus (EBV) is a gammaherpesvirus that infects most adults and persists for life in latently infected memory B cells. In tissue it is detected in two ways. In situ hybridisation for the EBV-encoded small RNAs EBER1 and EBER2 is the reference method for latent infection in tissue sections.{18556771} These non-coding RNAs are present in very high copy number in the nuclei of almost every latently infected cell. Immunohistochemistry detects latent proteins, mainly latent membrane protein 1 (LMP1, membranous and cytoplasmic) and EBV nuclear antigen 2 (EBNA2, nuclear). Which proteins a tumour expresses depends on its latency programme, so a negative LMP1 or EBNA2 stain does not exclude EBV. Blood viral load and serology reflect disease status and risk of progression in the patient but do not show which cells in a lesion are infected.{18556771}

## Normal tissue
Normal epithelium, stroma and most lymphocytes are EBER negative. Lymph nodes and tonsils of healthy carriers contain rare scattered EBER-positive small B cells, reflecting the latent reservoir. These cells are more numerous in immunosuppressed and elderly patients.

> EBER has no reliable internal positive control. Run a known EBV-positive tissue alongside every case, and confirm RNA preservation with a control probe for a ubiquitous cellular RNA before reporting a negative result.

## Diagnostic use
### Latency programmes and choice of method
| Latency | Viral products expressed | Examples |
|---|---|---|
| I | EBERs, EBNA1 (LMP2A in some); LMP1 and EBNA2 negative | Burkitt lymphoma, EBV-associated gastric carcinoma |
| II | EBERs, EBNA1, LMP1, LMP2; EBNA2 negative | Classic Hodgkin lymphoma, nasopharyngeal carcinoma, extranodal NK/T-cell lymphoma, most EBV-positive DLBCL in young patients{25999451} |
| III | EBERs, all EBNAs including EBNA2, LMP1, LMP2 | Infectious mononucleosis, post-transplant and other immunodeficiency-associated lymphoproliferations, a minority of EBV-positive DLBCL{25999451} |

EBER detects all three latency types. LMP1 is a useful substitute only in latency II and III tumours, and EBNA2 staining points to latency III, as in immunodeficiency-associated proliferations.

### Classic Hodgkin lymphoma
EBV is found in Hodgkin and Reed-Sternberg cells in a subset of classic Hodgkin lymphomas, with LMP1 and EBER both positive in latency II. Among 842 children and adolescents, LMP1 was positive in 31%, more often in mixed cellularity (69%) than nodular sclerosis (22%) and in boys (39%) than girls (23%).{15961758} LMP1 works well in this setting because the tumour cells express it strongly. Lymphocyte predominant cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) are EBV negative.

### EBV-positive diffuse large B-cell lymphoma
EBV-positive DLBCL (WHO 5th edition; EBV-positive DLBCL, NOS in ICC 2022) requires EBV in the majority of the large B cells and no known immunodeficiency or prior lymphoma. A meta-analysis of 31 studies with 8,249 patients found EBV in 7.9% of de novo DLBCL, more often in Asia and South America. The EBER cut-off used (10%, 20% or 50%) did not change the pooled prevalence significantly, but no cut-off has been agreed.{33917961} In 46 patients aged 45 or younger, more than 90% of tumour cells were EBER positive; tumours were often CD30 positive with a non-germinal centre phenotype, and 93% showed latency II and 7% latency III.{25999451}

### Plasmablastic lymphoma
EBER was positive in 40 of 57 plasmablastic lymphomas (70%), in all 19 HIV-positive patients and in 15 of 29 HIV-negative patients.{26055271} The tumour cells lack CD20 and PAX5 and express CD138 and MUM1, and LANA-1 is negative (see HHV8). LMP1 is often negative, so use EBER.

### Burkitt lymphoma
Endemic Burkitt lymphoma is EBV positive in nearly all cases, whereas most sporadic cases in Europe and North America are negative. The WHO 5th edition recommends reporting EBV-associated and EBV-negative Burkitt lymphoma in preference to the epidemiological subtypes. The tumour is in latency I, so LMP1 and EBNA2 are negative and only EBER detects the virus.

### Extranodal NK/T-cell lymphoma
Extranodal NK/T-cell lymphoma (WHO 5th edition; extranodal NK/T-cell lymphoma, nasal type, in ICC 2022) is EBER positive by definition, with signal in nearly all tumour cells. An EBER-negative angiocentric cytotoxic lymphoma should not be given this diagnosis. LMP1 is variable. EBER also defines EBV-positive nodal T- and NK-cell lymphoma (WHO 5th edition) and the systemic EBV-positive T-cell lymphoproliferations of childhood.

### Post-transplant and other immunodeficiency-associated proliferations
The WHO 5th edition groups these as lymphoid proliferations and lymphomas arising in immune deficiency or dysregulation and names the setting and the EBV status in the diagnosis; ICC 2022 keeps the post-transplant lymphoproliferative disorder categories. EBER is required for this report. Early-onset post-transplant lesions are mostly EBV positive and often show latency III with EBNA2 and LMP1; late-onset lymphomas are more often EBV negative.

### EBV-positive mucocutaneous ulcer
In 26 patients with iatrogenic immunosuppression or age-related immunosenescence, sharply circumscribed ulcers of the oropharynx (16), skin (6) and gastrointestinal tract (4) contained large B cells, often Hodgkin-like, that were strongly CD30 and EBER positive, with CD15 in 10 of 23. Nine of 20 regressed without treatment and every patient reached complete remission.{20154586} The diagnosis depends on a localised ulcer, and the same morphology in a mass or with disseminated disease is not this entity.

### Carcinomas
- Non-keratinising nasopharyngeal carcinoma is EBV positive in almost all cases. EBER in a metastatic undifferentiated or non-keratinising carcinoma in a neck node supports a nasopharyngeal primary. Lymphoepithelial carcinomas of the salivary gland, lung and other sites are EBV positive in a proportion of cases, most often in patients from southern China and the Arctic.
- EBV-associated gastric carcinoma is one of the four molecular subtypes defined by The Cancer Genome Atlas, with recurrent *PIK3CA* mutations, extreme DNA hypermethylation and amplification of *JAK2*, *CD274* (PD-L1) and *PDCD1LG2* (PD-L2).{25079317} EBER stains virtually every tumour cell and spares the adjacent non-neoplastic mucosa. Many cases have a lymphoid-rich stroma, and LMP1 is usually negative.

### EBV-associated smooth muscle tumour
In 29 tumours from 19 immunocompromised patients (10 renal transplant recipients, 8 with AIDS and 1 on steroids), EBER was positive in every case. All tumours expressed actin and 14 of 26 expressed desmin. Tumours were multiple in 68% of patients, and multiple tumours in one patient were clonally distinct, indicating separate infection events rather than metastasis.{16330945} EBER separates these tumours from leiomyoma and leiomyosarcoma, which are negative.

### Infectious mononucleosis as a mimic of lymphoma
Acute EBV infection biopsied from Waldeyer ring or lymph node can show sheets of immunoblasts, necrosis and Reed-Sternberg-like cells. In 18 cases referred as possible lymphoma, the immunoblasts were MUM1 positive and CD10 negative in all cases and BCL6 negative in 16, with polytypic light chains in 81%. Reed-Sternberg-like cells were present in 8 cases and were CD30 positive, CD15 negative and OCT2 and BOB1 positive in all 8.{22627742} Numerous EBER-positive cells of varying size are expected and do not indicate lymphoma. Age, serology and the retained B-cell programme favour infectious mononucleosis.

## Negative or weak staining
| Diagnosis | EBER | Other markers |
|---|---|---|
| **Lymphoid** | | |
| Nodular lymphocyte predominant Hodgkin lymphoma | Negative in LP cells | CD20, OCT2, BOB1 |
| Sporadic Burkitt lymphoma (Europe and North America) | Usually negative | CD10, BCL6, MYC; Ki-67 near 100% |
| Plasmablastic lymphoma in HIV-negative patients | Positive in about half{26055271} | CD138, MUM1, MYC |
| Angioimmunoblastic T-cell lymphoma | Scattered B-cell bystanders only | PD-1, ICOS, CXCL13, CD10 |
| **Epithelial and mesenchymal** | | |
| Keratinising squamous cell carcinoma of the nasopharynx | Less often positive | p40, p16 (HPV-associated cases) |
| Leiomyosarcoma | Negative | SMA, desmin, h-caldesmon |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Scattered EBER-positive small lymphocytes are common in reactive nodes, in elderly or immunosuppressed patients and in many lymphomas. Count positivity only in the cells of interest. In angioimmunoblastic T-cell lymphoma (nodal T follicular helper cell lymphoma, angioimmunoblastic type, in WHO 5th edition) the EBER-positive cells are bystander B cells, not the neoplastic T cells.
- A few EBER-positive large cells in a DLBCL do not make it EBV-positive DLBCL, which requires the majority of large B cells to be infected. Published cut-offs range from 10% to 50%.{33917961}
- LMP1 and EBNA2 immunostains are insensitive in latency I tumours such as Burkitt lymphoma and EBV-associated gastric carcinoma, and LMP1 is variable in plasmablastic lymphoma and NK/T-cell lymphoma. Use EBER in situ hybridisation to exclude EBV.
- EBER is RNA and degrades with prolonged fixation delay, acid decalcification and old unstained slides. A negative result is valid only when a control probe for cellular RNA shows preserved signal and the external positive control works.
- EBER signal is nuclear and spares the nucleolus. Cytoplasmic or diffuse background staining is not a positive result.
- Infectious mononucleosis, EBV-positive mucocutaneous ulcer and other polymorphous EBV-positive proliferations can contain many large atypical EBER-positive cells. Correlate with clinical setting, serology, extent of disease and clonality before diagnosing lymphoma.{22627742}{20154586}

## Synonyms
[[x-names]]
`,
  sources: {
    "18556771": article({
      pmid: "18556771",
      title: "Laboratory assays for Epstein-Barr virus-related disease",
      journal: "J Mol Diagn",
      year: 2008,
      doi: "10.2353/jmoldx.2008.080023",
    }),
    "25999451": article({
      pmid: "25999451",
      title: "EBV-positive large B-cell lymphomas in young patients: a nodal lymphoma with evidence for a tolerogenic immune environment",
      journal: "Blood",
      year: 2015,
      doi: "10.1182/blood-2015-02-630632",
    }),
    "15961758": article({
      pmid: "15961758",
      title: "Impact of latent Epstein-Barr virus infection on outcome in children and adolescents with Hodgkin's lymphoma",
      journal: "J Clin Oncol",
      year: 2005,
      doi: "10.1200/JCO.2005.01.701",
    }),
    "33917961": article({
      pmid: "33917961",
      title: "The Incidence of Epstein-Barr Virus-Positive Diffuse Large B-Cell Lymphoma: A Systematic Review and Meta-Analysis",
      journal: "Cancers (Basel)",
      year: 2021,
      doi: "10.3390/cancers13081785",
    }),
    "26055271": article({
      pmid: "26055271",
      title: "Stage, age, and EBV status impact outcomes of plasmablastic lymphoma patients: a clinicopathologic analysis of 61 patients",
      journal: "J Hematol Oncol",
      year: 2015,
      doi: "10.1186/s13045-015-0163-z",
    }),
    "20154586": article({
      pmid: "20154586",
      title: "EBV positive mucocutaneous ulcer: a study of 26 cases associated with various sources of immunosuppression",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181cf8622",
    }),
    "25079317": article({
      pmid: "25079317",
      title: "Comprehensive molecular characterization of gastric adenocarcinoma",
      journal: "Nature",
      year: 2014,
      doi: "10.1038/nature13480",
    }),
    "16330945": article({
      pmid: "16330945",
      title:
        "Epstein-Barr virus-associated smooth muscle tumors are distinctive mesenchymal tumors reflecting multiple infection events: a clinicopathologic and molecular analysis of 29 tumors from 19 patients",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000178088.69394.7b",
    }),
    "22627742": article({
      pmid: "22627742",
      title: "Infectious mononucleosis mimicking lymphoma: distinguishing morphological and immunophenotypic features",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2012.70",
    }),
  },
};
