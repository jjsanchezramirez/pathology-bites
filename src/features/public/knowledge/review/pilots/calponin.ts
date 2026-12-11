import type { Pilot } from "./types";
import { article } from "./sources";

/** Calponin (/m/calponin): a drafted marker review, not yet reviewed. */
export const CALPONIN: Pilot = {
  slug: "calponin",
  gene: "CNN1",
  markdown: `## Overview
Calponin is an actin-binding protein of smooth muscle that inhibits actomyosin ATPase and regulates contraction. The diagnostic antibodies detect basic calponin (calponin 1, or h1 calponin), encoded by *CNN1* on 19p13.2. Staining is cytoplasmic. Calponin marks smooth muscle, myoepithelial cells and myofibroblasts, and is used mainly to show a myoepithelial layer in breast and salivary gland lesions and to support smooth muscle or myofibroblastic differentiation in spindle cell tumours. It is more sensitive than specific, and is best read in a panel with p63, smooth muscle myosin heavy chain (SMMHC), SMA, desmin and h-caldesmon.

## Normal tissue
Strong cytoplasmic staining of vascular and visceral smooth muscle and of myoepithelial cells in the breast, salivary glands and sweat glands. Stromal myofibroblasts express calponin together with SMA and SMMHC but lack h-caldesmon, and expression varies from cell to cell in both myoepithelium and myofibroblasts.{8430113} Epithelium, endothelium, skeletal muscle and resting fibroblasts are negative. Prostatic basal cells are not myoepithelial cells and are not assessed with calponin; p63 and high molecular weight keratin are used there.

> Vessel walls and the myoepithelial layer of normal ducts in the same section are the internal positive controls.

## Diagnostic use
### Myoepithelial layer in breast lesions
- In 85 breast lesions, calponin, SMMHC and p63 stained the great majority of myoepithelial cells. Stromal myofibroblasts were stained by calponin in 76% of cases and by SMMHC in 8%, and never by p63. No carcinoma cells stained for calponin or SMMHC, while p63 stained tumour cells at least focally in 11% of cases.{12502930}
- Calponin (cytoplasmic) and p63 (nuclear) complement each other: calponin gives a continuous rim that is easy to see, and p63 avoids the myofibroblast problem (see p63).
- Myoepithelial cells around ductal carcinoma in situ express some markers less strongly than normal myoepithelium. In 101 cases, reduced expression compared with adjacent normal ducts was seen for SMMHC in 76.5%, CD10 in 34.0%, CK5/6 in 30.2%, calponin in 17.4%, p63 in 12.6% and SMA in 1%.{18936688}

### Papillary breast lesions
In 25 intraductal papillomas and 18 papillary carcinomas, calponin, SMMHC and p63 showed myoepithelial cells in every papilloma and every case of micropapillary ductal carcinoma in situ, and invasive papillary carcinomas were negative for all three. Only 4 of 9 tumours classified as intracystic papillary carcinoma had a myoepithelial layer. Calponin stained more intensely than SMMHC but also stained myofibroblasts, and p63 was discontinuous.{15762278}

### Salivary gland tumours
In 135 salivary gland tumours other than pleomorphic adenoma, calponin, SMA and SMMHC stained the myoepithelial component of adenoid cystic carcinoma and epithelial myoepithelial carcinoma and spared the luminal cells. Canalicular adenoma, oncocytoma, Warthin tumour, acinic cell carcinoma, mucoepidermoid carcinoma, squamous cell carcinoma and polymorphous adenocarcinoma were negative, which helps separate polymorphous adenocarcinoma from adenoid cystic carcinoma. Salivary duct carcinoma and adenocarcinoma NOS showed a cuff of calponin-positive periductal myofibroblasts.{10458827} Pleomorphic adenoma, myoepithelioma and myoepithelial carcinoma show variable calponin in the myoepithelial cells.

### Smooth muscle tumours
In more than 250 mesenchymal tumours, all 25 benign smooth muscle tumours were positive for calponin and h-caldesmon, as were most retroperitoneal and uterine leiomyosarcomas. Calponin also stained myofibroblastic lesions and the myofibroblasts of desmoplastic stroma, so h-caldesmon was the more specific marker. Gastrointestinal stromal tumours were usually calponin negative, and other non-muscle, non-myofibroblastic tumours were negative.{10463476} Use calponin with desmin, SMA and h-caldesmon (see desmin, see SMA).

### Myofibroblastic lesions
Nodular fasciitis, fibromatosis, myofibroma and myofibroblastic sarcoma usually express calponin with SMA, and lack h-caldesmon. Malignant fibrous histiocytomas (undifferentiated pleomorphic sarcomas) commonly expressed calponin and h-caldesmon in one series.{10463476}

### Synovial sarcoma
All 31 monophasic synovial sarcomas and all poorly differentiated areas expressed calponin, focally in 29%, moderately in 39% and diffusely in 32% of monophasic tumours. All 19 biphasic tumours were positive, in the spindle cells, the glands or both. h-caldesmon was only focal in 4 tumours. Absence of calponin argues against synovial sarcoma, and its presence helps separate poorly differentiated synovial sarcoma from Ewing sarcoma, neuroblastoma and alveolar rhabdomyosarcoma, which were negative.{12786895}

## Negative or weak staining
| Diagnosis | Calponin | Other markers |
|---|---|---|
| **Breast** | | |
| Invasive carcinoma (tumour cells) | Negative{12502930} | Keratins; p63 in a minority{12502930} |
| Invasive papillary carcinoma | No myoepithelial layer{15762278} | ER, GATA3 |
| **Salivary gland** | | |
| Polymorphous adenocarcinoma | Negative{10458827} | S100, SOX10 |
| Acinic cell carcinoma, mucoepidermoid carcinoma | Negative{10458827} | DOG1 (acinic cell); p63 (mucoepidermoid) |
| **Soft tissue** | | |
| Gastrointestinal stromal tumour | Usually negative{10463476} | CD117, DOG1; h-caldesmon |
| Ewing sarcoma, neuroblastoma, alveolar rhabdomyosarcoma | Negative{12786895} | CD99, NKX2.2; PHOX2B; myogenin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Stromal myofibroblasts and small vessels next to invasive carcinoma are calponin positive and can be read as a myoepithelial layer. Calponin stained myofibroblasts in 76% of breast lesions in one series.{12502930} Look for p63 nuclei on the same rim before calling a nest in situ.
- Sclerosing lesions such as sclerosing adenosis, radial scar and sclerosed papilloma combine compressed glands with myofibroblast-rich stroma. Calponin-positive stroma can hide an attenuated myoepithelial layer, and distorted glands can mimic invasion; read calponin with p63 at high power.
- Myoepithelial markers are weaker around ductal carcinoma in situ than around normal ducts, so a gap in one marker is not proof of invasion. Confirm with a second marker.{18936688}
- Periductal myofibroblast cuffs in salivary duct carcinoma and adenocarcinoma NOS can mimic a retained myoepithelial layer.{10458827}
- Calponin is not specific for smooth muscle. Myofibroblastic lesions, synovial sarcoma and other sarcomas can be positive; calponin was found in 7 of 10 solitary fibrous tumours, 4 of 10 malignant peripheral nerve sheath tumours and 4 of 10 dermatofibrosarcomas.{12786895}
- Metaplastic (spindle cell) carcinoma of the breast can express myoepithelial markers, including calponin. Keratins and p63 are needed when a spindle cell lesion of the breast is calponin positive.

## Synonyms
[[x-names]]
`,
  sources: {
    "8430113": article({
      pmid: "8430113",
      title: "Expression of smooth muscle-specific proteins in myoepithelium and stromal myofibroblasts of normal and malignant human breast tissue",
      journal: "Proc Natl Acad Sci U S A",
      year: 1993,
      doi: "10.1073/pnas.90.3.999",
    }),
    "12502930": article({
      pmid: "12502930",
      title:
        "Immunohistochemical distinction of invasive from noninvasive breast lesions: a comparative study of p63 versus calponin and smooth muscle myosin heavy chain",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200301000-00009",
    }),
    "18936688": article({
      pmid: "18936688",
      title: "Phenotypic alterations in ductal carcinoma in situ-associated myoepithelial cells: biologic and diagnostic implications",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318180431d",
    }),
    "15762278": article({
      pmid: "15762278",
      title: "Myoepithelial cell staining patterns of papillary breast lesions: from intraductal papillomas to invasive papillary carcinomas",
      journal: "Am J Clin Pathol",
      year: 2005,
      doi: "10.1309/xg7tpq16dmjav8p1",
    }),
    "10458827": article({
      pmid: "10458827",
      title: "The myoepithelial immunophenotype in 135 benign and malignant salivary gland tumors other than pleomorphic adenoma",
      journal: "Arch Pathol Lab Med",
      year: 1999,
      doi: "10.5858/1999-123-0801-TMIIBA",
    }),
    "10463476": article({
      pmid: "10463476",
      title:
        "Calponin and h-caldesmon in soft tissue tumors: consistent h-caldesmon immunoreactivity in gastrointestinal stromal tumors indicates traits of smooth muscle differentiation",
      journal: "Mod Pathol",
      year: 1999,
      doi: null,
    }),
    "12786895": article({
      pmid: "12786895",
      title: "Calponin and h-caldesmon expression in synovial sarcoma; the use of calponin in diagnosis",
      journal: "Histopathology",
      year: 2003,
      doi: "10.1046/j.1365-2559.2003.01652.x",
    }),
  },
};
