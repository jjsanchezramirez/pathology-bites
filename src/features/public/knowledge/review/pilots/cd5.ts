import type { Pilot } from "./types";
import { article } from "./sources";

/** CD5 (/m/protein-cd5): a drafted marker review, not yet reviewed. */
export const CD5: Pilot = {
  slug: "protein-cd5",
  gene: "CD5",
  markdown: `## Overview
CD5 is a type I transmembrane glycoprotein of the scavenger receptor cysteine-rich family, encoded by *CD5* on 11q12.2. It is associated with the antigen receptor on T cells and on a subset of B cells, and it dampens antigen receptor signalling. It is a pan-T-cell antigen that is also carried by a minor population of mature B cells (B1-like cells, some mantle zone cells). In haematopathology it is read in two ways: as a T-cell antigen whose loss points to a T-cell neoplasm, and as an aberrant antigen on B cells that separates chronic lymphocytic leukaemia/small lymphocytic lymphoma (CLL/SLL) and mantle cell lymphoma (MCL) from other small B-cell lymphomas. Outside the lymphoid system it marks the epithelial cells of most thymic carcinomas. It is read with CD3 for T cells and with CD20, CD23 and cyclin D1 for B cells (see CD3, CD23 and cyclin D1).

## Normal tissue
Membranous staining of nearly all peripheral T cells and of cortical and medullary thymocytes. A small subset of mantle zone B cells shows weak staining by flow cytometry, but tissue B cells are usually negative or too weak to see on sections. NK cells, plasma cells, histiocytes and thymic epithelial cells are negative.

> Background T cells are present in almost every lymphoid biopsy and are the internal positive control. Their staining is much stronger than that of CD5-positive B cells, so judge weak B-cell staining against them only after checking that the T cells stain well.

## Diagnostic use
### Small B-cell lymphomas
- CLL/SLL (same name in WHO 5th edition and ICC 2022) and MCL are the two CD5-positive small B-cell lymphomas. CD23, LEF1 and the CLL flow cytometry score are covered under CD23; cyclin D1 and SOX11 for MCL are covered under cyclin D1.
- CD5 expression on B cells is often dim in CLL and is detected more reliably by flow cytometry than by immunohistochemistry.
- CD5-negative MCL is uncommon. In 58 CD5-negative cases compared with 212 CD5-positive cases, clinicopathological features and SOX11 expression were similar, but CD5-negative disease had a lower male to female ratio, more often presented as bone marrow non-nodal disease, and had longer progression-free survival.{31045891} The WHO 5th edition notes that SOX11 helps identify CD5-negative MCL.

### Marginal zone and lymphoplasmacytic lymphoma
- Marginal zone lymphomas are usually CD5 negative, and lack of CD5 is a desirable criterion for splenic marginal zone lymphoma in the WHO 5th edition, which also records weak CD5 in a small subset of splenic cases.
- In 14 CD5-positive extranodal marginal zone lymphomas of mucosa-associated lymphoid tissue (MALT lymphoma; same name in WHO 5th edition and ICC 2022), most arose outside the stomach and 9 of the staged patients had disseminated disease. All tested cases were cyclin D1 negative (13 of 13) and CD10 negative (11 of 11), trisomy 3 was found in 3 of 7 karyotypes, and 5-year overall survival was 100%.{22406370}
- In 60 cases of Waldenström macroglobulinaemia studied by flow cytometry, the clonal B cells were CD5 positive in fewer than one fifth of patients, and CD10 was absent in all.{12720134} Lymphoplasmacytic lymphoma has the same name in WHO 5th edition and ICC 2022.
- A CD5-positive small B-cell lymphoma that lacks cyclin D1 and SOX11 and does not fit CLL/SLL should be considered for marginal zone or lymphoplasmacytic lymphoma, with *MYD88* testing where relevant.

### Diffuse large B-cell lymphoma
- In 109 patients with de novo CD5-positive diffuse large B-cell lymphoma (DLBCL), compared with 384 CD5-negative cases, patients were older (median 66 years) and more often female, with high lactate dehydrogenase, stage III or IV disease and bone marrow involvement (28%). Intravascular or intrasinusoidal infiltration was seen in 19%. The usual phenotype was CD5, CD19 and CD20 positive, and CD10, CD21, CD23 and cyclin D1 negative, and survival was inferior.{11806981}
- In 879 Western patients treated with R-CHOP, CD5 was expressed in 5.5%. CD5-positive DLBCL was associated with the activated B-cell-like subtype, BCL2 overexpression, bone marrow involvement and central nervous system relapse. Median overall survival was 25.3 months compared with not reached for CD5-negative disease, independent of the International Prognostic Index.{25760242}
- The WHO 5th edition reports CD5 in 5% to 10% of DLBCL, NOS (same name in ICC 2022) and does not treat CD5-positive cases as a separate entity. Coexpression with CD43 is discussed under CD43.
- Pleomorphic and blastoid MCL and Richter transformation of CLL/SLL must be excluded before CD5-positive DLBCL is diagnosed.

### T-cell neoplasms
- Loss of CD5 or CD7, or both, was the usual aberrant phenotype in 148 peripheral T-cell lymphomas, NOS and 45 angioimmunoblastic T-cell lymphomas (nodal T-follicular helper cell lymphoma, angioimmunoblastic type, in WHO 5th edition; follicular helper T-cell lymphoma, angioimmunoblastic type, in ICC 2022).{16636342} CD3 is lost less often (see CD3).
- In mycosis fungoides, loss of CD7 is more frequent than loss of CD5. Partial or complete loss of CD5 in epidermotropic T cells supports the diagnosis when the morphology fits.
- Extranodal NK/T-cell lymphoma, hepatosplenic T-cell lymphoma and most other gamma delta T-cell lymphomas are CD5 negative (see TCR). Early T-precursor lymphoblastic leukaemia has absent or dim CD5.

### Thymic carcinoma
- With clone CD5/54/B4, 16 of 24 thymic carcinomas stained, including all 9 squamous cell carcinomas, but none of 4 thymic small cell carcinomas. None of 38 thymomas and none of 61 other tumours that involve the mediastinum, among them 40 non-thymic carcinomas, were positive.{9255257}
- Type B3 thymomas were negative for CD5, KIT and GLUT1, while thymic carcinomas expressed at least one and usually all three.{21836487} The WHO 5th edition gives about 75% for CD5 and more than 80% for KIT (CD117) in thymic squamous cell carcinoma.
- In 18 thymic carcinomas, 17 type B3 thymomas and 12 lung squamous cell carcinomas, KIT and CD5 were the most useful markers for thymic carcinoma, but no single marker separated the groups.{23801129} Staining is membranous on the tumour epithelium and is read with CD117, p40 and keratin (see CD117 and p40).

## Negative or weak staining
| Diagnosis | CD5 | Other markers |
|---|---|---|
| **Small B-cell lymphomas** | | |
| CD5-negative MCL | Negative{31045891} | Cyclin D1, SOX11 |
| Splenic marginal zone lymphoma | Usually negative; weak in a small subset | IgD, IgM; cyclin D1, SOX11 and LEF1 negative |
| Extranodal marginal zone lymphoma (MALT) | Usually negative{22406370} | CD43 (variable), light chain restricted plasma cells |
| Lymphoplasmacytic lymphoma | Negative in most{12720134} | CD19, CD20, CD25{12720134}; *MYD88* |
| Follicular lymphoma | Negative | CD10, BCL6, BCL2 |
| **T-cell and NK-cell neoplasms** | | |
| Peripheral T-cell lymphoma, NOS, and angioimmunoblastic type | Frequently lost{16636342} | CD3, CD2, PD1 (angioimmunoblastic type) |
| Extranodal NK/T-cell lymphoma | Negative | cCD3, CD56, EBER, cytotoxic markers |
| **Thymic epithelial tumours** | | |
| Thymoma, including type B3 | Negative in epithelium{9255257}{21836487} | p40, keratin; immature TdT-positive T cells |
| Thymic small cell carcinoma | Negative in 4 of 4{9255257} | Neuroendocrine markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive T cells stain far more strongly than CD5-positive B cells. In a mixed infiltrate, weak B-cell CD5 can be hidden or overcalled. Compare CD5 with CD3 and CD20 on serial sections, use double staining, or rely on flow cytometry.
- Flow cytometry and immunohistochemistry can disagree for dim CD5. A small B-cell lymphoma called CD5 negative on sections may be CD5 positive by flow cytometry, and the reverse occurs when T cells contaminate the gate.
- CD5 negativity does not exclude MCL. Stain cyclin D1 or SOX11 in every small B-cell lymphoma with mantle cell morphology.{31045891}
- CD5 on a large B-cell lymphoma does not by itself mean transformation of CLL or MCL, but both must be excluded with cyclin D1, SOX11 and the clinical history.{11806981}
- CD5-positive marginal zone lymphoma exists and should not be forced into CLL/SLL or MCL.{22406370}
- In thymic tumours, CD5-positive lymphocytes are present among the tumour cells. Score only keratin-positive epithelial cells. Absent CD5 does not exclude thymic carcinoma, since about a third were negative in the first series.{9255257}

## Synonyms
[[x-names]]
`,
  sources: {
    "31045891": article({
      pmid: "31045891",
      title: "CD5-negative Mantle Cell Lymphoma: Clinicopathologic Correlations and Outcome in 58 Patients",
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001278",
    }),
    "22406370": article({
      pmid: "22406370",
      title: "CD5-positive mucosa-associated lymphoid tissue (MALT) lymphoma: a clinicopathologic study of 14 cases",
      journal: "Hum Pathol",
      year: 2012,
      doi: "10.1016/j.humpath.2011.11.004",
    }),
    "12720134": article({
      pmid: "12720134",
      title: "Immunophenotypic analysis of Waldenstrom's macroglobulinemia",
      journal: "Semin Oncol",
      year: 2003,
      doi: "10.1053/sonc.2003.50074",
    }),
    "11806981": article({
      pmid: "11806981",
      title: "De novo CD5+ diffuse large B-cell lymphoma: a clinicopathologic study of 109 patients",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.3.815",
    }),
    "25760242": article({
      pmid: "25760242",
      title: "Clinical and biological significance of de novo CD5+ diffuse large B-cell lymphoma in Western countries",
      journal: "Oncotarget",
      year: 2015,
      doi: "10.18632/oncotarget.3479",
    }),
    "16636342": article({
      pmid: "16636342",
      title: "Marker expression in peripheral T-cell lymphoma: a proposed clinical-pathologic prognostic score",
      journal: "J Clin Oncol",
      year: 2006,
      doi: "10.1200/JCO.2005.03.6327",
    }),
    "9255257": article({
      pmid: "9255257",
      title: "Thymic carcinomas, but not thymomas and carcinomas of other sites, show CD5 immunoreactivity",
      journal: "Am J Surg Pathol",
      year: 1997,
      doi: "10.1097/00000478-199708000-00008",
    }),
    "21836487": article({
      pmid: "21836487",
      title: "Expression of proteasome subunit β5t in thymic epithelial tumors",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182237f5d",
    }),
    "23801129": article({
      pmid: "23801129",
      title:
        "The evaluation of immunohistochemical markers and thymic cortical microenvironmental cells in distinguishing thymic carcinoma from type b3 thymoma or lung squamous cell carcinoma",
      journal: "J Clin Exp Hematop",
      year: 2013,
      doi: "10.3960/jslrt.53.9",
    }),
  },
};
