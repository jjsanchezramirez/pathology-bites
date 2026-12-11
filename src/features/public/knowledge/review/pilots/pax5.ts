import type { Pilot } from "./types";
import { article } from "./sources";

/** PAX5 (/m/protein-pax5): a drafted marker review, not yet reviewed. */
export const PAX5: Pilot = {
  slug: "protein-pax5",
  gene: "PAX5",
  markdown: `## Overview
PAX5, also called B-cell-specific activator protein (BSAP), is a paired box transcription factor encoded by *PAX5* on 9p13. It commits haematopoietic progenitors to the B lineage and activates B-cell genes, among them *CD19* and *CD79A*. Expression starts at the pro-B stage, continues through every later stage of B-cell development and is switched off at the plasma cell stage.{12360049} Staining is nuclear. PAX5 marks B lymphoblasts that lack CD20, B-cell lymphomas that have lost CD20 after rituximab or other anti-CD20 therapy, and the Hodgkin and Reed-Sternberg (HRS) cells of classic Hodgkin lymphoma, which stain weakly. It is read with CD79a, the B-cell receptor component that covers the same range of B-cell development and also persists in plasma cells (see CD79a).

## Normal tissue
Nuclear staining of B cells in primary follicles, germinal centres, mantle and marginal zones and the interfollicular areas, and of B-cell precursors (haematogones) in the marrow. Plasma cells, T cells, histiocytes, myeloid and erythroid cells, megakaryocytes and epithelium are negative.

> Small B cells of the background follicles are the internal positive control and set the reference intensity against which weak staining of HRS cells is judged. Reactive plasma cells are a convenient internal negative control.

## Diagnostic use
### B-cell lineage
- In 592 routinely processed biopsies, the anti-BSAP antibody clone 24 stained every precursor and mature B-cell lymphoma and leukaemia, and HRS cells in 97% of classic Hodgkin lymphomas. All T-cell lymphomas, including anaplastic large cell lymphoma (ALCL) and T-lymphoblastic neoplasms, were negative, as were all myelomas and solitary plasmacytomas. The 4% of diffuse large B-cell lymphomas that lacked PAX5 all showed terminal B-cell differentiation.{12360049}
- PAX5 is retained when CD20 is lost after anti-CD20 therapy, so PAX5 and CD79a confirm B lineage in a CD20-negative relapse (see CD20).

### B-lymphoblastic leukaemia/lymphoma
In a study of 360 acute leukaemias, all 150 B-lymphoblastic leukaemias showed strong nuclear PAX5 together with cytoplasmic CD79a. PAX5 was absent from all 50 T-lymphoblastic leukaemias, including 20 that coexpressed CD79a, so PAX5 was the more specific B-lineage marker of the two.{15492262} The name B-lymphoblastic leukaemia/lymphoma is shared by the WHO 5th edition and ICC 2022. CD20 is often weak or absent in lymphoblasts, and the tissue panel combines PAX5 with CD79a, CD19, CD10, TdT and CD34 (see TdT and CD10). The WHO 5th edition regards PAX5 as highly specific for B lineage but considers its use for lineage assignment in mixed-phenotype acute leukaemia tentative; B lineage without CD19 can be assigned when PAX5, CD79a and CD22 are all expressed.

### Classic Hodgkin lymphoma
- HRS cells stain for PAX5 at weak to moderate intensity, clearly dimmer than the adjacent small B cells. Weak to moderate PAX5 with CD30 in HRS cells is an essential criterion in the WHO 5th edition. Classic Hodgkin lymphoma has the same name in ICC 2022.
- In an early study, BSAP protein was present in a variable proportion of HRS cells in 28 of 31 cases, while 41 T-cell neoplasms, including 19 ALCLs of T and null cell type, were negative.{10556196}
- Strong, uniform PAX5 with strong CD20 in large cells favours a large B-cell lymphoma or nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022). The rest of the Hodgkin phenotype is described under CD30, CD15, OCT2 and BOB1.

### Anaplastic large cell lymphoma
ALK-positive ALCL (WHO 5th edition; anaplastic large cell lymphoma, ALK-positive in ICC 2022) and almost all ALK-negative ALCLs lack PAX5.{10556196}{12360049} Weak PAX5 in a CD30-positive anaplastic tumour therefore favours classic Hodgkin lymphoma; series figures for both groups are given under BOB1. The WHO 5th edition advises caution before diagnosing a PAX5-negative classic Hodgkin lymphoma. ALK, T-cell and cytotoxic markers and T-cell receptor clonality complete the workup (see CD30 and ALK).

### Plasma cell and plasmablastic neoplasms
Plasma cell myeloma (same name in the WHO 5th edition and ICC 2022) and plasmacytoma are PAX5 negative.{12360049} In lymphoplasmacytic lymphoma the PAX5-positive B-cell component separates it from a plasmacytoma with lymphoplasmacytoid cells.{12360049} In 35 plasmablastic lymphomas compared with 111 diffuse large B-cell lymphomas, absence of PAX5 and CD20 combined with PRDM1/BLIMP1 and XBP1s expression defined a plasmablastic phenotype linked to aggressive behaviour.{20418245} Negativity for CD20 and PAX5 is an essential criterion for plasmablastic lymphoma in the WHO 5th edition. Primary effusion lymphoma and ALK-positive large B-cell lymphoma also lack PAX5 (see CD138 and OCT2).

### Acute myeloid leukaemia with t(8;21)
In AML with RUNX1::RUNX1T1 fusion (WHO 5th edition; AML with t(8;21)(q22;q22.1)/RUNX1::RUNX1T1 in ICC 2022), PAX5 was detected by immunohistochemistry in 15 of 42 cases and in no other cytogenetic group. Ten of 12 evaluable PAX5-positive cases also expressed CD79a, CD19 or both, and *PAX5* transcript was raised in all 8 cases tested, including 4 that were negative by staining.{15492262} A second series found nuclear PAX5 in all 28 cases with t(8;21), weak in 21, and in only 1 of 46 other AMLs.{16891199} The WHO 5th edition classifies these leukaemias as AML with a mixed-lineage immunophenotype, not as mixed-phenotype acute leukaemia.

### Merkel cell carcinoma and small cell carcinoma
- With a monoclonal antibody, PAX5 was found in 29 of 31 Merkel cell carcinomas and 22 of 30 small cell carcinomas, but in none of 17 carcinoid tumours. Staining in Merkel cell carcinoma was often as intense as in B-cell lymphomas.{15832095}
- Another series found PAX5 in 24 of 27 Merkel cell carcinomas and 0 of 10 pulmonary small cell carcinomas, while TdT was positive in most of both groups.{23329999} The discordant small cell carcinoma results suggest that reactivity depends on the antibody and protocol.
- CK20 with a perinuclear dot pattern, neurofilament, synaptophysin and chromogranin identify Merkel cell carcinoma (see TdT and CK20).

### Alveolar rhabdomyosarcoma
PAX5 stained 34 of 51 alveolar rhabdomyosarcomas and none of 55 embryonal rhabdomyosarcomas. All 5 alveolar tumours with a *PAX3* or *PAX7* translocation were positive and the 2 without one were negative, which suggests cross-reactivity with the fusion proteins. All 18 Wilms tumours tested also stained, most strongly in the epithelial component.{19145202} Myogenin and desmin identify rhabdomyosarcoma.

## Negative or weak staining
| Diagnosis | PAX5 | Other markers |
|---|---|---|
| **Haematolymphoid** | | |
| Classic Hodgkin lymphoma | Weaker than background B cells; positive in 28 of 31{10556196} and in 97%{12360049} | CD30, CD15, MUM1 |
| ALK-positive ALCL | Negative{10556196}{12360049} | ALK, CD30, EMA |
| Plasma cell myeloma, plasmacytoma | Negative{12360049} | CD138, CD38, light chains |
| Plasmablastic lymphoma | Absent or reduced{20418245} | CD138, MUM1, EBER |
| T-lymphoblastic leukaemia/lymphoma | Negative in 50 of 50, including CD79a-positive cases{15492262} | CD3, TdT, CD1a |
| **Non-haematopoietic** | | |
| Carcinoid tumour | Negative in 17 of 17{15832095} | Synaptophysin, chromogranin |
| Pulmonary small cell carcinoma | 22 of 30 in one series, 0 of 10 in another{15832095}{23329999} | TTF-1, synaptophysin |
| Embryonal rhabdomyosarcoma | Negative in 55 of 55{19145202} | Myogenin, desmin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Weak PAX5 in HRS cells is easy to miss next to strongly stained small B cells. Compare intensity directly with the background before calling HRS cells negative.
- Haematogones in regenerating or post-chemotherapy marrow are PAX5 positive and may express TdT and CD10. Their pattern of maturation, best seen by flow cytometry, separates them from residual B-lymphoblastic leukaemia.
- Merkel cell carcinoma can express both PAX5 and TdT and can mimic lymphoblastic lymphoma in skin or lymph node. Add keratin and neuroendocrine markers to any small round cell tumour that lacks CD45.{15832095}{23329999}
- Alveolar rhabdomyosarcoma in a child's marrow can be PAX5 positive and imitate B-lymphoblastic leukaemia.{19145202}
- PAX5-positive myeloblasts in AML with t(8;21) do not establish B lineage; myeloperoxidase and the genetic findings decide the classification.{15492262}{16891199}
- A large cell lymphoma negative for both CD20 and PAX5 is not excluded from B lineage. Stain CD79a, CD138, MUM1, OCT2, BOB1, EBER, HHV8 and ALK.{20418245}

## Synonyms
[[x-names]]
`,
  sources: {
    "12360049": article({
      pmid: "12360049",
      title: "The value of anti-pax-5 immunostaining in routinely fixed and paraffin-embedded sections: a novel pan pre-B and B-cell marker",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200210000-00011",
    }),
    "10556196": article({
      pmid: "10556196",
      title:
        "Frequent expression of the B-cell-specific activator protein in Reed-Sternberg cells of classical Hodgkin's disease provides further evidence for its B-cell origin",
      journal: "Blood",
      year: 1999,
      doi: null,
    }),
    "15492262": article({
      pmid: "15492262",
      title: "PAX5 expression in acute leukemias: higher B-lineage specificity than CD79a and selective association with t(8;21)-acute myelogenous leukemia",
      journal: "Cancer Res",
      year: 2004,
      doi: "10.1158/0008-5472.CAN-04-1865",
    }),
    "16891199": article({
      pmid: "16891199",
      title: "Expression of B cell-specific activator protein/PAX5 in acute myeloid leukemia with t(8;21)(q22;q22)",
      journal: "Am J Clin Pathol",
      year: 2006,
      doi: "10.1309/LG0Q-0VXY-BETJ-4VHE",
    }),
    "20418245": article({
      pmid: "20418245",
      title:
        "Aggressive large B-cell lymphoma with plasma cell differentiation: immunohistochemical characterization of plasmablastic lymphoma and diffuse large B-cell lymphoma with partial plasmablastic phenotype",
      journal: "Haematologica",
      year: 2010,
      doi: "10.3324/haematol.2009.016113",
    }),
    "15832095": article({
      pmid: "15832095",
      title: "B-cell specific activation protein encoded by the PAX-5 gene is commonly expressed in merkel cell carcinoma and small cell carcinomas",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000155162.33044.4f",
    }),
    "23329999": article({
      pmid: "23329999",
      title:
        "Immunohistochemical expression of PAX5 and TdT by Merkel cell carcinoma and pulmonary small cell carcinoma: a potential diagnostic pitfall but useful discriminatory marker",
      journal: "Int J Clin Exp Pathol",
      year: 2013,
      doi: null,
    }),
    "19145202": article({
      pmid: "19145202",
      title: "PAX immunoreactivity identifies alveolar rhabdomyosarcoma",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318191614f",
    }),
  },
};
