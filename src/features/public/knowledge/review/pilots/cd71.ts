import type { Pilot } from "./types";
import { article } from "./sources";

/** CD71 (/m/cd71): a drafted marker review, not yet reviewed. */
export const CD71: Pilot = {
  slug: "cd71",
  gene: "TFRC",
  markdown: `## Overview
CD71 is transferrin receptor 1, a disulphide-linked homodimeric type II transmembrane glycoprotein encoded by *TFRC* on 3q29. It binds iron-loaded transferrin and carries it into the cell by receptor-mediated endocytosis. Erythroid precursors need far more iron than other cells for haemoglobin synthesis and carry the highest density of the receptor in the body, while other cells raise their expression when they proliferate or are activated. In diagnostic practice CD71 is used as an erythroid lineage marker on bone marrow trephines and by flow cytometry, for acute erythroid leukaemia and for erythroid dysplasia, and by flow cytometry as a marker of highly proliferative lymphomas. It is read with E-cadherin, glycophorin A (CD235a), CD34 and CD117 in the marrow (see E-cadherin, CD34 and CD117) and with Ki-67 for proliferation (see Ki-67).

## Normal tissue
Erythroid precursors at every stage from proerythroblast to late normoblast show strong membranous and cytoplasmic staining, and nonerythroid marrow cells are negative.{21415701} Expression begins in committed erythroid progenitors, is highest in proerythroblasts and basophilic normoblasts, and falls as haemoglobinisation is completed. Reticulocytes keep a small amount of receptor. Most mature red cells are negative.{20716799} Activated lymphocytes, germinal centre cells, the basal layers of squamous and glandular epithelia and other proliferating cells express it at lower levels. In the placenta, the receptor sits on the apical membrane of the villous syncytiotrophoblast and on the proliferating proximal cytotrophoblast columns, while interstitial and endovascular extravillous trophoblast in the decidua is negative.{3225818}

> Erythroid islands in the same trephine are the internal positive control and are much stronger than any other cell in the section. Mature red cells are negative, so the background is clean, unlike glycophorin A.{20716799}{21415701}

## Diagnostic use
### Erythroid lineage on bone marrow trephines
- In 65 trephines, including normal marrow, myelodysplastic syndrome, acute myeloid leukaemia, acute lymphoblastic leukaemia, plasma cell neoplasms and metastatic carcinoma, CD71 staining was confined to erythroid precursors in both normal and dyspoietic marrows, with a membranous and cytoplasmic pattern.{20716799}
- In a comparison with glycophorin A and haemoglobin A, CD71 highlighted the pronormoblasts in all 4 marrows with parvovirus infection and the erythroblasts in all 6 acute erythroleukaemias, in which glycophorin A and haemoglobin A were absent or unreliable. Myeloid precursors in myeloproliferative neoplasms and the blasts of nearly all acute myeloid leukaemias were negative.{21415701}
- Glycophorin A is erythroid specific but stains non-nucleated red cells in every specimen, which obscures nucleated precursors in a haemorrhagic or congested section.{22982896} Haemoglobin A marks only the later, haemoglobinised stages.{21415701} E-cadherin marks only the earliest precursors (see E-cadherin). CD71 spans all nucleated stages and is the best single stain for the size and distribution of the erythroid compartment.
- Uses include judging erythroid hyperplasia or hypoplasia, the myeloid to erythroid ratio in a dyspoietic or fibrotic marrow, pure red cell aplasia and giant pronormoblasts of parvovirus B19, and separation of proerythroblasts from myeloblasts and megakaryoblasts in a blast count (see CD34 and CD117).

### Acute erythroid leukaemia
- Acute erythroid leukaemia is the WHO 5th edition name, with pure erythroid leukaemia accepted as a related term. It is defined by erythroid predominance, usually 80% or more of marrow cellularity, with 30% or more proerythroblasts, and most cases carry biallelic *TP53* alterations. The ICC 2022 name for these cases was not checked.
- By flow cytometry the proerythroblasts are CD71 and CD36 positive, often only partly CD117 and glycophorin A positive, and negative for CD34 and myeloperoxidase (see MPO).
- On sections, CD71 stained the erythroblasts in all 6 cases in one series.{21415701} In 11 acute pure erythroid leukaemias, alpha-haemoglobin-stabilising protein (AHSP) matched CD71 in 7 and stained fewer blasts than CD71 in the other 4.{25611244} CD71 counts erythroid cells of all stages, so the proerythroblast fraction is estimated with E-cadherin and morphology, and p53 immunohistochemistry supports the *TP53* status (see E-cadherin and p53).

### Erythroid dysplasia by flow cytometry
In a multicentre study of 245 myelodysplastic syndromes, 290 pathological controls and 142 normal marrows, the coefficient of variation of CD36 and of CD71, CD71 fluorescence intensity and the percentage of CD117-positive erythroid progenitors together separated myelodysplasia from non-clonal cytopenias with a specificity of 90%. The specificity was 92% in a validation cohort of 331 samples.{27758818} A broad, heterogeneous CD71 signal on nucleated red cells is therefore one of the erythroid features scored in a flow cytometric work-up of cytopenia, alongside the myelomonocytic and progenitor analysis. The WHO 5th edition uses the term myelodysplastic neoplasms and ICC 2022 keeps myelodysplastic syndromes.

### Proliferating and activated cells: lymphoma
- In 185 B-cell lymphomas studied by flow cytometry on lymph node samples, CD71 was bright in diffuse large B-cell lymphoma, high-grade B-cell lymphoma and Burkitt lymphoma, and was proposed as a separator of aggressive from indolent lymphomas.{34057378}
- In 55 patients with Burkitt lymphoma or CD10-positive diffuse large B-cell lymphoma, CD71 intensity and the percentage of CD71-positive tumour cells differed between the two. A five-point score using forward scatter, CD71, CD43 and CD79b reached 3 or more in 6 of 10 Burkitt lymphomas and 1 of 10 diffuse large B-cell lymphomas.{22431545} The score supports, and does not replace, morphology, Ki-67, BCL2 and *MYC* testing (see Ki-67).
- Activated T and B cells upregulate CD71 after antigen or mitogen stimulation, so it is also used as an activation antigen in research flow cytometry.

## Negative or weak staining
| Diagnosis | CD71 | Other markers |
|---|---|---|
| **Normal and reactive marrow** | | |
| Mature red cells | Negative in most{20716799}{21415701} | Glycophorin A{22982896} |
| Myeloid precursors in myeloproliferative neoplasms | Negative{21415701} | MPO, CD33 |
| Benign lymphoid aggregates | Negative{21415701} | CD20, CD3 |
| **Haematolymphoid neoplasms on trephines** | | |
| Acute myeloid leukaemia, non-erythroid | Blasts negative in nearly all{21415701} | CD34, CD117, MPO |
| Acute megakaryoblastic leukaemia | Weak in 1 of 2{21415701} | CD61, CD42b |
| Acute lymphoblastic leukaemia, diffuse large B-cell lymphoma | Weak{21415701} | TdT, CD34, CD19, PAX5 |
| Low-grade B-cell lymphoma | Negative{21415701} | CD20, PAX5 |
| **Placenta** | | |
| Extravillous trophoblast in decidua | Negative{3225818} | GATA3, hPL |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD71 is not lineage specific. In a study of 100 marrow and splenic samples, it also stained nonerythroid tumour cells in acute leukaemia, diffuse large B-cell lymphoma, metastatic carcinoma and small round blue cell tumours, whereas AHSP stayed erythroid specific.{22982896} In a marrow with blasts or metastatic tumour, confirm erythroid lineage with morphology, glycophorin A, E-cadherin or AHSP.
- Judge intensity against the erythroid islands on the same slide. Weak staining of lymphoblasts or large B cells is far below that of erythroid precursors and should not be counted as erythroid.{21415701}
- CD71 does not separate proerythroblasts from later normoblasts, so it overestimates the immature fraction if used alone for the acute erythroid leukaemia threshold. Use E-cadherin and the aspirate count.
- CD71 shows the receptor, not iron. Ring sideroblasts and storage iron need a Perls (Prussian blue) stain on the aspirate, and decalcification can remove iron from trephines.
- On flow cytometry, red cell lysis can reduce the nucleated red cell fraction, and about 10% of non-clonal cytopenias still show abnormal erythroid parameters.{27758818} Abnormal CD71 alone does not establish myelodysplasia.
- High CD71 in a lymphoma is a sign of proliferation, not of a specific entity.{34057378}

## Synonyms
[[x-names]]
`,
  sources: {
    "21415701": article({
      pmid: "21415701",
      title:
        "CD71 is selectively and ubiquitously expressed at high levels in erythroid precursors of all maturation stages: a comparative immunochemical study with glycophorin A and hemoglobin A",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e31821247a8",
    }),
    "20716799": article({
      pmid: "20716799",
      title: "CD71 (transferrin receptor): an effective marker for erythroid precursors in bone marrow biopsy specimens",
      journal: "Am J Clin Pathol",
      year: 2010,
      doi: "10.1309/AJCPCRK3MOAOJ6AT",
    }),
    "3225818": article({
      pmid: "3225818",
      title: "Expression of the proliferation markers Ki67 and transferrin receptor by human trophoblast populations",
      journal: "J Reprod Immunol",
      year: 1988,
      doi: "10.1016/0165-0378(88)90028-9",
    }),
    "22982896": article({
      pmid: "22982896",
      title: "α-Hemoglobin-stabilizing protein is a sensitive and specific marker of erythroid precursors",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31825fa501",
    }),
    "25611244": article({
      pmid: "25611244",
      title: "α-Hemoglobin-stabilizing Protein: An Effective Marker for Erythroid Precursors in Bone Marrow Biopsy Specimens",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2016,
      doi: "10.1097/PAI.0000000000000139",
    }),
    "27758818": article({
      pmid: "27758818",
      title: "Immunophenotypic analysis of erythroid dysplasia in myelodysplastic syndromes. A report from the IMDSFlow working group",
      journal: "Haematologica",
      year: 2017,
      doi: "10.3324/haematol.2016.147835",
    }),
    "34057378": article({
      pmid: "34057378",
      title: "Flow cytometric expression of CD71, CD81, CD44 and CD39 in B cell lymphoma",
      journal: "Scand J Clin Lab Invest",
      year: 2021,
      doi: "10.1080/00365513.2021.1929446",
    }),
    "22431545": article({
      pmid: "22431545",
      title:
        "Differentiating between Burkitt lymphoma and CD10+ diffuse large B-cell lymphoma: the role of commonly used flow cytometry cell markers and the application of a multiparameter scoring system",
      journal: "Am J Clin Pathol",
      year: 2012,
      doi: "10.1309/AJCP3FEPX5BEEKGX",
    }),
  },
};
