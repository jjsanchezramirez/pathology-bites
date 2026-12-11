import type { Pilot } from "./types";
import { article } from "./sources";

/** CD57 (/m/cd57): a drafted marker review, not yet reviewed. */
export const CD57: Pilot = {
  slug: "cd57",
  gene: "B3GAT1",
  markdown: `## Overview
CD57 is a carbohydrate epitope, not a single protein. It is a sulfated glucuronic acid carried on several glycoproteins and glycolipids, and its synthesis depends on a glucuronyltransferase encoded by *B3GAT1* on 11q25, which is the gene linked here. The epitope was first defined by the HNK-1 antibody raised against natural killer (NK) cells, and Leu-7 is an early commercial antibody to the same epitope. In the nervous system it is carried by myelin-associated glycoprotein and other neural adhesion molecules. In haematopathology CD57 marks terminally differentiated cytotoxic lymphocytes, which is useful in flow cytometry of large granular lymphocyte disorders, and a subset of T follicular helper (TFH) cells in germinal centres and in nodular lymphocyte-predominant Hodgkin lymphoma. In surgical pathology it was once used for nerve sheath, neuroendocrine and thyroid tumours, but it lacks specificity in each of these settings.

## Normal tissue
In blood, CD57 is expressed by a subset of NK cells, mostly the mature CD56-dim population, and by a subset of CD8-positive effector memory T cells that increases with age and chronic viral infection. In lymph nodes and tonsils, scattered CD57-positive T cells lie within germinal centres, mostly in the light zone; they are a subset of CD4-positive TFH cells. Peripheral nerves, myelinating Schwann cells and oligodendrocytes stain, as do many neuroendocrine cells. Prostatic glandular epithelium and some other epithelia are also positive.

> Small nerve twigs and germinal centre T cells in a reactive follicle are convenient internal positive controls. NK cells are sparse in most tissues and are not a reliable control.

## Diagnostic use
### T-large granular lymphocytic leukaemia
In T-large granular lymphocytic leukaemia (WHO 5th edition; T-cell large granular lymphocytic leukemia in ICC 2022, name not checked against the ICC text), the neoplastic cells are usually CD3, CD8 and CD57 positive cytotoxic T cells, and the diagnosis is made mainly by flow cytometry of blood. In 21 patients with T-cell large granular lymphocyte proliferations, 19 of whom had leukaemia, the leukaemic cells expressed CD2, CD3 and CD8 with a combination of CD16, CD56 or CD57, and often showed abnormal CD5, CD7 or CD43. Bone marrow trephines showed interstitial clusters and linear intrasinusoidal rows of CD3, CD8, CD57 and granzyme B positive lymphocytes.{18474096} CD57 shows the cytotoxic, terminally differentiated phenotype but not clonality. Reactive CD8 and CD57 positive expansions occur in autoimmune disease, chronic viral infection and after transplantation, and clonality is shown by T-cell receptor gene rearrangement, *STAT3* or *STAT5B* mutation, or restricted killer immunoglobulin-like receptor expression.

Aggressive NK-cell neoplasms lack CD57. In 12 cases of extranodal NK/T-cell lymphoma and aggressive NK-cell leukaemia studied by flow cytometry, the tumour cells were brightly CD56 positive in most cases and CD57 negative.{24669939} CD57 expression therefore favours a mature, indolent large granular lymphocyte population over these aggressive tumours, but it does not exclude a neoplasm.

### Nodular lymphocyte-predominant Hodgkin lymphoma
In nodular lymphocyte-predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022), TFH cells form rosettes around the neoplastic LP cells. By image analysis, CD57-positive cells made up an average of 18.9% of small lymphocytes in the nodules, compared with 3.9% in nodular sclerosis Hodgkin lymphoma, 4.3% in T-cell rich B-cell lymphoma and 2.1% in follicular lymphoma, and they often formed a ring around the LP cells.{7679553}

PD-1 is the better marker for these rosettes. PD-1 positive T cells formed rosettes around LP cells in all 14 cases studied in one series,{16819321} and in a series of 152 Hodgkin and related lymphomas PD-1 was an excellent marker of follicular T-cell rosettes.{18594468} CD57 is less sensitive: in a comparison of 16 cases, T-cell rosettes were present in every case but CD57-positive rosettes in only 3.{9888701} In the 152-case series, cases of T-cell/histiocyte-rich large B-cell lymphoma lacked follicular T-cell rosettes, whereas most borderline cases between the two entities had them.{18594468} CD57 or PD-1 is read with CD20, IgD and the distribution of B cells in the nodules.

### Progressive transformation of germinal centres
Progressive transformation of germinal centres forms large nodules of small IgD-positive B cells with scattered T cells. In 15 cases compared with 16 cases of nodular lymphocyte-predominant Hodgkin lymphoma, T cells formed rings around a few large cells in some nodules of 5 florid cases, but rosettes were much fewer than in the lymphoma, and CD57-positive rosettes were seen only in the lymphoma.{9888701} One patient with florid progressive transformation and a few rosettes developed nodular lymphocyte-predominant Hodgkin lymphoma 13 years later.{9888701}

### Nerve sheath and neuroendocrine tumours
In 47 nerve sheath tumours stained with Leu-7, 68% contained positive cells, including 80% of schwannomas, and 22 non-schwannian tumours in the differential were negative.{2418621} A later series found Leu-7 in 66% of benign and 75% of malignant peripheral nerve sheath tumours, but also in 4 of 8 leiomyosarcomas and 2 of 3 malignant fibrous histiocytomas, and the authors concluded that it does not indicate Schwannian differentiation.{2471540} S100 and SOX10 have replaced it (see S100). Many well-differentiated neuroendocrine tumours and small cell carcinomas are CD57 positive, but staining also occurs in non-neuroendocrine carcinomas; synaptophysin, chromogranin and INSM1 are preferred (see synaptophysin and chromogranin).

### Thyroid tumours
Leu-7 was strongly and diffusely positive in all 9 papillary and 5 follicular carcinomas in one study, including metastases, while colloid goitres and follicular adenomas showed only weak, focal staining in fewer than 10% of cells. Two medullary carcinomas were negative.{1371984} In fine-needle aspiration material, however, 9 of 10 follicular carcinomas and 6 of 14 follicular adenomas stained moderately or strongly, and the antibody did not separate benign from malignant follicular neoplasms.{7544717} CD57 is not part of current thyroid panels.

## Negative or weak staining
| Diagnosis | CD57 | Other markers |
|---|---|---|
| **NK-cell and T-cell neoplasms** | | |
| Extranodal NK/T-cell lymphoma | Negative{24669939} | CD56 (bright), cytoplasmic CD3, EBER |
| Aggressive NK-cell leukaemia | Negative{24669939} | CD56 (bright), EBER |
| Hepatosplenic T-cell lymphoma | Usually negative | TCR gamma delta, TIA1 |
| **Nodular lymphoid lesions (CD57-positive small lymphocytes)** | | |
| T-cell rich B-cell lymphoma | Average 4.3%, no rings{7679553} | PD-1 rosettes absent{18594468} |
| Nodular sclerosis Hodgkin lymphoma | Average 3.9%{7679553} | CD30, CD15 |
| Follicular lymphoma | Average 2.1%{7679553} | CD10, BCL6, BCL2 |
| Progressive transformation of germinal centres | No CD57 rosettes in 15 cases{9888701} | IgD |
| **Thyroid** | | |
| Medullary carcinoma | Negative in 2 of 2{1371984} | Calcitonin, CEA |
| Colloid goitre and follicular adenoma | Weak and focal in tissue{1371984}; 6 of 14 adenomas positive in aspirates{7544717} | |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- The CD57 epitope sits on many molecules in many lineages. Staining does not establish nerve sheath, neuroendocrine or lymphoid lineage, and leiomyosarcomas and other spindle cell sarcomas can be positive.{2471540}
- A CD57-positive CD8-positive T-cell population does not establish T-large granular lymphocytic leukaemia. Reactive expansions share the phenotype, and the diagnosis needs persistent expansion, clinical context and evidence of clonality.
- CD57 rosettes are less sensitive than PD-1 rosettes in nodular lymphocyte-predominant Hodgkin lymphoma.{9888701}{18594468} PD-1 rosettes also occur in a subset of lymphocyte-rich classic Hodgkin lymphomas, so rosettes alone are not diagnostic.{18594468}
- Occasional T-cell rings around large cells occur in florid progressive transformation of germinal centres.{9888701} Count the rosettes and look at the B-cell pattern and the large cells before diagnosing lymphoma.
- CD57 is not a general NK-cell marker in tissue. Immature, CD56-bright NK cells and aggressive NK-cell neoplasms are negative.{24669939} Use CD56, cytotoxic granule proteins and EBER.
- In thyroid material, colloid can show faint homogeneous staining,{1371984} and follicular adenomas can stain strongly in aspirates.{7544717}

## Synonyms
[[x-names]]
`,
  sources: {
    "18474096": article({
      pmid: "18474096",
      title: "Characteristics of T-cell large granular lymphocyte proliferations associated with neutropenia and inflammatory arthropathy",
      journal: "Arthritis Res Ther",
      year: 2008,
      doi: "10.1186/ar2424",
    }),
    "24669939": article({
      pmid: "24669939",
      title:
        "Aggressive mature natural killer cell neoplasms: report on a series of 12 European patients with emphasis on flow cytometry based immunophenotype and DNA content of neoplastic natural killer cells",
      journal: "Leuk Lymphoma",
      year: 2015,
      doi: "10.3109/10428194.2014.905772",
    }),
    "7679553": article({
      pmid: "7679553",
      title:
        "Leu 7 (CD57) reactivity distinguishes nodular lymphocyte predominance Hodgkin's disease from nodular sclerosing Hodgkin's disease, T-cell-rich B-cell lymphoma and follicular lymphoma",
      journal: "Am J Pathol",
      year: 1993,
      doi: null,
    }),
    "16819321": article({
      pmid: "16819321",
      title: "Programmed death-1 (PD-1) is a marker of germinal center-associated T cells and angioimmunoblastic T-cell lymphoma",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000209855.28282.ce",
    }),
    "18594468": article({
      pmid: "18594468",
      title: "PD-1, a follicular T-cell marker useful for recognizing nodular lymphocyte-predominant Hodgkin lymphoma",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318165b0d6",
    }),
    "9888701": article({
      pmid: "9888701",
      title: "Progressive transformation of germinal centers and nodular lymphocyte predominance Hodgkin's disease: a comparative immunohistochemical study",
      journal: "Am J Surg Pathol",
      year: 1999,
      doi: "10.1097/00000478-199901000-00003",
    }),
    "2418621": article({
      pmid: "2418621",
      title: "Immunohistochemical recognition of human nerve sheath tumors by anti-Leu 7 (HNK-1) monoclonal antibody",
      journal: "Acta Neuropathol",
      year: 1985,
      doi: "10.1007/BF00690835",
    }),
    "2471540": article({
      pmid: "2471540",
      title: "Malignant peripheral nerve sheath tumors and spindle cell sarcomas: an immunohistochemical analysis of multiple markers",
      journal: "Appl Pathol",
      year: 1989,
      doi: null,
    }),
    "1371984": article({
      pmid: "1371984",
      title: "Distribution of Leu-7 antigen (HNK-1) in thyroid tumors: its usefulness as a diagnostic marker for follicular and papillary carcinomas",
      journal: "Hum Pathol",
      year: 1992,
      doi: "10.1016/0046-8177(92)90005-n",
    }),
    "7544717": article({
      pmid: "7544717",
      title: "Leu-7 immunoreactivity in cytologic specimens of thyroid lesions, with emphasis on follicular neoplasms",
      journal: "Diagn Cytopathol",
      year: 1995,
      doi: "10.1002/dc.2840120403",
    }),
  },
};
