import type { Pilot } from "./types";
import { article } from "./sources";

/** TdT (/m/tdt): a drafted marker review, not yet reviewed. */
export const TDT: Pilot = {
  slug: "tdt",
  gene: "DNTT",
  markdown: `## Overview
Terminal deoxynucleotidyl transferase (TdT) is a template-independent DNA polymerase encoded by *DNTT* on 10q24. It adds random nucleotides at the junctions of immunoglobulin and T-cell receptor gene segments during V(D)J recombination, so it is expressed in lymphoid precursors and lost as the cells mature. Staining is nuclear. TdT identifies a population as immature but does not assign lineage: B and T lymphoblasts, a subset of myeloid blasts and some non-haematopoietic tumours are positive. It is read with CD34, CD99, CD1a, CD10, MPO and the lineage markers.

## Normal tissue
Strong nuclear staining of cortical thymocytes; medullary thymocytes are negative. In the bone marrow, scattered precursor B cells (haematogones) are positive, most numerous in infants and children and in regenerating marrow. Reactive lymph nodes, spleen and blood contain no more than rare positive cells. Mature B and T cells, plasma cells, myeloid cells and epithelial cells are negative. Only nuclear staining is counted.

> Cortical thymocytes and marrow haematogones are the internal positive controls. A lymph node or extranodal biopsy usually has no internal control, so an external control is needed.

## Diagnostic use
### B- and T-lymphoblastic leukaemia/lymphoma
- TdT is positive in most B- and T-lymphoblastic leukaemias/lymphomas (WHO 5th edition terms; B-ALL and T-ALL in the ICC 2022), usually in a large proportion of the blasts.{35732829}
- TdT-negative cases occur. In 43 paediatric lymphoblastic leukaemias, 6 (14%) were TdT negative by flow cytometry, 4 of B and 2 of T lineage, and 2 of the 6 also lacked CD34. All 6 showed weak TdT by immunohistochemistry on the marrow, and *MYC* rearrangement was absent in the two double-negative cases.{29187045}
- When TdT is negative or weak, immaturity is shown by CD34, CD99, CD1a (T lineage), CD10 and the absence of surface immunoglobulin, and Burkitt lymphoma is excluded by *MYC* testing.{29187045}

### Haematogones versus B-lymphoblastic leukaemia in the marrow
Haematogones were found in 528 of 662 consecutive marrow specimens (79.8%) and made up 5% or more of cells in 24.6% of specimens from patients younger than 16 and in 6.3% of older patients. They were increased in lymphoma, marrow regeneration, immune cytopenias and AIDS.{11588048} Haematogones always showed the full, orderly spectrum of normal B-cell maturation without aberrant antigens, whereas the lymphoblasts of 49 B-lymphoblastic leukaemias showed maturation arrest and 1 to 11 aberrancies each.{11588048} On trephine sections haematogones are single, scattered interstitial cells with a mixture of TdT-positive, CD34-positive and CD20-positive cells. Clusters or sheets of cells with a uniform TdT-positive phenotype favour leukaemia. Flow cytometry is the better method after therapy and transplantation.

### Thymoma versus T-lymphoblastic lymphoma
Type B1 and B2 thymomas, and the lymphoid areas of type AB thymoma, contain many immature cortical-type T cells that are TdT, CD1a and CD99 positive, so TdT does not separate a lymphocyte-rich thymoma from T-lymphoblastic lymphoma. The epithelial component is shown by keratin and p63. Loss of keratin in neoplastic epithelial cells occurs in about 5% of type B2 and B3 thymomas: broad-spectrum keratin was lost in 3% and keratin 19 in 5% of 45 unselected type B thymomas. Of 14 keratin-depleted thymic tumours, 13 showed strong nuclear p63.{24923897} Polyclonal T-cell receptor genes and an intact epithelial network favour thymoma.

### Indolent T-lymphoblastic proliferation
Nonclonal expansions of TdT-positive T cells occur outside the thymus and do not need treatment. Criteria include confluent groups of TdT-positive T cells, preserved surrounding lymphoid architecture, no cytological atypia, no thymic epithelium, a nonclonal T-cell population with the phenotype of normal immature thymocytes, and no progression after more than 6 months.{23574769} Keratin staining excludes ectopic thymus and thymoma.

### Acute myeloid leukaemia and myeloid sarcoma
TdT is expressed in a subset of myeloid neoplasms. It was positive in 42.8% of 29 cases of minimally differentiated AML (FAB M0){10721774} and in 31.5% of 92 adult myeloid sarcomas.{17170724} A TdT-positive blast population is therefore stained for MPO, CD117 and lysozyme before a lymphoblastic neoplasm is diagnosed (see myeloperoxidase).

### TdT-positive large B-cell lymphoma
In the WHO 5th edition, TdT expression alone does not justify a diagnosis of B-lymphoblastic leukaemia/lymphoma, and diffuse large B-cell lymphoma/high-grade B-cell lymphoma with *MYC* and *BCL2* rearrangements includes a subtype with TdT expression.{35732829} Of 258 large B-cell lymphomas, 6 had more than 10% TdT-positive cells. All 6 were blastoid, CD34 negative, MYC and BCL2 positive and *MYC* rearranged (5 with *BCL2* or *BCL6* rearrangement), and 5 followed follicular lymphoma or a TdT-negative large B-cell lymphoma. Their mutations resembled germinal centre B-cell type diffuse large B-cell lymphoma, not B-lymphoblastic leukaemia.{34392269}

### Merkel cell carcinoma
TdT was found in 19 of 26 Merkel cell carcinomas (73%), often moderate to strong and in a large proportion of cells.{18480005} In another series, 8 of 15 were positive with strong nuclear staining.{17885674} Merkel cell carcinoma can also express PAX5, and lymphoblastic lymphoma can lack CD45 and CD20, so keratin (CK20 dot pattern), synaptophysin and chromogranin are required with any small round cell tumour of the skin.{18480005}

## Negative or weak staining
| Diagnosis | TdT | Other markers |
|---|---|---|
| **Mature B-cell lymphomas** | | |
| Burkitt lymphoma | Negative | CD10, BCL6, *MYC* rearrangement, Ki-67 above 95% |
| Blastoid and pleomorphic mantle cell lymphoma | Negative | Cyclin D1, SOX11, CD5 |
| Diffuse large B-cell lymphoma/high-grade B-cell lymphoma with *MYC* and *BCL2* rearrangements | Usually negative; positive in a rare subset{34392269} | *MYC*, *BCL2* and *BCL6* FISH |
| **Precursor neoplasms** | | |
| TdT-negative lymphoblastic leukaemia | Negative by flow in 14% of 43 paediatric cases{29187045} | CD34, CD99, CD1a, CD10 |
| **Myeloid neoplasms** | | |
| Myeloid sarcoma | Positive in 31.5%{17170724} | MPO, CD117, lysozyme, CD68 |
| AML with minimal differentiation | Positive in 42.8%{10721774} | CD13, CD33, CD117, CD34 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Lymphocyte-rich thymoma contains abundant TdT-positive thymocytes. On a mediastinal needle biopsy, stain for keratin and p63 before diagnosing T-lymphoblastic lymphoma.{24923897}
- Haematogones are numerous in children and in regenerating marrow after chemotherapy, transplantation or immune cytopenia. Scattered TdT-positive cells are not residual leukaemia.{11588048}
- Merkel cell carcinoma was TdT positive in 53% to 73% of cases in two series and can express PAX5.{18480005}{17885674}
- TdT is not specific for lymphoid lineage. Add MPO, CD117 and lysozyme to any TdT-positive blast population.{10721774}{17170724}
- TdT in a blastoid large B-cell lymphoma does not establish B-lymphoblastic leukaemia/lymphoma. Test for *MYC*, *BCL2* and *BCL6* rearrangements and review any history of follicular lymphoma.{34392269}
- A negative TdT does not exclude a lymphoblastic neoplasm. Repeat on another method and use CD34, CD99 and CD1a.{29187045}
- Indolent T-lymphoblastic proliferation is a benign mimic of T-lymphoblastic lymphoma; check clonality and architecture.{23574769}

## Synonyms
[[x-names]]
`,
  sources: {
    "35732829": article({
      pmid: "35732829",
      title: "The 5th edition of the World Health Organization Classification of Haematolymphoid Tumours: Lymphoid Neoplasms",
      journal: "Leukemia",
      year: 2022,
      doi: "10.1038/s41375-022-01620-2",
    }),
    "29187045": article({
      pmid: "29187045",
      title: "Terminal Deoxynucleotidyl Transferase (TdT)-negative Lymphoblastic Leukemia in Pediatric Patients: Incidence and Clinical Significance",
      journal: "Pediatr Dev Pathol",
      year: 2017,
      doi: "10.1177/1093526617698610",
    }),
    "11588048": article({
      pmid: "11588048",
      title: "Immunophenotypic analysis of hematogones (B-lymphocyte precursors) in 662 consecutive bone marrow specimens by 4-color flow cytometry",
      journal: "Blood",
      year: 2001,
      doi: "10.1182/blood.v98.8.2498",
    }),
    "24923897": article({
      pmid: "24923897",
      title: "Thymoma with loss of keratin expression (and giant cells): a potential diagnostic pitfall",
      journal: "Virchows Arch",
      year: 2014,
      doi: "10.1007/s00428-014-1606-6",
    }),
    "23574769": article({
      pmid: "23574769",
      title:
        "Indolent T-lymphoblastic proliferation (iT-LBP): a review of clinical and pathologic features and distinction from malignant T-lymphoblastic lymphoma",
      journal: "Adv Anat Pathol",
      year: 2013,
      doi: "10.1097/PAP.0b013e31828d17ec",
    }),
    "10721774": article({
      pmid: "10721774",
      title: "Minimally differentiated acute myeloid leukemia (AML M0): clinico-biological findings of 29 cases",
      journal: "Leuk Lymphoma",
      year: 2000,
      doi: "10.3109/10428190009057633",
    }),
    "17170724": article({
      pmid: "17170724",
      title: "Myeloid sarcoma: clinico-pathologic, phenotypic and cytogenetic analysis of 92 adult patients",
      journal: "Leukemia",
      year: 2007,
      doi: "10.1038/sj.leu.2404491",
    }),
    "34392269": article({
      pmid: "34392269",
      title:
        "Mutational Landscape of TdT+ Large B-cell Lymphomas Supports Their Distinction From B-lymphoblastic Neoplasms: A Multiparameter Study of a Rare and Aggressive Entity",
      journal: "Am J Surg Pathol",
      year: 2022,
      doi: "10.1097/PAS.0000000000001750",
    }),
    "18480005": article({
      pmid: "18480005",
      title: "Reactivity with TdT in Merkel cell carcinoma: a potential diagnostic pitfall",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/R494HQ9VRDJWDY30",
    }),
    "17885674": article({
      pmid: "17885674",
      title: "TdT expression in Merkel cell carcinoma: potential diagnostic pitfall with blastic hematological malignancies and expanded immunohistochemical analysis",
      journal: "Mod Pathol",
      year: 2007,
      doi: "10.1038/modpathol.3800936",
    }),
  },
};
