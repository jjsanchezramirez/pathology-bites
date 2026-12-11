import type { Pilot } from "./types";
import { article } from "./sources";

/** CAIX (/m/caix): a drafted marker review, not yet reviewed. */
export const CAIX: Pilot = {
  slug: "caix",
  gene: "CA9",
  markdown: `## Overview
Carbonic anhydrase IX (CAIX, CA9) is a transmembrane zinc enzyme encoded by *CA9* on 9p13. It converts carbon dioxide and water to bicarbonate and a proton at the cell surface, which lets tumour cells keep a neutral internal pH in an acidic environment. Its transcription is driven by hypoxia-inducible factor (HIF). In clear cell renal cell carcinoma, loss of *VHL* stabilises HIF regardless of oxygen supply, so CAIX is expressed throughout the tumour, while most other tissues express it only where they are hypoxic.{20709527} Staining is membranous. The antibody is used mainly to classify renal tumours and to identify metastatic clear cell renal cell carcinoma, and the distribution of staining matters as much as its presence.

## Normal tissue
Normal renal tubules are negative.{20709527} Gastric mucosa shows abundant basolateral membranous staining, and intestinal and gallbladder epithelium also stain at the basolateral surface.{9024293} Bile duct epithelium can also be positive. Other normal adult tissues are usually negative unless hypoxic.

> Gastric mucosa is a convenient external positive control. In a renal tumour, the adjacent normal kidney is a negative control, and staining that is limited to cells next to necrosis or haemorrhage does not count as diffuse expression.

## Diagnostic use
### Clear cell renal cell carcinoma
- Expression is diffuse, strong and complete around the membrane of each cell, giving a box-like outline.
- In 119 clear cell renal cell carcinomas, 93% showed diffuse staining in more than 50% of cells and 4% were negative.{32639054} In 95 tumours on a tissue microarray, two antibodies (M75 and NB100-417) each gave diffuse staining in 94%, with agreement in 96% of cases. Diffuse staining was seen in more than 95% of low-grade tumours and in 84% to 88% of high-grade tumours.{18300814}
- All 30 clear cell carcinomas on whole sections were positive, while all 50 chromophobe carcinomas and all 17 oncocytomas were negative.{18941400} CAIX is therefore useful against chromophobe carcinoma and oncocytoma in clear or eosinophilic tumours (see CD117 and CK7).

### Clear cell papillary renal cell tumour
All clear cell papillary (tubulopapillary) tumours in one series were diffusely positive but with a cup-like pattern: the basal and lateral membranes stain and the luminal surface is spared.{32639054} In 18 such tumours sampled by needle, CK7 was positive in 100%, CAIX in 100% with the cup-like pattern, CD10 in 53% and AMACR in 35%.{33036062} Diffuse CK7 with cup-like CAIX and usually negative AMACR favours this tumour over clear cell carcinoma, which is usually CK7 negative with box-like CAIX.

### Papillary and other renal cell carcinomas
- Of papillary renal cell carcinomas, 67% showed rare or focal staining (up to 50% of cells) and 33% were negative.{32639054} Staining in papillary carcinoma is concentrated around necrosis and haemorrhage, not spread through the tumour.
- In the same study, 53% of *TFE3*-rearranged (Xp11.2) carcinomas were negative, 6% stained diffusely and 12% focally, and 2 of 8 fumarate hydratase-deficient carcinomas stained diffusely. Oncocytomas and eosinophilic solid and cystic carcinomas were all negative.{32639054} Diffuse CAIX is sensitive for clear cell carcinoma but not fully specific.
- Collecting duct carcinoma, tubulocystic carcinoma and mucinous tubular and spindle cell carcinoma were negative, while 27 of 30 urothelial carcinomas were positive.{18941400}

### Metastatic clear cell renal cell carcinoma
CAIX with PAX8 supports metastatic clear cell renal cell carcinoma in a carcinoma of unknown primary with clear cells, especially in lung, bone, adrenal and brain. CD10 adds proximal tubular lineage (see CD10). Against adrenal cortical neoplasms, PAX8 and CAIX are positive in renal carcinoma and SF-1 in cortical tumours (see SF-1). Against epithelioid mesothelioma CAIX does not help: all 40 pleural epithelioid mesotheliomas were positive, compared with 71% of 55 renal cell carcinomas, whereas PAX8 was positive in 89% of the carcinomas and in no mesothelioma.{23503645}

### Hypoxic and other tumours
- Many carcinomas express CAIX in hypoxic areas. In 79 head and neck squamous cell carcinomas, staining was located around necrosis and began a median of 80 micrometres from the nearest blood vessel.{11431368}
- In 68 cervical carcinomas, the extent of staining correlated with tumour hypoxia measured by needle electrodes, and in 130 squamous cell carcinomas of the cervix it was an independent adverse prognostic factor after radiotherapy.{11522632}
- Haemangioblastomas in von Hippel-Lindau disease show high expression, and gliomas express more with increasing grade.{16212811} CAIX therefore does not separate haemangioblastoma from metastatic clear cell renal cell carcinoma (see inhibin).

## Negative or weak staining
| Diagnosis | CAIX | Other markers |
|---|---|---|
| **Renal tumours** | | |
| Chromophobe renal cell carcinoma | Negative in 50 of 50{18941400}; rare cells in 7%{32639054} | CD117, CK7 (diffuse) |
| Oncocytoma | Negative{18941400}{32639054} | CD117, CK7 (scattered cells) |
| Papillary renal cell carcinoma | Negative in 33%, focal in 67%{32639054}; often perinecrotic | CK7, AMACR |
| *TFE3*-rearranged renal cell carcinoma | Negative in 53%{32639054} | TFE3, cathepsin K |
| Collecting duct carcinoma | Negative{18941400} | PAX8, high molecular weight keratin |
| **Other tumours** | | |
| Adrenal cortical neoplasms | Usually negative | SF-1, inhibin, melan-A |
| Gastric adenocarcinoma | Lost or reduced compared with normal mucosa{9024293} | CDX2, keratins |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Staining next to necrosis, haemorrhage or an ulcer reflects hypoxia, not lineage. Squamous cell carcinoma,{11431368} papillary renal cell carcinoma and many other tumours stain in this distribution. Count only diffuse membranous staining away from necrosis as support for clear cell renal cell carcinoma.
- Focal or patchy staining is seen in a subset of many renal carcinomas, including *TFE3*-rearranged and fumarate hydratase-deficient tumours.{32639054} A high-grade tumour with partial CAIX should prompt TFE3 and FH staining.
- Urothelial carcinoma of the renal pelvis is usually CAIX positive and can be mistaken for high-grade clear cell carcinoma.{18941400} GATA3, p63 and high molecular weight keratin help.
- The cup-like pattern of clear cell papillary renal cell tumour is easy to read as box-like on a small biopsy. Read it with CK7 and AMACR.{33036062}
- High-grade clear cell carcinomas lose diffuse staining more often than low-grade tumours,{18300814} so focal CAIX does not exclude clear cell carcinoma in a metastasis.
- Mesothelioma, haemangioblastoma and gastric or biliary epithelium are positive.{23503645}{16212811}{9024293} CAIX alone does not prove a renal primary; add PAX8.

## Synonyms
[[x-names]]
`,
  sources: {
    "20709527": article({
      pmid: "20709527",
      title: "Carbonic anhydrase 9 in clear cell renal cell carcinoma: a marker for diagnosis, prognosis and treatment",
      journal: "Eur J Cancer",
      year: 2010,
      doi: "10.1016/j.ejca.2010.07.020",
    }),
    "9024293": article({
      pmid: "9024293",
      title: "Carbonic anhydrase IX, MN/CA IX: analysis of stomach complementary DNA sequence and expression in human and rat alimentary tracts",
      journal: "Gastroenterology",
      year: 1997,
      doi: "10.1053/gast.1997.v112.pm9024293",
    }),
    "32639054": article({
      pmid: "32639054",
      title: "Carbonic anhydrase IX (CA9) expression in multiple renal epithelial tumour subtypes",
      journal: "Histopathology",
      year: 2020,
      doi: "10.1111/his.14204",
    }),
    "18300814": article({
      pmid: "18300814",
      title: "Carbonic anhydrase IX expression in clear cell renal cell carcinoma: an immunohistochemical study comparing 2 antibodies",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e3181570343",
    }),
    "18941400": article({
      pmid: "18941400",
      title:
        "Diagnostic implications of transcription factor Pax 2 protein and transmembrane enzyme complex carbonic anhydrase IX immunoreactivity in adult renal epithelial neoplasms",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318181b828",
    }),
    "33036062": article({
      pmid: "33036062",
      title: "Cytomorphologic analysis of clear cell papillary renal cell carcinoma: Distinguishing diagnostic features",
      journal: "Cancer Cytopathol",
      year: 2021,
      doi: "10.1002/cncy.22355",
    }),
    "23503645": article({
      pmid: "23503645",
      title:
        "Value of PAX8, PAX2, napsin A, carbonic anhydrase IX, and claudin-4 immunostaining in distinguishing pleural epithelioid mesothelioma from metastatic renal cell carcinoma",
      journal: "Mod Pathol",
      year: 2013,
      doi: "10.1038/modpathol.2013.34",
    }),
    "11431368": article({
      pmid: "11431368",
      title:
        "Carbonic anhydrase IX, an endogenous hypoxia marker, expression in head and neck squamous cell carcinoma and its relationship to hypoxia, necrosis, and microvessel density",
      journal: "Cancer Res",
      year: 2001,
      doi: null,
    }),
    "11522632": article({
      pmid: "11522632",
      title:
        "Carbonic anhydrase (CA IX) expression, a potential new intrinsic marker of hypoxia: correlations with tumor oxygen measurements and prognosis in locally advanced carcinoma of the cervix",
      journal: "Cancer Res",
      year: 2001,
      doi: null,
    }),
    "16212811": article({
      pmid: "16212811",
      title: "Expression of hypoxia-inducible carbonic anhydrases in brain tumors",
      journal: "Neuro Oncol",
      year: 2005,
      doi: "10.1215/S1152851705000025",
    }),
  },
};
