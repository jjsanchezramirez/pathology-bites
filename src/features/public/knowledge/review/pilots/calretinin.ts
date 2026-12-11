import type { Pilot } from "./types";
import { article } from "./sources";

/** Calretinin (/m/calretinin): a drafted marker review, not yet reviewed. */
export const CALRETININ: Pilot = {
  slug: "calretinin",
  gene: "CALB2",
  markdown: `## Overview
Calretinin is a 29 kDa calcium-binding protein of the EF-hand family, encoded by *CALB2* on 16q22. It buffers intracellular calcium and is closely related to calbindin D28k. In surgical pathology it is a positive marker of mesothelial differentiation, of adrenal cortical and gonadal sex cord-stromal cells, and of the mucosal nerve fibres whose absence defines Hirschsprung disease on rectal biopsy. A true positive shows both nuclear and cytoplasmic staining.

## Normal tissue
Nuclear and cytoplasmic staining of mesothelial cells lining the pleura, pericardium and peritoneum, including reactive mesothelium. Subsets of central and peripheral neurons, ganglion cells and nerve fibres of the submucosal and myenteric plexuses, and the small nerve twigs of the lamina propria and muscularis mucosae in the rectum are positive.{18442301} The adrenal cortex stains strongly and the adrenal medulla is negative.{12808065} Leydig cells, Sertoli cells, ovarian theca and hilus cells, and other gonadal sex cord-stromal cells are positive. Adipocytes and mast cells may also stain.

> Mesothelial cells on the serosal surface, and ganglion cells or nerve twigs in gut biopsies, are the usual internal positive controls. In a suction rectal biopsy, staining of mucosal nerve fibres shows that the reaction has worked.

## Diagnostic use
### Epithelioid mesothelioma versus adenocarcinoma
- Calretinin stained all 38 epithelioid pleural mesotheliomas in one series, against weak or focal staining in 3 of 38 lung adenocarcinomas and 11 of 117 adenocarcinomas from other sites. The positive nonpulmonary tumours were mostly ovarian, endometrial, breast and colonic.{9796717}
- In 60 epithelioid mesotheliomas and 50 lung adenocarcinomas, calretinin and CK5/6 stained 100% of mesotheliomas, and WT1 93%. Among adenocarcinomas, 8% were calretinin positive, 2% CK5/6 positive and none WT1 positive. MOC31 and BerEP4 stained every adenocarcinoma but only 8% and 18% of mesotheliomas. A panel of two positive and two negative markers was recommended.{12883236}
- The International Mesothelioma Interest Group recommends panels of positive mesothelial markers (calretinin, WT1, D2-40, CK5/6) and negative carcinoma markers chosen for the differential in question, each with sensitivity or specificity above 80%. Localisation of the stain must be taken into account, and more than 10% of cells is suggested as the cut-off for cytoplasmic and membranous markers.{28686500} Claudin-4 is a widely used negative marker in this setting. See D2-40 for the membranous mesothelial marker.

### Sarcomatoid mesothelioma
Sensitivity falls sharply in spindle cell tumours. Calretinin stained only 12 of 31 (39%) sarcomatoid mesotheliomas, and the staining was focal, while broad-spectrum keratin AE1/AE3 stained 77%. None of 30 other spindle cell neoplasms expressed calretinin. Keratin with calretinin was proposed as the most useful pairing.{10971698} A negative calretinin stain does not exclude sarcomatoid mesothelioma, and the diagnosis rests on keratin expression in a pleural spindle cell tumour with the right clinical and radiological setting.

### Sex cord-stromal tumours
In 127 ovarian sex cord-stromal tumours, SF-1 was expressed in every case of every type. Inhibin was positive in 56% to 100% and calretinin in 36% to 100% of cases depending on the tumour type, and both were least useful in fibroma and fibrothecoma. Inhibin, calretinin, SF-1 and WT1 were recommended to separate sex cord-stromal tumours from other ovarian tumours.{19033865} Calretinin is generally more sensitive and less specific than inhibin. Leydig cell tumour, Sertoli cell tumour and steroid cell tumour of the testis and ovary are usually positive.

### Adrenal cortical tumours
Calretinin stained 96% of 28 adrenal cortical adenomas and carcinomas, compared with 92% for inhibin and 89% for melan-A. Phaeochromocytomas were negative except for the ganglioneuromatous areas of composite tumours, and 25% of extra-adrenal paragangliomas were positive.{12808065} SF-1 is the more specific marker of adrenal cortical origin.

### Adenomatoid tumour
All 44 adenomatoid tumours of the male and female genital tracts were positive for pankeratin, calretinin and D2-40, and 42 of 44 for WT1. CK5/6 stained only 6 of 44.{19543245} WT1 is less helpful in the female genital tract because normal tissue there also expresses it.{19543245}

### Hirschsprung disease
In ganglionic rectum, small nerves in the lamina propria, muscularis mucosae and superficial submucosa contain granular calretinin staining, and this staining is completely absent in aganglionic segments. In 14 patients with Hirschsprung disease and 17 controls reviewed by five blinded observers, calretinin gave no misdiagnoses, while acetylcholinesterase histochemistry gave two and more interobserver disagreement.{18442301} In 131 initial rectal biopsies, calretinin classified 130 correctly with no false positives, and resolved 12 cases that were equivocal on histology and acetylcholinesterase. The one error was a Hirschsprung case with a positive biopsy.{19648883} Absent mucosal staining supports aganglionosis, and the stain does not replace adequate sampling and a search for ganglion cells.

### Synovial sarcoma and other positives
Foci of calretinin-positive cells were found in 71% of 41 biphasic, 52% of 44 monophasic and 56% of 18 poorly differentiated synovial sarcomas, more often in the spindle cells. WT1 was not detected in synovial sarcoma but stained 12 of 17 epithelioid mesotheliomas, and BerEP4 stained 90% of biphasic synovial sarcomas.{11342772} Cardiac myxoma and a proportion of ameloblastomas also express calretinin.

## Negative or weak staining
| Diagnosis | Calretinin | Other markers |
|---|---|---|
| **Serosal differentials** | | |
| Lung adenocarcinoma | Positive in 8%{12883236} | TTF-1, napsin A, MOC31, BerEP4, claudin-4 |
| Nonpulmonary adenocarcinoma | Focal in 11 of 117{9796717} | Site-specific markers, MOC31 |
| Sarcomatoid mesothelioma | Focal in 39%{10971698} | Keratin AE1/AE3, D2-40 |
| **Adrenal and paraganglia** | | |
| Phaeochromocytoma | Negative{12808065} | Chromogranin, GATA3, S100 (sustentacular cells) |
| **Ovary** | | |
| Fibroma and fibrothecoma | Often negative or weak{19033865} | SF-1, WT1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Squamous cell carcinoma expresses calretinin: 11 of 28 lung squamous carcinomas were positive in one series.{9796717} Use p40 or p63 with CK5/6 and WT1, since squamous carcinoma also stains for CK5/6.
- A minority of adenocarcinomas stain, most often ovarian, endometrial, breast and colonic primaries.{9796717} A single positive mesothelial marker is not enough; use a panel with negative carcinoma markers.{28686500}
- Count a cell as positive only when the nucleus stains, with or without the cytoplasm. Cytoplasmic staining without nuclear reactivity is nonspecific and should not be read as mesothelial differentiation.
- Reactive mesothelial cells are positive, so calretinin shows mesothelial lineage but not malignancy. BAP1, MTAP and *CDKN2A* testing are needed for that question.
- Entrapped adipocytes and mast cells may stain. In rectal biopsies, mast cells in the lamina propria are calretinin positive and must not be mistaken for nerve twigs.
- In some patients with Hirschsprung disease, hypertrophic submucosal nerves show stippled staining. Assess the lamina propria and muscularis mucosae, not the submucosal nerve trunks.

## Synonyms
[[x-names]]
`,
  sources: {
    "9796717": article({
      pmid: "9796717",
      title: "Value of calretinin immunostaining in differentiating epithelial mesothelioma from lung adenocarcinoma",
      journal: "Mod Pathol",
      year: 1998,
      doi: null,
    }),
    "12883236": article({
      pmid: "12883236",
      title: "The immunohistochemical diagnosis of mesothelioma: a comparative study of epithelioid mesothelioma and lung adenocarcinoma",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200308000-00001",
    }),
    "28686500": article({
      pmid: "28686500",
      title:
        "Guidelines for Pathologic Diagnosis of Malignant Mesothelioma 2017 Update of the Consensus Statement From the International Mesothelioma Interest Group",
      journal: "Arch Pathol Lab Med",
      year: 2018,
      doi: "10.5858/arpa.2017-0124-RA",
    }),
    "10971698": article({
      pmid: "10971698",
      title: "Anti-mesothelial markers in sarcomatoid mesothelioma and other spindle cell neoplasms",
      journal: "Histopathology",
      year: 2000,
      doi: "10.1046/j.1365-2559.2000.00981.x",
    }),
    "19033865": article({
      pmid: "19033865",
      title: "Identification of the most sensitive and robust immunohistochemical markers in different categories of ovarian sex cord-stromal tumors",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318188373d",
    }),
    "12808065": article({
      pmid: "12808065",
      title:
        "The role of calretinin, inhibin, melan-A, BCL-2, and C-kit in differentiating adrenal cortical and medullary tumors: an immunohistochemical study",
      journal: "Mod Pathol",
      year: 2003,
      doi: "10.1097/01.MP.0000073134.60541.E8",
    }),
    "19543245": article({
      pmid: "19543245",
      title: "Adenomatoid tumors of the female and male genital tracts: a clinicopathological and immunohistochemical study of 44 cases",
      journal: "Mod Pathol",
      year: 2009,
      doi: "10.1038/modpathol.2009.90",
    }),
    "18442301": article({
      pmid: "18442301",
      title:
        "Calretinin immunohistochemistry versus acetylcholinesterase histochemistry in the evaluation of suction rectal biopsies for Hirschsprung Disease",
      journal: "Pediatr Dev Pathol",
      year: 2009,
      doi: "10.2350/08-02-0424.1",
    }),
    "19648883": article({
      pmid: "19648883",
      title: "Calretinin immunohistochemistry: a simple and efficient tool to diagnose Hirschsprung disease",
      journal: "Mod Pathol",
      year: 2009,
      doi: "10.1038/modpathol.2009.110",
    }),
    "11342772": article({
      pmid: "11342772",
      title: "Calretinin and other mesothelioma markers in synovial sarcoma: analysis of antigenic similarities and differences with malignant mesothelioma",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200105000-00007",
    }),
  },
};
