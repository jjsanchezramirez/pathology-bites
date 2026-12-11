import type { Pilot } from "./types";
import { article } from "./sources";

/** WT1 (/m/protein-wt1): a drafted marker review, not yet reviewed. */
export const WT1: Pilot = {
  slug: "protein-wt1",
  gene: "WT1",
  markdown: `## Overview
WT1 is a zinc finger transcription factor encoded by *WT1* on 11p13. It is needed for development of the kidney, gonads, mesothelium and spleen. Germline alterations cause Wilms tumour predisposition in WAGR, Denys-Drash and Frasier syndromes, and somatic mutations occur in a subset of Wilms tumours and acute myeloid leukaemias. Diagnostic antibodies are raised against either the N-terminus (clone 6F-H2) or the C-terminus (for example C-19). Nuclear staining is the pattern of diagnostic value in mesothelial, Müllerian, gonadal stromal and renal tumours. Cytoplasmic staining is seen in many other tumours and in proliferating endothelium and is read separately.{16547468}

## Normal tissue
Nuclear staining of mesothelial cells of the pleura, peritoneum and pericardium, podocytes of the renal glomerulus, Sertoli cells, granulosa cells and ovarian stroma, fallopian tube epithelium, endometrial stroma and myometrium. Most other epithelia, including lung, breast and gastrointestinal mucosa, are negative. Normal haematopoietic cells and CD34-positive progenitors show little or no WT1.{7596170}

> Reactive mesothelium on a pleural or peritoneal surface and glomerular podocytes are reliable internal positive controls for nuclear staining.

## Diagnostic use
### Mesothelioma
- In the original immunohistochemical study, WT1 was nuclear in 20 of 21 mesotheliomas and absent in all 26 non-mesothelial tumours of the lung, including 20 non-small cell carcinomas.{7856747}
- Expression is strongest in epithelioid mesothelioma and weakest in the sarcomatoid type.{9072005}
- WT1 is one of the positive mesothelial markers in the recommended panel with calretinin, D2-40 and CK5/6, combined with carcinoma markers such as claudin-4, TTF-1 and MOC31 (see calretinin and D2-40). It does not separate mesothelioma from serous carcinoma, since both are positive.

### Serous carcinoma of the ovary, tube and peritoneum
- High-grade and low-grade serous carcinomas of tubo-ovarian and peritoneal origin show diffuse nuclear WT1 with PAX8 (see PAX8). Endometrioid, clear cell and mucinous carcinomas of the ovary are usually negative.
- Endometrial serous carcinoma is more often WT1 negative. In 52 endometrial serous carcinomas, absence of WT1 had a sensitivity of 66% and a specificity of 98% for separating them from ovarian high-grade serous carcinoma.{27167671} A WT1-positive serous carcinoma involving both the endometrium and the adnexa favours a tubo-ovarian primary, but a negative result does not exclude one.
- In a metastasis of unknown origin, nuclear WT1 with PAX8 supports a Müllerian serous primary.

### Desmoplastic small round cell tumour
- The *EWSR1::WT1* fusion keeps the C-terminal zinc fingers of WT1 and loses the N-terminus. Antibodies to the C-terminus therefore stain the tumour nuclei, while N-terminal antibodies are usually negative.
- With the C-19 antibody, all 15 desmoplastic small round cell tumours showed strong nuclear staining, against none of 21 Ewing sarcomas and 17 neuroblastomas, and only rare focal nuclei in 2 of 17 rhabdomyosarcomas.{10843285} A C-terminal antibody stained all 13 tumours in a second series and none of 11 Ewing sarcomas with *EWSR1::FLI1*.{10989634}
- Sensitivity is not complete: 16 of 23 fusion-confirmed tumours were WT1 (C19) positive in another study, in which desmin stained 21 and CAM5.2 21.{12640103} The divergent keratin and desmin profile is described under desmin.

### Wilms tumour and other renal lesions
Wilms tumour shows nuclear WT1 in the blastemal and epithelial components, with variable stromal staining; 10 of 14 nephroblastomas were positive with C-19.{10843285} Metanephric adenoma is also WT1 positive. Malignant rhabdoid tumour of the kidney and neuroblastoma were negative.{10843285} Clear cell sarcoma of the kidney is also negative.

### Sex cord-stromal tumours
Granulosa cell tumour, Sertoli cell tumour, fibroma and thecoma are WT1 positive. WT1 is used with inhibin, calretinin and SF-1 to separate sex cord-stromal tumours from carcinoma and other ovarian tumours (see calretinin, inhibin and SF-1).

### Acute myeloid leukaemia
*WT1* transcripts were found in 53 of 57 acute myeloid leukaemias (93%) and in most acute lymphoblastic leukaemias, but not in normal marrow, blood or CD34-positive progenitors.{7596170} A standardised quantitative PCR assay from the European LeukemiaNet showed overexpression high enough to measure a 2-log fall in 46% of patients on blood and 13% on marrow. In those patients, each log reduction after induction lowered relapse risk (hazard ratio 0.54), and failure to fall below the levels of normal controls by the end of consolidation predicted a higher relapse risk.{19752335} In marrow trephine sections, WT1 immunostaining of blasts is cytoplasmic and granular rather than nuclear. It is not lineage specific and is an adjunct to CD34, CD117 and MPO (see MPO).

### Vascular lesions
Endothelial cells of proliferating vascular tumours show cytoplasmic WT1. All 64 vascular tumours in one series were positive, including infantile and congenital haemangiomas, pyogenic granuloma, tufted angioma, Kaposi sarcoma and angiosarcoma. Only 3 of 61 vascular malformations stained, focally and only in new vessels within thrombi.{21093662} The stain helps separate infantile haemangioma from venous or lymphatic malformation.

## Negative or weak staining
| Diagnosis | WT1 (nuclear) | Other markers |
|---|---|---|
| **Pleura and peritoneum** | | |
| Lung adenocarcinoma | Negative{7856747} | TTF-1, napsin A, claudin-4 |
| Sarcomatoid mesothelioma | Weak or negative{9072005} | Keratins, D2-40, *BAP1* and *CDKN2A* status |
| **Gynaecological** | | |
| Endometrial serous carcinoma | Negative in about two thirds{27167671} | PAX8, p53 (aberrant), p16 |
| Clear cell and endometrioid carcinoma | Usually negative | Napsin A, HNF1B (clear cell); ER, PR (endometrioid) |
| **Small round cell tumours** | | |
| Ewing sarcoma | Negative{10843285}{10989634} | CD99, NKX2.2 |
| Neuroblastoma | Negative{10843285} | PHOX2B, synaptophysin |
| Rhabdomyosarcoma | Rare focal nuclei in 2 of 17{10843285} | Myogenin, desmin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Read nuclear and cytoplasmic staining separately. With both C-19 and 6F-H2, most positive carcinomas, melanomas, gliomas and sarcomas showed cytoplasmic staining, and only ovarian tumours and desmoplastic small round cell tumours were often nuclear.{16547468} Cytoplasmic staining does not support mesothelial or Müllerian origin.
- Know the clone. N-terminal antibodies (6F-H2) miss desmoplastic small round cell tumour, and C-terminal antibodies stain a larger share of other tumours, mostly in the cytoplasm. The positive rate per tumour type ranged from 35% to 100% with C-19 and 5% to 88% with 6F-H2.{16547468}
- Pleural metastases of renal carcinoma, melanoma and papillary ovarian carcinoma were WT1 positive, while lung, breast and colon adenocarcinomas were negative.{9072005} A WT1-positive pleural tumour needs PAX8 and a full mesothelial panel.
- Normal endometrial stroma, myometrium and tubal epithelium express WT1, which limits its value for genital tract adenomatoid tumour and for separating stromal from epithelial elements in uterine biopsies (see calretinin).
- Proliferating endothelium, including vessels in tumour stroma, can stain in the cytoplasm and should not be counted as tumour positivity.

## Synonyms
[[x-names]]
`,
  sources: {
    "16547468": article({
      pmid: "16547468",
      title: "Immunohistochemical detection of WT1 protein in a variety of cancer cells",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800588",
    }),
    "7596170": article({
      pmid: "7596170",
      title: "Presence of Wilms' tumor gene (wt1) transcripts and the WT1 nuclear protein in the majority of human acute leukemias",
      journal: "Leukemia",
      year: 1995,
      doi: null,
    }),
    "7856747": article({
      pmid: "7856747",
      title: "Wilms' tumor 1 susceptibility (WT1) gene products are selectively expressed in malignant mesothelioma",
      journal: "Am J Pathol",
      year: 1995,
      doi: null,
    }),
    "9072005": article({
      pmid: "9072005",
      title: "WT1 mutation in malignant mesothelioma and WT1 immunoreactivity in relation to p53 and growth factor receptor expression, cell-type transition, and prognosis",
      journal: "J Pathol",
      year: 1997,
      doi: "10.1002/(SICI)1096-9896(199701)181:1<67::AID-PATH723>3.0.CO;2-Z",
    }),
    "27167671": article({
      pmid: "27167671",
      title: "Immunohistochemical Profiling of Endometrial Serous Carcinoma",
      journal: "Int J Gynecol Pathol",
      year: 2017,
      doi: "10.1097/PGP.0000000000000291",
    }),
    "10843285": article({
      pmid: "10843285",
      title: "Immunohistochemical expression of WT1 by desmoplastic small round cell tumor: a comparative study with other small round cell tumors",
      journal: "Am J Surg Pathol",
      year: 2000,
      doi: "10.1097/00000478-200006000-00008",
    }),
    "10989634": article({
      pmid: "10989634",
      title:
        "WT1 staining reliably differentiates desmoplastic small round cell tumor from Ewing sarcoma/primitive neuroectodermal tumor. An immunohistochemical and molecular diagnostic study",
      journal: "Am J Clin Pathol",
      year: 2000,
      doi: "10.1093/ajcp/114.3.345",
    }),
    "12640103": article({
      pmid: "12640103",
      title: "Immunophenotype of desmoplastic small round cell tumors as detected in cases with EWS-WT1 gene fusion product",
      journal: "Mod Pathol",
      year: 2003,
      doi: "10.1097/01.MP.0000056630.76035.F3",
    }),
    "19752335": article({
      pmid: "19752335",
      title:
        "Real-time quantitative polymerase chain reaction detection of minimal residual disease by standardized WT1 assay to enhance risk stratification in acute myeloid leukemia: a European LeukemiaNet study",
      journal: "J Clin Oncol",
      year: 2009,
      doi: "10.1200/JCO.2009.22.4865",
    }),
    "21093662": article({
      pmid: "21093662",
      title: "Differentiation of vascular tumors from vascular malformations by expression of Wilms tumor 1 gene: evaluation of 126 cases",
      journal: "J Am Acad Dermatol",
      year: 2010,
      doi: "10.1016/j.jaad.2009.12.017",
    }),
  },
};
