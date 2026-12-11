import type { Pilot } from "./types";
import { article } from "./sources";

/** Myeloperoxidase (/m/myeloperoxidase): a drafted marker review, not yet reviewed. */
export const MPO: Pilot = {
  slug: "myeloperoxidase",
  gene: "MPO",
  markdown: `## Overview
Myeloperoxidase (MPO) is a haem peroxidase of the azurophil (primary) granules of neutrophil granulocytes, encoded by *MPO* on 17q22. It uses hydrogen peroxide and chloride to generate hypochlorous acid for microbial killing. MPO is detected in three ways: by cytochemistry, which shows enzyme activity on smears, and by antibodies in flow cytometry and immunohistochemistry, which detect the protein. It is the most specific single marker of myeloid lineage in acute leukaemia and is read with CD34, CD117, lysozyme and CD68 in marrow trephines and extramedullary tumours.

## Normal tissue
Synthesis of MPO is restricted to the promyelocyte stage, and the granules made then are carried through myelocytes, metamyelocytes, band forms and segmented neutrophils.{10482305} Granular myeloblasts are variably positive, while agranular blasts can be negative. Monocytes show weak, finely granular staining, and tissue macrophages are usually negative. Erythroid precursors, megakaryocytes, lymphocytes, plasma cells and mast cells are negative. Eosinophil granules contain a separate enzyme, eosinophil peroxidase, which also reacts in cytochemical peroxidase stains. Staining is cytoplasmic and granular.

> Maturing granulocytes in the marrow and neutrophils in blood vessels or inflamed tissue are the internal positive control. They stain strongly in almost every specimen.

## Diagnostic use
### Lineage assignment in acute leukaemia
- MPO in the cytoplasm of blasts is the main criterion of myeloid lineage when the lineage is unclear, in both the WHO 5th edition and the International Consensus Classification (ICC) 2022. When MPO is negative or dim, monocytic differentiation shown by more than one monocytic marker (nonspecific esterase, CD11c, CD14, CD64, lysozyme) is accepted instead.{35732831}{35767897}
- The WHO 5th edition treats MPO as most specific when its intensity is more than half that of mature neutrophils, or when it varies from cell to cell like normal maturing myeloid progenitors. Uniformly dim MPO in an otherwise typical B-lymphoblastic leukaemia/lymphoma is not taken as myeloid lineage on its own.{35732831}
- The traditional cytochemical threshold is 3% of blasts, and the published flow cytometry threshold was 10%. In 128 lymphoblastic and 75 myeloid leukaemias without maturation, a flow threshold of 13% against an isotype control gave a sensitivity of 95.1% and a specificity of 91.7%, and a threshold of 28% against residual normal lymphocytes gave 97.4% and 96.1%.{23432206}
- In 1,734 acute leukaemias analysed with standardised EuroFlow protocols, the best performance came from calling MPO positive when 20% or more of the blasts exceeded a threshold set on lymphocytes.{33161592} Thresholds therefore depend on the method and should be validated in each laboratory.
- Early T-precursor lymphoblastic leukaemia/lymphoma requires MPO in fewer than 3% of blasts, which separates it from T/myeloid mixed-phenotype acute leukaemia.

### Isolated MPO in B-lymphoblastic leukaemia
Rare B-lymphoblastic leukaemias express MPO by flow cytometry without other myeloid markers. In 29 such paediatric cases, relapse was more frequent (hazard ratio 2.50) and event-free survival worse than in 264 B-lymphoblastic leukaemias without MPO.{28340210} These cases are classified and treated as B-lymphoblastic leukaemia unless MPO intensity or pattern, or coordinated myeloid antigens, meet the criteria for mixed phenotype.{35732831}

### Bone marrow trephines
On trephine sections, MPO stains the maturing granulocytes as well as the blasts, so blasts are counted with CD34 and CD117, and MPO and lysozyme are used to assign their lineage. A blast population that is TdT negative or CD34 positive without lymphoid markers should be stained for MPO before a lymphoblastic leukaemia is diagnosed on the biopsy.

### Myeloid sarcoma
In 92 adult myeloid sarcomas, MPO was positive in 83.6%, CD117 in 80.4%, CD34 in 43.4% and CD68 (KP1) in all cases. Monoblastic or myelomonocytic differentiation was present in 43.5%, and TdT was positive in 31.5%.{17170724} A panel of MPO, CD117, CD34, lysozyme, CD68 and CD163 identifies most cases. Myeloid sarcomas with pure monoblastic differentiation can lack MPO, CD117 and CD34: five paediatric testicular cases were all negative for these three markers and positive for lysozyme, CD68, CD163 and CD33.{31241561}

### Acute myeloid leukaemia types with little or no MPO
- AML with minimal differentiation lacks cytochemical MPO by definition, yet MPO protein can be found with antibodies. In 29 cases of FAB M0, antigenic MPO was detected in 17 of 22 tested.{10721774}
- Monoblasts in acute monocytic leukaemia (WHO 5th edition) are negative or weakly positive; nonspecific esterase, lysozyme, CD14, CD64 and CD163 show the monocytic lineage.
- Megakaryoblasts in acute megakaryoblastic leukaemia and erythroid blasts in acute erythroid leukaemia are negative. CD61, CD42b, E-cadherin and CD71 are used instead.
- Acute promyelocytic leukaemia with *PML*::*RARA* shows strong, diffuse MPO in nearly all abnormal promyelocytes.

### Hereditary MPO deficiency
Inherited MPO deficiency is the most common biochemical defect of neutrophils. Screening of about 40,000 people in Italy found 8 with total and 7 with partial deficiency.{15507752} The first four genotypes described were all missense mutations, and in many affected people the neutrophils contain immunoreactive precursor protein but no mature enzyme or peroxidase activity.{10482305} Affected people are usually healthy. Cytochemical stains and automated peroxidase channels are negative in their neutrophils, while immunostains can still be positive.

## Negative or weak staining
| Diagnosis | MPO | Other markers |
|---|---|---|
| **Acute myeloid leukaemia** | | |
| AML with minimal differentiation | Less than 3% by cytochemistry; protein often present by antibody{10721774} | CD13, CD33, CD117, CD34 |
| Acute monocytic leukaemia | Negative or weak | Lysozyme, CD14, CD64, CD163, nonspecific esterase |
| Acute megakaryoblastic leukaemia | Negative | CD61, CD42b, CD41 |
| Acute erythroid leukaemia | Negative in erythroid blasts | E-cadherin, CD71, glycophorin A |
| **Extramedullary tumours** | | |
| Monoblastic myeloid sarcoma | Often negative{31241561} | Lysozyme, CD68, CD163, CD4 |
| **Other neoplasms** | | |
| B-lymphoblastic leukaemia/lymphoma | Negative; dim in rare cases{28340210} | TdT, CD19, PAX5, CD10 |
| T-lymphoblastic leukaemia/lymphoma | Negative | TdT, cytoplasmic CD3, CD1a |
| Blastic plasmacytoid dendritic cell neoplasm | Negative | CD123, TCF4, CD4, CD56 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Maturing granulocytes and neutrophils stain strongly. In marrow, abscesses, necrotic tumours and inflamed tissue, judge MPO on the atypical blasts only, not on admixed granulocytes.
- A negative MPO stain does not exclude myeloid sarcoma. Monoblastic tumours are often MPO negative and can be mistaken for diffuse large B-cell lymphoma or histiocytic sarcoma; add lysozyme, CD68, CD163, CD4 and CD43.{17170724}{31241561}
- Dim MPO on a B-lymphoblastic population by flow cytometry is not enough for mixed-phenotype acute leukaemia. Assess intensity against mature neutrophils and look for coordinated myeloid antigens.{35732831}{28340210}
- Positivity thresholds differ between cytochemistry, flow cytometry and immunohistochemistry, and between flow protocols.{23432206}{33161592}
- Neutrophils of people with hereditary deficiency are negative by cytochemistry,{15507752} and dysplastic granulocytes in myelodysplastic neoplasms can show reduced staining, so the usual internal control may fail.

## Synonyms
[[x-names]]
`,
  sources: {
    "35732831": article({
      pmid: "35732831",
      title:
        "The 5th edition of the World Health Organization Classification of Haematolymphoid Tumours: Myeloid and Histiocytic/Dendritic Neoplasms",
      journal: "Leukemia",
      year: 2022,
      doi: "10.1038/s41375-022-01613-1",
    }),
    "35767897": article({
      pmid: "35767897",
      title: "International Consensus Classification of Myeloid Neoplasms and Acute Leukemias: integrating morphologic, clinical, and genomic data",
      journal: "Blood",
      year: 2022,
      doi: "10.1182/blood.2022015850",
    }),
    "23432206": article({
      pmid: "23432206",
      title: "Flow cytometry thresholds of myeloperoxidase detection to discriminate between acute lymphoblastic or myeloblastic leukaemia",
      journal: "Br J Haematol",
      year: 2013,
      doi: "10.1111/bjh.12277",
    }),
    "33161592": article({
      pmid: "33161592",
      title: "Standardised immunophenotypic analysis of myeloperoxidase in acute leukaemia",
      journal: "Br J Haematol",
      year: 2021,
      doi: "10.1111/bjh.17210",
    }),
    "28340210": article({
      pmid: "28340210",
      title: "Clinical Significance of Isolated Myeloperoxidase Expression in Pediatric B-Lymphoblastic Leukemia",
      journal: "Am J Clin Pathol",
      year: 2017,
      doi: "10.1093/ajcp/aqx021",
    }),
    "17170724": article({
      pmid: "17170724",
      title: "Myeloid sarcoma: clinico-pathologic, phenotypic and cytogenetic analysis of 92 adult patients",
      journal: "Leukemia",
      year: 2007,
      doi: "10.1038/sj.leu.2404491",
    }),
    "31241561": article({
      pmid: "31241561",
      title:
        "Myeloid Sarcoma of the Testis in Children: Clinicopathologic and Immunohistochemical Characteristics With KMT2A (MLL) Gene Rearrangement Correlation",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2020,
      doi: "10.1097/PAI.0000000000000783",
    }),
    "10721774": article({
      pmid: "10721774",
      title: "Minimally differentiated acute myeloid leukemia (AML M0): clinico-biological findings of 29 cases",
      journal: "Leuk Lymphoma",
      year: 2000,
      doi: "10.3109/10428190009057633",
    }),
    "15507752": article({
      pmid: "15507752",
      title: "Genetic studies on myeloperoxidase deficiency in Italy",
      journal: "Jpn J Infect Dis",
      year: 2004,
      doi: null,
    }),
    "10482305": article({
      pmid: "10482305",
      title: "Quality control in the endoplasmic reticulum: lessons from hereditary myeloperoxidase deficiency",
      journal: "J Lab Clin Med",
      year: 1999,
      doi: "10.1016/s0022-2143(99)90200-7",
    }),
  },
};
