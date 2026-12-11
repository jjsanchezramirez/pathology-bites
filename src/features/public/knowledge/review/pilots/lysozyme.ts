import type { Pilot } from "./types";
import { article } from "./sources";

/** Lysozyme (/m/lysozyme): a drafted marker review, not yet reviewed. */
export const LYSOZYME: Pilot = {
  slug: "lysozyme",
  gene: "LYZ",
  markdown: `## Overview
Lysozyme (muramidase) is a small antibacterial enzyme encoded by *LYZ* on 12q15. It hydrolyses the peptidoglycan of bacterial cell walls and is stored in the granules of neutrophils and secreted by monocytes, macrophages and several exocrine epithelia. Antibodies give a granular cytoplasmic stain. In haematopathology lysozyme is a sensitive but non-specific marker of myeloid and monocytic cells, used on tissue sections with MPO, CD68, CD163, CD4, CD43 and CD117 to identify myeloid sarcoma, monocytic leukaemia and histiocytic neoplasms. Serum and urine lysozyme are laboratory markers of monocytic proliferation.

## Normal tissue
In a survey of normal and diseased tissues, lysozyme was found in myeloid cells including eosinophils, histiocytes, Paneth cells, serous acinar cells of the salivary glands, lactating breast and renal tubular cells.{1092717} Maturing granulocytes, monocytes, tissue macrophages and Kupffer cells are positive. Proximal tubular staining reflects reabsorption of filtered lysozyme. Lymphocytes, plasma cells, megakaryocytes and erythroid cells are negative.

> Neutrophils and macrophages are present in almost every sample and serve as the internal positive control. In bowel, Paneth cells at the crypt base are a second control.

## Diagnostic use
### Myeloid sarcoma
Myeloid sarcoma has the same name in WHO 5th edition and ICC 2022. Lysozyme is one of the most sensitive markers of the lesion.
- In 26 extramedullary myeloid tumours, lysozyme and CD43 stained a large proportion of cells in most tumours, both well differentiated and blastic, whereas MPO, chloroacetate esterase and CD15 stained fewer cells in the blastic tumours. Every case that presented without a known myeloid disorder had first been misdiagnosed, usually as lymphoma.{10231412}
- In a series of 73 cases stained with a panel, lysozyme was positive in 63 of 66 (95.5%), MPO in 70 of 73 (95.9%) and CD68 (KP1) in 60 of 63 (95.2%).{17134569}
- Monoblastic sarcoma can lack MPO, CD34 and CD117. Five paediatric testicular cases with monoblastic morphology were negative for all three and positive for lysozyme, CD68, CD163, CD33, CD43 and dim CD4; 4 of 5 had a *KMT2A* rearrangement.{31241561} Lysozyme with two or more of CD68, CD163, CD14 and CD4 supports monocytic differentiation in an MPO-negative tumour (see MPO).

### Acute myeloid leukaemia with monocytic differentiation
WHO 5th edition retains acute myelomonocytic leukaemia and acute monocytic leukaemia among AML defined by differentiation, for cases without a defining genetic abnormality; in ICC 2022 such cases fall under AML, NOS (not checked). Monoblasts and promonocytes are lysozyme positive and MPO negative or weak, so lysozyme on a trephine shows the monocytic component that MPO misses. In mixed-phenotype acute leukaemia, lysozyme is one of the monocytic markers that can establish myeloid lineage when MPO is negative; see MPO for the criteria. Lysozyme does not separate monoblasts from mature monocytes or from macrophages, and blasts are counted on the aspirate and by flow cytometry.

### Histiocytic sarcoma
Histiocytic sarcoma has the same name in WHO 5th edition and ICC 2022, and WHO requires two or more histiocytic markers. In the International Lymphoma Study Group series of 61 histiocytic and dendritic cell tumours, lysozyme was positive in 94% of 18 histiocytic sarcomas, but also in 42% of Langerhans cell tumours, 25% of interdigitating dendritic cell sarcomas and 8% of follicular dendritic cell sarcomas.{12121233} In 14 extranodal histiocytic sarcomas, lysozyme was positive in 12 (86%), CD68 in all and CD4 in 13; MPO, CD21, CD35, keratins and HMB-45 were negative.{15316312} Lysozyme therefore supports histiocytic differentiation but must be combined with CD163, CD68 and lineage exclusion. A tumour of monocytic cells in a patient with AML is myeloid sarcoma, not histiocytic sarcoma.

### Paneth cell metaplasia and Paneth-like change
Paneth cells are lysozyme positive, and the stain confirms Paneth cell metaplasia in the left colon, stomach and oesophagus. By in situ hybridisation, lysozyme mRNA localised to Paneth cell metaplasia in 11 of 20 cases of ulcerative colitis.{1634071} Paneth cell metaplasia in the distal colon is a sign of chronic mucosal injury. Not every cell with eosinophilic granules is a Paneth cell: Paneth cell-like change in the epididymis was lysozyme positive but negative for group II phospholipase A2, a Paneth cell marker, in all 6 cases studied.{11469501}

### Serum and urine lysozyme
Serum and urine lysozyme were markedly raised in 10 consecutive patients with monocytic or myelomonocytic leukaemia, with urinary loss of up to 2.6 g per day.{5224561} Excess filtered lysozyme can injure proximal tubules. In 37 kidney biopsies with lysozyme-associated nephropathy, 28 patients had a haematological disorder, most often chronic myelomonocytic leukaemia (15), AML (5) or a myelodysplastic neoplasm (5). Serum lysozyme was raised in all tested, and the biopsies showed hypereosinophilic droplets in proximal tubular cells that stained for lysozyme. Five patients had other causes, including metastatic neuroendocrine carcinoma, sarcoidosis and leprosy.{37547521}

### Granulomatous disease
Epithelioid histiocytes in tuberculosis and Crohn disease stain strongly.{1092717} Crohn disease showed lysozyme mRNA in granulomas and macrophage aggregates, patterns not seen in ulcerative colitis.{1634071} Serum lysozyme is raised in active sarcoidosis and is used with angiotensin-converting enzyme as a non-specific marker of granuloma burden.

## Negative or weak staining
| Diagnosis | Lysozyme | Other markers |
|---|---|---|
| **Haematolymphoid** | | |
| Lymphomas, B and T cell | Negative in tumour cells | CD20, CD3, PAX5 |
| Blastic myeloid sarcoma, subset | Fewer cells than in differentiated tumours in some cases{10231412} | MPO, CD34, CD117, CD43 |
| Follicular dendritic cell sarcoma | Positive in 8% of 13{12121233} | CD21, CD35, CXCL13 |
| Blastic plasmacytoid dendritic cell neoplasm | Usually negative | CD123, TCF4, CD4, CD56 |
| **Epithelial mimics** | | |
| Paneth cell-like change, epididymis | Positive{11469501} | Group II phospholipase A2 negative{11469501} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Neutrophils and macrophages are lysozyme positive in nearly every biopsy. In inflamed mucosa, neutrophils rich in stored lysozyme obscured staining of other cell types.{1634071} Score only cells with blast or tumour morphology, and use CD34, CD117 and CD163 on serial sections.
- Lysozyme is not specific. It stains Langerhans cell and dendritic cell tumours,{12121233} Paneth cells and Paneth-like epithelium,{11469501} serous glands and some carcinomas. It cannot distinguish myeloid sarcoma from histiocytic sarcoma; clinical context, MPO, CD34, CD117 and marrow findings do.
- Reabsorbed lysozyme in proximal tubules is normal and becomes conspicuous in lysozyme-associated nephropathy.{37547521} Hypereosinophilic tubular droplets in a patient with a myeloid neoplasm should prompt a lysozyme stain.
- A negative MPO stain does not exclude myeloid sarcoma. Monoblastic tumours are often MPO negative and lysozyme positive and can be mistaken for diffuse large B-cell lymphoma or histiocytic sarcoma.{31241561}{10231412}

## Synonyms
[[x-names]]
`,
  sources: {
    "1092717": article({
      pmid: "1092717",
      title: "The distribution of muramidase (lysozyme) in human tissues",
      journal: "J Clin Pathol",
      year: 1975,
      doi: "10.1136/jcp.28.2.124",
    }),
    "10231412": article({
      pmid: "10231412",
      title: "Extra-medullary myeloid tumour (granulocytic sarcoma) is often misdiagnosed: a study of 26 cases",
      journal: "Histopathology",
      year: 1999,
      doi: "10.1046/j.1365-2559.1999.00651.x",
    }),
    "17134569": article({
      pmid: "17134569",
      title: "Clinicopathologic and immunophenotypic analysis of myeloid sarcoma",
      journal: "Zhonghua Bing Li Xue Za Zhi",
      year: 2006,
      doi: null,
    }),
    "31241561": article({
      pmid: "31241561",
      title: "Myeloid Sarcoma of the Testis in Children: Clinicopathologic and Immunohistochemical Characteristics With KMT2A (MLL) Gene Rearrangement Correlation",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2020,
      doi: "10.1097/PAI.0000000000000783",
    }),
    "12121233": article({
      pmid: "12121233",
      title:
        "Tumours of histiocytes and accessory dendritic cells: an immunohistochemical approach to classification from the International Lymphoma Study Group based on 61 cases",
      journal: "Histopathology",
      year: 2002,
      doi: "10.1046/j.1365-2559.2002.01418.x",
    }),
    "15316312": article({
      pmid: "15316312",
      title: "Extranodal histiocytic sarcoma: clinicopathologic analysis of 14 cases of a rare epithelioid malignancy",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000131541.95394.23",
    }),
    "1634071": article({
      pmid: "1634071",
      title: "Lysozyme gene expression in inflammatory bowel disease",
      journal: "Gastroenterology",
      year: 1992,
      doi: "10.1016/0016-5085(92)90843-n",
    }),
    "11469501": article({
      pmid: "11469501",
      title: "Absence of group II phospholipase A2, a Paneth cell marker, from the epididymis",
      journal: "APMIS",
      year: 2001,
      doi: "10.1034/j.1600-0463.2001.d01-123.x",
    }),
    "5224561": article({
      pmid: "5224561",
      title: "Serum and urinary lysozyme (muramidase) in monocytic and monomyelocytic leukemia",
      journal: "J Exp Med",
      year: 1966,
      doi: "10.1084/jem.124.5.921",
    }),
    "37547521": article({
      pmid: "37547521",
      title: "Clinicopathologic Spectrum of Lysozyme-Associated Nephropathy",
      journal: "Kidney Int Rep",
      year: 2023,
      doi: "10.1016/j.ekir.2023.05.007",
    }),
  },
};
