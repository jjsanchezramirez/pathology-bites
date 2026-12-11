import type { Pilot } from "./types";
import { article } from "./sources";

/** CK7 (/m/ck7): a drafted marker review, not yet reviewed. */
export const CK7: Pilot = {
  slug: "ck7",
  gene: "KRT7",
  markdown: `## Overview
Cytokeratin 7 (CK7) is a low molecular weight type II keratin encoded by *KRT7* on 12q13. Like CK20, it is largely restricted to epithelia and their tumours.{11007036} It is ordered mainly with CK20 to narrow the site of origin of a metastatic carcinoma, and in several organ-specific differentials.

## Normal tissue
Cytoplasmic staining of glandular and ductal epithelia: lung, breast, salivary gland, thyroid, bile ducts, pancreatic ducts, collecting ducts and distal tubules of the kidney, endometrium and endocervix. Urothelium and mesothelium are positive. Colonic and small intestinal epithelium are negative.{15371952} Hepatocytes and most stratified squamous epithelium are negative.

> Bile ducts in the liver and bronchiolar epithelium in the lung are internal positive controls; hepatocytes and alveolar macrophages are negative.

## Diagnostic use
### Carcinoma of unknown primary
In a tissue microarray study of 15,424 tumours, 52% were CK7 positive and 23% CK20 positive. Of the positive tumours, 64% expressed CK7 alone, 22% CK20 alone and 14% both.{35390310} The combination is most useful in CK20-positive tumours: CK7 negativity points to a colorectal origin, and CK7 positivity to urothelial or ovarian mucinous carcinoma.{35390310} In a carcinoma in the lung, ovary, liver or serosa, CK7 negativity favours a metastasis.{11937308}

| CK7 / CK20 | Usual primary sites |
|---|---|
| CK7 positive, CK20 negative | Lung adenocarcinoma, breast, thyroid, endometrium, non-mucinous ovarian carcinoma, salivary gland, mesothelioma |
| CK7 positive, CK20 positive | Urothelial carcinoma, pancreatic and biliary adenocarcinoma, gastric adenocarcinoma (about half), ovarian mucinous carcinoma |
| CK7 negative, CK20 positive | Colorectal adenocarcinoma, Merkel cell carcinoma |
| CK7 negative, CK20 negative | Hepatocellular, clear cell renal cell, prostatic and adrenal cortical carcinoma, germ cell tumours, most squamous cell carcinomas |

CK20 positivity was seen in 62% of pancreatic, 50% of gastric, 43% of biliary and 29% of urothelial carcinomas in a survey of 435 tumours.{11007036} The pattern narrows the differential; site-specific markers such as TTF-1, GATA3, PAX8, CDX2 and SATB2 identify the primary.

### Ovarian tumours
Colorectal carcinoma metastatic to the ovary was CK7 negative and CK20 positive in 94% of cases, while primary ovarian carcinomas were CK7 positive and CK20 negative apart from two mucinous carcinomas.{7543441} Primary ovarian mucinous carcinoma is usually CK7 positive with variable CK20.

### Small intestine and colorectum
All 24 primary small intestinal adenocarcinomas in one series expressed CK7, diffusely in 54%, whereas 22 of 23 colorectal carcinomas involving the small bowel were CK20 positive and only one showed focal CK7.{15371952}

### Renal tumours
Papillary renal cell carcinoma is usually CK7 positive. Chromophobe renal cell carcinoma and oncocytoma are both often positive, but staining is diffuse in chromophobe carcinoma and limited to scattered cells in oncocytoma.{22898056} Clear cell renal cell carcinoma is usually negative.

### Squamous cell carcinoma and mesothelioma
Most squamous cell carcinomas are CK7 negative, but 87% of cervical squamous cell carcinomas were positive. About two thirds of mesotheliomas are CK7 positive, and CK20 is virtually absent.{11007036}

## Negative or weak staining
| Diagnosis | CK7 | Other markers |
|---|---|---|
| **Gastrointestinal and hepatobiliary** | | |
| Colorectal adenocarcinoma | Usually negative | CK20, CDX2, SATB2 |
| Hepatocellular carcinoma | Negative | HepPar-1, arginase-1, glypican-3 |
| Well-differentiated neuroendocrine tumour, lung and gut | Usually negative{11007036} | Chromogranin, synaptophysin, INSM1 |
| **Genitourinary** | | |
| Prostatic adenocarcinoma | Negative{35390310} | NKX3.1, PSA, PSAP |
| Clear cell renal cell carcinoma | Usually negative | PAX8, CA9 |
| Renal oncocytoma | Scattered cells only{22898056} | CD117 |
| **Other** | | |
| Adrenal cortical carcinoma | Negative | SF-1, inhibin, melan-A |
| Germ cell tumours | Negative | SALL4, OCT4 |
| Merkel cell carcinoma | Negative{11007036} | CK20 (dot-like), neuroendocrine markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Colitis-associated colorectal carcinoma is often CK7 positive (59%, against 12% of sporadic adenocarcinomas in one series).{16609910} Do not exclude a colorectal primary on CK7 alone.
- CK20 loss is associated with microsatellite instability in colorectal and gastric adenocarcinoma.{35390310} A CK7-negative, CK20-negative carcinoma may still be colorectal; use SATB2 and CDX2.
- The CK7 profile of a metastasis can differ from its primary, particularly in ductal breast, lung and non-mucinous ovarian carcinoma.{11937308}
- Thresholds for positivity vary between studies, and focal staining is common. Report the extent rather than a bare positive or negative result.
- Toker cells of the nipple are CK7 positive and can mimic mammary Paget disease; Paget cells show cytological atypia and are usually HER2 positive.

## Synonyms
[[x-names]]
`,
  sources: {
    "11007036": article({
      pmid: "11007036",
      title: "Cytokeratin 7 and cytokeratin 20 expression in epithelial neoplasms: a survey of 435 cases",
      journal: "Mod Pathol",
      year: 2000,
      doi: "10.1038/modpathol.3880175",
    }),
    "15371952": article({
      pmid: "15371952",
      title:
        "Alteration of cytokeratin 7 and cytokeratin 20 expression profile is uniquely associated with tumorigenesis of primary adenocarcinoma of the small intestine",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000135520.72965.50",
    }),
    "35390310": article({
      pmid: "35390310",
      title: "Cytokeratin 7 and cytokeratin 20 expression in cancer: A tissue microarray study on 15,424 cancers",
      journal: "Exp Mol Pathol",
      year: 2022,
      doi: "10.1016/j.yexmp.2022.104762",
    }),
    "11937308": article({
      pmid: "11937308",
      title: "Cytokeratins 20 and 7 as biomarkers: usefulness in discriminating primary from metastatic adenocarcinoma",
      journal: "Eur J Cancer",
      year: 2002,
      doi: "10.1016/s0959-8049(02)00008-4",
    }),
    "7543441": article({
      pmid: "7543441",
      title: "Keratins 7 and 20 as diagnostic markers of carcinomas metastatic to the ovary",
      journal: "Hum Pathol",
      year: 1995,
      doi: "10.1016/0046-8177(95)90006-3",
    }),
    "22898056": article({
      pmid: "22898056",
      title:
        "Role of carbonic anhydrase IX, α-methylacyl coenzyme a racemase, cytokeratin 7, and galectin-3 in the evaluation of renal neoplasms: a tissue microarray immunohistochemical study",
      journal: "Ann Diagn Pathol",
      year: 2013,
      doi: "10.1016/j.anndiagpath.2012.07.002",
    }),
    "16609910": article({
      pmid: "16609910",
      title: "Cytokeratin 7/20 and mucin core protein expression in ulcerative colitis-associated colorectal neoplasms",
      journal: "Virchows Arch",
      year: 2006,
      doi: "10.1007/s00428-006-0188-3",
    }),
  },
};
