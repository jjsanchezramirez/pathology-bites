import type { Pilot } from "./types";
import { article } from "./sources";

/** Glycophorin A (/m/cd235a): a drafted marker review, not yet reviewed. */
export const CD235A: Pilot = {
  slug: "cd235a",
  gene: "GYPA",
  markdown: `## Overview
Glycophorin A (CD235a) is a heavily sialylated single-pass transmembrane glycoprotein encoded by *GYPA* on 4q31. It is one of the most abundant proteins of the red cell membrane and is restricted to the erythroid lineage. It is acquired during erythroid maturation, after CD71 and E-cadherin, and persists on reticulocytes and mature red cells. In haematopathology it is used to identify maturing erythroid precursors in trephine sections, to gate erythroid events in flow cytometry and to assign erythroid lineage to a blast population. Its value is limited by two facts: the most immature erythroid cells are often negative, and every red cell in the section stains.

## Normal tissue
Membranous staining of maturing nucleated erythroid cells (basophilic, polychromatic and orthochromatic erythroblasts), reticulocytes and mature red cells. The earliest proerythroblasts are negative or weak. Granulocytic precursors, monocytes, megakaryocytes, lymphocytes, plasma cells, mast cells and non-haematopoietic cells are negative. In 100 marrow biopsies and splenic samples with extramedullary haematopoiesis, CD235a staining was confined to the erythroid lineage but labelled the non-nucleated red cells in every specimen.{22982896}

> Red cells in vessels and sinusoids are present in every section and serve as the internal positive control. They do not show that the stain detects early erythroid precursors, which express much less antigen.

## Diagnostic use
### Erythroid precursors in trephine biopsies
- CD235a outlines erythroid islands and shows their distribution, which helps in hypocellular, fibrotic and dysplastic marrows and in estimating the myeloid to erythroid ratio.
- Interpretation is harder than with CD71, because the stained red cell background surrounds the nucleated precursors. In 65 marrow biopsies compared with glycophorin A and haemoglobin, CD71 was confined to erythroid precursors and most mature red cells were negative for it, which made it easier to read.{20716799} See CD71.
- CD71 stained pronormoblasts in 4 cases of parvovirus infection and erythroblasts in 6 acute erythroid leukaemias, in which glycophorin A and haemoglobin A were absent or unreliable.{21415701}
- In practice CD235a is paired with CD71 or E-cadherin for early cells and with CD34, CD117 and myeloperoxidase to separate erythroid from myeloid blasts. GATA1 marks erythroid and megakaryocytic nuclei and does not stain red cells (see GATA1).

### Acute erythroid leukaemia
In the WHO 5th edition, acute erythroid leukaemia (pure erythroid leukaemia is an acceptable synonym) is an erythroid proliferation with maturation arrest, at least 30% proerythroblasts and frequent biallelic *TP53* alteration. The ICC 2022 places most of these cases under AML with mutated *TP53*. The neoplastic proerythroblasts are often negative or only partly positive for CD235a, because they are arrested before the antigen is acquired. By flow cytometry the CD235a-positive cells tend to be the subset that has lost CD117. E-cadherin and CD71 are more sensitive in sections (see E-cadherin and CD71).{21415701} In one case, about 21% of marrow cells were CD71, glycophorin A and CD36 positive by flow cytometry, yet the trephine blasts were glycophorin A negative and more than 80% E-cadherin positive.{32782874} In seven cases of pure erythroid leukaemia, glycophorin C was expressed in all and CD117 in 83%, and myeloperoxidase was negative in 83%.{25609576} Myeloperoxidase and CD34 are expected to be negative (see myeloperoxidase and CD34).

### Other acute leukaemias
Myeloblasts, monoblasts and lymphoblasts are negative. Megakaryoblasts are usually negative, but coexpression occurs: among 84 acute myeloid leukaemias, one megakaryoblastic leukaemia coexpressed glycophorin A and E-cadherin.{24713736} Positivity in a blast population therefore supports erythroid lineage but should be read with CD61 and CD42b (see CD61). Blasts of transient abnormal myelopoiesis and myeloid leukaemia associated with Down syndrome can express CD235a with megakaryocytic antigens (see GATA1).

### Extramedullary haematopoiesis
CD235a identifies erythroid precursors in spleen, liver, lymph node and mass-forming extramedullary haematopoiesis, where scattered erythroblasts can resemble lymphocytes or tumour cells. Clusters of membranous staining around nucleated cells separate erythroid islands from the surrounding red cells of the sinusoids, and CD61 or factor VIII related antigen marks the accompanying megakaryocytes.

### Flow cytometry
- Normal erythropoiesis by flow cytometry proceeds in two steps defined by CD235a, CD71, CD45, CD105, CD34, CD117 and CD36. In 200 marrow samples, ammonium chloride lysis was best for early erythroid cells, while Ficoll separation retained reticulocytes and mature red cells that lysis removes.{24118926}
- Abnormal erythroid phenotypes in myelodysplastic neoplasms more often involve CD71 and CD36 than CD235a. In 39 cases, CD71 and CD36 were abnormal in 36% each and CD235a in 8%.{25490867}
- Gating on CD235a and a nucleic acid dye separates nucleated erythroid cells from unlysed red cells. Red cell contamination and red cells stuck to nucleated cells can produce dim, false CD235a signal on myeloid or lymphoid gates, so the result should match the scatter and the other erythroid antigens.

### MNS blood group
The antigens of the MNS blood group system are carried on the sialic acid rich glycophorins A and B.{7767392} M and N are polymorphisms at the amino terminus of glycophorin A, and S and s are carried by glycophorin B.

## Negative or weak staining
| Diagnosis | CD235a | Other markers |
|---|---|---|
| **Erythroid** | | |
| Acute erythroid leukaemia, proerythroblasts | Absent or unreliable{21415701} | CD71{21415701}, E-cadherin{24713736}, GATA1 |
| Parvovirus B19 giant pronormoblasts | Absent or unreliable{21415701} | CD71{21415701}, parvovirus B19 |
| **Other myeloid** | | |
| Myeloblasts | Negative | CD34, CD117, myeloperoxidase |
| Acute megakaryoblastic leukaemia | Usually negative; rare coexpression{24713736} | CD61, CD42b, GATA1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Every red cell stains, so the stain is hard to read in haemorrhagic, congested or crushed samples, and in clot sections. Look for a membranous ring around a nucleus before counting a cell as erythroid.{22982896}
- Lysed haemoglobin and red cell fragments in haemorrhage can coat adjacent cells and stroma and produce false cytoplasmic staining in non-erythroid cells.
- Macrophages that have ingested red cells, as in haemophagocytosis, show granular cytoplasmic staining and should not be read as erythroid precursors.
- A negative CD235a stain does not exclude an erythroid neoplasm. The earliest erythroid cells may lack the antigen, so add CD71, E-cadherin or GATA1.{21415701}
- Flow cytometry and immunohistochemistry can disagree in the same erythroid leukaemia.{32782874}

## Synonyms
[[x-names]]
`,
  sources: {
    "22982896": article({
      pmid: "22982896",
      title: "α-Hemoglobin-stabilizing protein is a sensitive and specific marker of erythroid precursors",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31825fa501",
    }),
    "20716799": article({
      pmid: "20716799",
      title: "CD71 (transferrin receptor): an effective marker for erythroid precursors in bone marrow biopsy specimens",
      journal: "Am J Clin Pathol",
      year: 2010,
      doi: "10.1309/AJCPCRK3MOAOJ6AT",
    }),
    "21415701": article({
      pmid: "21415701",
      title:
        "CD71 is selectively and ubiquitously expressed at high levels in erythroid precursors of all maturation stages: a comparative immunochemical study with glycophorin A and hemoglobin A",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e31821247a8",
    }),
    "32782874": article({
      pmid: "32782874",
      title: "Flow Cytometry Analysis Versus E-Cadherin Immunohistochemistry for the Diagnosis of Pure Erythroid Leukemia: A Case Report",
      journal: "Cureus",
      year: 2020,
      doi: "10.7759/cureus.9055",
    }),
    "25609576": article({
      pmid: "25609576",
      title: "How unique is pure erythroid leukaemia? A retrospective analysis of seven cases and review of the literature",
      journal: "J Clin Pathol",
      year: 2015,
      doi: "10.1136/jclinpath-2014-202740",
    }),
    "24713736": article({
      pmid: "24713736",
      title:
        "E-cadherin is a specific marker for erythroid differentiation and has utility, in combination with CD117 and CD34, for enumerating myeloblasts in hematopoietic neoplasms",
      journal: "Am J Clin Pathol",
      year: 2014,
      doi: "10.1309/AJCP8M4QQTAZPGRP",
    }),
    "24118926": article({
      pmid: "24118926",
      title: "Assessment of normal erythropoiesis by flow cytometry: important considerations for specimen preparation",
      journal: "Int J Lab Hematol",
      year: 2014,
      doi: "10.1111/ijlh.12151",
    }),
    "25490867": article({
      pmid: "25490867",
      title: 'Assessment of erythroid dysplasia by "difference from normal" in routine clinical flow cytometry workup',
      journal: "Cytometry B Clin Cytom",
      year: 2015,
      doi: "10.1002/cyto.b.21199",
    }),
    "7767392": article({
      pmid: "7767392",
      title: "Blood group antigens defined by the amino acid sequences of red cell surface proteins",
      journal: "Transfus Med",
      year: 1995,
      doi: "10.1111/j.1365-3148.1995.tb00179.x",
    }),
  },
};
