import type { Pilot } from "./types";
import { article } from "./sources";

/** Cathepsin K (/m/cathepsin-k): a drafted marker review, not yet reviewed. */
export const CATHEPSINK: Pilot = {
  slug: "cathepsin-k",
  gene: "CTSK",
  markdown: `## Overview
Cathepsin K is a lysosomal papain-like cysteine protease encoded by *CTSK* on 1q21. It is the main collagenase of osteoclasts and degrades type I collagen during bone resorption. In osteoclasts its expression is driven by MITF, and the related transcription factors TFE3 and TFEB activate it in tumours where they are overexpressed.{19396149} Staining is granular and cytoplasmic. The antibody is used in renal and soft tissue panels with TFE3, TFEB, HMB-45 and Melan-A to identify MiT family translocation renal cell carcinomas, PEComas and alveolar soft part sarcoma.

## Normal tissue
Strong cytoplasmic staining of osteoclasts. Osteoclast-like giant cells, some histiocytes and multinucleated giant cells in granulomas can also stain. Renal tubular epithelium, urothelium, hepatocytes and most other epithelia are negative, as are osteoblasts and lymphocytes.

> Osteoclasts are the positive control. Kidney samples rarely contain them, so an external control is needed; a negative renal tumour should be read against it.

## Diagnostic use
### MiT family translocation renal cell carcinomas
- Cathepsin K was positive in all 7 *TFEB*-rearranged (t(6;11)) and in 6 of 10 *TFE3*-rearranged renal cell carcinomas. None of 210 clear cell, 40 papillary and 25 chromophobe renal cell carcinomas or 30 oncocytomas stained.{19396149}
- Expression in *TFE3*-rearranged tumours depends on the fusion partner. It was found in 12 of 14 carcinomas with *PRCC::TFE3* and in none of 8 with *ASPSCR1::TFE3*.{21602817} Carcinomas with *SFPQ*, *NONO*, *DVL2* and *ASPSCR1* fusions are almost always cathepsin K negative and PAX8 positive, and *PRCC::TFE3* is the only subtype that is consistently positive.{26975036}
- Melanocytic markers are often co-expressed, more so in *TFEB*-rearranged tumours (see HMB-45 and Melan-A). The diagnosis is confirmed by TFE3 or TFEB immunohistochemistry and break-apart FISH.

### PEComa
- In 84 renal PEComas, including classic, fat-rich, leiomyoma-like, epithelioid and microscopic angiomyolipomas and lymphangioleiomyomatosis of the renal sinus, cathepsin K was strongly expressed in every case and was more consistent than the other markers tested, which makes it useful in needle biopsies.{21874011}
- All 32 uterine PEComas expressed cathepsin K, HMB-45 and at least one muscle marker, while Melan-A was positive in 77%.{30001237}
- Of 24 tumours first diagnosed as renal leiomyoma, 13 were reclassified as angiomyolipoma on review. The 9 true leiomyomas were desmin positive and negative for both cathepsin K and HMB-45.{25517956}
- *TFE3*-rearranged PEComas are cathepsin K positive and PAX8 negative, unlike most *TFE3*-rearranged renal carcinomas with the same fusion partners.{26975036}

### Alveolar soft part sarcoma
All 18 alveolar soft part sarcomas tested expressed cathepsin K, whereas renal carcinomas with the same *ASPSCR1::TFE3* fusion were negative. Strong staining favours alveolar soft part sarcoma in an unusual site such as bone.{21602817} Nuclear TFE3 is positive in both.

### Giant cell tumour of bone and other giant cell lesions
In giant cell tumour of bone, cathepsin K, the associated proton pump and MMP-9 were confined to the osteoclast-like giant cells, while the mononuclear cells expressed cathepsin L.{15277232} The giant cells of tenosynovial giant cell tumour, giant cell granulomas and other osteoclast-rich lesions also stain. Cathepsin K highlights the reactive giant cell population and is not specific for any of these entities; H3.3 G34W identifies the neoplastic cells of giant cell tumour of bone.

### Eosinophilic solid and cystic renal cell carcinoma and other oncocytic renal tumours
- In 4 eosinophilic solid and cystic renal cell carcinomas, all tumours were CK20 positive and CK7 negative, and 3 showed at least focal cathepsin K. All carried *TSC1* alterations.{33990704}
- In 14 high-grade oncocytic renal tumours, now included with eosinophilic vacuolated tumour, cathepsin K was positive in 13, with no *TFE3* or *TFEB* rearrangement.{30232607}
- These tumours belong to the *TSC*/mTOR group. Cathepsin K in an oncocytic renal tumour therefore does not establish a MiT family carcinoma without TFE3 or TFEB testing.

### Other tumours
In a survey of tissue microarrays, only 2.7% of 1,140 carcinomas from various sites stained, but 54.6% of 414 mesenchymal lesions did, including granular cell tumour, melanoma and histiocytic lesions. Paraganglioma was negative.{23355199}

## Negative or weak staining
| Diagnosis | Cathepsin K | Other markers |
|---|---|---|
| **Renal tumours** | | |
| Clear cell renal cell carcinoma | Negative in 210 of 210{19396149} | CA9, PAX8 |
| Papillary renal cell carcinoma | Negative in 40 of 40{19396149} | AMACR, CK7 |
| Chromophobe carcinoma and oncocytoma | Negative in 25 and 30 cases{19396149} | CD117, CK7 |
| *ASPSCR1::TFE3* renal cell carcinoma | Negative in 8 of 8{21602817} | TFE3, PAX8 |
| *SFPQ*, *NONO* or *DVL2*::*TFE3* renal cell carcinoma | Almost always negative{26975036} | TFE3, PAX8 |
| Renal leiomyoma | Negative in 9 of 9{25517956} | Desmin, ER, PR |
| **Other** | | |
| Carcinomas from other sites | 2.7% of 1,140{23355199} | Site-specific markers |
| Paraganglioma | Negative{23355199} | Chromogranin, GATA3, S100 (sustentacular cells) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A negative result does not exclude a MiT family carcinoma. Only 6 of 10 *TFE3*-rearranged carcinomas stained in one series,{19396149} and carcinomas with *ASPSCR1*, *SFPQ*, *NONO* or *DVL2* fusions are usually negative.{21602817}{26975036} Use TFE3 immunohistochemistry and FISH.
- Cathepsin K is common in mesenchymal tumours, melanoma and histiocytic lesions,{23355199} so a positive result outside the kidney supports PEComa or alveolar soft part sarcoma only with the right morphology and other markers.
- Histiocytes and osteoclast-like giant cells stain. Do not count them as tumour cells, especially in small renal biopsies with inflammation or haemorrhage.
- Oncocytic renal tumours of the *TSC*/mTOR group can be cathepsin K positive without *TFE3* or *TFEB* rearrangement.{33990704}{30232607}
- Leiomyoma-like angiomyolipoma is easily mistaken for renal leiomyoma. Stain a desmin-positive renal spindle cell tumour for cathepsin K and HMB-45 before diagnosing leiomyoma.{25517956}

## Synonyms
[[x-names]]
`,
  sources: {
    "19396149": article({
      pmid: "19396149",
      title: "Cathepsin-K immunoreactivity distinguishes MiTF/TFE family renal translocation carcinomas from other renal carcinomas",
      journal: "Mod Pathol",
      year: 2009,
      doi: "10.1038/modpathol.2009.58",
    }),
    "21602817": article({
      pmid: "21602817",
      title: "Differential expression of cathepsin K in neoplasms harboring TFE3 gene fusions",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2011.93",
    }),
    "26975036": article({
      pmid: "26975036",
      title: "TFE3-Fusion Variant Analysis Defines Specific Clinicopathologic Associations Among Xp11 Translocation Cancers",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000631",
    }),
    "21874011": article({
      pmid: "21874011",
      title: "Cathepsin K expression in the spectrum of perivascular epithelioid cell (PEC) lesions of the kidney",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2011.136",
    }),
    "30001237": article({
      pmid: "30001237",
      title: "Uterine PEComas: A Morphologic, Immunohistochemical, and Molecular Analysis of 32 Tumors",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000001119",
    }),
    "25517956": article({
      pmid: "25517956",
      title: "Renal leiomyoma: a contemporary multi-institution study of an infrequent and frequently misclassified neoplasm",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000354",
    }),
    "15277232": article({
      pmid: "15277232",
      title: "Cathepsin K is the principal protease in giant cell tumor of bone",
      journal: "Am J Pathol",
      year: 2004,
      doi: "10.1016/S0002-9440(10)63323-8",
    }),
    "33990704": article({
      pmid: "33990704",
      title: "TSC loss is a clonal event in eosinophilic solid and cystic renal cell carcinoma: a multiregional tumor sampling study",
      journal: "Mod Pathol",
      year: 2022,
      doi: "10.1038/s41379-021-00816-8",
    }),
    "30232607": article({
      pmid: "30232607",
      title: '"High-grade oncocytic renal tumor": morphologic, immunohistochemical, and molecular genetic study of 14 cases',
      journal: "Virchows Arch",
      year: 2018,
      doi: "10.1007/s00428-018-2456-4",
    }),
    "23355199": article({
      pmid: "23355199",
      title: "A broad survey of cathepsin K immunoreactivity in human neoplasms",
      journal: "Am J Clin Pathol",
      year: 2013,
      doi: "10.1309/AJCPDTRTO2Z4UEXD",
    }),
  },
};
