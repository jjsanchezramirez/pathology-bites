import type { Pilot } from "./types";
import { article } from "./sources";

/** SMA, alpha-smooth muscle actin (/m/sma): a drafted marker review, not yet reviewed. */
export const SMA: Pilot = {
  slug: "sma",
  gene: "ACTA2",
  markdown: `## Overview
Alpha-smooth muscle actin (SMA) is the actin isoform of smooth muscle, encoded by *ACTA2* on 10q23. Isoform-specific antibodies are raised against its N-terminal peptide, which differs from that of the other actins.{3539945} SMA is present in smooth muscle cells, pericytes, myofibroblasts and myoepithelial cells. It is ordered to identify smooth muscle, myofibroblastic and perivascular myoid differentiation in spindle cell lesions, and to show myoepithelial cells.

## Normal tissue
Strong cytoplasmic staining of vascular smooth muscle, the muscularis propria and muscularis mucosae, the myometrium and pericytes. Myoepithelial cells of the breast and salivary glands are positive, as are stromal myofibroblasts around carcinoma and in granulation tissue.{3539945} Mature skeletal and cardiac muscle fibres, fibroblasts, endothelium and epithelium are negative.

> Vessel walls and muscularis propria serve as internal positive controls in most specimens.

## Diagnostic use
### Smooth muscle tumours
Leiomyomas and leiomyosarcomas are SMA positive, usually diffusely. SMA is the most sensitive of the smooth muscle markers but the least specific. In one series of 30 leiomyosarcomas, actin expression was consistent, while desmin was positive in 76% and h-caldesmon in 36%; h-caldesmon was mostly lost in moderately to poorly differentiated tumours of the external soft tissues.{11759055} Smooth muscle differentiation is best supported by SMA together with desmin or h-caldesmon in a tumour with compatible morphology.

### Myofibroblastic lesions
Nodular fasciitis, fibromatosis and myofibroblastic sarcoma are SMA positive, usually with calponin, and negative for h-caldesmon and smooth muscle myosin. In one series all 28 cases of nodular fasciitis and 38 of 42 fibromatoses were SMA positive, and none of the myofibroblastic lesions expressed h-caldesmon, whereas all leiomyomas and leiomyosarcomas were positive for all four markers.{16625070} Staining in myofibroblasts is often weaker and confined to the periphery of the cytoplasm. Desmin is variable and usually focal.

### Perivascular myoid tumours
Glomus tumour, myopericytoma, myofibroma and angioleiomyoma show concentric perivascular growth of SMA-positive cells. In 54 myopericytomas, all cases tested were SMA positive and 29 of 32 were h-caldesmon positive, while desmin was focal in only 3 of 33.{16330949} Diffuse desmin favours angioleiomyoma.

### Myoepithelial cells
SMA stains the myoepithelial layer of breast and salivary gland ducts and acini.{3539945} In the breast it also stains stromal myofibroblasts and vascular smooth muscle, which can be mistaken for a myoepithelial layer around invasive carcinoma. p63 is not expressed by myofibroblasts or vascular smooth muscle; in one comparison, calponin stained stromal myofibroblasts in 76% of cases and smooth muscle myosin heavy chain in 8%.{12502930} Use p63 with smooth muscle myosin heavy chain or calponin to assess invasion.

## Negative or weak staining
| Diagnosis | SMA | Other markers |
|---|---|---|
| **Gastrointestinal mesenchymal tumours** | | |
| Gastrointestinal stromal tumour | Positive in a minority; 18% of gastric cases{15613856} | KIT, DOG1, CD34 |
| **Skeletal muscle tumours** | | |
| Rhabdomyosarcoma | Variable; 8 of 17 positive in one series{12536312} | Desmin, myogenin, MyoD1 |
| **Fibroblastic tumours** | | |
| Solitary fibrous tumour | Usually negative | STAT6, CD34 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Myofibroblasts in scars, reactive stroma and desmoplastic stroma around carcinoma are SMA positive.{3539945} SMA alone does not establish a smooth muscle tumour; add desmin and h-caldesmon.
- Focal SMA occurs in fibrohistiocytic tumours and other sarcomas without smooth muscle differentiation.{11759055}
- SMA positivity does not exclude rhabdomyosarcoma.{12536312} Nuclear myogenin or MyoD1 confirms skeletal muscle differentiation.
- In the gastrointestinal tract, h-caldesmon does not separate leiomyoma from gastrointestinal stromal tumour, since most GISTs are h-caldesmon positive and usually SMA negative.{10463476} Add KIT and DOG1.
- In small biopsies, native muscularis propria, muscularis mucosae and vessel walls can be mistaken for lesional cells.

## Synonyms
[[x-names]]
`,
  sources: {
    "3539945": article({
      pmid: "3539945",
      title: "A monoclonal antibody against alpha-smooth muscle actin: a new probe for smooth muscle differentiation",
      journal: "J Cell Biol",
      year: 1986,
      doi: "10.1083/jcb.103.6.2787",
    }),
    "11759055": article({
      pmid: "11759055",
      title:
        "Specific but variable expression of h-caldesmon in leiomyosarcomas: an immunohistochemical reassessment of a novel myogenic marker",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2001,
      doi: "10.1097/00129039-200112000-00003",
    }),
    "16625070": article({
      pmid: "16625070",
      title:
        "Differential expression of smooth muscle myosin, smooth muscle actin, h-caldesmon, and calponin in the diagnosis of myofibroblastic and smooth muscle lesions of skin and soft tissue",
      journal: "Am J Dermatopathol",
      year: 2006,
      doi: "10.1097/01.dad.0000200009.02939.cc",
    }),
    "16330949": article({
      pmid: "16330949",
      title: "Myopericytoma of skin and soft tissues: clinicopathologic and immunohistochemical study of 54 cases",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000178091.54147.b1",
    }),
    "12502930": article({
      pmid: "12502930",
      title:
        "Immunohistochemical distinction of invasive from noninvasive breast lesions: a comparative study of p63 versus calponin and smooth muscle myosin heavy chain",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200301000-00009",
    }),
    "15613856": article({
      pmid: "15613856",
      title:
        "Gastrointestinal stromal tumors of the stomach: a clinicopathologic, immunohistochemical, and molecular genetic study of 1765 cases with long-term follow-up",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000146010.92933.de",
    }),
    "12536312": article({
      pmid: "12536312",
      title: "Actin isoform pattern expression: a tool for the diagnosis and biological characterization of human rhabdomyosarcoma",
      journal: "Virchows Arch",
      year: 2003,
      doi: "10.1007/s00428-002-0728-4",
    }),
    "10463476": article({
      pmid: "10463476",
      title:
        "Calponin and h-caldesmon in soft tissue tumors: consistent h-caldesmon immunoreactivity in gastrointestinal stromal tumors indicates traits of smooth muscle differentiation",
      journal: "Mod Pathol",
      year: 1999,
      doi: null,
    }),
  },
};
