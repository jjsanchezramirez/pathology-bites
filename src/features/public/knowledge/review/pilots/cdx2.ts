import type { Pilot } from "./types";
import { article } from "./sources";

/** CDX2 (/m/protein-cdx2): a drafted marker review, not yet reviewed. */
export const CDX2: Pilot = {
  slug: "protein-cdx2",
  gene: "CDX2",
  markdown: `## Overview
CDX2 is a caudal-type homeobox transcription factor encoded by *CDX2* on 13q12.2. It directs the development of the intestine and maintains intestinal differentiation in the adult, and only nuclear staining is read. In diagnostic work it marks intestinal-type epithelium, whether native, metaplastic or neoplastic, and it is used with CK7, CK20 and SATB2 to assign a gastrointestinal origin to a metastatic carcinoma. CDX2 is sensitive for intestinal differentiation but is shared by upper gastrointestinal, pancreatobiliary and several extraintestinal tumours with intestinal features. SATB2 is narrower and favours the lower gastrointestinal tract (see SATB2).

## Normal tissue
Strong nuclear staining of the epithelium of the small and large intestine from the duodenum to the rectum, including absorptive, goblet, Paneth and endocrine cells.{12604886} Gastric mucosa, oesophageal squamous and columnar mucosa, liver, pancreas, lung, breast and kidney are negative. Intestinal metaplasia in the stomach and oesophagus acquires nuclear CDX2.{14576477}

> Colonic or duodenal crypts in the section are the internal positive control. Gastric foveolar epithelium without metaplasia is negative.

## Diagnostic use
### Colorectal adenocarcinoma
In a survey of 476 primary and metastatic carcinomas, CDX2 stained 76% to 100% of tumour cells in all but one of 89 colorectal and duodenal adenocarcinomas. Gastric, gastro-oesophageal and pancreatic adenocarcinomas and cholangiocarcinomas showed heterogeneous staining, with most tumours positive in a minority of cells, and hepatocellular carcinomas were negative.{12604886} Uniform, diffuse staining is the pattern that points to an intestinal primary; focal staining is common in other gastrointestinal tumours.

### Loss in colorectal carcinoma
- Reduced or absent CDX2 was seen in 13 of 15 (87%) large cell minimally differentiated (medullary-type) colonic carcinomas, against 1 of 25 (4%) conventional adenocarcinomas. Nine of the 15 minimally differentiated tumours were MSI-high.{11733373}
- In 220 colorectal carcinomas, CDX2 loss was associated with right-sided location, higher grade and lymphatic invasion. Loss was 100% specific for mismatch repair deficiency and 92% specific for *BRAF* V600E, and it marked tumours of the serrated, CIMP-high pathway.{24166180}
- CDX2 loss is prognostic. Of 2,115 colon cancers, 4.1% lacked CDX2. In a validation set of 314 patients, CDX2-negative tumours had lower 5-year disease-free survival (hazard ratio 2.42), independent of stage and grade. In a pooled analysis, patients with stage II CDX2-negative tumours who received adjuvant chemotherapy had 91% 5-year disease-free survival, against 56% without it.{26789870}

### Carcinoma of unknown primary
CDX2 is read with CK7 and CK20 (see CK7 and CK20). A CK7-negative, CK20-positive, diffusely CDX2-positive carcinoma is most often colorectal. CK7-positive tumours with CDX2 include gastric, pancreatobiliary, ovarian mucinous, bladder and lung enteric adenocarcinomas. In 422 pulmonary metastases, CDX2 stained 99% of colorectal metastases, 40% of pancreatic metastases and all other gastrointestinal metastases, but it also stained 25% to 50% of TTF-1-negative non-mucinous primary lung adenocarcinomas, together with CDH17 and GPA33. SATB2 and CK20 were more specific in that setting.{37349623}

### Upper gastrointestinal tract
CDX2 was present in all 72 samples of Barrett epithelium, including those with dysplasia or adenocarcinoma, and in 10 of 13 junctional biopsies with equivocal histological features of Barrett epithelium. Staining diminished or was focally lost in some high-grade dysplasias and adenocarcinomas.{14576477} Goblet cells remain the diagnostic requirement; CDX2 supports intestinal metaplasia but does not replace morphology. Gastric intestinal metaplasia and intestinal-type gastric adenocarcinoma are often positive, and diffuse-type gastric carcinoma is often negative or focal.

### Extraintestinal tumours with intestinal differentiation
- Primary adenocarcinoma of the urinary bladder was CDX2 positive in every case, and ovarian mucinous carcinoma in 64%.{12604886} PAX8 and SATB2 help separate ovarian from metastatic gastrointestinal mucinous tumours (see PAX8 and SATB2).
- All 10 sinonasal intestinal-type adenocarcinomas in one series were positive for CDX2, CK20 and villin, and 6 were also CK7 positive. Non-intestinal sinonasal and nasopharyngeal adenocarcinomas were negative.{15333652}
- Pulmonary adenocarcinoma with enteric differentiation most often expressed CDX2 and CK7, with an inverse relationship between TTF-1 and intestinal markers; more than 60% had *KRAS* mutations.{27753661} Invasive mucinous adenocarcinoma of the lung is often TTF-1 and napsin A negative and can express CDX2 (see TTF-1 and napsin A).
- Intestinal-type glands in mature teratoma are CDX2 positive.

### Neuroendocrine tumours
Serotonin-producing enterochromaffin cell tumours of the jejunum, ileum and appendix are usually CDX2 positive, and their liver metastases keep the stain. In the original survey, 58% of gastrointestinal carcinoids were negative, reflecting the mixture of sites.{12604886} Rectal L-cell tumours are often negative or weak, and SATB2 is the better marker for them (see SATB2). Lung and pancreatic neuroendocrine tumours are usually negative, although a minority of pancreatic tumours stain.

## Negative or weak staining
| Diagnosis | CDX2 | Other markers |
|---|---|---|
| **Gastrointestinal** | | |
| Medullary and MSI-high colorectal carcinoma | Reduced or absent in 87% of minimally differentiated tumours{11733373} | SATB2, mismatch repair proteins, calretinin |
| Diffuse-type gastric carcinoma | Often negative or focal | CK7, E-cadherin loss |
| Hepatocellular carcinoma | Negative{12604886} | HepPar-1, arginase-1, glypican-3 |
| **Thoracic** | | |
| Non-mucinous lung adenocarcinoma | Usually negative; positive in a subset of TTF-1-negative tumours{37349623} | TTF-1, napsin A |
| Pulmonary neuroendocrine tumours | Usually negative | TTF-1 (variable), OTP |
| **Other** | | |
| Breast, head and neck, genitourinary and non-mucinous gynaecological carcinomas | Rare positive cases{12604886} | GATA3, p40, PAX8 |
| Non-intestinal sinonasal adenocarcinoma | Negative{15333652} | CK7, SOX10 (salivary-type) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Morules in endometrioid proliferations of the uterus and ovary show diffuse nuclear CDX2 with nuclear β-catenin and CD10, and are usually ER and p63 negative. Ordinary squamous differentiation is CDX2 negative or focal.{18752499} Strong CDX2 in an endometrioid carcinoma with morules does not indicate an intestinal metastasis (see β-catenin).
- CDX2 expression was found in the leukaemic cells of 90% of patients with acute myeloid leukaemia and not in normal haematopoietic stem and progenitor cells.{17347684} Nuclear staining of a myeloid sarcoma or blast infiltrate can be misread as carcinoma; check CD45, MPO and keratins.
- Focal or weak staining is common in gastric, pancreatic and biliary adenocarcinomas. Only diffuse, strong staining favours an intestinal primary.{12604886}
- A CDX2-negative colorectal carcinoma is usually poorly differentiated, medullary, right-sided or mismatch repair deficient.{11733373}{24166180} Add SATB2 and CK20 before excluding a colorectal origin.
- Ovarian mucinous tumours and primary bladder adenocarcinoma express CDX2,{12604886} and lung adenocarcinomas with enteric differentiation share the colorectal profile apart from CK7.{27753661} Clinical and radiological correlation is needed.

## Synonyms
[[x-names]]
`,
  sources: {
    "12604886": article({
      pmid: "12604886",
      title: "CDX2, a highly sensitive and specific marker of adenocarcinomas of intestinal origin: an immunohistochemical survey of 476 primary and metastatic carcinomas",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200303000-00003",
    }),
    "14576477": article({
      pmid: "14576477",
      title: "Cdx2 as a marker of epithelial intestinal differentiation in the esophagus",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200311000-00006",
    }),
    "11733373": article({
      pmid: "11733373",
      title: "Loss of CDX2 expression and microsatellite instability are prominent features of large cell minimally differentiated carcinomas of the colon",
      journal: "Am J Pathol",
      year: 2001,
      doi: "10.1016/S0002-9440(10)63074-X",
    }),
    "24166180": article({
      pmid: "24166180",
      title:
        "Possible role of Cdx2 in the serrated pathway of colorectal cancer characterized by BRAF mutation, high-level CpG Island methylator phenotype and mismatch repair-deficiency",
      journal: "Int J Cancer",
      year: 2014,
      doi: "10.1002/ijc.28564",
    }),
    "26789870": article({
      pmid: "26789870",
      title: "CDX2 as a Prognostic Biomarker in Stage II and Stage III Colon Cancer",
      journal: "N Engl J Med",
      year: 2016,
      doi: "10.1056/NEJMoa1506597",
    }),
    "37349623": article({
      pmid: "37349623",
      title: "Diagnostic gastrointestinal markers in primary lung cancer and pulmonary metastases",
      journal: "Virchows Arch",
      year: 2024,
      doi: "10.1007/s00428-023-03583-w",
    }),
    "15333652": article({
      pmid: "15333652",
      title: "Expression pattern of CK7, CK20, CDX-2, and villin in intestinal-type sinonasal adenocarcinoma",
      journal: "J Clin Pathol",
      year: 2004,
      doi: "10.1136/jcp.2004.016964",
    }),
    "27753661": article({
      pmid: "27753661",
      title: "Pulmonary Adenocarcinoma With Enteric Differentiation: Immunohistochemistry and Molecular Morphology",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2018,
      doi: "10.1097/PAI.0000000000000440",
    }),
    "18752499": article({
      pmid: "18752499",
      title: "Morules in endometrioid proliferations of the uterus and ovary consistently express the intestinal transcription factor CDX2",
      journal: "Histopathology",
      year: 2008,
      doi: "10.1111/j.1365-2559.2008.03083.x",
    }),
    "17347684": article({
      pmid: "17347684",
      title: "The homeobox gene CDX2 is aberrantly expressed in most cases of acute myeloid leukemia and promotes leukemogenesis",
      journal: "J Clin Invest",
      year: 2007,
      doi: "10.1172/JCI30182",
    }),
  },
};
