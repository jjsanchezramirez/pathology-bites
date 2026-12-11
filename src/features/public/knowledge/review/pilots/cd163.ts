import type { Pilot } from "./types";
import { article } from "./sources";

/** CD163 (/m/protein-cd163): a drafted marker review, not yet reviewed. */
export const CD163: Pilot = {
  slug: "protein-cd163",
  gene: "CD163",
  markdown: `## Overview
CD163 is a type I transmembrane receptor of the scavenger receptor cysteine-rich family, encoded by *CD163* on 12p13. It binds haemoglobin only when haemoglobin is complexed with haptoglobin, and it mediates endocytosis of these complexes after intravascular haemolysis.{11196644} Expression is confined to the monocyte and macrophage lineage, and the extracellular domain is shed into plasma as soluble CD163. Antibodies give membranous and cytoplasmic staining. In tissue sections CD163 is the most lineage-restricted of the routine macrophage markers and is used with CD68, lysozyme and CD14 (see CD68 and lysozyme). Its weakness is sensitivity, particularly for immature monocytic cells.

## Normal tissue
In a survey of normal tissues, 211 haematopoietic disorders and 115 non-haematopoietic tumours, CD163 stained resident macrophages in every normal tissue except splenic white pulp macrophages and germinal centre tingible body macrophages.{15491976} Kupffer cells, splenic red pulp macrophages, alveolar macrophages, marrow macrophages and circulating monocytes are positive. In a second study of 1,105 tissues, staining outside monocytes and macrophages was not seen in normal epithelial or mesenchymal tissues.{15832085} Granulocytes, mast cells, Langerhans cells and follicular dendritic cells are negative.

> Sinus macrophages, Kupffer cells and marrow macrophages are the internal positive control. Tingible body macrophages in germinal centres are negative and are not a valid control.{15491976}

## Diagnostic use
Entity names follow WHO 5th edition (haematolymphoid, soft tissue and skin volumes). The ICC 2022 names were not checked.

### Specificity compared with CD68
- Among 211 haematopoietic disorders and 115 non-haematopoietic tumours, CD163 was largely restricted to chronic myelomonocytic leukaemia, histiocytic sarcoma, Rosai-Dorfman disease and littoral cell angioma, and it was more specific than the CD68 clones KP1 and PG-M1.{15491976}
- In 1,105 tissues, CD163 was negative in lymphomas, carcinomas, most mesenchymal tumours and all 4 follicular dendritic cell tumours. It stained histiocytic sarcoma (3 of 4), Rosai-Dorfman disease (5 of 6), littoral cell angioma (6 of 6), Langerhans cell histiocytosis (3 of 5), atypical fibrous histiocytoma (9 of 16), benign fibrous histiocytoma (6 of 9) and giant cell tenosynovial tumours (7 of 8).{15832085}
- Across 114 monocytic, histiocytic and dendritic cell neoplasms and controls, CD163 had a sensitivity of 52.6% and a specificity of 90.6%, compared with 74.4% and 74.2% for CD68.{33582751}

### Histiocytic sarcoma
WHO 5th edition requires two or more histiocytic markers with negative CD1a, langerin, CD21 and CD35. CD163 is the most useful of these, because CD68 and lysozyme also stain Langerhans cell and dendritic cell tumours (see CD68 and lysozyme). A positive result applies only to the large atypical cells, since reactive macrophages are present in most of these tumours.

### Monocytic leukaemia and myeloid sarcoma
CD163 is insensitive for immature monocytic cells. In one survey, acute leukaemias with monocytic differentiation were negative apart from a single acute monoblastic leukaemia, and most myeloid sarcomas were negative.{15491976} A second series found CD163 in 2 of 6 acute monocytic leukaemias.{15832085} On marrow material, CD163 stained a higher proportion of cases in clot sections than in decalcified trephines, and CD14 was more specific for monocytic cells.{21293259} A negative CD163 does not exclude monocytic differentiation; lysozyme, CD14, CD4 and flow cytometry are added (see lysozyme and MPO).

### Rosai-Dorfman disease, xanthogranuloma and Erdheim-Chester disease
- Rosai-Dorfman disease expressed CD163 in 88% of 33 cases, with S100 in all, OCT2 in 97% and cyclin D1 in 97%; CD1a and langerin were negative in every case.{33177341}
- WHO 5th edition includes CD163 and CD68 positivity among the essential criteria for juvenile xanthogranuloma and lists CD163-positive and/or CD68-positive foamy histiocytes as essential for Erdheim-Chester disease in the skin volume. CD163 confirms the macrophage phenotype; factor XIIIa, S100, *BRAF* status and clinical findings separate the entities (see factor XIIIa).

### Cutaneous and soft tissue tumours
- In 157 cutaneous lesions, CD163 was positive in 11 of 14 atypical fibroxanthomas and 24 of 29 benign fibrous histiocytomas, and negative in all 5 spindle cell squamous cell carcinomas and all 10 dermatofibrosarcomas protuberans. Two of 7 spindle cell or desmoplastic melanomas and 1 of 5 leiomyosarcomas were positive.{19040468} Atypical fibroxanthoma remains a diagnosis of exclusion, and CD163 is read with keratins, p63, S100, SOX10, desmin and CD10.
- In 40 tenosynovial giant cell tumours, the large mononuclear cells were clusterin positive in every case, desmin positive in 71% of 34 tested and CD163 negative, while the smaller histiocytoid cells were CD163 positive.{19542874} The CD163-positive cells are thought to be recruited macrophages rather than the neoplastic population.

### Haemophagocytosis in marrow
Haemophagocytes in bone marrow samples from patients with haemophagocytic syndromes stained for CD163 in every case, but rarely for CD206 or CD64.{24470386} CD163 shows haemophagocytes and increased macrophages in trephine sections more clearly than haematoxylin and eosin. Haemophagocytic lymphohistiocytosis is a clinical and laboratory diagnosis, and the marrow finding is neither sensitive nor specific for it.

### Tumour-associated macrophages
CD163 is often counted as a marker of alternatively activated (M2-like) tumour-associated macrophages. In two cohorts of advanced classic Hodgkin lymphoma (266 and 103 patients), CD163 counts did not correlate with failure-free or disease-specific survival, and CD68 was associated with disease-specific survival in only one cohort.{22315492} Macrophage counts are not part of routine reporting.

## Negative or weak staining
| Diagnosis | CD163 | Other markers |
|---|---|---|
| **Haematolymphoid** | | |
| Lymphomas | Negative in tumour cells{15832085} | CD20, CD3, CD30 |
| Follicular dendritic cell sarcoma | Negative (0 of 4){15832085} | CD21, CD35, CXCL13 |
| Acute monocytic leukaemia, myeloid sarcoma | Often negative{15491976}{15832085} | Lysozyme, CD14, CD68, MPO |
| **Skin and soft tissue** | | |
| Spindle cell squamous cell carcinoma | Negative (0 of 5){19040468} | Keratins, p63, p40 |
| Dermatofibrosarcoma protuberans | Negative (0 of 10){19040468} | CD34 |
| Spindle cell and desmoplastic melanoma | Positive in 2 of 7{19040468} | S100, SOX10 |
| Tenosynovial giant cell tumour, large mononuclear cells | Negative{19542874} | Clusterin, desmin (subset) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive macrophages are present in carcinomas, melanomas, sarcomas and lymphomas and are strongly CD163 positive. Only staining of cells with the atypical nuclei of the tumour counts, and a double stain or comparison with a serial section helps in mixed infiltrates.
- Langerhans cell histiocytosis lesions can contain many CD163-positive cells,{15832085} and the lesional cells must be judged with CD1a and langerin. A CD163-positive lesion is not necessarily macrophage derived in the neoplastic sense: fibrous histiocytomas, tenosynovial giant cell tumours and littoral cell angioma are positive.{15832085}
- A negative result does not exclude acute monocytic leukaemia or monocytic myeloid sarcoma, because sensitivity for immature monocytic cells is low.{15491976}{33582751}
- Decalcification lowers staining in trephines. Use the clot section or aspirate flow cytometry when trephine staining is weak.{21293259}
- Splenic white pulp and germinal centre macrophages are physiologically negative.{15491976}

## Synonyms
[[x-names]]
`,
  sources: {
    "11196644": article({
      pmid: "11196644",
      title: "Identification of the haemoglobin scavenger receptor",
      journal: "Nature",
      year: 2001,
      doi: "10.1038/35051594",
    }),
    "15491976": article({
      pmid: "15491976",
      title: "CD163: a specific marker of macrophages in paraffin-embedded tissue samples",
      journal: "Am J Clin Pathol",
      year: 2004,
      doi: "10.1309/QHD6-YFN8-1KQX-UUH6",
    }),
    "15832085": article({
      pmid: "15832085",
      title:
        "Expression of CD163 (hemoglobin scavenger receptor) in normal tissues, lymphomas, carcinomas, and sarcomas is largely restricted to the monocyte/macrophage lineage",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000157940.80538.ec",
    }),
    "33582751": article({
      pmid: "33582751",
      title: "Ionized Calcium Binding Adaptor Molecule 1 (IBA1)",
      journal: "Am J Clin Pathol",
      year: 2021,
      doi: "10.1093/ajcp/aqaa209",
    }),
    "21293259": article({
      pmid: "21293259",
      title: "Comparative analysis of detecting monocytic cells and their aberrancy",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2011,
      doi: "10.1097/PAI.0b013e3182052805",
    }),
    "33177341": article({
      pmid: "33177341",
      title: "Rosai-Dorfman Disease Displays a Unique Monocyte-Macrophage Phenotype Characterized by Expression of OCT2",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001617",
    }),
    "19040468": article({
      pmid: "19040468",
      title: "Diagnostic value of CD163 in cutaneous spindle cell lesions",
      journal: "J Cutan Pathol",
      year: 2009,
      doi: "10.1111/j.1600-0560.2008.01179.x",
    }),
    "19542874": article({
      pmid: "19542874",
      title:
        "Clusterin is expressed in normal synoviocytes and in tenosynovial giant cell tumors of localized and diffuse types: diagnostic and histogenetic implications",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181a6d86f",
    }),
    "24470386": article({
      pmid: "24470386",
      title: "Brief report: alternative activation of laser-captured murine hemophagocytes",
      journal: "Arthritis Rheumatol",
      year: 2014,
      doi: "10.1002/art.38379",
    }),
    "22315492": article({
      pmid: "22315492",
      title: "Immunohistochemical markers for tumor associated macrophages and survival in advanced classical Hodgkin's lymphoma",
      journal: "Haematologica",
      year: 2012,
      doi: "10.3324/haematol.2011.055459",
    }),
  },
};
