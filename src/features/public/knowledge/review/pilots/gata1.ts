import type { Pilot } from "./types";
import { article } from "./sources";

/** GATA1 (/m/protein-gata1): a drafted marker review, not yet reviewed. */
export const GATA1: Pilot = {
  slug: "protein-gata1",
  gene: "GATA1",
  markdown: `## Overview
GATA1 is a zinc finger transcription factor encoded by *GATA1* on Xp11.23. It binds WGATAR motifs and, with its cofactor FOG1, drives the erythroid and megakaryocytic programmes.{10700180} An amino-terminal activation domain is followed by two zinc fingers. A shorter isoform, GATA1s, starts at a downstream initiation codon, keeps both zinc fingers and lacks the activation domain.{12172547} In tissue sections GATA1 is a nuclear marker of erythroid precursors and megakaryocytes. Its other diagnostic uses come from its mutations: acquired truncating mutations that leave only GATA1s in the myeloid proliferations of Down syndrome, and germline mutations in rare X-linked cytopenias.

## Normal tissue
In normal marrow, nuclei of immature erythroid precursors and megakaryocytes stain intensely. Eosinophils and mast cells show weak to moderate nuclear staining.{28340113} Basophils also express GATA1. Granulocytic precursors other than eosinophils, monocytes, lymphocytes and plasma cells are negative. Mature red cells have no nucleus and do not stain, so the background is clean, unlike glycophorin A (see glycophorin A).

> Megakaryocytes and erythroid islands are the internal positive control in any marrow section. Weakly stained eosinophils nearby show the expected range of intensity.

## Diagnostic use
### Erythroid and megakaryocytic lineage in acute leukaemia
- In marrow biopsies, blasts of pure erythroid leukaemia and acute megakaryoblastic leukaemia showed intense nuclear GATA1, while blasts of other acute myeloid leukaemias were negative. Lymphoblasts, metastatic carcinoma and plasma cell neoplasms were also negative.{28340113}
- GATA1 confirms erythroid or megakaryocytic lineage in blasts that are negative for CD34 and myeloperoxidase (see CD34 and myeloperoxidase). It does not separate the two lineages. E-cadherin, CD71 and glycophorin A favour erythroid blasts, and CD61, CD42b and CD41 favour megakaryoblasts (see E-cadherin, CD71 and CD61).
- The WHO 5th edition terms are acute erythroid leukaemia (pure erythroid leukaemia is an acceptable synonym) and acute megakaryoblastic leukaemia. The ICC 2022 places most acute erythroid leukaemias under AML with mutated *TP53*.

### Megakaryocytes in chronic myeloid neoplasms
GATA1 shows megakaryocyte nuclei, including small and hypolobated forms, in myelodysplastic and myeloproliferative neoplasms, and gives a crisp nuclear signal for counting. Expression is not uniform across diseases. In biopsies from patients with primary myelofibrosis, 45% of megakaryocytes lacked GATA1, compared with 2% in controls, 4% in essential thrombocythaemia and 11% in polycythaemia vera, independent of *JAK2* V617F.{16127162} This finding has not become a diagnostic criterion.

### Myeloid proliferations associated with Down syndrome
- Acquired mutations in the amino-terminal part of *GATA1* were found in the leukaemic cells of every child with Down syndrome related acute megakaryoblastic leukaemia studied. Each mutation introduced a premature stop codon, prevented synthesis of full-length GATA1 and left the GATA1s isoform, which binds DNA and FOG1 normally but transactivates less.{12172547}
- WHO 5th edition names the two conditions transient abnormal myelopoiesis (TAM) and myeloid leukaemia associated with Down syndrome (ML-DS). Both require constitutional trisomy 21 and a *GATA1* exon 2 or 3 mutation, and ML-DS arises from a TAM clone after further mutations, usually in cohesin, epigenetic regulator or signalling genes. ML-DS blasts may be fewer than 20%, and reticulin fibrosis is frequent. The ICC 2022 uses similar terms.
- In 200 neonates with Down syndrome, *GATA1* mutations were found by conventional methods in 17 (8.5%), all with more than 10% blood blasts. Targeted next-generation sequencing found small mutant clones in a further 18 of 88 neonates, with no distinguishing clinical or haematological features.{24021668}
- Blasts of TAM and Down syndrome related megakaryoblastic leukaemia expressed CD33, CD38, CD117, CD7, CD36, CD71 and CD42b by flow cytometry. CD34 was present in 93% of TAM cases and in 50% of the leukaemias.{15858703}
- An antibody that detects only full-length GATA1 was negative in megakaryocytes in every case of Down syndrome related myeloid proliferation. Megakaryocytes retained full-length GATA1 in normal marrows from patients with and without Down syndrome, in paediatric myelodysplastic syndrome, juvenile myelomonocytic leukaemia and in acute megakaryoblastic leukaemia without trisomy 21.{29481579}

### Mast cell, eosinophil and basophil lineages
Normal mast cells show weak to moderate nuclear GATA1.{28340113} GATA1 is not used to separate neoplastic from reactive mast cells, which rests on CD25, CD30 and *KIT* D816V with CD117 and tryptase (see CD117 and CD25). A recurrent t(X;6)(p11;q23) joining *MYB* and *GATA1* was found in 4 male infants with acute basophilic leukaemia.{21474671}

### GATA1-related congenital cytopenias
- A germline V205M substitution in the amino-terminal zinc finger, which abolishes binding to FOG1, caused X-linked dyserythropoietic anaemia and thrombocytopenia in one family.{10700180}
- X-linked thrombocytopenia with thalassaemia, caused by R216Q, gives macrothrombocytopenia, splenomegaly and a β-thalassaemia trait. In two families, males showed mild to moderate reticulin fibrosis, increased microvessels and low GATA1 in megakaryocytes, and three had first been diagnosed with primary myelofibrosis.{25421114}
- Splice site mutations that impair production of full-length GATA1 cause a form of Diamond-Blackfan anaemia without a ribosomal protein gene defect.{22706301}

## Negative or weak staining
| Diagnosis | GATA1 | Other markers |
|---|---|---|
| **Acute leukaemia** | | |
| AML other than erythroid and megakaryoblastic | Negative in blasts{28340113} | Myeloperoxidase, CD34, CD117 |
| B or T lymphoblastic leukaemia | Negative{28340113} | TdT, CD34, PAX5 or CD3 |
| **Other marrow infiltrates** | | |
| Plasma cell neoplasm | Negative{28340113} | CD138, light chains |
| Metastatic carcinoma | Negative{28340113} | Keratins |
| Mast cells and eosinophils | Weak to moderate{28340113} | CD117, tryptase |
| **Down syndrome** | | |
| TAM and ML-DS megakaryocytes | Full-length GATA1 lost{29481579} | *GATA1* sequencing |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- GATA1 marks erythroid and megakaryocytic cells together. A GATA1-positive blast population still needs CD61 or CD42b and E-cadherin or CD71 to assign the lineage.{28340113}
- Eosinophils and mast cells stain weakly and can be mistaken for small megakaryocytes or erythroid precursors in a count. Only strong nuclear staining in cells with the right morphology should be counted.{28340113}
- The epitope decides what the stain shows in Down syndrome. GATA1s keeps the carboxy-terminal part of the protein, so an antibody to that region stains mutant megakaryocytes normally, and only an antibody limited to full-length GATA1 shows the loss.{12172547}{29481579}
- Loss of GATA1 in megakaryocytes is not specific to Down syndrome. It is also seen in a proportion of megakaryocytes in primary myelofibrosis and in X-linked thrombocytopenia with thalassaemia.{16127162}{25421114}
- *GATA1* mutation testing, not immunohistochemistry, establishes TAM and ML-DS. Low-level clones may be missed by conventional sequencing.{24021668}
- Acute leukaemia in a child with Down syndrome older than 4 years may be unrelated to *GATA1* and should be tested before it is classified as ML-DS.

## Synonyms
[[x-names]]
`,
  sources: {
    "10700180": article({
      pmid: "10700180",
      title: "Familial dyserythropoietic anaemia and thrombocytopenia due to an inherited mutation in GATA1",
      journal: "Nat Genet",
      year: 2000,
      doi: "10.1038/73480",
    }),
    "12172547": article({
      pmid: "12172547",
      title: "Acquired mutations in GATA1 in the megakaryoblastic leukemia of Down syndrome",
      journal: "Nat Genet",
      year: 2002,
      doi: "10.1038/ng955",
    }),
    "28340113": article({
      pmid: "28340113",
      title: "GATA1 Is a Sensitive and Specific Nuclear Marker for Erythroid and Megakaryocytic Lineages",
      journal: "Am J Clin Pathol",
      year: 2017,
      doi: "10.1093/ajcp/aqx018",
    }),
    "16127162": article({
      pmid: "16127162",
      title: "Abnormalities of GATA-1 in megakaryocytes from patients with idiopathic myelofibrosis",
      journal: "Am J Pathol",
      year: 2005,
      doi: "10.1016/S0002-9440(10)62056-1",
    }),
    "24021668": article({
      pmid: "24021668",
      title: "GATA1-mutant clones are frequent and often unsuspected in babies with Down syndrome: identification of a population at risk of leukemia",
      journal: "Blood",
      year: 2013,
      doi: "10.1182/blood-2013-07-515148",
    }),
    "15858703": article({
      pmid: "15858703",
      title:
        "Immunophenotype of Down syndrome acute myeloid leukemia and transient myeloproliferative disease differs significantly from other diseases with morphologically identical or similar blasts",
      journal: "Klin Padiatr",
      year: 2005,
      doi: "10.1055/s-2005-836510",
    }),
    "29481579": article({
      pmid: "29481579",
      title:
        "Loss of Full-Length GATA1 Expression in Megakaryocytes Is a Sensitive and Specific Immunohistochemical Marker for the Diagnosis of Myeloid Proliferative Disorder Related to Down Syndrome",
      journal: "Am J Clin Pathol",
      year: 2018,
      doi: "10.1093/ajcp/aqy001",
    }),
    "21474671": article({
      pmid: "21474671",
      title: "Identification of a transforming MYB-GATA1 fusion gene in acute basophilic leukemia: a new entity in male infants",
      journal: "Blood",
      year: 2011,
      doi: "10.1182/blood-2011-01-333013",
    }),
    "25421114": article({
      pmid: "25421114",
      title: "X-linked thrombocytopenia with thalassemia displays bone marrow reticulin fibrosis and enhanced angiogenesis: comparisons with primary myelofibrosis",
      journal: "Am J Hematol",
      year: 2015,
      doi: "10.1002/ajh.23907",
    }),
    "22706301": article({
      pmid: "22706301",
      title: "Exome sequencing identifies GATA1 mutations resulting in Diamond-Blackfan anemia",
      journal: "J Clin Invest",
      year: 2012,
      doi: "10.1172/JCI63597",
    }),
  },
};
