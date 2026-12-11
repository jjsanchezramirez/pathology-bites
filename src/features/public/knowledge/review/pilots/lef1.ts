import type { Pilot } from "./types";
import { article } from "./sources";

/** LEF1 (/m/protein-lef1): a drafted marker review, not yet reviewed. */
export const LEF1: Pilot = {
  slug: "protein-lef1",
  gene: "LEF1",
  markdown: `## Overview
LEF1 (lymphoid enhancer-binding factor 1) is a high-mobility group box transcription factor of the TCF/LEF family, encoded by *LEF1* on 4q25. Together with nuclear β-catenin it activates the target genes of canonical WNT signalling, and it is required for T-cell and early B-cell development. Staining is nuclear. Mature B cells are normally negative, while T cells are positive. In haematopathology LEF1 is used mainly to identify chronic lymphocytic leukaemia/small lymphocytic lymphoma (CLL/SLL) among small B-cell lymphomas, where its expression is aberrant. It also marks lymphoblasts and the *DUSP22*-rearranged subgroup of ALK-negative anaplastic large cell lymphoma. Outside the lymphoid system it is read with β-catenin as a sign of WNT pathway activation, for example in solid pseudopapillary neoplasm and desmoid fibromatosis. See IRF4 for the other transcription factor that highlights CLL/SLL proliferation centres, and β-catenin for WNT-driven tumours.

## Normal tissue
LEF1 is expressed by T cells and pro-B cells but not by mature B cells.{21685909} In blood studied by flow cytometry, T cells were positive and normal B cells and NK cells were negative.{25596247} Non-neoplastic pancreatic parenchyma was negative in a study of pancreatic tumours.{24658583} Germinal centre, mantle zone and marginal zone B cells, plasma cells and histiocytes are negative.

> Background T cells are present in almost every lymphoid biopsy and are the internal positive control. Their nuclei stain strongly; CLL/SLL cells are often weaker. Judge B-cell staining only after confirming that the T cells have stained.

## Diagnostic use
### Chronic lymphocytic leukaemia/small lymphocytic lymphoma
- In 290 B-cell lymphomas, strong nuclear LEF1 was present in virtually all tumour cells in 92 of 92 CLL/SLL, including 2 CD5-negative cases, and LEF1 highlighted an inconspicuous SLL component in 3 composite lymphomas. All 53 mantle cell lymphomas, 31 low-grade follicular lymphomas and 31 marginal zone lymphomas (including 3 CD5-positive cases) were negative. Grade 3 follicular lymphoma showed LEF1 in 5% to 15% of cells, and 27 of 71 DLBCLs (38%) were positive. Nuclear β-catenin was absent in 44 of 50 CLL/SLL.{21685909}
- In routine use on 191 B-cell lymphomas, including marrow trephines, 77 of 80 CLL were positive, usually in more than 70% of cells. Other positive cases were 1 of 38 follicular lymphomas, 2 of 33 marginal zone lymphomas and 1 DLBCL arising in grade 3B follicular lymphoma. Sensitivity for CLL was 0.96 and specificity 0.93.{28395058}
- In 354 small B-cell lymphomas, 98% of 129 CLL/SLL were LEF1 positive and all 50 lymphoplasmacytic lymphomas/Waldenström macroglobulinaemias were negative. Two of 33 mantle cell lymphomas expressed both LEF1 and SOX11.{35066013}
- LEF1 helps most with atypical CD5-positive small B-cell lymphomas. It was absent in 17 of 18 CD5-positive non-CLL lymphomas, including 13 marginal zone lymphomas (nodal, splenic and MALT) and 3 lymphoplasmacytic lymphomas; the one positive case was a grade 3A follicular lymphoma.{31953940}
- By flow cytometry, all 25 CLL/SLL and none of the other small B-cell lymphomas were LEF1 positive. Ratios of median fluorescence of B cells to NK cells of 1.5 and of B cells to T cells of 0.45 separated CLL/SLL from the others.{25596247}
- CLL/SLL, lymphoplasmacytic lymphoma and marginal zone lymphoma have the same names in the WHO 5th edition and ICC 2022. CD5, CD23, cyclin D1 and SOX11 are covered on their own pages.

### Mantle cell lymphoma and composite lymphoma
LEF1 positivity in mantle cell lymphoma is uncommon but occurs.{35066013} Mantle cell lymphomas with a CLL-like phenotype (CD23 and CD200 positive, SOX11 negative) usually lacked LEF1 in a series of 14 cases, and this was one of the features that separated them from CLL.{34767860} Cyclin D1, SOX11 and *CCND1* rearrangement remain the defining tests (see cyclin D1 and SOX11).

### Richter transformation
The large cells of Richter transformation stained more strongly than the background CLL cells.{21685909} In 142 cases of Richter transformation with a DLBCL phenotype, LEF1 was expressed in 94.7%, together with CD5 (88.6%), IRF4 (MUM1, 83.3%) and CD23 (77%), and 78.4% were non-GCB by immunohistochemistry.{36933995} Because 38% of de novo DLBCLs also express LEF1,{21685909} LEF1 supports but does not prove that a large B-cell lymphoma arose from CLL. Clonal relationship is established by immunoglobulin gene analysis.

### Lymphoblastic leukaemia/lymphoma
In 53 lymphoblastic lymphomas/leukaemias of B and T lineage, LEF1 was positive in every case (median 90% of cells), compared with 84.9% for TdT. Follicular, mantle cell, marginal zone and lymphoplasmacytic lymphomas were negative in the same study.{33677883} LEF1 therefore supports a lymphoblastic neoplasm when TdT is weak or negative, but it does not indicate lineage.

### Anaplastic large cell lymphoma
LEF1 is overexpressed in ALK-negative ALCL with *DUSP22* rearrangement, a genetically defined group within ALK-negative ALCL in the WHO 5th edition (its status in ICC 2022 was not checked). In a discovery cohort of 45 and a validation cohort of 46 ALCLs, LEF1 correlated strongly with *DUSP22* rearrangement. An approach combining LEF1 and TIA1 predicted the rearrangement with positive and negative predictive values of 100% after exclusion of indeterminate cases and would have avoided FISH in 65% of ALK-negative ALCLs. Results were similar in lymphomatoid papulosis.{35941721} The authors proposed ALK, LEF1, TIA1 and p63 as a four-marker panel for genetic subtyping of ALCL. IRF4 (MUM1) protein does not predict the 6p25.3 rearrangement (see IRF4).

### T-cell lymphomas
Reactive T cells are LEF1 positive, so staining of neoplastic T cells cannot be judged without a double stain or a clear cytological difference. LEF1 is not part of the panel used to define T follicular helper cell lymphomas (see PD-1, BCL6 and CD10), and published data on its expression in the neoplastic cells of these lymphomas are limited.

### Solid pseudopapillary neoplasm and other pancreatic tumours
All 27 resected and 8 cytology specimens of solid pseudopapillary neoplasm showed strong, diffuse nuclear LEF1 and β-catenin. Well-differentiated neuroendocrine tumours (73 specimens), ductal adenocarcinomas (37) and acinar cell carcinomas (11) were negative for both. All 4 pancreatoblastomas were positive, mainly in and around the squamoid corpuscles.{24658583}

### Desmoid fibromatosis
In 156 soft tissue tumours, LEF1 was expressed in 33 of 35 desmoid fibromatoses (94%), but also in 19 of 23 nodular fasciitis (82%), 7 of 19 soft tissue perineuriomas, 2 of 3 synovial sarcomas and 6 of 26 scars. LEF1 alone had a sensitivity of 94% and a specificity of 70% for desmoid fibromatosis, against 94% and 88% for nuclear β-catenin. Requiring both markers raised specificity to 96% with a sensitivity of 89%.{38503969} Pilomatricoma and other WNT-activated tumours with nuclear LEF1 are described on the β-catenin page.

## Negative or weak staining
| Diagnosis | LEF1 | Other markers |
|---|---|---|
| **Small B-cell lymphomas** | | |
| Mantle cell lymphoma | 0 of 53{21685909}; 2 of 33{35066013} | Cyclin D1, SOX11 |
| Mantle cell lymphoma with CLL-like phenotype | Usually negative{34767860} | Cyclin D1, *CCND1* FISH |
| Follicular lymphoma, low grade | 0 of 31{21685909}; 1 of 38{28395058} | CD10, BCL6, BCL2 |
| Marginal zone lymphoma | 0 of 31{21685909}; 2 of 33{28395058} | CD5 usually negative |
| CD5-positive marginal zone and lymphoplasmacytic lymphoma | Negative in 16 of 16{31953940} | *MYD88* L265P (LPL) |
| Lymphoplasmacytic lymphoma/Waldenström macroglobulinaemia | 0 of 50{35066013} | IgM, *MYD88* L265P |
| **Pancreas** | | |
| Neuroendocrine tumour, ductal adenocarcinoma, acinar cell carcinoma | Negative{24658583} | Synaptophysin, CK7, BCL10 or trypsin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- T cells are strongly positive. In a lymphoid infiltrate rich in T cells, positive nuclei must be shown to be B cells by morphology, a double stain or flow cytometry before CLL/SLL is suggested.
- Some CLL/SLL stain only in proliferation centres,{28395058} so a small biopsy or a trephine without proliferation centres can look negative. Proliferation centres and paraimmunoblasts are also IRF4 positive and have a higher Ki-67 index.
- LEF1 is expressed in 38% of de novo DLBCLs and in a subset of cells in grade 3 follicular lymphoma,{21685909} so it does not prove Richter transformation or a CLL origin in a large cell lymphoma.
- Lymphoblasts of both B and T lineage are positive.{33677883} In a blastic infiltrate LEF1 is not evidence of CLL or of T lineage.
- In spindle cell lesions, LEF1 stains nodular fasciitis and scar as well as desmoid fibromatosis.{38503969} Use it with β-catenin and never alone.
- Rare mantle cell lymphomas are LEF1 positive,{35066013} and composite CLL/SLL and mantle cell lymphoma occurs. A LEF1-positive CD5-positive lymphoma still needs cyclin D1 and SOX11.

## Synonyms
[[x-names]]
`,
  sources: {
    "21685909": article({
      pmid: "21685909",
      title: "Nuclear overexpression of lymphoid-enhancer-binding factor 1 identifies chronic lymphocytic leukemia/small lymphocytic lymphoma in small B-cell lymphomas",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2011.103",
    }),
    "25596247": article({
      pmid: "25596247",
      title: "Flow cytometric analysis of lymphoid enhancer-binding factor 1 in diagnosis of chronic lymphocytic leukemia/small lymphocytic lymphoma",
      journal: "Am J Clin Pathol",
      year: 2015,
      doi: "10.1309/AJCPT32JDFIGHFHJ",
    }),
    "24658583": article({
      pmid: "24658583",
      title: "Overexpression of lymphoid enhancer-binding factor 1 (LEF1) in solid-pseudopapillary neoplasms of the pancreas",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2014.40",
    }),
    "28395058": article({
      pmid: "28395058",
      title: "Diagnostic Utility of Lymphoid Enhancer Binding Factor 1 Immunohistochemistry in Small B-Cell Lymphomas",
      journal: "Am J Clin Pathol",
      year: 2017,
      doi: "10.1093/ajcp/aqw208",
    }),
    "35066013": article({
      pmid: "35066013",
      title: "Immunohistochemistry for LEF1 and SOX11 adds diagnostic specificity in small B-cell lymphomas",
      journal: "Hum Pathol",
      year: 2022,
      doi: "10.1016/j.humpath.2022.01.001",
    }),
    "31953940": article({
      pmid: "31953940",
      title: "Immunohistochemical Expression of Lymphoid Enhancer Binding Factor 1 in CD5-Positive Marginal Zone, Lymphoplasmacytic, and Follicular Lymphomas",
      journal: "Am J Clin Pathol",
      year: 2020,
      doi: "10.1093/ajcp/aqz207",
    }),
    "34767860": article({
      pmid: "34767860",
      title: "Mantle cell lymphoma with chronic lymphocytic leukemia-like features: a diagnostic mimic and pitfall",
      journal: "Hum Pathol",
      year: 2022,
      doi: "10.1016/j.humpath.2021.11.001",
    }),
    "36933995": article({
      pmid: "36933995",
      title: "Immunophenotypic and genomic landscape of Richter transformation diffuse large B-cell lymphoma",
      journal: "Pathology",
      year: 2023,
      doi: "10.1016/j.pathol.2022.12.354",
    }),
    "33677883": article({
      pmid: "33677883",
      title: "A study of LEF1 protein expression in diagnosis and differential diagnosis of lymphoblastic lymphoma/acute lymphoblastic leukemia",
      journal: "Zhonghua Bing Li Xue Za Zhi",
      year: 2021,
      doi: "10.3760/cma.j.cn112151-20200513-00379",
    }),
    "35941721": article({
      pmid: "35941721",
      title: "Immunohistochemical Approach to Genetic Subtyping of Anaplastic Large Cell Lymphoma",
      journal: "Am J Surg Pathol",
      year: 2022,
      doi: "10.1097/PAS.0000000000001941",
    }),
    "38503969": article({
      pmid: "38503969",
      title: "Utility of LEF1 to differentiate desmoid fibromatosis from its histologic mimics",
      journal: "Virchows Arch",
      year: 2024,
      doi: "10.1007/s00428-024-03782-z",
    }),
  },
};
