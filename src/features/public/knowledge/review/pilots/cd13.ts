import type { Pilot } from "./types";
import { article } from "./sources";

/** CD13 (/m/cd13): a drafted marker review, not yet reviewed. */
export const CD13: Pilot = {
  slug: "cd13",
  gene: "ANPEP",
  markdown: `## Overview
CD13 is aminopeptidase N, a zinc-dependent membrane metalloprotease encoded by *ANPEP* on 15q26. It removes neutral amino acids from the N-terminus of small peptides and is anchored in the plasma membrane as a type II glycoprotein. In haematopathology CD13 is a flow cytometry marker: it is part of every acute leukaemia and myelodysplasia panel, where it is read with CD33, CD117, CD34, HLA-DR and MPO. Paraffin-reactive antibodies exist, but CD13 is not part of routine trephine or lymph node panels; on tissue sections myeloid lineage is shown with MPO (see MPO), lysozyme, CD33, CD117 (see CD117) and CD68. Outside the marrow, tissue immunohistochemistry for CD13 has a limited role in liver and kidney tumours.

## Normal tissue
On flow cytometry CD13 is expressed by myeloblasts, granulocytic precursors, neutrophils and monocytes. In the granulocytic series it is bright on promyelocytes, falls on myelocytes and metamyelocytes, and rises again on band and segmented neutrophils as CD16 and CD11b are acquired. Monocytes are bright for CD13 and CD33. Lymphocytes, erythroid precursors and plasma cells are negative. In tissue sections, CD13 lines the brush border of renal proximal tubules and small intestinal enterocytes and shows a canalicular pattern in normal and neoplastic liver.{16189153} A CD13 antibody was one of seven that gave segment-specific or pan-nephron staining of normal kidney.{2465011}

> In a marrow or blood sample, lymphocytes are the internal negative population and mature neutrophils and monocytes are the positive reference against which blast intensity is judged.

## Diagnostic use
### Acute myeloid leukaemia immunophenotyping
- Most acute myeloid leukaemias express CD13, usually with CD33, and many express CD117 and CD34. CD13 shows myeloid association but does not establish myeloid lineage by itself.
- AML with *RUNX1*::*RUNX1T1* typically has bright CD13 and CD34 with relatively dim CD33, often with CD19, PAX5 or CD56. Monocytic leukaemias express CD13 with CD33, CD14, CD64 and CD11c. Erythroid and megakaryoblastic leukaemias can be CD13 negative.

### Acute promyelocytic leukaemia
In 50 cases with *PML*::*RARA* confirmed by RT-PCR, HLA-DR was absent, CD13 showed heterogeneous intensity in a single major population, and the CD15 and CD34 pattern was characteristic. CD33 was homogeneous in 76% of classical cases and all 16 microgranular cases, and the two cases with *ZBTB16*::*RARA* (PLZF::RARA) had the same profile.{15114596} This pattern, with high side scatter, supports urgent treatment while genetic confirmation is pending. The microgranular variant more often expresses CD34 and CD2.

### AML with minimal differentiation
In the WHO 5th edition this type lacks morphological and cytochemical evidence of myeloid differentiation and expresses at least two myeloid-associated antigens such as CD13, CD33 and CD117. In the ICC 2022 these cases are classified as AML, not otherwise specified. In 25 cases, CD13 and CD33 were both negative in 4, while MPO was found by antibody in all; CD34 was expressed in 96% and TdT in 68%.{9002966} In 30 further cases, all but 1 expressed CD13 or CD33, and MPO was detected by immunohistochemistry in 22 of 22 but by flow cytometry in only 1 of 4.{11392885}

### Neutrophil maturation in myelodysplasia
- Plots of CD13 against CD16, CD13 against CD11b and CD11b against CD16 show the normal pattern of granulocytic maturation. Myelodysplastic neoplasms can produce abnormal patterns, together with low side scatter and aberrant CD56.
- In 54 patients investigated for myelodysplasia, abnormal CD13/CD16 patterns were the most frequent granulocytic finding (95.3%, against 69.8% for CD13/CD11b and 74.4% for CD11b/CD16). The single-tube panel had a sensitivity of 87.5% and a specificity of 64.2%.{29951175}
- Contracted patterns with reduced CD16 acquisition were present in 84% of control marrows and were linked to delay before processing (median 20.5 against 5.2 hours). A left shift with increased blasts and immature neutrophils was associated with myelodysplasia but also occurred in samples without it.{22431481} Pattern changes are read in context and with other abnormalities, never alone.

### Aberrant CD13 on lymphoblasts
- B- and T-lymphoblastic leukaemias/lymphomas (WHO 5th edition terms; B-ALL and T-ALL in the ICC 2022) can express CD13 and CD33. In 334 children with acute lymphoblastic leukaemia, CD13 was expressed in 13.7% and CD33 in 16%. Myeloid antigens did not predict event-free survival, and 48% of cases with *ETV6* rearrangement expressed CD13, CD33 or both.{9850020} In another series of 96 B-lymphoblastic leukaemias, myeloid antigen expression was associated with *ETV6*::*RUNX1*.{9359509}
- In both classifications, myeloid lineage for mixed-phenotype acute leukaemia requires MPO or monocytic differentiation shown by more than one monocytic marker (such as nonspecific esterase, CD11c, CD14, CD64 or lysozyme). CD13 and CD33 alone do not assign myeloid lineage, although in the WHO 5th edition bright CD13 or CD33 on a distinct blast subset strengthens dim MPO.
- Early T-precursor lymphoblastic leukaemia/lymphoma expresses one or more stem cell or myeloid markers (CD117, CD34, HLA-DR, CD13, CD33, CD11b, CD65) with MPO in fewer than 3% of blasts.

### Hepatocellular carcinoma
In 53 hepatocellular carcinomas and 32 non-hepatocellular carcinomas in the liver, canalicular CD13 had a sensitivity of 96.2% and a specificity of 97.0%, higher than canalicular CD10 (62.3%), polyclonal CEA (81.1%), HepPar1 (54.7%) and AFP (32.1%). One poorly differentiated cholangiocarcinoma showed apical CD13 resembling the canalicular pattern.{16189153} Arginase-1 and glypican-3 (see glypican-3) are the more widely used hepatocellular markers.

### Renal tumours
On frozen sections of 43 renal epithelial tumours, chromophobe renal cell carcinoma and oncocytoma lacked CD13.{2465011} In 44 renal cell carcinomas, aminopeptidase N was attenuated in up to a third of clear cell and papillary carcinomas and absent in chromophobe carcinoma and oncocytoma.{9857225} CD13 is not used in routine renal tumour panels.

## Negative or weak staining
| Diagnosis | CD13 | Other markers |
|---|---|---|
| **Acute leukaemia** | | |
| B-lymphoblastic leukaemia/lymphoma | Negative in most; 13.7% positive in childhood cases{9850020} | CD19, CD79a, CD10, TdT |
| AML with minimal differentiation | Negative with CD33 in 4 of 25{9002966} | CD117, CD34, MPO by antibody |
| Acute erythroid leukaemia | Often negative | CD71, E-cadherin, glycophorin A |
| **Renal tumours** | | |
| Chromophobe renal cell carcinoma, oncocytoma | Negative{2465011}{9857225} | CD117, CK7 |
| **Liver** | | |
| Metastatic carcinoma in liver | Canalicular pattern absent{16189153} | Site-specific markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD13 on blasts is not proof of myeloid lineage. Lymphoblastic leukaemias express it,{9850020} and it does not by itself meet the myeloid criterion for mixed-phenotype acute leukaemia.
- An AML can be CD13 negative. Check CD33, CD117 and MPO before considering another lineage.{9002966}
- Granulocyte maturation patterns change with delay before processing.{22431481} Haemodilution, growth factor therapy and marrow regeneration also alter them. Note the interval before processing and confirm an abnormal pattern with other findings.
- A heterogeneous CD13 with HLA-DR and CD34 negativity suggests acute promyelocytic leukaemia, but granular promyelocytes in a regenerating marrow can look similar. Correlate with morphology, coagulation studies and *PML*::*RARA* testing.
- In the liver, canalicular CD13 in non-neoplastic hepatocytes around a metastasis is not tumour staining. Score only the tumour cells.{16189153}
- Flow cytometry and paraffin results are not interchangeable. A negative tissue stain does not exclude CD13 on blasts by flow cytometry.

## Synonyms
[[x-names]]
`,
  sources: {
    "16189153": article({
      pmid: "16189153",
      title: "Canalicular immunostaining of aminopeptidase N (CD13) as a diagnostic marker for hepatocellular carcinoma",
      journal: "J Clin Pathol",
      year: 2005,
      doi: "10.1136/jcp.2005.026328",
    }),
    "2465011": article({
      pmid: "2465011",
      title: "Expression of segment-specific antigens in the human nephron and in renal epithelial tumors",
      journal: "APMIS Suppl",
      year: 1988,
      doi: null,
    }),
    "15114596": article({
      pmid: "15114596",
      title:
        "Microgranular and t(11;17)/PLZF-RARalpha variants of acute promyelocytic leukemia also present the flow cytometric pattern of CD13, CD34, and CD15 expression characteristic of PML-RARalpha gene rearrangement",
      journal: "Am J Hematol",
      year: 2004,
      doi: "10.1002/ajh.20055",
    }),
    "9002966": article({
      pmid: "9002966",
      title: "Minimally differentiated acute myeloid leukemia (AML-M0): comparison of 25 cases with other French-American-British subtypes",
      journal: "Blood",
      year: 1997,
      doi: null,
    }),
    "11392885": article({
      pmid: "11392885",
      title: "Diagnostic criteria for minimally differentiated acute myeloid leukemia (AML-M0). Evaluation and a proposal",
      journal: "Am J Clin Pathol",
      year: 2001,
      doi: "10.1309/D2BR-C0V5-LEYD-HA2D",
    }),
    "29951175": article({
      pmid: "29951175",
      title:
        "Utility of a Single-Tube, Six-Color Flow Cytometry Panel for the Diagnosis of Myelodysplastic Syndrome: Experience of a Tertiary Care Centre in India",
      journal: "Int J Hematol Oncol Stem Cell Res",
      year: 2018,
      doi: null,
    }),
    "22431481": article({
      pmid: "22431481",
      title: "Altered neutrophil maturation patterns that limit identification of myelodysplastic syndromes",
      journal: "Cytometry B Clin Cytom",
      year: 2012,
      doi: "10.1002/cyto.b.21016",
    }),
    "9850020": article({
      pmid: "9850020",
      title: "Reappraisal of the clinical and biologic significance of myeloid-associated antigen expression in childhood acute lymphoblastic leukemia",
      journal: "J Clin Oncol",
      year: 1998,
      doi: "10.1200/JCO.1998.16.12.3768",
    }),
    "9359509": article({
      pmid: "9359509",
      title: "The majority of myeloid-antigen-positive (My+) childhood B-cell precursor acute lymphoblastic leukaemias express TEL-AML1 fusion transcripts",
      journal: "Br J Haematol",
      year: 1997,
      doi: "10.1046/j.1365-2141.1997.3603174.x",
    }),
    "9857225": article({
      pmid: "9857225",
      title: "Endopeptidase 24.11/CD10 is down-regulated in renal cell cancer",
      journal: "Int J Mol Med",
      year: 1998,
      doi: "10.3892/ijmm.2.4.409",
    }),
  },
};
