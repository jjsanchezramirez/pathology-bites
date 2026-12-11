import type { Pilot } from "./types";
import { article } from "./sources";

/** CD99 (/m/protein-cd99): a drafted marker review, not yet reviewed. */
export const CD99: Pilot = {
  slug: "protein-cd99",
  gene: "CD99",
  markdown: `## Overview
CD99 is a heavily O-glycosylated type I transmembrane protein of about 32 kDa, the product of the *MIC2* gene, now named *CD99*. The gene lies in pseudoautosomal region 1 at the tip of the short arms of the X and Y chromosomes and escapes X inactivation. It sits next to *XG*, and CD99 is one of the two antigens of the Xg blood group system. The protein takes part in cell adhesion, leukocyte transendothelial migration and T-cell development. Common clones are 12E7, O13 and HBA71. The diagnostically useful pattern is crisp membranous staining. CD99 is highly sensitive for Ewing sarcoma but has poor specificity, and it is also a marker of immaturity in lymphoblastic leukaemia/lymphoma.

## Normal tissue
Strong membranous staining of cortical thymocytes, with weaker staining in the medulla. Granulosa cells of primordial ovarian follicles and the cells of immature seminiferous tubules are positive.{9712426} Ependymal cells, pancreatic islet cells, endothelium and some lymphocytes also stain. In normal marrow, CD99-positive cells are rare on immunohistochemistry.{10786814}{16454553}

> Cortical thymocytes in a thymus or thymoma, and endothelial cells in most tissues, serve as internal positive controls. Marrow decalcified in rapid acid solutions can lose reactivity, so a clot section is preferred when one is available.{16454553}

## Diagnostic use
### Ewing sarcoma
- CD99 was positive in all 52 tested cases in a series of 66 genetically confirmed Ewing sarcomas. The same series found FLI1 in 44 of 47, pankeratin in 18 of 56 and desmin in 1 of 56, and high-molecular-weight keratin only in the adamantinoma-like variant.{16006796}
- Staining in Ewing sarcoma is diffuse, strong and membranous in nearly every tumour cell. A patchy or purely cytoplasmic pattern argues against it.
- Specificity is low, so CD99 is combined with NKX2.2. In 46 genetically confirmed Ewing sarcomas and 85 other small round cell tumours, NKX2.2 had a sensitivity of 80% and a specificity of 84%, and the CD99 and NKX2.2 combination had a specificity of 98%. Only one mesenchymal chondrosarcoma and one small cell carcinoma expressed both.{25031013}
- Genetic confirmation is essential for unusual morphological variants, such as adamantinoma-like, spindled and sclerosing tumours.{16006796} The defining event is an *EWSR1* or *FUS* fusion with an ETS family partner.

### Other round cell sarcomas
- CIC-rearranged sarcoma: CD99 was positive in 84% of 115 cases, but diffuse in only 23%, and nuclear WT1 was positive in 92%.{28346326} Patchy CD99 with WT1 and ETV4 favours this diagnosis; see WT1.
- Sarcoma with *BCOR* genetic alterations expresses CD99 variably. BCOR, SATB2 and cyclin D1 are more helpful, and the diagnosis rests on molecular testing.
- Round cell sarcoma with *EWSR1*::non-ETS fusions, such as *EWSR1::NFATC2*, is often CD99 positive and needs molecular confirmation.

### Lymphoblastic leukaemia/lymphoma
- CD99 marks lymphoid precursors. It stained 16 of 24 lymphoblastic leukaemias/lymphomas, 82% of T-lineage and 54% of B-lineage cases, and none of 15 small non-cleaved cell (Burkitt) lymphomas.{9343323} In another series, CD99 was positive in 44 of 62 TdT-positive lymphoblastic leukaemias/lymphomas (71%), and every CD99-positive haematological case was also TdT positive.{9110287}
- The WHO 5th edition lists CD99 with CD1a, CD34, CD117 and TdT as markers of immaturity in T-lymphoblastic leukaemia/lymphoma, NOS. CD99 is most useful when TdT is weak or negative; see TdT and CD34.
- In bone, lymphoblastic lymphoma can be mistaken for Ewing sarcoma. In 17 Ewing sarcomas and 27 lymphoblastic leukaemias/lymphomas, all cases were CD99 positive, and TdT was positive in every lymphoblastic case and in no Ewing sarcoma. CD45 was positive in only 30% of the lymphoblastic cases, so its absence does not exclude lymphoma.{11190795}
- Thymocytes in a lymphocyte-rich thymoma are CD99 and TdT positive, so CD99 does not separate thymoma from T-lymphoblastic lymphoma. Keratin and p63 show the epithelium.

### Acute myeloid leukaemia and myeloid sarcoma
CD99 was expressed by leukaemic blasts in 13 of 30 acute myeloid leukaemias (43%) and 6 of 11 myeloid sarcomas (55%), and only rarely in myeloproliferative neoplasms, myelodysplastic neoplasms, remission marrow or normal marrow.{10786814} In a second series, 24 of 49 acute myeloid leukaemias (49%) were CD99 positive, including all 11 TdT-positive cases. Positive cases spanned every FAB subtype except monocytic (M5) leukaemia, including TdT-negative promyelocytic and megakaryoblastic cases.{16454553} A CD99-positive round cell infiltrate in marrow or soft tissue is therefore stained for MPO, CD117, lysozyme and CD34 before Ewing sarcoma or lymphoblastic lymphoma is diagnosed.

### Other tumours
- Mesenchymal chondrosarcoma: all 11 cases showed strong membranous CD99 in more than 50% of the small round cells, with absent or weak staining in the cartilage.{8958297}
- Sex cord-stromal tumours: CD99 was expressed in all adult and juvenile granulosa cell tumours and focally in Sertoli-Leydig cell tumours, mainly in the Sertoli cells. Two of seven endometrioid carcinomas with a sex cord-like pattern stained, but not in a membranous pattern.{9712426} Inhibin and SF-1 are the primary sex cord markers; see inhibin and SF-1.
- Synovial sarcoma and solitary fibrous tumour are often CD99 positive; see STAT6 for SFT. Desmoplastic small round cell tumour can express CD99 and is separated by desmin and carboxy-terminal WT1.
- Ependymoma shows dot-like or ring-like cytoplasmic CD99 corresponding to microlumina, alongside the dot-like EMA pattern.
- A subset of alveolar rhabdomyosarcomas expresses CD99. Desmin and myogenin identify them; see myogenin.

## Negative or weak staining
| Diagnosis | CD99 | Other markers |
|---|---|---|
| **Small round cell tumours** | | |
| Burkitt lymphoma | Negative in 15 of 15{9343323} | CD10, BCL6, *MYC* rearrangement |
| CIC-rearranged sarcoma | Diffuse in only 23%{28346326} | WT1, ETV4, *CIC* rearrangement |
| Neuroblastoma | Usually negative | PHOX2B, synaptophysin |
| **Haematological** | | |
| Monocytic acute myeloid leukaemia (FAB M5) | Negative{16454553} | CD68, CD163, lysozyme |
| Myelodysplastic neoplasms and normal marrow | Negative or rare cells{10786814}{16454553} | CD34, CD117 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Only strong membranous staining supports Ewing sarcoma. Cytoplasmic and weak staining are common in carcinomas and other tumours and carry little weight.
- A positive CD99 is not diagnostic of Ewing sarcoma. Lymphoblastic lymphoma, acute myeloid leukaemia, mesenchymal chondrosarcoma, CIC-rearranged sarcoma and many other tumours express it.{11190795}{10786814}{8958297}{28346326} Add TdT, NKX2.2 and a myeloid panel, and confirm Ewing sarcoma by molecular testing.{25031013}
- A blast population positive for CD99 and TdT is not necessarily lymphoblastic. TdT-positive acute myeloid leukaemia is usually CD99 positive too.{16454553}
- Acid decalcification can weaken CD99 in marrow cores; use the clot section if the core is negative.{16454553}
- Cortical thymocytes stain strongly. On a mediastinal biopsy, do not read CD99 and TdT positivity as T-lymphoblastic lymphoma without excluding thymoma.

## Synonyms
[[x-names]]
`,
  sources: {
    "9712426": article({
      pmid: "9712426",
      title:
        "Müllerian inhibiting substance, alpha-inhibin, and CD99 expression in sex cord-stromal tumors and endometrioid ovarian carcinomas resembling sex cord-stromal tumors",
      journal: "Hum Pathol",
      year: 1998,
      doi: "10.1016/s0046-8177(98)90454-3",
    }),
    "10786814": article({
      pmid: "10786814",
      title: "Immunoreactivity of MIC2 (CD99) in acute myelogenous leukemia and related diseases",
      journal: "Mod Pathol",
      year: 2000,
      doi: "10.1038/modpathol.3880077",
    }),
    "16454553": article({
      pmid: "16454553",
      title:
        "Immunoreactivity of MIC2 (CD99) and terminal deoxynucleotidyl transferase in bone marrow clot and core specimens of acute myeloid leukemias and myelodysplastic syndromes",
      journal: "Arch Pathol Lab Med",
      year: 2006,
      doi: "10.5858/2006-130-153-IOMCAT",
    }),
    "16006796": article({
      pmid: "16006796",
      title: "Morphologic and immunophenotypic diversity in Ewing family tumors: a study of 66 genetically confirmed cases",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: null,
    }),
    "25031013": article({
      pmid: "25031013",
      title: "The combination of CD99 and NKX2.2, a transcriptional target of EWSR1-FLI1, is highly specific for the diagnosis of Ewing sarcoma",
      journal: "Virchows Arch",
      year: 2014,
      doi: "10.1007/s00428-014-1627-1",
    }),
    "28346326": article({
      pmid: "28346326",
      title:
        "Sarcomas With CIC-rearrangements Are a Distinct Pathologic Entity With Aggressive Outcome: A Clinicopathologic and Molecular Study of 115 Cases",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000846",
    }),
    "9343323": article({
      pmid: "9343323",
      title:
        "MIC2, TdT, bcl-2, and CD34 expression in paraffin-embedded high-grade lymphoma/acute lymphoblastic leukemia distinguishes between distinct clinicopathologic entities",
      journal: "Hum Pathol",
      year: 1997,
      doi: "10.1016/s0046-8177(97)90254-9",
    }),
    "9110287": article({
      pmid: "9110287",
      title: "013 (CD99) positivity in hematologic proliferations correlates with TdT positivity",
      journal: "Mod Pathol",
      year: 1997,
      doi: null,
    }),
    "11190795": article({
      pmid: "11190795",
      title: "Ewing sarcoma vs lymphoblastic lymphoma. A comparative immunohistochemical study",
      journal: "Am J Clin Pathol",
      year: 2001,
      doi: "10.1309/K1XJ-6CXR-BQQU-V255",
    }),
    "8958297": article({
      pmid: "8958297",
      title: "CD99 reactivity in mesenchymal chondrosarcoma",
      journal: "Hum Pathol",
      year: 1996,
      doi: "10.1016/s0046-8177(96)90336-6",
    }),
  },
};
