import type { Pilot } from "./types";
import { article } from "./sources";

/** Inhibin (/m/inhibin): a drafted marker review, not yet reviewed. */
export const INHIBIN: Pilot = {
  slug: "inhibin",
  gene: "INHA",
  markdown: `## Overview
Inhibin is a glycoprotein hormone of the TGF-beta family made of an alpha subunit, encoded by *INHA* on 2q35, joined to a beta A or beta B subunit to form inhibin A or inhibin B. It is secreted by granulosa and Sertoli cells and suppresses pituitary FSH release. Diagnostic antibodies, of which R1 is the most widely used clone, are raised against the alpha subunit, which is not shared with activins. Staining is cytoplasmic and granular. Inhibin marks sex cord-stromal, adrenal cortical and trophoblastic cells and the stromal cells of haemangioblastoma, and it is negative in most carcinomas.

## Normal tissue
Granulosa cells of developing follicles, theca interna and luteinised cells of the corpus luteum, ovarian hilus cells and luteinised stromal cells are positive. Sertoli and Leydig cells of the testis stain consistently.{9720507} The adrenal cortex stains strongly, most of all in the zona reticularis, and the medulla is negative.{11556749} In the placenta, syncytiotrophoblast is strongly positive, intermediate trophoblast is variable and cytotrophoblast is negative. Most other epithelia, including renal tubules and hepatocytes, are negative.

> Adrenal cortex, ovarian theca and luteinised cells, testicular Sertoli and Leydig cells, and placental syncytiotrophoblast are suitable positive controls. In an ovarian tumour, residual follicles or luteinised stroma act as internal controls.

## Diagnostic use
### Ovarian sex cord-stromal tumours
- With a monoclonal alpha subunit antibody, 31 of 32 adult granulosa cell tumours (97%) were positive, with 30% to 100% of cells staining. All 7 juvenile granulosa cell tumours, all 4 metastatic granulosa cell tumours, 7 of 8 Sertoli or Sertoli-Leydig cell tumours, all 6 lipid (steroid) cell tumours and 4 of 5 fibrothecomas were also positive.{9158684}
- In the same study, all 7 small cell carcinomas of hypercalcaemic type, 5 extrauterine endometrial stromal sarcomas and the epithelial cells of 27 epithelial tumours, including 8 sertoliform endometrioid carcinomas, were negative.{9158684}
- In 127 sex cord-stromal tumours, SF-1 stained every case, while inhibin was positive in 56% to 100% depending on tumour type and was least sensitive in fibroma and fibrothecoma. Inhibin gave the most diffuse staining in adult granulosa cell tumour and steroid cell tumour.{19033865} See calretinin for the companion sex cord marker.
- FOXL2 stained 80% of 119 sex cord-stromal tumours, including more than 95% of adult and juvenile granulosa cell tumours, fibromas and sclerosing stromal tumours but only 50% of Sertoli-Leydig cell tumours, with a specificity of 99%. Every FOXL2-negative tumour stained for inhibin, calretinin or both.{21378549} A panel of inhibin, calretinin, SF-1 and FOXL2 is used, since no single marker stains every tumour type.

### Testicular sex cord-stromal tumours
Inhibin stained 91% of Sertoli cell tumours and all Sertoli cell nodules and Leydig cell tumours, benign or malignant, and no germ cell tumour.{9720507} It separates Sertoli and Leydig cell tumours from seminoma and other germ cell tumours. It does not separate benign from malignant tumours.

### Adrenal cortical tumours
- All 25 adrenal cortical adenomas and 6 carcinomas in one series were inhibin positive, with the strongest staining in tumours with Cushing syndrome. Three of 21 phaeochromocytomas showed weak focal staining, and 10 primary and 4 metastatic renal cell carcinomas were negative.{11556749}
- In a tissue microarray study, inhibin stained 67.5% of 40 adrenocortical carcinomas and melan-A (A103) stained 55%. Together the two markers labelled 82.5%.{16280664} Sensitivity in carcinoma is therefore lower than in adenoma, and SF-1 is the more sensitive cortical marker.
- Clear cell renal cell carcinoma and hepatocellular carcinoma enter the differential of an adrenal mass with clear or eosinophilic cells. Both are usually inhibin negative; PAX8 and CA9 support renal carcinoma, and HepPar1 and arginase-1 support hepatocellular carcinoma. See melan-A, calretinin and synaptophysin for the rest of the adrenal panel.

### Haemangioblastoma versus metastatic clear cell renal cell carcinoma
- All 20 haemangioblastomas expressed inhibin A, 19 with moderate or strong staining, while PAX8 was negative in all 20 and PAX2 positive in 1 of 19. Of 16 clear cell renal cell carcinomas metastatic to the central nervous system, 94% were PAX8 positive, 88% PAX2 positive and none inhibin positive.{21263247}
- In a larger series of 67 haemangioblastomas and 34 metastatic clear cell carcinomas, inhibin had a sensitivity of 88% and a specificity of 79% for haemangioblastoma, lower than aquaporin-1. Keratin AE1/AE3 and CD10 were each 100% specific for metastatic carcinoma.{18496143} Inhibin is therefore read with PAX8 and keratin.
- CA9 does not separate the two reliably, because both tumours arise from *VHL* inactivation and haemangioblastoma stromal cells can express it.

### Trophoblastic lesions
Syncytiotrophoblast in choriocarcinoma and hydatidiform mole is strongly positive. All 14 epithelioid trophoblastic tumours in the original series were diffusely positive for inhibin, keratin AE1/AE3 and EMA, with only focal hPL and hCG.{9808132} Placental site trophoblastic tumour and exaggerated placental site are also usually positive. Inhibin separates intermediate trophoblastic lesions from squamous cell carcinoma and other carcinomas of the cervix and uterus, and is read with p63, hPL and Ki-67 to separate the trophoblastic lesions from each other.

### Other tumours
Granular cell tumour and some steroid-producing tumours outside the gonads can be positive. Adrenal cortical rests and ectopic adrenal tissue stain like normal cortex.

## Negative or weak staining
| Diagnosis | Inhibin | Other markers |
|---|---|---|
| **Ovary** | | |
| Sertoliform endometrioid carcinoma | Negative in tumour cells{10530556}{9158684} | Keratin, EMA, ER, PR |
| Small cell carcinoma, hypercalcaemic type | Negative{9158684} | SMARCA4 (loss), WT1 |
| Fibroma | Often weak or negative{19033865} | SF-1, WT1, FOXL2 |
| **Adrenal and kidney** | | |
| Clear cell renal cell carcinoma | Negative{11556749}{21263247} | PAX8, CA9, keratin |
| Phaeochromocytoma | Negative or weak focal{11556749} | Chromogranin, GATA3 |
| **Central nervous system** | | |
| Metastatic clear cell renal cell carcinoma | Negative{21263247} | PAX8, AE1/AE3, CD10{18496143} |
| **Testis** | | |
| Germ cell tumours | Negative{9720507} | SALL4, OCT4, CD117 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Luteinised stromal cells are inhibin positive in many non-sex cord tumours, including mucinous, endometrioid and metastatic carcinomas of the ovary, and in one series they gave the most intense staining of any cell type.{9158684} Score only the neoplastic cells.
- Sertoliform and other sex cord-like endometrioid carcinomas are inhibin negative in tumour cells but keratin and EMA positive. In 12 such tumours, focal luteinised stromal cells were inhibin positive in 10.{10530556} Look for conventional endometrioid glands, squamous morules and an adenofibromatous component.
- Fibromas and some fibrothecomas are weak or negative.{19033865} A negative result does not exclude a fibrous sex cord-stromal tumour; SF-1, FOXL2 and WT1 are more sensitive there.
- Adrenocortical carcinoma is inhibin negative in about a third of cases.{16280664} Use SF-1 when inhibin and melan-A are negative and the morphology suggests a cortical tumour.
- Clear cell renal cell carcinoma with haemangioblastoma-like areas has been described, and the stromal-like cells in it can express inhibin. In the kidney, PAX8 positivity of those cells favours carcinoma.
- Endogenous biotin in liver, kidney and adrenal tissue can give granular cytoplasmic background with avidin-biotin detection. Polymer detection or biotin blocking avoids this.

## Synonyms
[[x-names]]
`,
  sources: {
    "9720507": article({
      pmid: "9720507",
      title: "Inhibin A is a sensitive and specific marker for testicular sex cord-stromal tumors",
      journal: "Mod Pathol",
      year: 1998,
      doi: null,
    }),
    "11556749": article({
      pmid: "11556749",
      title: "Immunoexpression of inhibin alpha-subunit in adrenal neoplasms",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2001,
      doi: "10.1097/00129039-200109000-00005",
    }),
    "9158684": article({
      pmid: "9158684",
      title: "Use of monoclonal antibody against human inhibin as a marker for sex cord-stromal tumors of the ovary",
      journal: "Am J Surg Pathol",
      year: 1997,
      doi: "10.1097/00000478-199705000-00012",
    }),
    "19033865": article({
      pmid: "19033865",
      title: "Identification of the most sensitive and robust immunohistochemical markers in different categories of ovarian sex cord-stromal tumors",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318188373d",
    }),
    "21378549": article({
      pmid: "21378549",
      title: "FOXL2 is a sensitive and specific marker for sex cord-stromal tumors of the ovary",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e31820a406c",
    }),
    "16280664": article({
      pmid: "16280664",
      title:
        "Differential immunoprofiles of hepatocellular carcinoma, renal cell carcinoma, and adrenocortical carcinoma: a systemic immunohistochemical survey using tissue array technique",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2005,
      doi: "10.1097/01.pai.0000146525.72531.19",
    }),
    "21263247": article({
      pmid: "21263247",
      title:
        "PAX2(-)/PAX8(-)/inhibin A(+) immunoprofile in hemangioblastoma: A helpful combination in the differential diagnosis with metastatic clear cell renal cell carcinoma to the central nervous system",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182064d11",
    }),
    "18496143": article({
      pmid: "18496143",
      title:
        "Immunohistochemical markers to distinguish between hemangioblastoma and metastatic clear-cell renal cell carcinoma in the brain: utility of aquaporin1 combined with cytokeratin AE1/AE3 immunostaining",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e3181609d7d",
    }),
    "9808132": article({
      pmid: "9808132",
      title: "Epithelioid trophoblastic tumor: a neoplasm distinct from choriocarcinoma and placental site trophoblastic tumor simulating carcinoma",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199811000-00010",
    }),
    "10530556": article({
      pmid: "10530556",
      title: "Sertoliform endometrioid carcinomas of the ovary: a clinicopathologic and immunohistochemical study of 13 cases",
      journal: "Mod Pathol",
      year: 1999,
      doi: null,
    }),
  },
};
