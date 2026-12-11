import type { Pilot } from "./types";
import { article } from "./sources";

/** CEA (/m/cea): a drafted marker review, not yet reviewed. */
export const CEA: Pilot = {
  slug: "cea",
  gene: "CEACAM5",
  markdown: `## Overview
Carcinoembryonic antigen (CEA) is a heavily glycosylated, GPI-anchored cell surface protein encoded by *CEACAM5* on 19q13. It belongs to the CEA subgroup of a large gene family within the immunoglobulin superfamily, which also includes biliary glycoprotein (CEACAM1, the primordial member of the family) and nonspecific cross-reacting antigen (CEACAM6). CEA is a serum tumour marker for colorectal and some other carcinomas.{10202129} Monoclonal antibodies are raised against CEACAM5 itself. Polyclonal antisera also bind related family members, chiefly biliary glycoprotein and nonspecific cross-reacting antigen, and so stain bile canaliculi and granulocytes. The two reagents are not interchangeable, and a report should state which was used.

## Normal tissue
In the colon, CEA and its relatives are expressed by columnar and goblet cells at the luminal surface and in the upper crypts, with little expression at the crypt base. The protein sits in the apical glycocalyx, so staining is concentrated along the luminal border.{10436421} Weaker apical staining is seen in the small intestine, gastric foveolae, pancreatic and biliary ducts and the luminal border of eccrine ducts. Thyroid C cells and C-cell nodules are positive.{2587568} With polyclonal antisera, bile canaliculi and neutrophils also stain. Mesothelium, hepatocytes (with monoclonal antibodies), endometrium and most mesenchymal tissues are negative.

> Normal colonic surface epithelium is the usual positive control. Granulocytes react with many polyclonal antisera through cross-reacting family members, so they do not serve as a control for a monoclonal antibody.

## Diagnostic use
### Adenocarcinoma versus epithelioid mesothelioma
In 60 epithelioid pleural mesotheliomas and 50 lung adenocarcinomas, CEA stained 88% of the adenocarcinomas and none of the mesotheliomas. CEA was among the best negative markers for mesothelioma, and a panel of calretinin and CK5/6 (or WT1) with CEA and MOC-31 was recommended.{12883236} Consensus guidelines call for panels with both mesothelial and carcinoma markers, each with a sensitivity or specificity above 80% for the lesion in question, and suggest that more than 10% of cells stain before a cytoplasmic or membranous marker is called positive.{28686500}

### Hepatocellular carcinoma: the canalicular pattern
Polyclonal CEA outlines the bile canaliculi between tumour cells in hepatocellular carcinoma. In 42 hepatocellular carcinomas, 9 cholangiocarcinomas and 56 metastatic adenocarcinomas, a canalicular pattern with polyclonal CEA, CD10 or villin was specific for hepatocellular carcinoma though not sensitive, and absence of monoclonal CEA was characteristic of hepatocellular carcinoma.{12514785} On liver aspirates, canalicular polyclonal CEA was seen in 13 of 18 hepatocellular carcinomas and in none of 33 metastatic adenocarcinomas, while monoclonal CEA stained 27 of 33 metastatic adenocarcinomas and no hepatocellular carcinoma.{16780018} Diffuse cytoplasmic staining with either reagent favours adenocarcinoma, including cholangiocarcinoma.

### Endocervical versus endometrial adenocarcinoma
In 26 usual-type endocervical and 30 endometrioid endometrial adenocarcinomas, CEA was positive in 96% of endocervical tumours, mostly with diffuse membranous and cytoplasmic staining. Endometrial tumours were positive in 70%, but staining was largely confined to squamous areas, and only 12 showed focal membranous staining of the glands. Vimentin stained 29 of 30 endometrial and 2 of 26 endocervical tumours, and ER showed diffuse staining in 28 of 30 endometrial tumours and was negative or focal and weak in the endocervical tumours.{11781517} In a tissue microarray of 57 cervical and 84 endometrial adenocarcinomas, fully concordant profiles (CEA positive with ER and vimentin negative, or the reverse) were highly specific, but most tumours had an intermediate profile.{12647218} Diffuse block-type p16 is added to the panel (see p16 and ER). HPV-independent endocervical adenocarcinomas, such as gastric type, do not follow the usual-type profile.

### Medullary thyroid carcinoma
Monoclonal CEA stains medullary thyroid carcinoma with diffuse cytoplasmic and occasional membranous staining. With three antibodies recognising one epitope group, all 22 medullary carcinomas were positive, while papillary, follicular and anaplastic carcinomas were negative with every antibody tested.{2587568} CEA is used with calcitonin, chromogranin and TTF-1. It helps when calcitonin staining is weak, and it separates medullary carcinoma from parathyroid and paraganglionic tumours and from metastatic well-differentiated neuroendocrine tumours, which are usually CEA negative.

### Colorectal and other adenocarcinomas
- Colorectal adenocarcinoma is diffusely positive, with luminal and cytoplasmic staining that is often strongest at the luminal surface and in intraglandular necrotic debris.
- Gastric, pancreatic, biliary, lung, mucinous and endocervical adenocarcinomas are often positive. Lung adenocarcinomas were positive in 88% of 50 cases in one series.{12883236}
- Extramammary Paget disease is usually positive, and breast carcinoma is variably positive.
- CEA indicates glandular differentiation in general and does not indicate a site. CK7, CK20, CDX2 and SATB2 are used for that purpose (see CK7 and CK20).

## Negative or weak staining
| Diagnosis | Monoclonal CEA | Other markers |
|---|---|---|
| **Serosa** | | |
| Epithelioid mesothelioma | Negative in all 60 cases{12883236} | Calretinin, CK5/6, WT1, D2-40 |
| **Liver** | | |
| Hepatocellular carcinoma | Negative; canalicular pattern with polyclonal CEA{16780018} | HepPar1, arginase-1, glypican-3 |
| **Gynaecological** | | |
| Endometrioid carcinoma of the endometrium | Negative or focal in glands; positive in squamous areas{11781517} | ER, vimentin |
| Serous carcinoma of the ovary | Usually negative or focal | WT1, PAX8 |
| **Other** | | |
| Renal cell carcinoma | Usually negative | PAX8, CA IX |
| Prostatic adenocarcinoma | Usually negative | NKX3.1, PSA |
| Adrenal cortical carcinoma | Negative | SF1, inhibin |
| Papillary and follicular thyroid carcinoma | Negative{2587568} | Thyroglobulin, TTF-1, PAX8 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Polyclonal CEA cross-reacts with biliary glycoprotein and nonspecific cross-reacting antigen. Granulocytes, bile canaliculi and some benign epithelia stain, so use a monoclonal antibody for the mesothelioma and metastatic carcinoma questions and polyclonal CEA only for the canalicular pattern.
- Squamous areas and morules in endometrioid carcinoma are CEA positive. Score only the glandular component before favouring an endocervical primary.{11781517}
- Rare mesotheliomas have been reported as CEA positive, and many carcinomas are only focally positive. Use a panel that contains both mesothelial and carcinoma markers.{28686500}
- Mucin, necrotic debris and edge artefact can take up the stain. Count only staining of tumour cells.
- Antibodies that recognise different CEA epitopes do not perform equally: some clones missed up to 5 of 22 medullary carcinomas.{2587568} Confirm with calcitonin.
- CEA positivity does not establish a colorectal primary; mucinous carcinomas of many sites are positive.

## Synonyms
[[x-names]]
`,
  sources: {
    "10202129": article({
      pmid: "10202129",
      title: "The carcinoembryonic antigen (CEA) family: structures, suggested functions and expression in normal and malignant tissues",
      journal: "Semin Cancer Biol",
      year: 1999,
      doi: "10.1006/scbi.1998.0119",
    }),
    "10436421": article({
      pmid: "10436421",
      title:
        "Four carcinoembryonic antigen subfamily members, CEA, NCA, BGP and CGM2, selectively expressed in the normal human colonic epithelium, are integral components of the fuzzy coat",
      journal: "Tumour Biol",
      year: 1999,
      doi: "10.1159/000030075",
    }),
    "2587568": article({
      pmid: "2587568",
      title: "Carcinoembryonic antigen in medullary thyroid carcinoma: an immunohistochemical study applying six novel monoclonal antibodies",
      journal: "Mod Pathol",
      year: 1989,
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
    "12514785": article({
      pmid: "12514785",
      title: "Comparative immunohistochemical profile of hepatocellular carcinoma, cholangiocarcinoma, and metastatic adenocarcinoma",
      journal: "Hum Pathol",
      year: 2002,
      doi: "10.1053/hupa.2002.130104",
    }),
    "16780018": article({
      pmid: "16780018",
      title: "HepPar1, MOC-31, pCEA, mCEA and CD10 for distinguishing hepatocellular carcinoma vs. metastatic adenocarcinoma in liver fine needle aspirates",
      journal: "Acta Cytol",
      year: 2006,
      doi: "10.1159/000325951",
    }),
    "11781517": article({
      pmid: "11781517",
      title:
        "A panel of immunohistochemical stains, including carcinoembryonic antigen, vimentin, and estrogen receptor, aids the distinction between primary endometrial and endocervical adenocarcinomas",
      journal: "Int J Gynecol Pathol",
      year: 2002,
      doi: "10.1097/00004347-200201000-00003",
    }),
    "12647218": article({
      pmid: "12647218",
      title: "Immunoprofile of cervical and endometrial adenocarcinomas using a tissue microarray",
      journal: "Virchows Arch",
      year: 2003,
      doi: "10.1007/s00428-002-0752-4",
    }),
  },
};
