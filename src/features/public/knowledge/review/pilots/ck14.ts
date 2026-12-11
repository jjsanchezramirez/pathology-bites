import type { Pilot } from "./types";
import { article } from "./sources";

/** CK14 (/m/ck14): a drafted marker review, not yet reviewed. */
export const CK14: Pilot = {
  slug: "ck14",
  gene: "KRT14",
  markdown: `## Overview
Keratin 14 (CK14) is a type I (acidic) intermediate filament protein encoded by *KRT14* in the type I keratin cluster on 17q21. It pairs with keratin 5 in basal keratinocytes and in other basal and myoepithelial cells, and with CK5, CK6 and CK17 it forms the group of basal keratins. CK14 is one of the keratins detected by 34βE12 (see HMWCK). Staining is cytoplasmic. The antibody is used mainly in breast pathology, to show myoepithelial cells, to characterise intraductal proliferations and to identify basal-like carcinoma, and in salivary gland and odontogenic lesions to show basal and myoepithelial differentiation. Germline *KRT14* mutations cause epidermolysis bullosa simplex.

## Normal tissue
Basal layer of the epidermis and squamous mucosa, outer root sheath of the hair follicle, myoepithelial cells of the breast and of salivary, sweat and lacrimal glands, and basal cells of the prostate and bronchus. In salivary glands, keratin 14 is expressed by duct cells as well as by myoepithelial cells.{14614625} In normal breast ducts and lobules a minority of luminal cells also stains. Simple glandular epithelia, hepatocytes and mesenchymal cells are negative.

> The myoepithelial layer of normal breast ducts and the basal layer of squamous epithelium serve as internal positive controls.

## Diagnostic use
### Breast: myoepithelial cells and invasion
CK14 outlines the myoepithelial layer around benign glands and in situ carcinoma. It is less specific than p63, calponin or smooth muscle myosin heavy chain, because luminal progenitor cells and basal-like carcinoma cells also express it. It is often used in a cocktail. In 44 cases stained with a p63, CK5/14 and CK7/18 cocktail to confirm or exclude invasion, myoepithelial cells were easily seen in 22 and absent in 22. The cocktail showed myoepithelial cells more clearly than p63 alone, since both nucleus and cytoplasm stained, and CK7/18 made single invasive cells easier to find.{25224390}

### Breast: usual ductal hyperplasia versus atypical ductal hyperplasia and DCIS
Usual ductal hyperplasia contains a mixture of CK5/14 positive cells and CK8/18 positive glandular cells, producing a mosaic pattern. Atypical ductal hyperplasia, lobular neoplasia and low-grade ductal carcinoma in situ (DCIS) are monotonous proliferations of CK8/18/19 positive glandular cells without CK14.{15254552} In 10 intraductal proliferations studied with the same cocktail, 3 showed the mosaic pattern of usual hyperplasia and 7 showed homogeneous CK7/18 staining that supported atypical hyperplasia or carcinoma in situ.{25224390} CK5/6 is used for the same purpose (see CK5/6).

### Basal-like breast carcinoma
- CK14 was expressed in 88 of 443 (20%) grade III invasive ductal carcinomas. CK14-positive tumours were more often ER negative and node negative, developed fewer bone and liver metastases with a trend towards more brain metastases, and had a worse outcome once metastatic.{17217540}
- CK14 is less sensitive than CK5. In a series of 995 breast cancers, tumours negative for ER and HER2 expressed CK5 in 61.7%, CK5/6 in 50.5%, CK14 in 24.2% and CK17 in 23%.{23588953} A negative CK14 therefore does not exclude a basal-like carcinoma; ER, HER2, CK5/6 and EGFR form the usual surrogate panel (see CK5/6).
- Metaplastic carcinoma, adenoid cystic carcinoma and adenomyoepithelioma also contain CK14-positive cells.

### Salivary gland tumours
Pleomorphic adenoma, basal cell adenoma, myoepithelioma, adenoid cystic carcinoma and epithelial-myoepithelial carcinoma show CK14 in their abluminal myoepithelial or basal cells, with CK7 in the luminal ductal cells. Because salivary duct cells also express keratin 14, CK14 alone does not establish myoepithelial differentiation; p63 or p40, SMA, calponin and S100 are added.{14614625} In 10 low-grade mucoepidermoid carcinomas, CK14 stained cells at the periphery of nests and cysts and CK7 stained cells lining lumina, while SMA, h-caldesmon and smooth muscle myosin heavy chain were negative. Adenoid cystic and epithelial-myoepithelial carcinomas in the same study contained true myoepithelial cells.{12021929}

### Odontogenic cysts and tumours
CK14 was present in all odontogenic epithelia of calcifying odontogenic cysts, odontomas, adenomatoid odontogenic tumours, calcifying epithelial odontogenic tumours and tooth germs in one study.{33384773} Ameloblastoma is also positive. In odontogenic keratocyst, one series found CK14 restricted to the basal cells with CK19 in the superficial cells and CK14-negative keratin lamellae,{17388930} while another found CK14 in all epithelial layers of 25 primary, recurrent and syndrome-associated lesions.{19915949} CK14 supports an odontogenic epithelial origin but does not separate the odontogenic entities from one another.

### Epidermolysis bullosa simplex
Epidermolysis bullosa simplex is an inherited blistering disease caused by fragility of basal keratinocytes. Two patients with the Dowling-Meara form carried point mutations in *KRT14*, and an engineered Arg125Cys mutant disrupted keratin filament networks in cultured keratinocytes.{1717157} Mutations in *KRT5* cause the same disease. Diagnosis rests on immunofluorescence mapping, electron microscopy and genetic testing rather than CK14 immunohistochemistry.

## Negative or weak staining
| Diagnosis | CK14 | Other markers |
|---|---|---|
| **Breast** | | |
| Atypical ductal hyperplasia, low-grade DCIS | Negative in neoplastic cells{15254552}{25224390} | ER (uniform), CK8/18 |
| Lobular carcinoma in situ | Negative in neoplastic cells{15254552} | E-cadherin loss |
| Carcinoma negative for ER and HER2 | Positive in only 24.2%{23588953} | CK5, CK5/6, EGFR |
| **Salivary** | | |
| Low-grade mucoepidermoid carcinoma | Peripheral cells only; no myoepithelial cells{12021929} | p63, MAML2 rearrangement |
| **Odontogenic** | | |
| Keratin lamellae of odontogenic keratocyst | Negative{17388930} | CK19 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CK14 is not specific for myoepithelial cells. Luminal progenitor cells in usual hyperplasia, squamous metaplasia and basal-like carcinoma cells are positive. CK14-positive cells inside an invasive nest are tumour cells and not a myoepithelial layer; confirm a myoepithelial rim with p63 and calponin or smooth muscle myosin heavy chain.
- A negative CK14 does not exclude a basal-like carcinoma, since only about a quarter of ER and HER2 negative tumours stained in a large series.{23588953}
- Residual benign luminal and myoepithelial cells in DCIS can stain and imitate a mosaic pattern. A minority of high-grade DCIS with a basal phenotype expresses CK14, so loss of CK14 supports atypia only in low-grade proliferations that agree with the morphology.
- In salivary tumours, duct cells as well as myoepithelial cells express keratin 14, and mucoepidermoid carcinoma has CK14-positive peripheral cells without myoepithelial differentiation.{14614625}{12021929}
- Reported CK14 distribution in odontogenic keratocyst varies between studies, so the staining pattern alone should not be used to classify a jaw cyst.{17388930}{19915949}

## Synonyms
[[x-names]]
`,
  sources: {
    "14614625": article({
      pmid: "14614625",
      title: "Plasmacytoid cells in salivary-gland pleomorphic adenomas: evidence of luminal cell differentiation",
      journal: "Virchows Arch",
      year: 2003,
      doi: "10.1007/s00428-003-0890-3",
    }),
    "25224390": article({
      pmid: "25224390",
      title: "The clinical use of a P63/cytokeratin7/18/cytokeratin5/14 antibody cocktail in diagnostic breast pathology",
      journal: "Ann Diagn Pathol",
      year: 2014,
      doi: "10.1016/j.anndiagpath.2014.08.007",
    }),
    "15254552": article({
      pmid: "15254552",
      title: "Different proliferative activity of the glandular and myoepithelial lineages in benign proliferative and early malignant breast diseases",
      journal: "Mod Pathol",
      year: 2004,
      doi: "10.1038/modpathol.3800082",
    }),
    "17217540": article({
      pmid: "17217540",
      title: "Basal-like grade III invasive ductal carcinoma of the breast: patterns of metastasis and long-term survival",
      journal: "Breast Cancer Res",
      year: 2007,
      doi: "10.1186/bcr1636",
    }),
    "23588953": article({
      pmid: "23588953",
      title: "Characteristics of basal cytokeratin expression in breast cancer",
      journal: "Breast Cancer Res Treat",
      year: 2013,
      doi: "10.1007/s10549-013-2518-x",
    }),
    "12021929": article({
      pmid: "12021929",
      title: "Low-grade mucoepidermoid carcinoma of salivary glands: characteristic immunohistochemical profile and evidence of striated duct differentiation",
      journal: "Virchows Arch",
      year: 2002,
      doi: "10.1007/s00428-001-0585-6",
    }),
    "33384773": article({
      pmid: "33384773",
      title: "Amelogenin in calcified matrices of odontogenic cysts and odontogenic tumors: An immunohistochemical study",
      journal: "J Dent Sci",
      year: 2021,
      doi: "10.1016/j.jds.2020.05.028",
    }),
    "17388930": article({
      pmid: "17388930",
      title: "Fine needle aspiration cytology as an additional tool in the diagnosis of odontogenic keratocyst",
      journal: "Cytopathology",
      year: 2007,
      doi: "10.1111/j.1365-2303.2007.00444.x",
    }),
    "19915949": article({
      pmid: "19915949",
      title: "Altered expression of cytokeratins in primary, recurrent and syndrome keratocystic odontogenic tumors",
      journal: "J Mol Histol",
      year: 2009,
      doi: "10.1007/s10735-009-9238-x",
    }),
    "1717157": article({
      pmid: "1717157",
      title: "Point mutations in human keratin 14 genes of epidermolysis bullosa simplex patients: genetic and functional analyses",
      journal: "Cell",
      year: 1991,
      doi: "10.1016/0092-8674(91)90051-y",
    }),
  },
};
