import type { Pilot } from "./types";
import { article } from "./sources";

/** Uroplakin (/m/uroplakin): a drafted marker review, not yet reviewed. */
export const UROPLAKIN: Pilot = {
  slug: "uroplakin",
  gene: "UPK3A",
  markdown: `## Overview
Uroplakins are transmembrane glycoproteins that assemble into the rigid plaques of the asymmetric unit membrane on the luminal surface of urothelial umbrella cells. The family has five members: uroplakin Ia and Ib (*UPK1A*, *UPK1B*), uroplakin II (*UPK2* on 11q23) and uroplakin IIIa and IIIb (*UPK3A* on 22q13, *UPK3B* on 7q11). Uroplakin Ia pairs with uroplakin II and uroplakin Ib with uroplakin IIIa before the pairs are built into plaques. Two antibodies are used in diagnosis: uroplakin II (most often clone BC21) and uroplakin III (clones AU1 and SP73, both directed at uroplakin IIIa). They mark terminal urothelial differentiation. Both are highly specific for urothelial lineage but only moderately sensitive, and uroplakin II detects more carcinomas than uroplakin III.{7485401}{24382161}

## Normal tissue
Membranous staining of the apical surface of umbrella cells in the renal pelvis, ureter, bladder and urethra. Intermediate and basal urothelial cells are negative or show only faint staining. Single uroplakin-positive cells occur in cystitis cystica, and the luminal cells of microcysts in ovarian Brenner tumours stain. Prostate, kidney, lung, breast and gastrointestinal epithelia are negative. Uroplakin II gives membranous and cytoplasmic staining, while uroplakin III gives a membranous, plaque-like pattern.{24382161}

> Umbrella cells of benign urothelium on the slide are the internal positive control. A denuded biopsy has no umbrella cells, so absent surface staining there says nothing about the run.

## Diagnostic use
### Uroplakin III
- In the first large series, uroplakin III stained 88% of non-invasive papillary urothelial carcinomas, 53% of invasive carcinomas and 66% of metastases. Staining was often focal and could be apical, microluminal or along the whole cell membrane. All 177 non-urothelial carcinomas were negative.{7485401}
- With monoclonal clone AU1, uroplakin III was positive in 60% of 35 primary and 53% of 32 metastatic urothelial carcinomas, a sensitivity of 0.57. None of 318 non-urothelial carcinomas stained (specificity 1.00), but all 5 benign Brenner tumours were positive.{10800401}

### Uroplakin II against uroplakin III
- In a head-to-head comparison, uroplakin II detected 63% of high-grade bladder neck carcinomas against 19% for uroplakin III, with specificity against prostatic adenocarcinoma of 95% and 100%. In the upper tract, sensitivity was 68% against 23%, with no renal carcinoma staining for either. In metastases it was 73% against 37%. None of 88 non-urothelial tumours on a multitumour array stained.{24382161}
- In an external quality assessment programme, only 45% of laboratories produced sufficient uroplakin staining, and no uroplakin III antibody passed. On a standardised array, uroplakin II (BC21) detected 69% of urothelial carcinomas, against 19% for uroplakin III AU1 and 29% for SP73. The uroplakin III antibodies were 100% specific, while uroplakin II stained 2 ovarian carcinomas and 1 cervical squamous cell carcinoma (specificity 97%).{35510771}

### Metastatic carcinoma of unknown primary
Uroplakin adds specificity to GATA3, which is more sensitive but is expressed by breast, skin adnexal, salivary and other tumours (see GATA3). In 103 invasive urothelial carcinomas, uroplakin II, GATA3, p40 and p63 had sensitivities of 77.7%, 83.5%, 85.4% and 80.6%. Uroplakin II, GATA3 and p40 together stained 94.2%. Uroplakin II and GATA3 were negative in pulmonary squamous cell carcinoma, and the three markers together did not stain lung adenocarcinoma, colonic adenocarcinoma or renal cell carcinoma.{25611245} A typical panel for a metastasis that may be urothelial is GATA3, uroplakin II, p40 or p63, CK7 and CK20, with lineage markers for the main alternatives (NKX3.1 for prostate, TTF-1 for lung, PAX8 for kidney and Müllerian tract). For p40 in lung squamous cell carcinoma, see p63 and p40.

### Subtypes of urothelial carcinoma
- The WHO 5th edition uses the term subtypes for histological variants of urothelial carcinoma. In 130 bladder carcinomas, uroplakin III stained 20% of conventional carcinomas with or without divergent differentiation, 33% of the micropapillary, plasmacytoid, nested, clear cell and microcystic subtypes, and none of the poorly differentiated group (lymphoepithelioma-like, small cell, sarcomatoid and giant cell carcinoma).{24780825}
- Uroplakin II was positive in 15 of 45 plasmacytoid urothelial carcinomas (33.3%). It was negative in all 40 lobular breast carcinomas and all 46 gastric signet ring cell carcinomas tested, so mammaglobin, ER and uroplakin II together help exclude metastatic lobular carcinoma when no conventional urothelial component is seen.{28786878} For E-cadherin loss and CD138 in plasmacytoid carcinoma, see E-cadherin and CD138.
- Pure squamous cell carcinoma of the bladder and urothelial carcinoma with extensive squamous differentiation are usually uroplakin negative.

### Ovarian Brenner tumours
Uroplakin III stained 82% of 17 benign Brenner tumours, supporting urothelial differentiation in these tumours. Only 6% of ovarian carcinomas with transitional cell morphology were positive, and 82% of these were WT1 positive, against none of the bladder carcinomas.{14576476} The WHO 5th edition no longer lists transitional cell carcinoma of the ovary as a separate type; most such tumours are high-grade serous carcinomas with a solid, pseudoendometrioid and transitional pattern.

### Mesothelium and mesothelioma
Uroplakin IIIb is a separate gene product that is expressed by mesothelial cells. With a uroplakin IIIb antibody (clone MSVA-736M), 37 of 47 epithelioid mesotheliomas (79%) and none of 140 non-small cell lung carcinomas were positive. Sarcomatoid mesotheliomas were negative, and a proportion of high-grade serous ovarian carcinomas stained.{37776956} Diagnostic uroplakin III antibodies recognise uroplakin IIIa. With a uroplakin antibody at a dilution that gave correct controls, 5 of 5 pleural mesotheliomas were negative; at higher concentrations all showed weak, nonspecific cytoplasmic staining without membrane staining.{18528285}

## Negative or weak staining
| Diagnosis | Uroplakin | Other markers |
|---|---|---|
| **Urothelial carcinoma** | | |
| Invasive carcinoma, conventional | Uroplakin III in 20% to 60%{24780825}{10800401}; uroplakin II in 63% to 78%{24382161}{25611245} | GATA3, p63, CK7, CK20 |
| Plasmacytoid subtype | Uroplakin II in 33%{28786878} | GATA3, p63 |
| Small cell, sarcomatoid, lymphoepithelioma-like, giant cell | Uroplakin III in 0%{24780825} | Keratins, p63, synaptophysin |
| **Other carcinomas** | | |
| Prostatic adenocarcinoma, bladder neck | Uroplakin II in about 5%, uroplakin III in 0%{24382161} | NKX3.1, PSA |
| Renal cell carcinoma | Negative{24382161} | PAX8 |
| Lung squamous cell carcinoma | Uroplakin II negative{25611245} | p40, CK5/6 |
| Lobular breast carcinoma, gastric signet ring cell carcinoma | Uroplakin II negative{28786878} | ER, mammaglobin, CDX2 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A negative uroplakin stain does not exclude urothelial carcinoma. Uroplakin III misses about half of invasive and metastatic carcinomas, and poorly differentiated subtypes are usually negative.{10800401}{24780825}
- Results depend on the clone and protocol. Many laboratories failed external quality assessment for uroplakin, and no uroplakin III antibody reached a sufficient result.{35510771}
- Specificity is high but not absolute. Uroplakin II has stained occasional ovarian carcinomas and cervical squamous cell carcinomas, and benign Brenner tumours are positive.{35510771}{14576476}
- Uroplakin IIIb and uroplakin III (IIIa) are different proteins. A uroplakin IIIb antibody stains mesothelioma and some serous carcinomas; a uroplakin III result from one should not be read as the other.{37776956}
- Excess antibody concentration produces diffuse cytoplasmic staining in non-urothelial tumours, including mesothelioma. Count only staining of the expected pattern with valid controls.{18528285}
- Uroplakins do not separate reactive atypia from urothelial carcinoma in situ (see CK20) and do not indicate whether a urothelial carcinoma is invasive.

## Synonyms
[[x-names]]
`,
  sources: {
    "7485401": article({
      pmid: "7485401",
      title: "Uroplakins, specific membrane proteins of urothelial umbrella cells, as histological markers of metastatic transitional cell carcinomas",
      journal: "Am J Pathol",
      year: 1995,
      doi: null,
    }),
    "10800401": article({
      pmid: "10800401",
      title: "Uroplakin III is a highly specific and moderately sensitive immunohistochemical marker for primary and metastatic urothelial carcinomas",
      journal: "Am J Clin Pathol",
      year: 2000,
      doi: "10.1309/PYQC-17CB-063T-Q07J",
    }),
    "24382161": article({
      pmid: "24382161",
      title: "Uroplakin II outperforms uroplakin III in diagnostically challenging settings",
      journal: "Histopathology",
      year: 2014,
      doi: "10.1111/his.12360",
    }),
    "35510771": article({
      pmid: "35510771",
      title: "Comparison of Antibodies to Detect Uroplakin in Urothelial Carcinomas",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2022,
      doi: "10.1097/PAI.0000000000001021",
    }),
    "25611245": article({
      pmid: "25611245",
      title: "Uroplakin II (UPII), GATA3, and p40 are Highly Sensitive Markers for the Differential Diagnosis of Invasive Urothelial Carcinoma",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2015,
      doi: "10.1097/PAI.0000000000000143",
    }),
    "24780825": article({
      pmid: "24780825",
      title:
        "Immunohistochemical evaluation of novel and traditional markers associated with urothelial differentiation in a spectrum of variants of urothelial carcinoma of the urinary bladder",
      journal: "Hum Pathol",
      year: 2014,
      doi: "10.1016/j.humpath.2014.02.024",
    }),
    "28786878": article({
      pmid: "28786878",
      title: "Immunohistochemical Differentiation of Plasmacytoid Urothelial Carcinoma From Secondary Carcinoma Involvement of the Bladder",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000922",
    }),
    "14576476": article({
      pmid: "14576476",
      title:
        "Immunoprofile of ovarian tumors with putative transitional cell (urothelial) differentiation using novel urothelial markers: histogenetic and diagnostic implications",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200311000-00005",
    }),
    "37776956": article({
      pmid: "37776956",
      title: "Uroplakin-IIIb as a novel immunohistochemical marker for mesothelioma",
      journal: "Hum Pathol",
      year: 2023,
      doi: "10.1016/j.humpath.2023.09.006",
    }),
    "18528285": article({
      pmid: "18528285",
      title: "Uroplakin is not a reliable immunohistochemical marker for malignant mesothelioma of the pleura",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2008,
      doi: "10.1097/PAI.0b013e31815c2e17",
    }),
  },
};
