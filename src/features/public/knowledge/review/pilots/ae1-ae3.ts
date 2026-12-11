import type { Pilot } from "./types";
import { article } from "./sources";

/** AE1/AE3 (/m/ae1-ae3): a drafted marker review, not yet reviewed. */
export const AE1AE3: Pilot = {
  slug: "ae1-ae3",
  markdown: `## Overview
AE1/AE3 is a mixture of two mouse monoclonal antibodies raised against human epidermal keratins and the most widely used broad-spectrum keratin reagent. It is the usual first keratin stain in a pankeratin panel; general keratin biology and the first-line panel for an undifferentiated tumour are covered under pankeratin. This page deals with what the two clones detect, where the cocktail has gaps, and its staining in non-epithelial tumours and lymph nodes.

## Normal tissue
In the original description, AE1 reacted with the 56 and 50 kDa epidermal keratins (keratins 10 and 14, both acidic type I) and AE3 with the 65 to 67 and 58 kDa keratins (keratins 1/2 and 5, basic type II). In frozen skin AE1 stained the basal layer and AE3 the entire epidermis.{6183275} In practice AE1 detects most type I keratins, including keratins 10, 14, 15, 16 and 19, and AE3 detects the type II keratins 1 to 8. Keratin 18, a type I keratin of simple epithelia, is poorly detected, as are keratins 12 and 17.

Squamous, ductal and glandular epithelia, urothelium and mesothelium stain strongly. Hepatocytes, adrenal cortical cells and renal proximal tubules, whose filaments are made mainly of keratins 8 and 18, stain weakly or not at all.

> Surface epithelium, adnexa or entrapped ducts in the section are the internal positive control. Normal hepatocytes are a poor control for AE1/AE3 and a good one for CAM5.2.

## Diagnostic use
### Gaps in the cocktail and the role of CAM5.2
- Hepatocellular carcinoma is often weak, patchy or negative with AE1/AE3 because its keratin is mostly keratin 8 and 18. CAM5.2 is the better choice when a hepatoid carcinoma is suspected (see CAM5.2).
- In one comparison of 42 hepatocellular carcinomas, 9 cholangiocarcinomas and 56 metastatic adenocarcinomas, neither AE1/AE3 nor CAM5.2 helped separate the three groups; HepPar1, canalicular polyclonal CEA, CK7, CK19 and CK20 did.{12514785}
- Clear cell renal cell carcinoma, adrenocortical carcinoma and some translocation renal carcinomas are also keratin poor. A negative AE1/AE3 does not exclude these tumours, and CAM5.2 with PAX8, SF1 or other lineage markers is added.
- A second broad-spectrum antibody (OSCAR, MNF116 or KL1) or CAM5.2 is added whenever morphology suggests carcinoma and AE1/AE3 is negative or only focal.

### Sentinel lymph nodes
Keratin immunohistochemistry finds isolated tumour cells and micrometastases that are missed on haematoxylin and eosin. In the NSABP B-32 trial, deeper levels with keratin staining found occult metastases in 15.9% of 3887 patients with initially negative sentinel nodes. Occult metastases were an independent prognostic factor, but the 5-year overall survival difference was only 1.2 percentage points (94.6% versus 95.8%), and the authors found no clinical benefit from routine additional evaluation.{21247310} Keratin staining of breast sentinel nodes is therefore reserved for problem cases, such as invasive lobular carcinoma (see pankeratin) or equivocal cells on haematoxylin and eosin.

### Mesothelioma
Epithelioid mesothelioma is diffusely keratin positive. In sarcomatoid mesothelioma AE1/AE3 is less sensitive: it was strongly and diffusely positive in 24 of 31 tumours (77%) in one series,{10971698} and positive in 18 of 24 in another, in which CAM5.2 stained 23 of 24 and MNF116 all 21 tested.{21969119} More than one keratin antibody is used before a sarcomatoid pleural tumour is called keratin negative. Calretinin, D2-40 and WT1 support mesothelial origin, and AE1/AE3 alone does not separate mesothelioma from sarcomatoid carcinoma.

### Keratin in non-epithelial tumours
- Leiomyosarcoma: keratin was positive in 38% of 100 cases, usually focally but extensively in 11%. Staining did not correlate with site or grade.{10692172}
- Angiosarcoma: keratin was positive in 35% of 42 soft tissue angiosarcomas tested, and 70% of the series had epithelioid areas.{9630175} Epithelioid angiosarcoma is a recognised mimic of carcinoma; CD31, ERG and FLI1 identify it.
- Epithelioid sarcoma: 94% of 88 classical cases expressed keratin 8 and 72% keratin 19, while high molecular weight keratin (34betaE12) and keratin 7 were less frequent and usually focal.{10452506} AE1/AE3 is usually positive. CD34 (positive in about half) and loss of INI1 help separate it from carcinoma.
- Synovial sarcoma, both malignant mixed Müllerian tumours and some undifferentiated sarcomas stained with AE1/AE3 in a series of spindle cell neoplasms.{10971698} Patterns in synovial sarcoma are covered under pankeratin.

## Negative or weak staining
| Diagnosis | AE1/AE3 | Other markers |
|---|---|---|
| **Keratin 8 and 18 dominant carcinomas** | | |
| Hepatocellular carcinoma | Weak, patchy or negative | CAM5.2, HepPar1, arginase-1, glypican-3 |
| Adrenocortical carcinoma | Usually negative | SF1, inhibin, Melan-A |
| Clear cell renal cell carcinoma | Variable, often weak | CAM5.2, PAX8, CA9, CD10 |
| **Spindle cell tumours** | | |
| Sarcomatoid mesothelioma | Positive in 77% of 31 and 18 of 24{10971698}{21969119} | CAM5.2, calretinin, D2-40, WT1 |
| **Other** | | |
| Seminoma, small cell carcinoma | Negative, focal or dot-like | See pankeratin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Lymph nodes contain dendritic keratin-positive fibroblastic reticular cells (interstitial reticulum cells), most numerous in nodes draining a carcinoma. They can be mistaken for isolated tumour cells in a sentinel node (see pankeratin). Count only cells with the cytology of the primary tumour.
- Reactive and neoplastic plasma cells can express keratin. A relapsed plasma cell myeloma with anaplastic morphology was strongly AE1/AE3 and CD138 positive and was first taken for metastatic carcinoma in the marrow; MUM1 and CD38 established the diagnosis.{29278963} CD138 does not separate the two, since many carcinomas express it.
- Smooth muscle cells, myofibroblasts and smooth muscle tumours can stain focally. Cross reactivity is stronger with low molecular weight keratin antibodies: CAM5.2 stained 12 of 13 leiomyosarcomas strongly, while the high molecular weight antibody LP34 stained two weakly.{2440791} Keratin in a spindle cell tumour does not by itself indicate sarcomatoid carcinoma.
- A carcinoma that is negative with AE1/AE3 may still be keratin positive with CAM5.2, particularly hepatocellular, renal and adrenal tumours. Use more than one keratin antibody before calling a tumour keratin negative.
- Mesothelial cells, entrapped benign glands and adnexal structures are positive and should not be counted as tumour.

## Synonyms
[[x-names]]
`,
  sources: {
    "6183275": article({
      pmid: "6183275",
      title: "Immunolocalization of keratin polypeptides in human epidermis using monoclonal antibodies",
      journal: "J Cell Biol",
      year: 1982,
      doi: "10.1083/jcb.95.2.580",
    }),
    "12514785": article({
      pmid: "12514785",
      title: "Comparative immunohistochemical profile of hepatocellular carcinoma, cholangiocarcinoma, and metastatic adenocarcinoma",
      journal: "Hum Pathol",
      year: 2002,
      doi: "10.1053/hupa.2002.130104",
    }),
    "21247310": article({
      pmid: "21247310",
      title: "Effect of occult metastases on survival in node-negative breast cancer",
      journal: "N Engl J Med",
      year: 2011,
      doi: "10.1056/NEJMoa1008108",
    }),
    "10971698": article({
      pmid: "10971698",
      title: "Anti-mesothelial markers in sarcomatoid mesothelioma and other spindle cell neoplasms",
      journal: "Histopathology",
      year: 2000,
      doi: "10.1046/j.1365-2559.2000.00981.x",
    }),
    "21969119": article({
      pmid: "21969119",
      title: "The immunohistochemical characterization of sarcomatoid malignant mesothelioma of the pleura",
      journal: "Am J Cancer Res",
      year: 2011,
      doi: null,
    }),
    "10692172": article({
      pmid: "10692172",
      title: "Immunohistochemical detection of cytokeratin and epithelial membrane antigen in leiomyosarcoma: a systematic study of 100 cases",
      journal: "Pathol Int",
      year: 2000,
      doi: "10.1046/j.1440-1827.2000.01001.x",
    }),
    "9630175": article({
      pmid: "9630175",
      title: "Angiosarcoma of soft tissue: a study of 80 cases",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199806000-00005",
    }),
    "10452506": article({
      pmid: "10452506",
      title: "Epithelioid sarcoma: an immunohistochemical analysis of 112 classical and variant cases and a discussion of the differential diagnosis",
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90247-2",
    }),
    "2440791": article({
      pmid: "2440791",
      title:
        "Cytokeratin-specific monoclonal antibodies are reactive with tumours of smooth muscle derivation. An immunocytochemical and biochemical study using antibodies to intermediate filament cytoskeletal proteins",
      journal: "Histopathology",
      year: 1987,
      doi: "10.1111/j.1365-2559.1987.tb02657.x",
    }),
    "29278963": article({
      pmid: "29278963",
      title:
        "A Plasma Cell Myeloma With Post-Therapy Anaplastic Morphology, Osteomyelosclerosis, and Strong Pan-Cytokeratin (AE1/AE3) Expression: A Potential Diagnostic Pitfall",
      journal: "Int J Surg Pathol",
      year: 2018,
      doi: "10.1177/1066896917750472",
    }),
  },
};
