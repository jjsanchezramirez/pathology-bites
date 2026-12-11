import type { Pilot } from "./types";
import { article } from "./sources";

/** CD19 (/m/protein-cd19): a drafted marker review, not yet reviewed. */
export const CD19: Pilot = {
  slug: "protein-cd19",
  gene: "CD19",
  markdown: `## Overview
CD19 is a type I transmembrane glycoprotein of the immunoglobulin superfamily, encoded by *CD19* on 16p11.2. With CD21, CD81 and CD225 it forms the B-cell coreceptor complex, which lowers the threshold for signalling through the B-cell receptor. *CD19* is a direct target of the transcription factor PAX5 (see PAX5). CD19 appears at the pro-B stage, before CD20, and is kept by mature B cells. Most neoplastic plasma cells lose it. It is the standard B-cell gate in flow cytometry, and its absence from clonal plasma cells is one of the main flow cytometric signs of a plasma cell neoplasm. On paraffin sections it was long unavailable, and it is still used less than CD20, PAX5 and CD79a. CD19 is also the target of chimeric antigen receptor (CAR) T cells, a bispecific T-cell engager and two antibody-based drugs, so a tissue or flow cytometric result can bear on treatment.

## Normal tissue
B cells of primary follicles, germinal centres, mantle and marginal zones and the interfollicular areas show membranous staining, as do B-cell precursors (haematogones) in the marrow. With a polyclonal antibody against the intracellular C terminus, extramedullary plasma cells also stained.{16430470} Normal marrow plasma cells are mostly CD19 positive by flow cytometry, but CD19-negative subsets are common.{24462038} T cells, NK cells, myeloid cells, histiocytes and follicular dendritic cells are negative.

> Background B cells of residual follicles are the internal positive control for tissue sections, and polytypic B cells are the reference population in flow cytometry.

## Diagnostic use
### B lineage in acute leukaemia
CD19 is the first B-lineage antigen assessed in an acute leukaemia. In the WHO 5th edition, B lineage in mixed-phenotype acute leukaemia rests on CD19 together with CD79a, CD22 or CD10, with the number of supporting antigens depending on CD19 intensity. B lineage without CD19 is rare but can be assigned when PAX5, CD79a and CD22 are present. B-lymphoblastic leukaemia/lymphoma (same name in WHO 5th edition and ICC 2022) is CD19 positive in nearly all cases, with CD10, CD34 and TdT showing immaturity (see TdT and CD10).

### Measurable residual disease in B-ALL
CD19 is the gating antigen of most B-ALL measurable residual disease panels. A standardised EuroFlow 8-colour, two-tube panel separated leukaemic from normal B-cell precursors in 99% of 319 patients at diagnosis. With more than 4 million cells acquired, it reached a sensitivity of 10 to the minus 5 or better and agreed with RQ-PCR in 98% of follow-up samples after reanalysis.{27903527} After CD19-directed therapy, the leukaemic cells can lose CD19, and gating then depends on other B-lineage antigens such as CD22, CD24 and cytoplasmic CD79a.

### Mature B-cell lymphomas
- Flow cytometry uses CD19 to define the B-cell population in which light chain restriction and aberrant antigens (CD5, CD10, CD23, CD200) are assessed.
- On paraffin sections, CD19 is less uniform than CD20. In one series, expression was weak in 33 of 69 follicular lymphomas and absent in 4, weak in 28 of 56 diffuse large B-cell lymphomas and absent in 8, and weak or absent in 7 of 10 T-cell/histiocyte-rich large B-cell lymphomas. It was often absent in post-transplant lymphoproliferative disorders, classic Hodgkin lymphoma and plasma cell neoplasms.{16430470}
- The neoplastic cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) frequently lacked CD19 despite expressing most other B-cell antigens.{16430470} Expression in Hodgkin and Reed-Sternberg cells of classic Hodgkin lymphoma is discussed under CD79a.

### Plasma cell neoplasms
- Clonal plasma cells of plasma cell myeloma (multiple myeloma) and monoclonal gammopathy of undetermined significance are typically CD19 negative and CD45 dim or negative in the WHO 5th edition.
- The European Myeloma Network recommends that a minimal flow cytometry panel for abnormal plasma cells include CD19 and CD56, with CD20, CD117, CD28 and CD27 in a preferred panel, and that plasma cells be gated on CD38 and CD138.{18268286}
- Plasma cells of lymphoplasmacytic lymphoma/Waldenström macroglobulinaemia express both CD19 and CD45, while primary plasma cell neoplasms lack one or both. Immunohistochemistry on marrow biopsies gave results comparable to flow cytometry.{21454202}

### Acute myeloid leukaemia with RUNX1::RUNX1T1
In AML with RUNX1::RUNX1T1 fusion (WHO 5th edition; AML with t(8;21)(q22;q22.1)/RUNX1::RUNX1T1 in ICC 2022), CD19 was found on the blasts in 13 of 16 paediatric cases, compared with 1 of 14 other cases of the same morphology. Coexpression of CD19 and CD56 occurred only in the t(8;21) group (9 of 16).{1467524} The WHO 5th edition lists bright CD34 with aberrant CD19 and cytoplasmic CD79a as the characteristic phenotype, and PAX5 is usually present (see PAX5 and CD79a). These cases are classified by the fusion and not as mixed-phenotype acute leukaemia.

### CD19-directed therapy
- CAR T-cell products directed at CD19 are used in B-ALL, large B-cell lymphoma and other B-cell lymphomas.
- Blinatumomab links CD3-positive T cells to CD19-positive blasts. In 405 adults with relapsed or refractory B-cell precursor ALL, median overall survival was 7.7 months with blinatumomab and 4.0 months with chemotherapy, and complete remission with full haematological recovery was 34% and 16%.{28249141}
- Tafasitamab, an Fc-enhanced anti-CD19 antibody, given with lenalidomide produced an objective response in 48 of 80 patients with relapsed or refractory diffuse large B-cell lymphoma, with 34 complete responses.{32511983}
- Loncastuximab tesirine, a CD19-directed antibody-drug conjugate, produced responses in 70 of 145 heavily pretreated patients with diffuse large B-cell lymphoma, half of them complete.{33989558}
- CD19-negative relapse after CAR T-cell therapy for B-ALL can result from *CD19* mutations with loss of heterozygosity. The mutations truncate the protein and remove or disable the transmembrane domain, so surface CD19 is lost permanently.{30275569} Relapse can also take the form of a lineage switch to AML, and some B-ALL subtypes show monocytic differentiation after therapy.

## Negative or weak staining
| Diagnosis | CD19 | Other markers |
|---|---|---|
| **B-cell lymphomas** | | |
| Follicular lymphoma | Weak in 33 of 69, negative in 4{16430470} | CD20, CD10, BCL6, BCL2 |
| Diffuse large B-cell lymphoma | Weak in 28 of 56, negative in 8{16430470} | CD20, PAX5, CD79a |
| Nodular lymphocyte predominant Hodgkin lymphoma | Frequently negative in neoplastic cells{16430470} | CD20, OCT2, BOB1 |
| Classic Hodgkin lymphoma | Often negative{16430470} | CD30, CD15, PAX5 (weak) |
| Relapse after CD19-directed therapy | May be lost{30275569} | CD22, PAX5, CD79a |
| **Plasma cell neoplasms** | | |
| Plasma cell myeloma | Typically negative on clonal plasma cells | CD138, CD38, CD56, light chains |
| **Other** | | |
| T-lymphoblastic leukaemia/lymphoma | Negative | cCD3, TdT, CD7 |
| AML with maturation without t(8;21) | Positive in 1 of 14{1467524} | MPO, CD13, CD33, CD117 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD19 negativity is not specific for neoplastic plasma cells. Normal marrow plasma cells often contain CD19-negative, CD45 dim and CD56-positive subsets, while abnormal CD81 was found only on neoplastic plasma cells in one study.{24462038} Use a multimarker panel with light chains.{18268286}
- CD19-positive, CD45-positive plasma cells beside clonal B cells favour lymphoplasmacytic lymphoma or another B-cell lymphoma with plasmacytic differentiation over myeloma.{21454202}
- Weak paraffin staining is common in follicular and large B-cell lymphomas and does not by itself indicate loss.{16430470} Compare with background B cells.
- CD19 on myeloblasts in AML with RUNX1::RUNX1T1 does not establish B lineage.{1467524}
- Haematogones express CD19 with CD10, CD34 and TdT along a normal maturation pattern. Regenerating marrow after chemotherapy can contain many of them, and they should not be read as residual B-ALL.
- Paraffin antibodies and therapeutic antibodies bind different parts of CD19. A positive stain does not prove that the epitope recognised by a CAR or antibody drug is present, and surface CD19 by flow cytometry is the better test when target status matters.{16430470}

## Synonyms
[[x-names]]
`,
  sources: {
    "16430470": article({
      pmid: "16430470",
      title: "Loss of CD19 expression in B-cell neoplasms",
      journal: "Histopathology",
      year: 2006,
      doi: "10.1111/j.1365-2559.2005.02317.x",
    }),
    "24462038": article({
      pmid: "24462038",
      title:
        "Flow cytometric differentiation of abnormal and normal plasma cells in the bone marrow in patients with multiple myeloma and its precursor diseases",
      journal: "Leuk Res",
      year: 2014,
      doi: "10.1016/j.leukres.2013.12.007",
    }),
    "27903527": article({
      pmid: "27903527",
      title: "Standardized flow cytometry for highly sensitive MRD measurements in B-cell acute lymphoblastic leukemia",
      journal: "Blood",
      year: 2017,
      doi: "10.1182/blood-2016-07-726307",
    }),
    "18268286": article({
      pmid: "18268286",
      title: "Report of the European Myeloma Network on multiparametric flow cytometry in multiple myeloma and related disorders",
      journal: "Haematologica",
      year: 2008,
      doi: "10.3324/haematol.11080",
    }),
    "21454202": article({
      pmid: "21454202",
      title:
        "Immunohistochemical phenotyping of plasma cells in lymphoplasmacytic lymphoma/Waldenström's macroglobulinemia is comparable to flow cytometric techniques",
      journal: "Clin Lymphoma Myeloma Leuk",
      year: 2011,
      doi: "10.3816/CLML.2011.n.018",
    }),
    "1467524": article({
      pmid: "1467524",
      title: "Distinctive immunophenotypic features of t(8;21)(q22;q22) acute myeloblastic leukemia in children",
      journal: "Blood",
      year: 1992,
      doi: null,
    }),
    "28249141": article({
      pmid: "28249141",
      title: "Blinatumomab versus Chemotherapy for Advanced Acute Lymphoblastic Leukemia",
      journal: "N Engl J Med",
      year: 2017,
      doi: "10.1056/NEJMoa1609783",
    }),
    "32511983": article({
      pmid: "32511983",
      title:
        "Tafasitamab plus lenalidomide in relapsed or refractory diffuse large B-cell lymphoma (L-MIND): a multicentre, prospective, single-arm, phase 2 study",
      journal: "Lancet Oncol",
      year: 2020,
      doi: "10.1016/S1470-2045(20)30225-4",
    }),
    "33989558": article({
      pmid: "33989558",
      title:
        "Loncastuximab tesirine in relapsed or refractory diffuse large B-cell lymphoma (LOTIS-2): a multicentre, open-label, single-arm, phase 2 trial",
      journal: "Lancet Oncol",
      year: 2021,
      doi: "10.1016/S1470-2045(21)00139-X",
    }),
    "30275569": article({
      pmid: "30275569",
      title: "Genetic mechanisms of target antigen loss in CAR19 therapy of acute lymphoblastic leukemia",
      journal: "Nat Med",
      year: 2018,
      doi: "10.1038/s41591-018-0146-z",
    }),
  },
};
