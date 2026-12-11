import type { Pilot } from "./types";
import { article } from "./sources";

/** CD34 (/m/protein-cd34): a drafted marker review, not yet reviewed. */
export const CD34: Pilot = {
  slug: "protein-cd34",
  gene: "CD34",
  markdown: `## Overview
CD34 is a heavily glycosylated transmembrane sialomucin encoded by *CD34* on 1q32. It was first defined on haematopoietic stem and progenitor cells and is also carried by vascular endothelium and by a widespread population of fibroblastic and dendritic stromal cells. Staining is membranous. In haematopathology CD34 marks immature haematopoietic cells and is used to estimate and localise blasts in the bone marrow. In soft tissue and skin it marks endothelial cells and a group of fibroblastic tumours, and is read with ERG, CD31, STAT6, CD117, DOG1 and factor XIIIa. CD34 is a marker of immaturity or stromal lineage, not of any single tumour type.

## Normal tissue
- Haematopoietic stem and progenitor cells make up a small fraction of normal marrow cells. They lie singly in the interstitium, and CD34 is lost as cells mature.
- Endothelium of arteries, veins and capillaries stains strongly. Lymphatic endothelium stains inconsistently, and CD34 also labelled fibroblasts and aortic smooth muscle cells in a study of normal tissues and tumours.{7512718} Splenic sinusoids and littoral cells are negative (see CD31).
- Fibroblastic and dendritic stromal cells are positive in the dermis, around adnexa and vessels, in the endoneurium, in the breast stroma and in the interstitium of many organs. Adipose tissue contains a network of CD34-positive spindle cells between the fat cells.{9042286}
- In the human gut wall, CD34 labelled fibroblasts that lay next to the KIT-positive interstitial cells of Cajal but were distinct from them; the interstitial cells of Cajal themselves were CD34 negative.{9952111}

> Blood vessels are the internal positive control on almost every section. In the marrow they are positive but must not be counted as blasts.

## Diagnostic use
### Blast enumeration in the bone marrow
- The blast percentage for diagnosis and classification comes from a differential count of the aspirate smear. The CD34-positive fraction by flow cytometry is not a substitute, because haemodilution and CD34-negative blasts distort it.
- CD34 immunohistochemistry on the trephine is used when the aspirate is poor, diluted or dry, and especially in marrow fibrosis. The WHO 5th edition uses it to support increased blasts in myelodysplastic neoplasm with increased blasts (MDS-IB), including the fibrotic subtype. The corresponding ICC 2022 categories are MDS with excess blasts and MDS/AML.
- Clusters of CD34-positive cells carry prognostic weight. In 301 patients with primary myelodysplastic syndrome, clusters were found in 23% and were associated with excess-blast categories and poor-risk cytogenetics. They were an independent risk factor for progression to acute leukaemia.{19103730}
- Immunohistochemistry can undercount. In a study of 50 marrows with myelodysplastic or acute myeloid neoplasms, CD34 immunostaining gave lower blast counts than the other counting methods in 38% of cases, mainly because the blasts were CD34 negative by flow cytometry. CD34 was more reliable than CD117, and the two together were the most reliable; erythroid precursors were negative for both.{17525626}

### CD34-negative myeloid blasts
- In AML with *NPM1* mutation (WHO 5th edition; AML with mutated *NPM1* in the ICC 2022), absence of CD34 is characteristic. In the series that described cytoplasmic NPM1 in 591 primary AMLs, cases with a normal karyotype and cytoplasmic NPM1 lacked CD34 and CD133, while those with nuclear NPM1 did not.{15659725} Most cases are CD34 negative, although a minor CD34-positive population can often be found by flow cytometry.
- Acute promyelocytic leukaemia with *PML*::*RARA* fusion (WHO 5th edition; APL with t(15;17)(q24.1;q21.2)/*PML*::*RARA* in the ICC 2022) is typically CD34 and HLA-DR negative in its hypergranular form. The microgranular variant more often expresses CD34.
- Monoblasts and promonocytes are often CD34 negative.
- A CD34-negative marrow infiltrate of immature cells therefore does not exclude AML. CD117, MPO and lysozyme (see each) assign the lineage, and cytoplasmic NPM1 staining is a surrogate for *NPM1* mutation. Myeloid sarcoma is also often CD34 negative (see MPO).

### B- and T-lymphoblastic leukaemia/lymphoma
Most B-lymphoblastic leukaemias/lymphomas (B-ALL in the ICC 2022) express CD34, and T-lymphoblastic leukaemias/lymphomas express it less often. Early T-precursor lymphoblastic leukaemia/lymphoma expresses stem cell markers such as CD34 and CD117. CD34 is used with TdT, CD99 and CD1a to show immaturity when TdT is weak or negative (see TdT). In the marrow, early haematogones are CD34 positive and are recognised by their scattered distribution and orderly maturation with CD10, CD20 and TdT.

### Vascular tumours
In a comparison of endothelial markers, CD34 stained 25 of 27 angiosarcomas and CD31 stained 21 of 27; Kaposi sarcoma was positive for both. CD34 is less specific than CD31, because it also labelled solitary fibrous tumour (then called haemangiopericytoma), meningioma, most epithelioid sarcomas and dermatofibrosarcoma protuberans.{7512718} CD34 is used with ERG and CD31 (see each) and HHV8 for Kaposi sarcoma.

### Dermatofibrosarcoma protuberans
Strong CD34 staining was present in all 19 dermatofibrosarcomas protuberans and absent from all 45 fibrous histiocytomas in the paper that introduced the antibody for this distinction.{7681857} Later series found focal CD34 in some dermatofibromas and entrapped factor XIIIa-positive cells in DFSP, so the two markers are read together (see factor XIIIa). *COL1A1*::*PDGFB* testing resolves difficult cases. Fibrosarcomatous areas of DFSP can lose CD34.

### Solitary fibrous tumour
CD34 is the classical, though nonspecific, immunohistochemical finding in solitary fibrous tumour. Nuclear STAT6 was positive in 59 of 60 tumours and absent in nearly all mimics, and has replaced CD34 as the confirmatory marker.{24030747} Malignant and dedifferentiated tumours can lose CD34.

### Gastrointestinal stromal tumour
In 1,765 gastric GISTs, KIT was detected in 91% and CD34 in 82%.{15613856} CD34 is less sensitive than CD117 and DOG1 and varies with site (see CD117 and DOG1).

### Lipomatous tumours
The spindle cells of all 18 spindle cell lipomas in one series stained strongly for CD34, as did the atypical stellate and floret-like cells of atypical lipomas.{9042286} Loss of nuclear RB1 protein supports spindle cell/pleomorphic lipoma, mammary-type myofibroblastoma and cellular angiofibroma, which form a related CD34-positive group.

### Epithelioid sarcoma
In a series of 112 classical and variant epithelioid sarcomas, CD34 was positive in 52%.{10452506} With keratin positivity and loss of SMARCB1 (INI1), it helps separate epithelioid sarcoma from carcinoma (see INI1). CD34 does not separate it from epithelioid vascular tumours; CD31 does.

### Stroma of breast lesions
CD34-positive stromal fibroblasts were present in normal breast and in all benign lesions studied (ductal hyperplasia, sclerosing adenosis, fibroadenoma, phyllodes tumour), whereas the stroma of invasive carcinoma lacked them and contained SMA-positive myofibroblasts.{11889601} Loss of stromal CD34 can support invasion in a sclerosing lesion, but myoepithelial markers (see p63 and calponin) are the standard test. Pseudoangiomatous stromal hyperplasia is CD34 positive and CD31 negative.

## Negative or weak staining
| Diagnosis | CD34 | Other markers |
|---|---|---|
| **Haematolymphoid** | | |
| AML with *NPM1* mutation | Usually negative{15659725} | CD117, MPO, cytoplasmic NPM1 |
| Acute promyelocytic leukaemia, hypergranular | Negative | MPO (strong), CD117; HLA-DR negative |
| Acute monocytic leukaemia | Often negative | Lysozyme, CD163, CD14 (flow) |
| Erythroid precursors | Negative{17525626} | E-cadherin, CD71 |
| **Soft tissue and skin** | | |
| Fibrous histiocytoma (dermatofibroma) | Negative in 45 of 45{7681857}; focal in later series | Factor XIIIa |
| GIST, stomach | Negative in 18%{15613856} | CD117, DOG1 |
| Epithelioid sarcoma | Negative in about half{10452506} | Keratin, loss of INI1 |
| **Breast** | | |
| Stroma of invasive carcinoma | Fibroblasts lost{11889601} | SMA-positive myofibroblasts |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Endothelium confounds blast counts. Marrow capillaries and sinusoids are strongly positive, and angiogenesis is increased in many myeloid neoplasms; count only round mononuclear cells with blast morphology.
- Megakaryocytes can express CD34 aberrantly in myelodysplastic and some myeloproliferative neoplasms, and micromegakaryocytes can then resemble blasts. CD61 or CD42b on a serial section identifies them.
- CD34-positive haematogones in a regenerating or paediatric marrow can raise the apparent count. Their scattered pattern and mixed CD20 and TdT staining differ from blast clusters.
- A CD34 immunostain that shows fewer blasts than the aspirate suggests CD34-negative blasts, as in AML with *NPM1* mutation, APL or monocytic leukaemia; add CD117, MPO and lysozyme.{17525626}{15659725}
- Positive staining in a spindle cell tumour has a broad differential, including DFSP, solitary fibrous tumour, GIST, spindle cell lipoma, neurofibroma (a subset of cells), perineurioma and Kaposi sarcoma. Use the specific markers for each.
- Positive endothelium in a lesion does not mean the tumour cells are positive. Judge the lesional cells against the vessels.

## Synonyms
[[x-names]]
`,
  sources: {
    "7512718": article({
      pmid: "7512718",
      title:
        "Endothelial cell markers CD31, CD34, and BNH9 antibody to H- and Y-antigens: evaluation of their specificity and sensitivity in the diagnosis of vascular tumors and comparison with von Willebrand factor",
      journal: "Mod Pathol",
      year: 1994,
      doi: null,
    }),
    "9042286": article({
      pmid: "9042286",
      title: "Immunoreactivity for the human hematopoietic progenitor cell antigen (CD34) in lipomatous tumors",
      journal: "Am J Surg Pathol",
      year: 1997,
      doi: "10.1097/00000478-199702000-00009",
    }),
    "9952111": article({
      pmid: "9952111",
      title: "CD34+ cells in human intestine are fibroblasts adjacent to, but distinct from, interstitial cells of Cajal",
      journal: "Lab Invest",
      year: 1999,
      doi: null,
    }),
    "19103730": article({
      pmid: "19103730",
      title: "Clinical relevance of bone marrow fibrosis and CD34-positive cell clusters in primary myelodysplastic syndromes",
      journal: "J Clin Oncol",
      year: 2009,
      doi: "10.1200/JCO.2008.18.2246",
    }),
    "17525626": article({
      pmid: "17525626",
      title: "Analysis of immunohistochemical markers in bone marrow sections to evaluate for myelodysplastic syndromes and acute myeloid leukemias",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2007,
      doi: "10.1097/PAI.0b013e318030dec7",
    }),
    "15659725": article({
      pmid: "15659725",
      title: "Cytoplasmic nucleophosmin in acute myelogenous leukemia with a normal karyotype",
      journal: "N Engl J Med",
      year: 2005,
      doi: "10.1056/NEJMoa041974",
    }),
    "7681857": article({
      pmid: "7681857",
      title:
        "Expression of the human progenitor cell antigen CD34 (HPCA-1) distinguishes dermatofibrosarcoma protuberans from fibrous histiocytoma in formalin-fixed, paraffin-embedded tissue",
      journal: "J Am Acad Dermatol",
      year: 1993,
      doi: "10.1016/0190-9622(93)70083-6",
    }),
    "24030747": article({
      pmid: "24030747",
      title: "Nuclear expression of STAT6 distinguishes solitary fibrous tumor from histologic mimics",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.164",
    }),
    "15613856": article({
      pmid: "15613856",
      title:
        "Gastrointestinal stromal tumors of the stomach: a clinicopathologic, immunohistochemical, and molecular genetic study of 1765 cases with long-term follow-up",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000146010.92933.de",
    }),
    "10452506": article({
      pmid: "10452506",
      title: "Epithelioid sarcoma: an immunohistochemical analysis of 112 classical and variant cases and a discussion of the differential diagnosis",
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90247-2",
    }),
    "11889601": article({
      pmid: "11889601",
      title: "CD34+ fibrocytes in invasive ductal carcinoma, ductal carcinoma in situ, and benign breast lesions",
      journal: "Virchows Arch",
      year: 2002,
      doi: "10.1007/s004280100530",
    }),
  },
};
