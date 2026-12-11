import type { Pilot } from "./types";
import { article } from "./sources";

/** p63 (/m/p63): a drafted marker review, not yet reviewed. */
export const P63: Pilot = {
  slug: "p63",
  gene: "TP63",
  markdown: `## Overview
p63 is a nuclear transcription factor of the p53 family encoded by *TP63* on 3q27 to 3q29. The gene produces several isoforms; those lacking the N-terminal transactivation domain (ΔNp63) predominate in the basal cells of stratified and glandular epithelia.{9774969} The standard antibody (clone 4A4) detects all isoforms, while p40 detects ΔNp63 only.{22056955} p63 is used as a squamous and urothelial marker and to show basal and myoepithelial cells in the prostate and breast.

## Normal tissue
Nuclear staining of the basal cells of the epidermis, cervix, urothelium and prostate.{9774969} Myoepithelial cells of the breast are positive, while luminal cells and stromal myofibroblasts are negative.{11474290} Myoepithelial cells of salivary and sweat glands and basal cells of the bronchial epithelium are also positive. Scattered germinal centre cells can stain.{16082248}

> Basal cells of benign prostatic glands, and the myoepithelial layer of normal breast ducts and lobules, serve as internal positive controls.

## Diagnostic use
### Squamous and urothelial carcinoma
In a series of poorly differentiated carcinomas, p63 stained 81% of squamous cell carcinomas, 70% of urothelial carcinomas and 14% of other carcinomas. Combined p63 and CK5/6 positivity had a specificity of 0.96 for squamous origin, and all mesotheliomas were p63 negative.{11764070}

### Squamous cell carcinoma of the lung
p63 stained all pulmonary squamous cell carcinomas but also 31% of adenocarcinomas and 54% of large cell lymphomas. p40 was equally sensitive and stained only 3% of adenocarcinomas, in no more than 5% of tumour cells, and no lymphomas.{22056955} Use p40 rather than p63 to classify non-small cell carcinoma in small biopsies.

### Prostate needle biopsies
Carcinoma lacks basal cells and is p63 negative. p63 stains benign basal cells more consistently than 34βE12, particularly in transurethral resections. Benign glands without basal cell staining occur with either marker (more than two such glands in 9% of cores with p63 and 23% with 34βE12).{12218572} Absence of basal cells in a few glands therefore supports carcinoma only together with morphology and AMACR.

### Breast lesions
p63 forms a continuous basal rim in benign lesions and a discontinuous rim around ductal and lobular carcinoma in situ. Invasive carcinomas lack this rim. p63 is more specific than smooth muscle actin or calponin, which also stain stromal myofibroblasts.{11474290}

### Lymphomas and soft tissue tumours
Nuclear p63 was found in 32% of 172 diffuse large B-cell lymphomas in one series{16082248} and in 54% of large cell lymphomas in another.{22056955} In a poorly differentiated tumour, exclude lymphoma before reading p63 as evidence of squamous differentiation. Most soft tissue tumours are negative. In a series of 650 tumours, a subset of myoepitheliomas and myoepithelial carcinomas, cellular neurothekeomas, perineuriomas, Ewing sarcomas, diffuse-type giant cell tumours and giant cell tumours of soft parts were positive.{22031315}

## Negative or weak staining
| Diagnosis | p63 | Other markers |
|---|---|---|
| **Carcinomas and mesothelioma** | | |
| Lung adenocarcinoma | Focal in 31%{22056955} | TTF-1, napsin A; p40 negative or focal |
| Mesothelioma | Negative{11764070} | Calretinin, WT1, D2-40 |
| Invasive breast carcinoma of no special type | Usually negative; focal in about 5%{11474290} | GATA3, ER |
| Prostatic adenocarcinoma | Negative; rarely diffuse{18300803} | AMACR, NKX3.1 |
| **Mesenchymal tumours** | | |
| Leiomyosarcoma, gastrointestinal stromal tumour | Negative{22031315} | Desmin, KIT, DOG1 |
| Schwannoma, neurofibroma | Negative{22031315} | S100, SOX10 |
| Angiosarcoma, solitary fibrous tumour | Negative{22031315} | ERG, STAT6 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- p63 positivity in a lung tumour does not establish squamous differentiation. Adenocarcinomas and large cell lymphomas can be positive; p40 avoids most of these errors.{22056955}
- Rare prostatic adenocarcinomas show diffuse p63 in the tumour cells rather than a basal layer. These glands often have atrophic cytoplasm, hyperchromatic nuclei and nucleoli, and can be mistaken for atrophy or basal cell proliferation. High molecular weight keratin is negative and AMACR positive.{18300803}
- Invasive breast carcinomas with p63-positive tumour cells include adenoid cystic carcinoma and carcinoma with squamous metaplasia.{11474290} Positive cells within an invasive lesion are not a myoepithelial layer.
- A patchy or discontinuous myoepithelial layer around in situ carcinoma can be missed in a single section. Confirm the absence of myoepithelial cells with a second marker, such as calponin or smooth muscle myosin heavy chain.
- Count only nuclear staining.

## Synonyms
[[x-names]]
`,
  sources: {
    "9774969": article({
      pmid: "9774969",
      title: "p63, a p53 homolog at 3q27-29, encodes multiple products with transactivating, death-inducing, and dominant-negative activities",
      journal: "Mol Cell",
      year: 1998,
      doi: "10.1016/s1097-2765(00)80275-0",
    }),
    "22056955": article({
      pmid: "22056955",
      title: "p40 (ΔNp63) is superior to p63 for the diagnosis of pulmonary squamous cell carcinoma",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2011.173",
    }),
    "11474290": article({
      pmid: "11474290",
      title: "p63, a p53 homologue, is a selective nuclear marker of myoepithelial cells of the human breast",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200108000-00010",
    }),
    "16082248": article({
      pmid: "16082248",
      title: "Expression of p63 in diffuse large B-cell lymphoma",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2005,
      doi: "10.1097/01.pai.0000142160.52670.ce",
    }),
    "11764070": article({
      pmid: "11764070",
      title:
        "Value of p63 and cytokeratin 5/6 as immunohistochemical markers for the differential diagnosis of poorly differentiated and undifferentiated carcinomas",
      journal: "Am J Clin Pathol",
      year: 2001,
      doi: "10.1309/21TW-2NDG-JRK4-PFJX",
    }),
    "12218572": article({
      pmid: "12218572",
      title: "Comparison of the basal cell-specific markers, 34betaE12 and p63, in the diagnosis of prostate cancer",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200209000-00006",
    }),
    "22031315": article({
      pmid: "22031315",
      title: "p63 immunohistochemical staining is limited in soft tissue tumors",
      journal: "Am J Clin Pathol",
      year: 2011,
      doi: "10.1309/AJCPXNUC7JZSKWEU",
    }),
    "18300803": article({
      pmid: "18300803",
      title: "Aberrant diffuse expression of p63 in adenocarcinoma of the prostate on needle biopsy and radical prostatectomy: report of 21 cases",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318157020e",
    }),
  },
};
