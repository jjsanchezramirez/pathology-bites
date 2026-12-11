import type { Pilot } from "./types";
import { article } from "./sources";

/** CA125 (/m/ca125): a drafted marker review, not yet reviewed. */
export const CA125: Pilot = {
  slug: "ca125",
  gene: "MUC16",
  markdown: `## Overview
CA125 is a carbohydrate-dependent epitope recognised by the monoclonal antibody OC125. It is carried on MUC16, a very large transmembrane mucin with tandem repeats and a short cytoplasmic tail, encoded by *MUC16* on chromosome 19.{11369781} CA125 is best known as a serum tumour marker for epithelial ovarian carcinoma. In tissue it marks coelomic-derived epithelium (Müllerian epithelium and mesothelium) and respiratory epithelium. Its tissue use is limited because many carcinomas and all mesothelial cells can stain, and PAX8, WT1 and organ-specific markers have taken most of its former roles.

## Normal tissue
In fetal tissue OC125 stained amnion, Müllerian epithelium and the lining of the peritoneum, pleura and pericardium. In adults it stained the epithelium of the fallopian tube, endometrium and endocervix, and mesothelial cells, most strongly where the serosa was inflamed or scarred. Normal ovarian surface epithelium was negative, except in inclusion cysts, metaplastic foci and papillary excrescences.{6196309} In the lung, tracheal, bronchial and bronchiolar epithelium, submucosal glands and pleural mesothelium were positive, and type II pneumocytes were negative.{3510076} Staining is membranous, often apical, with variable cytoplasmic reactivity.

> Endometrial or tubal epithelium, and mesothelium on any serosal surface, are convenient internal positive controls.{6196309}

## Diagnostic use
### Müllerian carcinomas
- OC125 reacted with more than 80% of serous, endometrioid, clear cell and undifferentiated epithelial ovarian carcinomas. Among non-ovarian tumours it stained endocervical, endometrial and tubal adenocarcinomas and mesotheliomas consistently, and only 7 of 64 non-gynaecological tumours.{6196309}
- Mucinous ovarian carcinoma is usually negative; the serum assay was described as detecting an antigen common to most non-mucinous ovarian carcinomas.{6310399}
- Expression within a tumour is heterogeneous. In 10 ovarian serous carcinomas, the mean proportion of positive cells per patient ranged from 36% to 98%, and different samples from one patient varied by up to 90 percentage points.{23030299} A small biopsy can therefore understate expression.
- CA125 does not distinguish ovarian, tubal, primary peritoneal and endometrial serous carcinomas from one another. WT1 and PAX8 are the preferred markers of Müllerian serous origin (see WT1 and PAX8).

### Clear cell carcinoma of the ovary and metastatic lung carcinoma
All 14 ovarian clear cell carcinomas stained for CA125, against 1 of 14 non-small cell lung carcinomas with clear cell features. TTF-1 and CEA stained the lung tumours and not the ovarian ones.{17413979} PAX8 and TTF-1 are now used for this differential. Napsin A stains both ovarian clear cell carcinoma and lung adenocarcinoma and does not help here (see TTF-1 and napsin A).

### Mesonephric adenocarcinoma
All 8 mesonephric adenocarcinomas of the cervix and corpus in one series were CA125 positive, as were 7 of 8 for PAX8. Since these markers are shared with Müllerian adenocarcinomas, they do not separate the two.{22456609} GATA3 and luminal CD10 support mesonephric differentiation (see GATA3 and CD10).

### Mesothelioma and serous carcinoma
CA125 has little or no value in separating epithelioid peritoneal mesothelioma from serous carcinoma involving the peritoneum.{9777982} In the pleura, CA125 labelled 15 of 17 mesotheliomas (88%) and 7 of 14 adenocarcinomas (50%), which was judged insufficiently specific.{9023557} Use calretinin, WT1, D2-40 and CK5/6 with carcinoma markers such as Ber-EP4, claudin-4, ER and PAX8 instead (see calretinin).

### Pancreatobiliary and other carcinomas
MUC16 was expressed in 74% of 31 pancreatic ductal adenocarcinomas and in none of the adjacent non-neoplastic tissue.{26613889} In the lung, 7 of 10 malignant tumours in one small series stained,{3510076} and mesotheliomas stain as well, so a CA125-positive metastatic adenocarcinoma is not evidence of an ovarian primary.

### Serum CA125
CA125 is a serum assay, not a tissue stain, in most clinical use. In the original study, serum levels above 35 U/mL were found in 1% of 888 healthy people, 6% of 143 patients with non-malignant disease and 82% of 101 patients with ovarian carcinoma, and rising or falling levels tracked disease course in 42 of 45 instances.{6310399} Serum CA125 also rises with endometriosis, pregnancy, menstruation, pelvic inflammatory disease, cirrhosis and any cause of serosal irritation or effusion, so a raised value is not diagnostic of carcinoma. Tissue staining did not correlate with the serum level in one series.{23030299}

### Effusions and peritoneal washings
Mesothelial cells express CA125, especially when reactive,{6196309} so CA125 does not separate carcinoma cells from reactive mesothelium in effusion or washing cytology. Ber-EP4, MOC31 or claudin-4 with PAX8 and WT1 are used for that question.

## Negative or weak staining
| Diagnosis or tissue | CA125 | Other markers |
|---|---|---|
| **Gynaecological** | | |
| Mucinous carcinoma of the ovary | Usually negative{6310399} | CK7, CK20 (variable), SATB2 (if intestinal metastasis is considered) |
| Normal ovarian surface epithelium | Negative{6196309} | WT1, calretinin |
| **Non-gynaecological** | | |
| Lung carcinoma with clear cell features | Positive in 1 of 14{17413979} | TTF-1, napsin A |
| Non-neoplastic pancreatic ducts | Negative{26613889} | |
| Type II pneumocytes | Negative{3510076} | TTF-1, napsin A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive and neoplastic mesothelial cells are CA125 positive.{6196309}{9023557} A positive stain in an effusion or serosal tumour does not indicate Müllerian carcinoma.
- CA125 stains many non-ovarian adenocarcinomas, including endometrial, endocervical, pancreatic and lung primaries.{6196309}{26613889} Use PAX8, WT1 and organ-specific markers to assign a primary site.
- Mesonephric adenocarcinoma shares CA125 and PAX8 with Müllerian adenocarcinoma.{22456609}
- Staining is patchy within tumours, so focal or negative staining in a small sample does not exclude a CA125-producing carcinoma.{23030299}
- A raised serum CA125 does not establish ovarian origin of a tumour sampled for histology, and it is frequently raised in benign gynaecological and serosal conditions.{6310399}

## Synonyms
[[x-names]]
`,
  sources: {
    "11369781": article({
      pmid: "11369781",
      title: "Molecular cloning of the CA125 ovarian cancer antigen: identification as a new mucin, MUC16",
      journal: "J Biol Chem",
      year: 2001,
      doi: "10.1074/jbc.M103554200",
    }),
    "6196309": article({
      pmid: "6196309",
      title: "Tissue distribution of a coelomic-epithelium-related antigen recognized by the monoclonal antibody OC125",
      journal: "Int J Gynecol Pathol",
      year: 1983,
      doi: "10.1097/00004347-198303000-00005",
    }),
    "3510076": article({
      pmid: "3510076",
      title:
        "Immunohistochemical localization of placental alkaline phosphatase, carcinoembryonic antigen, and cancer antigen 125 in normal and neoplastic human lung",
      journal: "Cancer Res",
      year: 1986,
      doi: null,
    }),
    "6310399": article({
      pmid: "6310399",
      title: "A radioimmunoassay using a monoclonal antibody to monitor the course of epithelial ovarian cancer",
      journal: "N Engl J Med",
      year: 1983,
      doi: "10.1056/NEJM198310133091503",
    }),
    "23030299": article({
      pmid: "23030299",
      title: "Is tissue CA125 expression in epithelial ovarian adenocarcinoma heterogenic?",
      journal: "APMIS",
      year: 2013,
      doi: "10.1111/j.1600-0463.2012.02943.x",
    }),
    "17413979": article({
      pmid: "17413979",
      title: "Carcinomas of ovary and lung with clear cell features: can immunohistochemistry help in differential diagnosis?",
      journal: "Int J Gynecol Pathol",
      year: 2007,
      doi: "10.1097/01.pgp.0000233166.56385.d0",
    }),
    "22456609": article({
      pmid: "22456609",
      title:
        "Mesonephric adenocarcinomas of the uterine cervix and corpus: HPV-negative neoplasms that are commonly PAX8, CA125, and HMGA2 positive and that may be immunoreactive with TTF1 and hepatocyte nuclear factor 1-β",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31824a72c6",
    }),
    "9777982": article({
      pmid: "9777982",
      title: "Role of immunohistochemistry in distinguishing epithelial peritoneal mesotheliomas from peritoneal and ovarian serous carcinomas",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199810000-00005",
    }),
    "9023557": article({
      pmid: "9023557",
      title: "Immunohistochemical phenotype of malignant mesothelioma: predictive value of CA125 and HBME-1 expression",
      journal: "Histopathology",
      year: 1997,
      doi: "10.1046/j.1365-2559.1996.d01-562.x",
    }),
    "26613889": article({
      pmid: "26613889",
      title: "CA-125, but not galectin-3, complements CA 19-9 for discriminating ductal adenocarcinoma versus non-malignant pancreatic diseases",
      journal: "Pancreatology",
      year: 2016,
      doi: "10.1016/j.pan.2015.10.008",
    }),
  },
};
