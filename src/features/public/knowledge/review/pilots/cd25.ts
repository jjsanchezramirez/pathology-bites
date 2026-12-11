import type { Pilot } from "./types";
import { article } from "./sources";

/** CD25 (/m/cd25): a drafted marker review, not yet reviewed. */
export const CD25: Pilot = {
  slug: "cd25",
  gene: "IL2RA",
  markdown: `## Overview
CD25 is the alpha chain of the interleukin 2 receptor, a type I transmembrane glycoprotein encoded by *IL2RA* on 10p15. Alone it binds IL-2 with low affinity; with the beta chain (CD122) and the common gamma chain (CD132) it forms the high-affinity receptor. Resting lymphocytes express little or none. Expression rises on T and B cells after activation and is constitutive on regulatory T cells. In haematopathology CD25 is used, by flow cytometry and immunohistochemistry, to recognise neoplastic mast cells, hairy cell leukaemia and adult T-cell leukaemia/lymphoma. A soluble form shed from activated cells is measured in serum as soluble IL-2 receptor.

## Normal tissue
Membranous staining of activated T cells and B cells in the paracortex, interfollicular zones and germinal centres, and of scattered regulatory T cells. In unimmunised mice about 10% of peripheral CD4-positive T cells and fewer than 1% of CD8-positive T cells expressed CD25; removing the CD4-positive CD25-positive cells caused multiorgan autoimmune disease, and adding them back prevented it.{7636184} In human tissue, regulatory T cells are identified by nuclear FOXP3 together with CD4 and CD25. Mast cells in normal and reactive marrow are CD25 negative.{15371947}

> Activated lymphocytes in lymph node or tonsil are the usual positive control. In a marrow trephine, reactive mast cells are CD25 negative and scattered T cells are positive, so both serve as internal controls.

## Diagnostic use
### Systemic mastocytosis
- Expression of CD25, CD2 or CD30 by mast cells in marrow or another extracutaneous organ is a minor diagnostic criterion for systemic mastocytosis in the WHO 5th edition and the International Consensus Classification (ICC) 2022. CD30 was added to CD25 and CD2 by the 2020 consensus conference.{34901755}
- CD25 separates neoplastic from reactive mast cells in routinely processed marrow, in every subtype of systemic mastocytosis, and CD25-positive mast cells were associated with *KIT* mutation.{15371947} The study figures, the CD117 and tryptase aggregates of the major criterion and the CD30 data are given under CD117.
- Neoplastic mast cells are often spindle shaped and show membranous CD25. Lymphocytes within and around the aggregates are also CD25 positive, so confirm that the stained cells are mast cells by double staining with tryptase or CD117, or on serial sections.
- In well-differentiated systemic mastocytosis the mast cells are round and well granulated, CD25 and CD2 are negative or low, CD30 is positive and *KIT* D816V is uncommon. A negative CD25 stain does not exclude this subtype.

### Hairy cell leukaemia and its mimics
- In peripheral blood from 161 patients with hairy cell leukaemia studied by two-colour flow cytometry, 99% to 100% of the 133 analysable cases showed moderately intense CD25 with CD19, very intense CD11c and CD22, and moderately intense monoclonal surface immunoglobulin.{7688993}
- In the same study, 68% of chronic lymphocytic leukaemias expressed CD25, but with significantly lower intensity than hairy cell leukaemia.{7688993} Intensity, not presence alone, carries the diagnostic value.
- Hairy cell leukaemia variant was described as CD11c and CD103 positive but CD25 negative, unlike typical hairy cell leukaemia.{12670464} The WHO 5th edition removed the term and places most such cases in splenic B-cell lymphoma/leukaemia with prominent nucleoli, which lacks CD25, CD123, annexin A1 and TRAP. The ICC 2022 retains hairy cell leukaemia variant as a separate category.
- CD11c, CD103, CD25 and CD123 are read together. Hairy cell leukaemia usually expresses all four, while splenic marginal zone lymphoma and splenic B-cell lymphoma/leukaemia with prominent nucleoli lack at least CD25 or CD123. Annexin A1 and BRAF V600E (VE1) are the most specific tissue markers.

### Adult T-cell leukaemia/lymphoma
- The tumour cells of adult T-cell leukaemia/lymphoma usually have a CD4-positive CD25-positive phenotype, and CD25 is typically strong and uniform by flow cytometry.{15198736}
- FOXP3 was detected in 10 of 17 cases by RT-PCR and immunostaining, at lower levels than in normal regulatory T cells.{15198736} In 172 paraffin-embedded lymphomas, tumour-cell FOXP3 was found in 17 of 25 adult T-cell leukaemia/lymphomas (68%) and in no other lymphoma type.{16193085}
- CD25 and FOXP3 support the diagnosis but do not establish it. HTLV-1 serology or demonstration of monoclonal proviral integration is required, and loss of CD7 with CCR4 expression is common.

### Anaplastic large cell lymphoma
- By flow cytometry CD25 was expressed in 14 of 16 anaplastic large cell lymphomas, all of which were CD30 positive.{12579990}
- Gene expression profiling of breast implant-associated anaplastic large cell lymphoma showed an activated CD4-positive memory T-cell phenotype with CD25 and FOXP3 expression.{30206415}
- CD25 adds little to CD30 and ALK in this setting (see CD30), but it can be part of a flow cytometry panel on fluids and fine needle aspirates.

### Soluble IL-2 receptor
Serum soluble IL-2 receptor (soluble CD25) rises with T-cell activation and with tumour burden in CD25-positive neoplasms. A high level is one of the eight HLH-2004 diagnostic criteria for haemophagocytic lymphohistiocytosis, five of which are required without a family history or molecular diagnosis.{16937360} Levels are also raised in hairy cell leukaemia, adult T-cell leukaemia/lymphoma, sarcoidosis and many infections, so the test is not specific.

## Negative or weak staining
| Diagnosis | CD25 | Other markers |
|---|---|---|
| **Mast cell lesions** | | |
| Reactive mast cells | Negative{15371947} | Tryptase, CD117 |
| Well-differentiated systemic mastocytosis | Negative or low | CD30 |
| **Small B-cell neoplasms** | | |
| Hairy cell leukaemia variant (ICC) / splenic B-cell lymphoma/leukaemia with prominent nucleoli (WHO) | Negative{12670464} | CD11c, CD103; annexin A1 and CD123 negative |
| Chronic lymphocytic leukaemia/small lymphocytic lymphoma | Dim in 68%{7688993} | CD5, CD23, LEF1 |
| Splenic marginal zone lymphoma | Usually negative or weak | CD103 usually negative; annexin A1 negative |
| **Dendritic cell neoplasms** | | |
| Blastic plasmacytoid dendritic cell neoplasm | Usually negative | CD123, TCF4, CD4, CD56 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Activated T cells and regulatory T cells are common in reactive lymph nodes, inflamed tissue and the microenvironment of many lymphomas and carcinomas. CD25 on a lymphoid population is not evidence of neoplasia without an abnormal phenotype or clonality.
- In marrow sections, CD25-positive lymphocytes beside mast cell aggregates can be mistaken for aberrant mast cells. Confirm co-expression with tryptase or CD117.{15371947}
- Dim CD25 on B cells is not specific for hairy cell leukaemia; chronic lymphocytic leukaemia often expresses it at lower intensity.{7688993} Flow cytometry measures intensity and co-expression on gated cells, which immunohistochemistry cannot do reliably.
- Immunohistochemistry on paraffin sections detects strong expression well but is less sensitive for dim expression. A negative tissue stain for CD25 does not exclude hairy cell leukaemia or systemic mastocytosis when flow cytometry is positive.
- Well-differentiated systemic mastocytosis is often CD25 negative; use CD30 and the overall criteria.
- A raised soluble IL-2 receptor supports haemophagocytic lymphohistiocytosis only alongside the other criteria.{16937360}

## Synonyms
[[x-names]]
`,
  sources: {
    "7636184": article({
      pmid: "7636184",
      title:
        "Immunologic self-tolerance maintained by activated T cells expressing IL-2 receptor alpha-chains (CD25). Breakdown of a single mechanism of self-tolerance causes various autoimmune diseases",
      journal: "J Immunol",
      year: 1995,
      doi: null,
    }),
    "15371947": article({
      pmid: "15371947",
      title:
        "CD25 indicates the neoplastic phenotype of mast cells: a novel immunohistochemical marker for the diagnosis of systemic mastocytosis (SM) in routinely processed bone marrow biopsy specimens",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000138181.89743.7b",
    }),
    "34901755": article({
      pmid: "34901755",
      title: "Updated Diagnostic Criteria and Classification of Mast Cell Disorders: A Consensus Proposal",
      journal: "Hemasphere",
      year: 2021,
      doi: "10.1097/HS9.0000000000000646",
    }),
    "7688993": article({
      pmid: "7688993",
      title: "Diagnostic application of two-color flow cytometry in 161 cases of hairy cell leukemia",
      journal: "Blood",
      year: 1993,
      doi: null,
    }),
    "12670464": article({
      pmid: "12670464",
      title: "The variant form of hairy-cell leukaemia",
      journal: "Best Pract Res Clin Haematol",
      year: 2003,
      doi: "10.1016/s1521-6926(02)00086-5",
    }),
    "15198736": article({
      pmid: "15198736",
      title: "Expression of FoxP3, a key molecule in CD4CD25 regulatory T cells, in adult T-cell leukaemia/lymphoma cells",
      journal: "Br J Haematol",
      year: 2004,
      doi: "10.1111/j.1365-2141.2004.04999.x",
    }),
    "16193085": article({
      pmid: "16193085",
      title: "FOXP3, a selective marker for a subset of adult T-cell leukaemia/lymphoma",
      journal: "Leukemia",
      year: 2005,
      doi: "10.1038/sj.leu.2403965",
    }),
    "12579990": article({
      pmid: "12579990",
      title: "Immunophenotypic analysis of anaplastic large cell lymphoma by flow cytometry",
      journal: "Am J Clin Pathol",
      year: 2003,
      doi: "10.1309/HEFL-7KC4-35KF-WEX8",
    }),
    "30206415": article({
      pmid: "30206415",
      title: "Transcriptional analysis distinguishes breast implant-associated anaplastic large cell lymphoma from other peripheral T-cell lymphomas",
      journal: "Mod Pathol",
      year: 2019,
      doi: "10.1038/s41379-018-0130-7",
    }),
    "16937360": article({
      pmid: "16937360",
      title: "HLH-2004: Diagnostic and therapeutic guidelines for hemophagocytic lymphohistiocytosis",
      journal: "Pediatr Blood Cancer",
      year: 2007,
      doi: "10.1002/pbc.21039",
    }),
  },
};
