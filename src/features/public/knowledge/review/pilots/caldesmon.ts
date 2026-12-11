import type { Pilot } from "./types";
import { article } from "./sources";

/** Caldesmon (/m/caldesmon): a drafted marker review, not yet reviewed. */
export const CALDESMON: Pilot = {
  slug: "caldesmon",
  gene: "CALD1",
  markdown: `## Overview
Caldesmon is a protein that binds actin, tropomyosin and calmodulin and regulates actomyosin contraction. It is encoded by *CALD1* on 7q33. Alternative splicing gives a low molecular weight isoform (l-caldesmon), present in most non-muscle cells, and a high molecular weight isoform (h-caldesmon), restricted to smooth muscle. Diagnostic antibodies detect h-caldesmon. It is used with SMA and desmin to show smooth muscle differentiation, and it is more specific than either for smooth muscle over myofibroblasts.

## Normal tissue
Cytoplasmic staining of visceral smooth muscle (muscularis propria, muscularis mucosae, myometrium) and of the media of arteries and veins. Myoepithelial cells are positive.{10463476} Pericytes and myofibroblasts are negative, in contrast to actin.{10208459} Normal endometrial stroma is negative apart from the walls of small vessels.{11257619} Skeletal muscle, fibroblasts, endothelium and epithelium are negative.

> Smooth muscle in vessel walls is present in almost every section and serves as the internal positive control.

## Diagnostic use
### Smooth muscle versus myofibroblastic lesions
- In an early series, leiomyoma, angioleiomyoma, leiomyosarcoma and glomus tumour stained intensely and extensively, while rhabdomyosarcoma, malignant fibrous histiocytoma, desmoid fibromatosis and inflammatory myofibroblastic tumour were entirely negative.{10208459}
- Among 72 spindle cell tumours and reactive myofibroblastic proliferations, diffuse staining was confined to leiomyosarcomas. Focal staining of fewer than 1% of cells occurred in 3 of 26 malignant fibrous histiocytomas and 1 of 11 cellular fibrous histiocytomas.{11068549}
- All 28 nodular fasciitis, 42 fibromatoses and 3 myofibroblastic sarcomas were h-caldesmon negative although most were SMA and calponin positive, while all 12 cutaneous leiomyomas and 8 superficial leiomyosarcomas were positive.{16625070}
- Calponin also stains myofibroblasts, so h-caldesmon is the more specific of the two.{10463476} See SMA for the myofibroblastic pattern of actin staining.

### Leiomyosarcoma
Sensitivity depends on site and differentiation. In 30 leiomyosarcomas h-caldesmon was positive in 36%, compared with consistent actin, calponin in 86% and desmin in 76%. Positive tumours were well or moderately differentiated and arose in the retroperitoneum or uterus; all but one leiomyosarcoma of the external soft tissues was negative.{11759055} In the uterus, all 29 leiomyosarcomas were positive and 16 stained more than half of tumour cells.{11257619} Desmin and SMA are therefore the more sensitive markers, and h-caldesmon the more specific.

### Uterine smooth muscle versus endometrial stromal tumours
- h-Caldesmon was diffuse in all myometria, 32 leiomyomas (including 22 cellular or highly cellular) and 29 leiomyosarcomas, and absent in all 24 endometrial stromal nodules and sarcomas apart from their small vessels. Desmin was focally positive in half of the endometrial stromal tumours.{11257619}
- In a second series h-caldesmon was positive in 24 of 25 cellular leiomyomas and 0 of 26 endometrial stromal sarcomas, while CD10 was positive in 22 of 26 stromal sarcomas and focally in 1 of 25 leiomyomas.{14751141}
- The pair h-caldesmon and CD10 is more informative than desmin or SMA, both of which stain many stromal tumours. See CD10.

### Gastrointestinal stromal tumour
GISTs are nearly always h-caldesmon positive, while usually negative for actin and calponin.{10463476} h-Caldesmon therefore does not separate GIST from leiomyoma of the gut wall. Use KIT and DOG1 (see CD117).

### Perivascular myoid tumours
Glomus tumour, myopericytoma and angioleiomyoma are positive for SMA and h-caldesmon. In 54 myopericytomas all cases tested were SMA positive, 29 of 32 were h-caldesmon positive and desmin was focal in only 3 of 33.{16330949} Diffuse desmin favours angioleiomyoma (see desmin). Pericellular collagen IV supports glomus tumour.

### PEComa
PEComas coexpress melanocytic and smooth muscle markers. In 16 gynaecological PEComas, h-caldesmon was positive in 11 of 12, desmin in 15 of 15 and SMA in 14 of 15, with HMB-45 in 16 of 16 and melan-A in 14 of 16.{24418852} h-Caldesmon does not separate PEComa from an epithelioid smooth muscle tumour; HMB-45, melan-A, cathepsin K and TFE3 are needed.

### Mesothelioma
h-Caldesmon was positive in 68 of 70 epithelioid pleural mesotheliomas and none of 70 lung adenocarcinomas; the mesotheliomas were negative for desmin, SMA, myogenin and MyoD1.{16625092} It is used less often than calretinin, WT1 and D2-40 for this distinction (see calretinin).

## Negative or weak staining
| Diagnosis | h-Caldesmon | Other markers |
|---|---|---|
| **Myofibroblastic lesions** | | |
| Nodular fasciitis | Negative in 28 of 28{16625070} | SMA, calponin |
| Desmoid fibromatosis | Negative in 42 of 42{16625070} | Nuclear beta-catenin, SMA |
| Myofibroblastic sarcoma | Negative in 3 of 3{16625070} | SMA, calponin |
| Inflammatory myofibroblastic tumour | Negative{10208459} | ALK, SMA |
| **Uterine tumours** | | |
| Endometrial stromal nodule and sarcoma | Negative apart from vessels{11257619}{14751141} | CD10, ER, PR |
| **Smooth muscle tumours** | | |
| Leiomyosarcoma of external soft tissue | Often negative, especially if poorly differentiated{11759055} | SMA, desmin |
| **Other tumours** | | |
| Rhabdomyosarcoma | Negative{10208459} | Desmin, myogenin, MyoD1 |
| Myoepithelioma and pleomorphic adenoma | Neoplastic myoepithelial cells negative{10208459} | p63, S100, keratin |
| Lung adenocarcinoma | Negative in 70 of 70{16625092} | TTF-1, napsin A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Vessel walls, muscularis propria and myometrium within a biopsy stain strongly and can be mistaken for lesional cells, especially in a myofibroblastic lesion.
- A negative result does not exclude leiomyosarcoma, particularly a poorly differentiated tumour of the external soft tissues.{11759055}
- GIST is h-caldesmon positive.{10463476} Stain for KIT and DOG1 before diagnosing a gastrointestinal leiomyoma or leiomyosarcoma.
- Some highly cellular leiomyomas lose h-caldesmon in areas that resemble endometrial stroma.{11257619} Judge the staining against morphology at the tumour edge.
- PEComa expresses h-caldesmon and desmin.{24418852} Add melanocytic markers to an epithelioid uterine or visceral tumour with clear or granular cytoplasm.
- Epithelioid mesothelioma is h-caldesmon positive{16625092}, so staining in a serosal tumour does not establish smooth muscle differentiation.
- Myoepithelial cells around ducts and acini are positive{10463476}, but neoplastic myoepithelial cells of myoepithelioma and mixed tumour were negative in one series.{10208459}

## Synonyms
[[x-names]]
`,
  sources: {
    "10463476": article({
      pmid: "10463476",
      title:
        "Calponin and h-caldesmon in soft tissue tumors: consistent h-caldesmon immunoreactivity in gastrointestinal stromal tumors indicates traits of smooth muscle differentiation",
      journal: "Mod Pathol",
      year: 1999,
      doi: null,
    }),
    "10208459": article({
      pmid: "10208459",
      title:
        "h-Caldesmon in leiomyosarcoma and tumors with smooth muscle cell-like differentiation: its specific expression in the smooth muscle cell tumor",
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90113-2",
    }),
    "11257619": article({
      pmid: "11257619",
      title: "h-Caldesmon expression effectively distinguishes endometrial stromal tumors from uterine smooth muscle tumors",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200104000-00004",
    }),
    "11068549": article({
      pmid: "11068549",
      title: "Is anti-h-caldesmon useful for distinguishing smooth muscle and myofibroblastic tumors? An immunohistochemical study",
      journal: "Am J Clin Pathol",
      year: 2000,
      doi: "10.1309/K5JP-A9EN-UWN7-B5GG",
    }),
    "16625070": article({
      pmid: "16625070",
      title:
        "Differential expression of smooth muscle myosin, smooth muscle actin, h-caldesmon, and calponin in the diagnosis of myofibroblastic and smooth muscle lesions of skin and soft tissue",
      journal: "Am J Dermatopathol",
      year: 2006,
      doi: "10.1097/01.dad.0000200009.02939.cc",
    }),
    "11759055": article({
      pmid: "11759055",
      title:
        "Specific but variable expression of h-caldesmon in leiomyosarcomas: an immunohistochemical reassessment of a novel myogenic marker",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2001,
      doi: "10.1097/00129039-200112000-00003",
    }),
    "14751141": article({
      pmid: "14751141",
      title: "Immunohistochemical markers in differential diagnosis of endometrial stromal sarcoma and cellular leiomyoma",
      journal: "Gynecol Oncol",
      year: 2004,
      doi: "10.1016/j.ygyno.2003.08.038",
    }),
    "16330949": article({
      pmid: "16330949",
      title: "Myopericytoma of skin and soft tissues: clinicopathologic and immunohistochemical study of 54 cases",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000178091.54147.b1",
    }),
    "24418852": article({
      pmid: "24418852",
      title:
        "Perivascular epithelioid cell neoplasm (PEComa) of the gynecologic tract: clinicopathologic and immunohistochemical characterization of 16 cases",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000133",
    }),
    "16625092": article({
      pmid: "16625092",
      title: "h-Caldesmon, a useful positive marker in the diagnosis of pleural malignant mesothelioma, epithelioid type",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/00000478-200604000-00006",
    }),
  },
};
