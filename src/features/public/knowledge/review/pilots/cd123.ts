import type { Pilot } from "./types";
import { article } from "./sources";

/** CD123 (/m/cd123): a drafted marker review, not yet reviewed. */
export const CD123: Pilot = {
  slug: "cd123",
  gene: "IL3RA",
  markdown: `## Overview
CD123 is the alpha chain of the interleukin 3 receptor, encoded by *IL3RA* in pseudoautosomal region 1 of the X and Y chromosomes (Xp22.3 and Yp11.3). It pairs with the common beta chain (CD131) shared with the GM-CSF and IL-5 receptors. Plasmacytoid dendritic cells and basophils express it most strongly. In diagnostic pathology CD123 identifies plasmacytoid dendritic cells in blastic plasmacytoid dendritic cell neoplasm (BPDCN), in mature plasmacytoid dendritic cell proliferations accompanying myeloid neoplasms and in inflammatory lesions such as lupus erythematosus and Kikuchi lymphadenitis. It is also a marker of hairy cell leukaemia and of a subset of acute myeloid leukaemias, and the target of CD123-directed therapy. Staining is membranous and cytoplasmic.

## Normal tissue
Strong staining of plasmacytoid dendritic cells, which lie singly or in small clusters in the T zone of lymph nodes and tonsil, often near high endothelial venules. Basophils are bright by flow cytometry and, unlike plasmacytoid dendritic cells, are HLA-DR negative. Monocytes, myeloid dendritic cells and a subset of myeloid progenitors show weaker expression, and the endothelium of some vessels stains in tissue sections. Normal CD34-positive CD38-negative marrow cells showed almost no CD123 by flow cytometry.{11021753} Mature B and T lymphocytes are negative.

> Plasmacytoid dendritic cells in lymph node, tonsil or inflamed skin are the internal positive control. Endothelial staining should not be read as a positive tumour.

## Diagnostic use
### Blastic plasmacytoid dendritic cell neoplasm
- BPDCN has the same name in the WHO 5th edition and the ICC 2022. The WHO immunophenotypic criteria require CD123 and one other plasmacytoid dendritic cell marker (TCF4, TCL1, CD303 or CD304) in addition to CD4 and/or CD56, or any three plasmacytoid dendritic cell markers with absence of all the expected negative markers (CD3, CD14, CD19, CD34, lysozyme and myeloperoxidase).
- A dual-colour TCF4 and CD123 stain showed co-expression in all 48 BPDCNs tested. Among 464 other haematolymphoid and cutaneous lesions, only one B-lymphoblastic leukaemia/lymphoma co-expressed both, for a sensitivity of 100% and a specificity of 99.8%.{31261288}
- In a comparison of 23 myeloid sarcomas and 17 BPDCNs on paraffin sections, BPDCN was associated with CD56, TdT or TCL1 positivity and lysozyme negativity, and myeloid sarcoma with lysozyme or myeloperoxidase positivity or with negativity for CD56, CD123, MxA or TCL1. CD303 did not predict the diagnosis well in that series.{24390220}
- The tumour cells are usually CD4, CD56 and HLA-DR positive, and a subset expresses TdT (see CD56 and TdT). Rare BPDCNs lack CD123, so a negative stain with an otherwise typical profile calls for TCF4, TCL1 and CD303.
- Tagraxofusp, a CD123-directed fusion of IL-3 with truncated diphtheria toxin, produced complete or clinical complete response in 21 of 29 previously untreated patients at the 12 micrograms per kilogram dose.{31018069}

### Mature plasmacytoid dendritic cell proliferation associated with myeloid neoplasm
- The WHO 5th edition defines this as a clonal proliferation of plasmacytoid dendritic cells with low-grade morphology in a defined myeloid neoplasm, most often chronic myelomonocytic leukaemia. The essential criterion is accumulation of mature plasmacytoid cells expressing CD123 or other plasmacytoid dendritic cell markers; CD56 is absent or low and Ki-67 is low. Reactive proliferations in infection, lupus, Kikuchi lymphadenitis and Castleman disease are excluded.
- Plasmacytoid dendritic cell expansion was found in about 5% of acute myeloid leukaemias. More than 70% of these cases had *RUNX1* mutations, the plasmacytoid dendritic cells were clonally related to the blasts, and outcome was poor.{32871587}
- In 15 such acute myeloid leukaemias, the plasmacytoid dendritic cells were CD4 positive and CD56 negative in every case, were often CD34 positive and showed lower TCL1 and CD123 than BPDCN.{33054115}

### Acute myeloid leukaemia
- CD123 was strongly expressed on CD34-positive CD38-negative cells in 16 of 18 acute myeloid leukaemias, and CD123-positive cells engrafted leukaemia in immunodeficient mice.{11021753} This is the basis for CD123-directed therapy in acute myeloid leukaemia.
- By immunohistochemistry, CD123 was positive in 40% of 157 acute myeloid leukaemia marrows. Positive cases more often showed monocytic differentiation (33 of 63) and CD34 negativity (29 of 63), and 25 of 30 *FLT3*-ITD cases and 18 of 29 *NPM1*-mutated cases were positive.{22914610}

### Hairy cell leukaemia
By flow cytometry, 95% of 24 hairy cell leukaemias expressed CD123 with moderate to strong intensity, whereas CD123 was absent in 91% of 11 hairy cell leukaemia variants and 97% of 24 splenic lymphomas with villous lymphocytes.{15020268} CD123 did not separate the last two from each other.{15020268} In current terms, hairy cell leukaemia variant corresponds to the ICC category of the same name and to splenic B-cell lymphoma/leukaemia with prominent nucleoli in the WHO 5th edition, and splenic lymphoma with villous lymphocytes largely to splenic marginal zone lymphoma. CD123 is read with CD11c, CD103 and CD25 (see CD25).

### Cutaneous lupus erythematosus and other dermatoses
Plasmacytoid dendritic cells are increased in lupus erythematosus and form perivascular and periadnexal clusters. In one series, CD123-positive cells were more numerous in cutaneous lupus erythematosus than in mycosis fungoides, more often made up 20% or more of the infiltrate and more often formed clusters. The same differences separated lupus panniculitis from subcutaneous panniculitis-like T-cell lymphoma.{30597607} Plasmacytoid dendritic cells are also increased in dermatomyositis, lichen planus and some drug eruptions, so the proportion and clustering are interpreted with the histology.

### Kikuchi lymphadenitis
The lesions of histiocytic necrotising lymphadenitis contain histiocytes, lymphoid cells, myeloid dendritic cells and many plasmacytoid dendritic cells that express CD123 and CD303. CD123-positive cells were more frequent than in reactive lymphadenitis and in T-cell or B-cell lymphomas, and on cytology CD123 was needed to tell them from large lymphocytes.{19941366} Lupus lymphadenitis shares this feature and is separated clinically and by the presence of plasma cells, neutrophils or haematoxylin bodies.

## Negative or weak staining
| Diagnosis | CD123 | Other markers |
|---|---|---|
| **Splenic B-cell neoplasms** | | |
| Hairy cell leukaemia variant (ICC) / splenic B-cell lymphoma/leukaemia with prominent nucleoli (WHO) | Negative in 91%{15020268} | CD11c, CD103; CD25 and annexin A1 negative |
| Splenic marginal zone lymphoma | Negative in 97%{15020268} | CD103 usually negative |
| **Myeloid neoplasms** | | |
| Acute myeloid leukaemia | Negative in 60% by immunohistochemistry{22914610} | Myeloperoxidase, CD34, CD117 |
| Myeloid sarcoma | Negativity favours myeloid sarcoma over BPDCN{24390220} | Lysozyme, myeloperoxidase |
| Plasmacytoid dendritic cells in acute myeloid leukaemia | Lower than in BPDCN{33054115} | CD4, CD303, CD34; CD56 negative |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Acute myeloid leukaemia with monocytic differentiation can express CD4, CD56 and CD123 and involve the skin, imitating BPDCN; CD123-positive acute myeloid leukaemias are enriched for monocytic differentiation.{22914610} Add lysozyme, myeloperoxidase, CD14, CD163 and TCF4 or TCL1, and remember that BPDCN is diagnosed by the combination of markers, not by CD123 alone.{24390220}
- Reactive plasmacytoid dendritic cell clusters in lupus, Kikuchi lymphadenitis, Castleman disease, infections and inflamed skin are CD123 positive. They are mature, CD56 negative and have a low Ki-67, and they do not indicate a neoplasm.
- Dual TCF4 and CD123 expression is not absolute: one B-lymphoblastic leukaemia/lymphoma co-expressed both in a large validation series.{31261288} When the cells are blastic, add CD19, CD79a and PAX5.
- After CD123-directed therapy, residual BPDCN must be separated from regenerating normal plasmacytoid dendritic cells, which share CD123 and TCF4; CD56 and the blastic morphology help.
- Basophils are CD123 bright by flow cytometry and can be gated with plasmacytoid dendritic cells unless HLA-DR is included. Immunohistochemistry cannot measure intensity or separate these populations reliably.
- Endothelial staining is common in tissue sections and should not be mistaken for tumour.

## Synonyms
[[x-names]]
`,
  sources: {
    "11021753": article({
      pmid: "11021753",
      title: "The interleukin-3 receptor alpha chain is a unique marker for human acute myelogenous leukemia stem cells",
      journal: "Leukemia",
      year: 2000,
      doi: "10.1038/sj.leu.2401903",
    }),
    "31261288": article({
      pmid: "31261288",
      title: "Dual Expression of TCF4 and CD123 Is Highly Sensitive and Specific For Blastic Plasmacytoid Dendritic Cell Neoplasm",
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001316",
    }),
    "24390220": article({
      pmid: "24390220",
      title: "Optimized immunohistochemical panel to differentiate myeloid sarcoma from blastic plasmacytoid dendritic cell neoplasm",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.238",
    }),
    "31018069": article({
      pmid: "31018069",
      title: "Tagraxofusp in Blastic Plasmacytoid Dendritic-Cell Neoplasm",
      journal: "N Engl J Med",
      year: 2019,
      doi: "10.1056/NEJMoa1815105",
    }),
    "32871587": article({
      pmid: "32871587",
      title: "Plasmacytoid dendritic cell expansion defines a distinct subset of RUNX1-mutated acute myeloid leukemia",
      journal: "Blood",
      year: 2021,
      doi: "10.1182/blood.2020007897",
    }),
    "33054115": article({
      pmid: "33054115",
      title: "Plasmacytoid dendritic cells proliferation associated with acute myeloid leukemia: phenotype profile and mutation landscape",
      journal: "Haematologica",
      year: 2021,
      doi: "10.3324/haematol.2020.253740",
    }),
    "22914610": article({
      pmid: "22914610",
      title: "CD123 immunohistochemical expression in acute myeloid leukemia is associated with underlying FLT3-ITD and NPM1 mutations",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2013,
      doi: "10.1097/PAI.0b013e318261a342",
    }),
    "15020268": article({
      pmid: "15020268",
      title: "The diagnostic value of CD123 in B-cell disorders with hairy or villous lymphocytes",
      journal: "Haematologica",
      year: 2004,
      doi: null,
    }),
    "30597607": article({
      pmid: "30597607",
      title: "Utility of CD123 immunohistochemistry in differentiating lupus erythematosus from cutaneous T cell lymphoma",
      journal: "Histopathology",
      year: 2019,
      doi: "10.1111/his.13817",
    }),
    "19941366": article({
      pmid: "19941366",
      title:
        "Cytologic features and frequency of plasmacytoid dendritic cells in the lymph nodes of patients with histiocytic necrotizing lymphadenitis (Kikuchi-Fujimoto disease)",
      journal: "Diagn Cytopathol",
      year: 2010,
      doi: "10.1002/dc.21265",
    }),
  },
};
