import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** CD14 (/m/protein-cd14): a drafted marker review, not yet reviewed. */
export const CD14: Pilot = {
  slug: "protein-cd14",
  gene: "CD14",
  markdown: `## Overview
CD14 is a leucine-rich glycoprotein encoded by *CD14* on 5q31.3. It is attached to the cell membrane by a glycosylphosphatidylinositol (GPI) anchor and also circulates in a soluble form. CD14 binds bacterial lipopolysaccharide and delivers it to the TLR4 and MD-2 complex, so it acts as a co-receptor for innate immune signalling. In haematopathology it is the main flow cytometry marker of mature monocytes. Its uses are to show monocytic maturation in acute myeloid leukaemia (AML), to partition blood monocytes into subsets in the work-up of chronic myelomonocytic leukaemia (CMML), to mark GPI-deficient monocytes in paroxysmal nocturnal haemoglobinuria (PNH) testing, and, with a paraffin antibody, to count monocytes in trephines and myeloid sarcomas. It is read with CD64, CD11b, CD36, CD4 and lysozyme for monocytic differentiation (see CD4, lysozyme and CD11c), and with CD33 for myeloid lineage (see CD33).

## Normal tissue
Blood monocytes are the brightest cells. Three subsets are recognised by CD14 and CD16: classical monocytes (CD14 bright, CD16 negative), intermediate monocytes (CD14 bright, CD16 positive) and non-classical monocytes (CD14 dim, CD16 positive).{25852055} Neutrophils express CD14 weakly. Monoblasts and promonocytes express little or none, and expression rises as monocytes mature. Lymphocytes, plasmacytoid dendritic cells and erythroid cells are negative. In lymph node and spleen, most sinusoidal histiocytes are CD14 positive, while macrophages engaged in phagocytosis, such as tingible body macrophages, erythrophagocytic cells and anthracotic histiocytes, lack CD14.{16360418}

> Blood monocytes are the internal positive control and the reference intensity on flow cytometry. In tissue, intravascular monocytes and sinus histiocytes stain; negative tingible body macrophages are expected and are not a failed stain.

## Diagnostic use
### Monocytic differentiation in acute myeloid leukaemia
- In acute monocytic leukaemia (WHO 5th edition name; in the ICC 2022 such cases fall under AML, NOS, not checked against the ICC text), the precursor monocytes counted as promonocytes have weak or absent CD14, weak and variable CD36, and bright CD64 and HLA-DR.{WHO-AMoL} A monoblastic leukaemia can therefore be CD14 negative. CD64, CD11b, CD4, CD36, lysozyme and nonspecific esterase show the lineage (see CD4 and lysozyme).
- Bright CD14 marks a population that has reached the mature monocyte stage. It helps separate residual normal or leukaemic mature monocytes from blasts, and it supports a myelomonocytic rather than a pure granulocytic leukaemia.
- For mixed-phenotype acute leukaemia, CD14 is one of the monocyte-associated antigens, together with CD11c, CD36, CD64 and lysozyme, that can show monocytic differentiation when MPO is dim or negative; more than one is needed (see MPO).
- Acute promyelocytic leukaemia rarely expresses CD14.

### Myeloid sarcoma and leukaemia cutis
In 57 cutaneous myeloid sarcomas stained on paraffin sections, CD14 was positive in 60% and was more frequent in tumours with monocytic differentiation. It was the most sensitive and specific single marker of monocytic differentiation (79% and 80%), while CD163 was positive in 40% of all cases.{22050091} CD14 therefore complements lysozyme and CD163 when MPO is negative (see CD163 and lysozyme).

### CMML: blood monocyte subsets by flow cytometry
- Classical monocytes made up more than 94.0% of blood monocytes in CMML, compared with healthy donors and patients with reactive monocytosis or other haematological neoplasms. With this cut-off, specificity and sensitivity were 95.1% and 90.6% in a learning cohort of 175 samples and 94.1% and 91.9% in a validation cohort of 307. The increase did not depend on the mutational background and disappeared in patients responding to hypomethylating agents.{25852055}
- In a French multicentre survey, 63% of 48 laboratories used the assay. Central reanalysis of 329 files correlated well with local results (r = 0.93), the two readings agreed on the 94% cut-off in 311 files, and sensitivity and specificity were 93.6% and 89.7% in 86 patients with a final diagnosis.{30429467}
- In a smaller series of 16 CMML and 19 reactive monocytoses, the 94% cut-off had a sensitivity of 93.8% and a specificity of 88.2%. A few patients with reactive monocytosis, including some with non-haematological cancers or AML, exceeded 94%, and the authors called for harmonised protocols.{32931067}
- The WHO 5th edition added abnormal partitioning of blood monocyte subsets as a supporting criterion for CMML. It also lists reduced CD14 with increased CD56 among the aberrations of mature CMML monocytes.{WHO-CMML} Whether the ICC 2022 uses monocyte partitioning was not checked against the ICC text.

### CMML: trephine immunohistochemistry
In 15 CMMLs studied with paraffin CD14 and CD16 antibodies, CD14-positive monocytes were significantly increased, while CD68 (KP1 and PG-M1) and CD163 did not differ between CMML and chronic myeloid leukaemia. The CD14-positive cells were scattered in the interstitium, often had bilobed nuclei and were hard to tell from neutrophils.{19242719} The WHO 5th edition regards CD14 as the most reliable of the trephine monocyte markers for CMML, while noting that immunohistochemistry is less informative than flow cytometry.{WHO-CMML}

### Paroxysmal nocturnal haemoglobinuria
CD14 is GPI anchored, so PNH monocytes lack it. In 38 samples tested serially, FLAER was the most discriminating reagent and detected GPI-deficient cells down to about 0.1%; CD14 on monocytes and CD16 on granulocytes performed worse than CD55 at low clone sizes.{20533383} In a single-tube assay, monocytes gated on CD64 gave virtually identical clone sizes with FLAER and CD157 or with FLAER and CD14 in more than 40 PNH samples.{29381839} Monocytes are gated on a lineage marker that is not GPI linked, such as CD64 or CD33, because a gate on CD14 would exclude the PNH clone.

### Histiocytic and dendritic cell lesions
- On paraffin sections, many diffuse large B-cell lymphomas contained an expanded population of CD14-positive, CD169-negative monocyte-derived cells, and splenic marginal zone lymphoma had an expansion of CD14-positive, CD169-positive cells in the red pulp cords.{16360418} These are background cells and are not tumour staining.
- Juvenile xanthogranuloma and related lesions express CD14 with CD163 and CD68 (see factor XIIIa). Histiocytic sarcoma can express CD14, but CD163, CD68 and lysozyme are the standard markers (see CD163 and CD68).
- Blastic plasmacytoid dendritic cell neoplasm lacks CD14, which is one of the markers expected to be negative (see CD123).

## Negative or weak staining
| Diagnosis | CD14 | Other markers |
|---|---|---|
| **Myeloid neoplasms** | | |
| Acute monocytic leukaemia with immature cells | Weak or negative on promonocytes{WHO-AMoL} | CD64, CD36, CD11b, lysozyme |
| Cutaneous myeloid sarcoma | Negative in 40%{22050091} | Lysozyme, CD33, MPO, CD117 |
| CMML, mature monocytes | Can be reduced{WHO-CMML} | CD56, CD16 subset partitioning |
| Acute promyelocytic leukaemia | Rarely positive | CD33, CD13, MPO, *PML*::*RARA* |
| **Non-neoplastic** | | |
| PNH monocyte clone | Absent{20533383} | FLAER, CD157, CD64 gate |
| Phagocytic macrophages (tingible body, erythrophagocytic) | Negative{16360418} | CD68, CD163 |
| **Dendritic cell neoplasms** | | |
| Blastic plasmacytoid dendritic cell neoplasm | Negative | CD123, TCF4, TCL1, CD4, CD56 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Absent CD14 does not exclude monocytic differentiation. Monoblasts and promonocytes are weak or negative; use CD64, CD36, CD11b, CD4 and lysozyme.{WHO-AMoL}
- A classical monocyte fraction above 94% is supportive, not diagnostic. Some reactive monocytoses exceed it,{32931067} and the result is read with the blood count, morphology and mutation studies. Active inflammation or autoimmune disease can shift monocyte subsets.
- The monocyte subset assay depends on sample handling and gating. Agreement between laboratories was good with a shared method,{30429467} and protocol harmonisation is still needed.{32931067} Process fresh blood within the stability window the laboratory has validated.
- Response to hypomethylating agents normalises the classical monocyte fraction, so a sample taken during treatment is not suitable for diagnosis.{25852055}
- On trephine sections, CD14-positive monocytes with bilobed nuclei resemble neutrophils, and neutrophils express CD14 weakly. Count only cells with monocytic morphology and compare with MPO or CD15.{19242719}
- In PNH testing, gate monocytes on CD64 or CD33, not on CD14, and rely on FLAER for small clones.{20533383}

## Synonyms
[[x-names]]
`,
  sources: {
    "25852055": article({
      pmid: "25852055",
      title: "Characteristic repartition of monocyte subsets as a diagnostic signature of chronic myelomonocytic leukemia",
      journal: "Blood",
      year: 2015,
      doi: "10.1182/blood-2015-01-620781",
    }),
    "16360418": article({
      pmid: "16360418",
      title:
        "CD14 and CD169 expression in human lymph nodes and spleen: specific expansion of CD14+CD169- monocyte-derived cells in diffuse large B-cell lymphomas",
      journal: "Hum Pathol",
      year: 2006,
      doi: "10.1016/j.humpath.2005.09.016",
    }),
    "WHO-AMoL": whoChapter(
      "WHO-AMoL",
      "Acute monocytic leukaemia",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/56"
    ),
    "22050091": article({
      pmid: "22050091",
      title: "Use of classic and novel immunohistochemical markers in the diagnosis of cutaneous myeloid sarcoma",
      journal: "J Cutan Pathol",
      year: 2011,
      doi: "10.1111/j.1600-0560.2011.01809.x",
    }),
    "30429467": article({
      pmid: "30429467",
      title: "Multicenter validation of the flow measurement of classical monocyte fraction for chronic myelomonocytic leukemia diagnosis",
      journal: "Blood Cancer J",
      year: 2018,
      doi: "10.1038/s41408-018-0146-8",
    }),
    "32931067": article({
      pmid: "32931067",
      title: "Monocyte subsets to differentiate chronic myelomonocytic leukemia from reactive monocytosis",
      journal: "J Clin Lab Anal",
      year: 2021,
      doi: "10.1002/jcla.23576",
    }),
    "WHO-CMML": whoChapter(
      "WHO-CMML",
      "Chronic myelomonocytic leukaemia",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/31"
    ),
    "19242719": article({
      pmid: "19242719",
      title: "The detection of CD14 and CD16 in paraffin-embedded bone marrow biopsies is useful for the diagnosis of chronic myelomonocytic leukemia",
      journal: "Virchows Arch",
      year: 2009,
      doi: "10.1007/s00428-009-0726-x",
    }),
    "20533383": article({
      pmid: "20533383",
      title: "Multiparameter flow cytometry for the diagnosis and monitoring of small GPI-deficient cellular populations",
      journal: "Cytometry B Clin Cytom",
      year: 2010,
      doi: "10.1002/cyto.b.20519",
    }),
    "29381839": article({
      pmid: "29381839",
      title: "High-sensitivity 5-, 6-, and 7-color PNH WBC assays for both Canto II and Navios platforms",
      journal: "Cytometry B Clin Cytom",
      year: 2018,
      doi: "10.1002/cyto.b.21626",
    }),
  },
};
