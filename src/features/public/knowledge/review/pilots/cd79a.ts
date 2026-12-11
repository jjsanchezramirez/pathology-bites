import type { Pilot } from "./types";
import { article } from "./sources";

/** CD79a (/m/protein-cd79a): a drafted marker review, not yet reviewed. */
export const CD79A: Pilot = {
  slug: "protein-cd79a",
  gene: "CD79A",
  markdown: `## Overview
CD79a (Ig-alpha, mb-1) is a transmembrane signalling protein encoded by *CD79A* on 19q13. With CD79b (Ig-beta, B29) it forms the heterodimer that associates with membrane immunoglobulin in the B-cell receptor complex and transmits the signal after antigen binding, in a role comparable to that of CD3 in T cells. CD79a appears before the pre-B stage, earlier than CD20, and can still be present at the plasma cell stage.{7632952} It is therefore a pan-B marker that spans B lymphoblasts, mature B cells and many plasma cell neoplasms. It is less lineage specific than PAX5: T-lymphoblastic leukaemias, some acute myeloid leukaemias and, with some clones, megakaryocytes also stain (see PAX5). The antibody-drug conjugate polatuzumab vedotin targets CD79b, not CD79a.

## Normal tissue
B cells of follicles, germinal centres, mantle and marginal zones and the interfollicular areas show membranous and cytoplasmic staining. Marrow B-cell precursors (haematogones) show cytoplasmic staining. Plasma cells stain variably and usually more weakly than B cells. T cells, histiocytes and epithelium are negative. Myeloid precursors and megakaryocytes stain with some antibody clones.{17638667}

> Follicular B cells are the internal positive control. Plasma cells are not a reliable negative or positive control because their staining varies between cells and between clones.

## Diagnostic use
### B-cell neoplasms
The JCB117 antibody reacted with 97% of B-cell neoplasms in 454 paraffin biopsies, covering the full range of B-cell maturation, including precursor B-lymphoblastic leukaemia and 10 of 20 myelomas or plasmacytomas. T-cell and non-lymphoid neoplasms were negative in that series.{7632952} CD79a is used with PAX5 and CD20 as a B-lineage panel and is most helpful in tumours that have lost CD20 (see CD20).

### B-lymphoblastic leukaemia/lymphoma
All 150 B-lymphoblastic leukaemias in a series of 360 acute leukaemias expressed cytoplasmic CD79a together with nuclear PAX5. CD79a was also found in 20 of 50 T-lymphoblastic leukaemias, which were all PAX5 negative.{15492262} In the WHO 5th edition, CD79a is one of the antigens (with CD10 and CD22) whose expression together with CD19 supports B lineage in mixed-phenotype acute leukaemia, and B lineage without CD19 can be assigned when PAX5, CD79a and CD22 are all present. B-lymphoblastic leukaemia/lymphoma has the same name in ICC 2022.

### CD20-negative large B-cell lymphomas
CD79a is variably retained in lymphomas with plasmablastic differentiation. The WHO 5th edition gives a figure of about 40% for plasmablastic lymphoma. In 17 plasmablastic neoplasms with aberrant cytoplasmic CD3 (12 plasmablastic lymphomas and 5 plasmablastic myelomas), CD79a was positive in 8 of 14, while CD20 was positive in 1 of 17 and PAX5 in 1 of 12. CD138 stained all cases and most showed light chain restriction.{29327711} Primary effusion lymphoma and ALK-positive large B-cell lymphoma usually lack CD79a or express it weakly. A negative CD79a therefore does not exclude B lineage, and CD138, MUM1, OCT2, BOB1 and light chains are added (see CD138 and OCT2).

### Plasma cell neoplasms
Expression in myeloma is inconsistent: half of 20 myelomas or plasmacytomas stained in the original JCB117 series.{7632952} In bone marrow trephines from 36 patients with AL amyloidosis, the neoplastic plasma cells expressed CD79a in 86% of cases.{19638544} CD79a does not separate plasmablastic lymphoma from plasmablastic myeloma; clinical findings, EBER and *MYC* status are used. Plasma cell myeloma has the same name in the WHO 5th edition and ICC 2022.

### Classic Hodgkin lymphoma
In 51 cases of classic Hodgkin lymphoma, HRS cells expressed CD79a in 13 (25%), CD20 in 18 (35%) and CD19 in 9 (18%), usually in a subset of the tumour cells.{10759950} CD79a is therefore negative or weak in most cases, and its weak, partial expression does not exclude the diagnosis. In immune deficiency and dysregulation settings, the WHO 5th edition notes that HRS-like cells more often express CD79a and CD19. The LP cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) express CD79a with the rest of the B-cell programme. Strong, uniform CD79a with CD20 in large cells favours a large B-cell lymphoma (see CD30, OCT2 and BOB1).

### Aberrant expression in T-lymphoblastic leukaemia/lymphoma
In 149 T-lymphoblastic leukaemias and lymphomas, 10% coexpressed CD79a (JCB117) and CD3.{9924428} A rate of 20 of 50 was found in a later series.{15492262} T-lymphoblastic leukaemia/lymphoma has the same name in the WHO 5th edition and ICC 2022. In a TdT-positive blast population, CD79a must be read with cytoplasmic CD3, PAX5 and CD19 (see TdT and CD3).

### Acute myeloid leukaemia and megakaryocytes
- Five commercial CD79a clones were compared on 29 AML and 10 normal marrow biopsies. Six of 7 acute promyelocytic leukaemias stained with clones HM47/A9 and HM57 and none with 11E3 or JCB117. Clone 11D10 stained 3 of 6 acute megakaryoblastic leukaemias and normal megakaryocytes in 14 of 21 cases. About a third of other AMLs and of normal myeloid precursors stained with HM57 and 11D10.{17638667}
- In AML with RUNX1::RUNX1T1 fusion (WHO 5th edition; AML with t(8;21)(q22;q22.1)/RUNX1::RUNX1T1 in ICC 2022), aberrant cytoplasmic CD79a is part of the characteristic phenotype by flow cytometry in the WHO 5th edition. By immunohistochemistry, 10 of 12 evaluable PAX5-positive cases expressed CD79a, CD19 or both in one series,{15492262} whereas CD79a was negative in every case tested in another.{16891199}
- Acute promyelocytic leukaemia is named acute promyelocytic leukaemia with PML::RARA fusion in the WHO 5th edition and acute promyelocytic leukemia with t(15;17)(q24.1;q21.2)/PML::RARA in ICC 2022.

## Negative or weak staining
| Diagnosis | CD79a | Other markers |
|---|---|---|
| **Lymphoid** | | |
| Classic Hodgkin lymphoma | HRS cells positive in 13 of 51, often a subset{10759950} | PAX5 (weak), CD30, CD15 |
| Plasma cell myeloma, plasmacytoma | Positive in 10 of 20{7632952} | CD138, CD38, light chains |
| CD3-positive plasmablastic neoplasms | Positive in 8 of 14{29327711} | CD138, MUM1, EBER |
| T-lymphoblastic leukaemia/lymphoma | Usually negative; positive in 10% of 149{9924428} and 20 of 50{15492262} | CD3, TdT; PAX5 negative{15492262} |
| **Myeloid** | | |
| Acute promyelocytic leukaemia | Clone dependent: 6 of 7 with HM47/A9 and HM57, 0 of 7 with JCB117{17638667} | MPO, CD33, PML::RARA |
| AML with t(8;21) | Negative by immunohistochemistry in one series{16891199} | PAX5, CD19, CD34, MPO |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD79a alone does not prove B lineage in a blast population. T-lymphoblastic leukaemia and several types of AML can express it; PAX5 is the more specific B-lineage marker.{9924428}{15492262}{17638667}
- Some clones stain megakaryocytes and myeloid precursors. In marrow trephines, check the clone in use and count only cells with lymphoid or plasma cell morphology.{17638667}
- The staining pattern differs by cell type: membranous and cytoplasmic in mature B cells, cytoplasmic in lymphoblasts, plasma cells and the myeloid cells stained by cross-reacting clones. A cytoplasmic pattern alone does not indicate a precursor neoplasm.
- Plasma cells stain variably, so a negative CD79a does not exclude a plasma cell neoplasm or plasmablastic lymphoma, and a positive result does not separate the two.{7632952}{29327711}
- Plasmablastic neoplasms can express CD3 aberrantly and lose CD20 and PAX5; CD79a, CD138 and light chains reveal the B lineage.{29327711}
- Weak CD79a in a minority of HRS cells is compatible with classic Hodgkin lymphoma and does not by itself indicate a large B-cell lymphoma.{10759950}

## Synonyms
[[x-names]]
`,
  sources: {
    "7632952": article({
      pmid: "7632952",
      title: "CD79a: a novel marker for B-cell neoplasms in routinely processed tissue samples",
      journal: "Blood",
      year: 1995,
      doi: null,
    }),
    "15492262": article({
      pmid: "15492262",
      title: "PAX5 expression in acute leukemias: higher B-lineage specificity than CD79a and selective association with t(8;21)-acute myelogenous leukemia",
      journal: "Cancer Res",
      year: 2004,
      doi: "10.1158/0008-5472.CAN-04-1865",
    }),
    "29327711": article({
      pmid: "29327711",
      title: "CD3-positive plasmablastic B-cell neoplasms: a diagnostic pitfall",
      journal: "Mod Pathol",
      year: 2018,
      doi: "10.1038/modpathol.2017.177",
    }),
    "19638544": article({
      pmid: "19638544",
      title: "Immunophenotype of neoplastic plasma cells in AL amyloidosis",
      journal: "J Clin Pathol",
      year: 2009,
      doi: "10.1136/jcp.2009.065474",
    }),
    "10759950": article({
      pmid: "10759950",
      title: "Varied B-cell immunophenotypes of Hodgkin/Reed-Sternberg cells in classic Hodgkin's disease",
      journal: "Histopathology",
      year: 2000,
      doi: "10.1046/j.1365-2559.2000.00830.x",
    }),
    "9924428": article({
      pmid: "9924428",
      title: "Co-expression of CD79a (JCB117) and CD3 by lymphoblastic lymphoma",
      journal: "J Pathol",
      year: 1998,
      doi: "10.1002/(SICI)1096-9896(1998100)186:2<140::AID-PATH149>3.0.CO;2-Y",
    }),
    "17638667": article({
      pmid: "17638667",
      title: "CD79a is heterogeneously expressed in neoplastic and normal myeloid precursors and megakaryocytes in an antibody clone-dependent manner",
      journal: "Am J Clin Pathol",
      year: 2007,
      doi: "10.1309/UXCDG9PWN7G89Y54",
    }),
    "16891199": article({
      pmid: "16891199",
      title: "Expression of B cell-specific activator protein/PAX5 in acute myeloid leukemia with t(8;21)(q22;q22)",
      journal: "Am J Clin Pathol",
      year: 2006,
      doi: "10.1309/LG0Q-0VXY-BETJ-4VHE",
    }),
  },
};
