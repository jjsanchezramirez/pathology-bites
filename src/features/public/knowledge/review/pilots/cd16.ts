import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** CD16 (/m/cd16): a drafted marker review, not yet reviewed. */
export const CD16: Pilot = {
  slug: "cd16",
  gene: "FCGR3A/FCGR3B",
  markdown: `## Overview
CD16 is Fc gamma receptor III (FcγRIII), a low-affinity receptor for IgG. Two closely related genes on 1q23 encode two forms. *FCGR3A* encodes CD16a, a transmembrane receptor on NK cells, monocyte subsets and macrophages that mediates antibody-dependent cellular cytotoxicity. *FCGR3B* encodes CD16b, a GPI-anchored receptor found almost only on neutrophils, which carries the human neutrophil antigen 1 (HNA-1) alloantigens. Most diagnostic antibodies recognise both forms, so the cell type defines which one is measured. In haematopathology CD16 is a flow cytometry marker of neutrophil maturation, monocyte subsets, NK cells and the large granular lymphocyte (LGL) neoplasms. It is not used in routine paraffin immunohistochemistry.

## Normal tissue
- Neutrophils: segmented and band neutrophils are bright for CD16b. Expression is acquired at the metamyelocyte and band stages, and myeloblasts, promyelocytes and myelocytes are negative. Eosinophils are negative, which helps separate them from neutrophils.
- NK cells: the CD56-dim subset, which makes up most blood NK cells, is CD16 bright and more cytotoxic. The CD56-bright subset is CD16 dim or negative and mainly produces cytokines.{11698225}
- Monocytes: three subsets are defined by CD14 and CD16, namely classical (CD14 bright, CD16 negative), intermediate (CD14 bright, CD16 positive) and non-classical (CD14 dim, CD16 positive).{20628149}
- T cells: a small subset of cytotoxic and gamma delta T cells express CD16. B cells, plasma cells and erythroid precursors are negative.

> In blood and marrow, mature neutrophils and CD56-dim NK cells are the internal positive controls, and B cells and immature granulocytes are the internal negative populations.

## Diagnostic use
### Neutrophil maturation in myelodysplasia
Neutrophils acquire CD16 late, together with CD11b and the rebound in CD13, and the CD13 against CD16 plot shows a reproducible curved pattern in normal marrow (see CD13). Myelodysplastic neoplasms (WHO 5th edition; myelodysplastic syndromes in the ICC 2022, not checked against the ICC text) can disrupt the pattern, with reduced CD16 acquisition, low side scatter and aberrant CD56. The finding is not specific: in 70 cases of primary myelofibrosis, granulocytes showed an abnormal CD13/CD16 pattern, low side scatter and aberrant CD56 at a frequency similar to or higher than in 17 cases of myelodysplasia with fibrosis.{20093242} Abnormal CD16 acquisition is one of several findings combined in a flow cytometry score and is not diagnostic alone.

### Monocyte subsets and CMML
- CMML is characterised by an expanded classical (CD14 bright, CD16 negative) fraction of blood monocytes, and the WHO 5th edition lists abnormal partitioning as a supporting criterion (see CD14 for the 94% cut-off and its validation).
- In 68 blood and 25 marrow samples screened for CMML, a decreased fraction of non-classical (CD14 dim, CD16 positive) monocytes was more sensitive than the increased classical fraction. The method separated CMML from other causes of monocytosis but not from three cases of atypical chronic myeloid leukaemia.{29982327}
- The analysis requires a monocyte gate that does not depend on CD16, usually CD64 or CD33 with CD45 and side scatter (see CD64). NK cells and neutrophils, both CD16 positive, must be excluded with CD56, CD2 or CD15.

### PNH testing
CD16b on neutrophils is GPI anchored and is reduced or lost on PNH neutrophils. CD16 on monocytes and NK cells is transmembrane: it was not cleaved by PI-specific phospholipase C on monocytes, macrophages or a cloned NK line, and cultured monocytes from a PNH patient kept normal CD16.{1693531} In six PNH patients, neutrophils that completely lacked CD55 and CD59 still expressed CD16 at reduced levels.{1702101} CD16 is therefore a weak single reagent for neutrophil clones, and current high-sensitivity assays rely on FLAER with CD24 or CD157 on CD15-gated neutrophils (see CD14 and CD64).

### T-large granular lymphocytic leukaemia
T-LGLL (WHO 5th edition; T-cell large granular lymphocytic leukemia in the ICC 2022, not checked against the ICC text) is usually a CD3, CD8 and CD57 positive cytotoxic T-cell expansion with variable CD16 and CD56 (see CD57 and CD8). In 121 patients, CD8-positive T-LGLL with a CD16-positive, CD56-negative phenotype formed a subset with *STAT3* mutations, neutropenia and high Fas ligand expression, while CD4-positive cases lacked *STAT3* mutations and carried *STAT5B* mutations.{28977911} CD16 on a CD8-positive T-cell population supports an LGL phenotype but does not establish clonality.

### NK-cell neoplasms
- NK-large granular lymphocytic leukaemia (WHO 5th edition; chronic lymphoproliferative disorder of NK cells in the ICC 2022, not checked against the ICC text) is CD16 positive and surface CD3 negative. CD56 is weak or absent in about half of cases, and the diagnosis rests on abnormal killer immunoglobulin-like receptor expression, uniform bright CD94/NKG2A and reduced CD161.{WHO-NKLGLL}
- Aggressive NK-cell leukaemia was CD16 positive in a series of 22 cases, together with CD2, CD56 and CD7, with surface CD3 and TCR negative; CD57 was positive in only 2 of 16.{14961041} The WHO 5th edition gives the same profile.{WHO-ANKL}
- Extranodal NK/T-cell lymphoma (WHO 5th edition; ICC 2022 name not checked) is usually CD16 negative or dim. By eight-colour flow cytometry, most cases were CD56 bright, CD16 dim, CD57 negative and CD94 positive, resembling CD56-bright NK cells. NK-cell lymphoproliferative disorders and reactive NK lymphocytoses were CD16 and CD57 positive with weak CD94.{28431200}

## Negative or weak staining
| Diagnosis | CD16 | Other markers |
|---|---|---|
| **NK-cell and T-cell neoplasms** | | |
| Extranodal NK/T-cell lymphoma | Dim or negative{28431200} | CD56 (bright), cytoplasmic CD3, EBER |
| T-LGLL, CD16-negative subset | Negative | CD57, CD8, TCR clonality, *STAT3* |
| **Myeloid** | | |
| Myelodysplastic and myeloproliferative neoplasms | Reduced on neutrophils{20093242} | CD13, CD11b, side scatter, CD56 |
| CMML | Non-classical monocyte fraction reduced{29982327} | CD14, CD64 gate |
| PNH neutrophil clone | Reduced{1702101} | FLAER, CD24, CD157 |
| **Normal cells** | | |
| Immature granulocytes (myelocytes and earlier) | Negative | CD13, CD11b, CD33 |
| Eosinophils | Negative | CD45 bright, high side scatter |
| CD56-bright NK cells | Dim or negative{11698225} | CD56, CD94 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Granulocyte maturation patterns are altered by delayed processing, G-CSF and marrow regeneration. G-CSF given to healthy volunteers and to myeloma patients lowered neutrophil FcγRIII and raised FcγRI.{8878733} Note growth factor therapy before reading reduced CD16 as dysplasia.
- Reduced CD16 acquisition is not specific for myelodysplasia and occurs in myeloproliferative neoplasms such as primary myelofibrosis.{20093242}
- A left-shifted blood or marrow sample with many myelocytes produces a large CD16-negative granulocyte fraction. Compare with morphology before reporting an aberrant neutrophil phenotype.
- Rare individuals with homozygous loss of *FCGR3B* have neutrophils that lack CD16b but express other GPI-linked proteins normally. Uniform CD16 loss on otherwise normal neutrophils with normal FLAER should not be read as a PNH clone or dysplasia.
- Do not use CD16 alone to gate neutrophils in PNH testing, because affected neutrophils can retain reduced CD16.{1702101} Use CD15 for the gate and FLAER for the clone.
- CD16 is shared by NK cells, LGL T cells, neutrophils and monocytes. In a lymphocyte gate contaminated by monocytes or granulocytes, CD16 expression can be misread as an NK population; confirm with CD56, CD2, CD7 and the absence of CD14 and CD15.
- CD16 does not separate reactive from neoplastic NK or T-cell LGL expansions. NK-LGLL needs abnormal KIR or CD94 patterns, and T-LGLL needs persistent expansion and T-cell clonality.{WHO-NKLGLL}

## Synonyms
[[x-names]]
`,
  sources: {
    "11698225": article({
      pmid: "11698225",
      title: "The biology of human natural killer-cell subsets",
      journal: "Trends Immunol",
      year: 2001,
      doi: "10.1016/s1471-4906(01)02060-9",
    }),
    "20628149": article({
      pmid: "20628149",
      title: "Nomenclature of monocytes and dendritic cells in blood",
      journal: "Blood",
      year: 2010,
      doi: "10.1182/blood-2010-02-258558",
    }),
    "20093242": article({
      pmid: "20093242",
      title: "Aberrant myeloid maturation identified by flow cytometry in primary myelofibrosis",
      journal: "Am J Clin Pathol",
      year: 2010,
      doi: "10.1309/AJCPNC99DHXIOOTD",
    }),
    "29982327": article({
      pmid: "29982327",
      title: "Clinical Utility of Classical and Nonclassical Monocyte Percentage in the Diagnosis of Chronic Myelomonocytic Leukemia",
      journal: "Am J Clin Pathol",
      year: 2018,
      doi: "10.1093/ajcp/aqy054",
    }),
    "1693531": article({
      pmid: "1693531",
      title: "Monocyte/macrophage Fc gamma RIII, unlike Fc gamma RIII on neutrophils, is not a phosphatidylinositol-linked protein",
      journal: "Blood",
      year: 1990,
      doi: null,
    }),
    "1702101": article({
      pmid: "1702101",
      title:
        "Preferential expression of human Fc gamma RIIIPMN (CD16) in paroxysmal nocturnal hemoglobinuria. Discordant expression of glycosyl phosphatidylinositol-linked proteins",
      journal: "J Clin Invest",
      year: 1991,
      doi: "10.1172/JCI115001",
    }),
    "28977911": article({
      pmid: "28977911",
      title: "STAT3 mutation impacts biological and clinical features of T-LGL leukemia",
      journal: "Oncotarget",
      year: 2017,
      doi: "10.18632/oncotarget.18711",
    }),
    "WHO-NKLGLL": whoChapter(
      "WHO-NKLGLL",
      "NK-large granular lymphocytic leukaemia",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/256"
    ),
    "14961041": article({
      pmid: "14961041",
      title: "Aggressive natural killer-cell leukemia revisited: large granular lymphocyte leukemia of cytotoxic NK cells",
      journal: "Leukemia",
      year: 2004,
      doi: "10.1038/sj.leu.2403262",
    }),
    "WHO-ANKL": whoChapter(
      "WHO-ANKL",
      "Aggressive NK-cell leukaemia",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/257"
    ),
    "28431200": article({
      pmid: "28431200",
      title: "The utility of flow cytometry in differentiating NK/T cell lymphoma from indolent and reactive NK cell proliferations",
      journal: "Cytometry B Clin Cytom",
      year: 2018,
      doi: "10.1002/cyto.b.21529",
    }),
    "8878733": article({
      pmid: "8878733",
      title: "Increased expression of the high-affinity receptor for IgG (FcRI, CD64) on neutrophils in multiple myeloma",
      journal: "Hematopathol Mol Hematol",
      year: 1996,
      doi: null,
    }),
  },
};
