import type { Pilot } from "./types";
import { article } from "./sources";

/** Desmin (/m/desmin): a drafted marker review, not yet reviewed. */
export const DESMIN: Pilot = {
  slug: "desmin",
  gene: "DES",
  markdown: `## Overview
Desmin is the intermediate filament protein of muscle, encoded by *DES* on 2q35. It is expressed in smooth, skeletal and cardiac muscle. It is ordered to show muscle differentiation in spindle cell and small round cell tumours, with smooth muscle markers (SMA, h-caldesmon) for smooth muscle and nuclear myogenin and MyoD1 for skeletal muscle.

## Normal tissue
Cytoplasmic staining of skeletal and cardiac muscle, often with a cross-striated pattern, and of visceral smooth muscle: muscularis propria, muscularis mucosae and myometrium. Vascular smooth muscle is variable, stronger in larger vessels than in small vessels and pericytes. Reactive mesothelial cells are frequently positive.{12940775} Fibroblasts, endothelium and epithelium are negative; myofibroblasts are negative or focally positive.

> Muscularis propria and skeletal muscle serve as internal positive controls.

## Diagnostic use
### Smooth muscle tumours
Leiomyomas are usually diffusely desmin positive. Leiomyosarcomas are less consistent: in one series of 30 cases desmin was positive in 76%, compared with consistent actin expression and h-caldesmon in 36%.{11759055} Desmin with SMA or h-caldesmon supports smooth muscle differentiation. Myofibroblastic lesions may express SMA or desmin but lack h-caldesmon.{11759055}

### Rhabdomyosarcoma
Desmin is positive in nearly all rhabdomyosarcomas but does not separate skeletal from smooth muscle. Nuclear myogenin and MyoD1 are the confirmatory markers. In 956 rhabdomyosarcomas from the Children's Oncology Group, each was positive in 97% of cases, and both stained a greater proportion of tumour cells in alveolar than in embryonal rhabdomyosarcoma.{16861966} Diffuse strong myogenin raises the possibility of alveolar rhabdomyosarcoma and should prompt *FOXO1* fusion testing. Neither marker was expressed in undifferentiated sarcomas.{16861966}

In sclerosing rhabdomyosarcoma desmin may be only focal and dot-like, and myogenin focal, while MyoD1 is present in nearly every tumour cell.{12218574}

### Desmin-positive non-myogenic tumours
- Desmoplastic small round cell tumour: desmin positive in all 39 cases of one series, usually with keratin and WT1, and negative for myogenin and MyoD1.{9808124} The staining is characteristically perinuclear and dot-like.
- Angiomatoid fibrous histiocytoma: desmin positive in 51% of 158 cases; myogenin and MyoD1 negative.{10571514}

### Mesothelial proliferations
Desmin favours reactive mesothelium over mesothelioma. In one series desmin stained 85% of reactive mesothelial hyperplasias and 10% of pleural mesotheliomas, the reverse of epithelial membrane antigen.{12940775} It is a supporting marker only; loss of BAP1 or MTAP, or *CDKN2A* deletion, establishes malignancy.

## Negative or weak staining
| Diagnosis | Desmin | Other markers |
|---|---|---|
| **Smooth muscle and perivascular tumours** | | |
| Leiomyosarcoma, especially poorly differentiated | Negative in about a quarter{11759055} | SMA, h-caldesmon |
| Myopericytoma | Usually negative; focal in 3 of 33{16330949} | SMA, h-caldesmon |
| Glomus tumour, myofibroma | Usually negative | SMA, h-caldesmon |
| Gastrointestinal stromal tumour | Positive in 5% of gastric cases{15613856} | KIT, DOG1, CD34 |
| **Skeletal muscle tumours** | | |
| Sclerosing rhabdomyosarcoma | Often focal, dot-like{12218574} | MyoD1 (diffuse), myogenin (focal) |
| **Mesothelial tumours** | | |
| Mesothelioma | Positive in 10%{12940775} | BAP1, MTAP, *CDKN2A* FISH |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped skeletal muscle stains for desmin, and regenerating myocytes for myogenin and MyoD1.{16861966} Score only tumour cells.
- Count only nuclear myogenin and MyoD1. Cytoplasmic staining is nonspecific.
- Rare myogenin-positive nuclei occur in reactive lymph nodes.{16861966}
- Desmin in desmoplastic small round cell tumour and angiomatoid fibrous histiocytoma does not indicate skeletal muscle differentiation.{9808124}{10571514}
- Reactive mesothelial cells in serosal biopsies are often desmin positive{12940775} and should not be read as myogenic tumour cells.
- Vessel walls and muscularis within a biopsy can be mistaken for lesional cells.

## Synonyms
[[x-names]]
`,
  sources: {
    "12940775": article({
      pmid: "12940775",
      title:
        "The use of immunohistochemistry in distinguishing reactive from neoplastic mesothelium. A novel use for desmin and comparative evaluation with epithelial membrane antigen, p53, platelet-derived growth factor-receptor, P-glycoprotein and Bcl-2",
      journal: "Histopathology",
      year: 2003,
      doi: "10.1046/j.1365-2559.2003.01686.x",
    }),
    "11759055": article({
      pmid: "11759055",
      title:
        "Specific but variable expression of h-caldesmon in leiomyosarcomas: an immunohistochemical reassessment of a novel myogenic marker",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2001,
      doi: "10.1097/00129039-200112000-00003",
    }),
    "16861966": article({
      pmid: "16861966",
      title:
        "An immunohistochemical algorithm to facilitate diagnosis and subtyping of rhabdomyosarcoma: the Children's Oncology Group experience",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/00000478-200608000-00005",
    }),
    "12218574": article({
      pmid: "12218574",
      title:
        "Sclerosing rhabdomyosarcoma in adults: report of four cases of a hyalinizing, matrix-rich variant of rhabdomyosarcoma that may be confused with osteosarcoma, chondrosarcoma, or angiosarcoma",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200209000-00008",
    }),
    "9808124": article({
      pmid: "9808124",
      title:
        "Desmoplastic small round cell tumor: II: an ultrastructural and immunohistochemical study with emphasis on new immunohistochemical markers",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199811000-00002",
    }),
    "10571514": article({
      pmid: "10571514",
      title:
        'Angiomatoid "malignant" fibrous histiocytoma: a clinicopathologic study of 158 cases and further exploration of the myoid phenotype',
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90065-5",
    }),
    "16330949": article({
      pmid: "16330949",
      title: "Myopericytoma of skin and soft tissues: clinicopathologic and immunohistochemical study of 54 cases",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000178091.54147.b1",
    }),
    "15613856": article({
      pmid: "15613856",
      title:
        "Gastrointestinal stromal tumors of the stomach: a clinicopathologic, immunohistochemical, and molecular genetic study of 1765 cases with long-term follow-up",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000146010.92933.de",
    }),
  },
};
