import type { Pilot } from "./types";
import { article } from "./sources";

/** NKX3.1 (/m/protein-nkx3-1): a drafted marker review, not yet reviewed. */
export const NKX3_1: Pilot = {
  slug: "protein-nkx3-1",
  gene: "NKX3-1",
  markdown: `## Overview
NKX3.1 is an NK-class homeodomain transcription factor encoded by *NKX3-1* on 8p21. Its expression in the prostate is driven by androgen receptor signalling, and the gene acts as a prostatic tumour suppressor that is often reduced by 8p loss in prostate cancer. Staining is nuclear. NKX3.1 is used to confirm prostatic origin in poorly differentiated and metastatic carcinoma and to separate high-grade prostatic adenocarcinoma from urothelial carcinoma. Early antibodies showed loss of NKX3.1 in 65% to 78% of metastases, but the antibodies now in use stain almost all hormone-naive metastases.{20588175}

## Normal tissue
In a microarray survey of more than 4,000 normal and tumour samples, NKX3.1 was found in prostatic epithelium and normal testis, and its distribution was narrower than that of PSA.{12661036} Seminal vesicle epithelium was negative in all 63 cases tested with a monoclonal and a polyclonal antibody.{33126153} Staining has also been described in salivary glands, peribronchial submucosal glands and Sertoli cells.{33126153} In minor salivary glands it marks the mucous acini, while SOX10 marks the serous acini.{39617100}

> Benign prostatic glands are the internal control in a prostatic biopsy. A metastasis has no internal control, so a negative result needs an external control on the same slide.

## Diagnostic use
### Metastatic carcinoma of possible prostatic origin
- On a microarray of 69 hormone-naive metastases from lymph node, bone and soft tissue, NKX3.1 stained 68 (98.6%), PSA 65 and PSAP 68. Only 1 of 349 non-prostatic tumours stained, an invasive lobular carcinoma of the breast, giving a specificity of 99.7%.{20588175}
- On fine needle aspiration smears, NKX3.1 was strongly and diffusely positive in all 40 metastatic prostatic adenocarcinomas, including those with ductal features. PSA stained 13 of 50 and prostatic acid phosphatase none of 47 smears tested.{31175351}
- NKX3.1 is used with PSA rather than in place of it. For PSMA, HOXB13 and combined panels, see PSA.

### Prostatic adenocarcinoma versus urothelial carcinoma
- In 38 Gleason score 8 to 10 prostatic carcinomas on microarray, NKX3.1 was positive in 94.7%. On whole sections of 41 high-grade tumours with variable PSA, a mean of 52.9% of cells stained for NKX3.1, against 18.8% for PSA. All prostatic markers in the study were highly specific against high-grade urothelial carcinoma.{17667550}
- In 111 prostatic and 138 urothelial carcinomas, NKX3.1 stained 88.3% of prostatic tumours and no urothelial tumour, whereas PSA stained 9.4% and prostatic acid phosphatase 18.8% of urothelial carcinomas. GATA3 stained 84.8% of urothelial and no prostatic carcinomas.{27498545}
- A panel of NKX3.1 and PSA against GATA3, p63 and high molecular weight cytokeratin covers this differential (see p63 and GATA3).

### Breast carcinoma
- In the large microarray survey, NKX3.1 was found in 9% of primary and 5% of metastatic ductal carcinomas, and in 27% of primary and 26% of metastatic lobular carcinomas.{12661036}
- In a second series, 2 of 86 ductal (2%) and 10 of 37 lobular carcinomas (27%) stained, always weakly. All positive tumours were ER and androgen receptor positive.{24996432}

### Salivary gland tumours
Hyalinising clear cell carcinoma of minor salivary glands expressed NKX3.1 in all 12 cases tested, including tumours with *EWSR1::ATF1*, *EWSR1::LARP4* and *SMARCA2::CREM* fusions, and 10 of the 12 were SOX10 negative. The authors propose NKX3.1 with SOX10 and CK7 to separate it from other clear cell salivary tumours.{39617100}

### Round cell sarcomas
- NKX3.1 was expressed in 9 of 11 *EWSR1::NFATC2* sarcomas and in all 12 mesenchymal chondrosarcomas, where staining was limited to the primitive round cell component. All 20 Ewing sarcomas, 20 myoepithelial tumours and 11 ossifying fibromyxoid tumours were negative, and 1 of 30 osteosarcomas stained focally.{31972596}
- Results in mesenchymal chondrosarcoma vary between laboratories. A cohort of 25 cases showed no staining with either a monoclonal or a polyclonal antibody.{32779239}

## Negative or weak staining
| Diagnosis | NKX3.1 | Other markers |
|---|---|---|
| **Prostate and seminal vesicle** | | |
| Small cell carcinoma, metastatic, on smears | Negative in 19 of 19{31175351} | Synaptophysin, INSM1, TTF-1 |
| Seminal vesicle epithelium | Negative in 63 of 63{33126153} | PAX8, MUC6 |
| **Mimics** | | |
| Urothelial carcinoma | Negative in 138 of 138{27498545} | GATA3, p63, high molecular weight cytokeratin{27498545} |
| Ductal carcinoma of the breast | Positive in 2%, weak{24996432} | GATA3, TRPS1, ER |
| Ewing sarcoma | Negative in 20 of 20{31972596} | CD99, NKX2.2 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Lobular carcinoma of the breast can be NKX3.1 positive, usually weakly and in ER and androgen receptor positive tumours.{24996432}{12661036} In a man or woman with a history of breast cancer, add GATA3, TRPS1 and ER before calling a metastasis prostatic.
- An NKX3.1 positive small round cell tumour of bone or soft tissue in a young patient is more likely *EWSR1::NFATC2* sarcoma or mesenchymal chondrosarcoma than metastatic prostatic carcinoma.{31972596}
- A negative stain does not exclude mesenchymal chondrosarcoma, since sensitivity differs between studies.{31972596}{32779239}
- Small cell neuroendocrine carcinoma of the prostate is usually negative; prostatic origin may rest on an associated acinar component or the clinical history.{31175351}
- The detection system matters. With an alkaline phosphatase system, 6 prostatic adenocarcinomas failed to stain, whereas diaminobenzidine detection gave strong staining in all cases.{33126153}
- An NKX3.1 positive clear cell tumour of the oral cavity or upper aerodigestive tract may be hyalinising clear cell carcinoma rather than metastatic prostatic carcinoma.{39617100}

## Synonyms
[[x-names]]
`,
  sources: {
    "20588175": article({
      pmid: "20588175",
      title: "NKX3.1 as a marker of prostatic origin in metastatic tumors",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181e6cbf3",
    }),
    "12661036": article({
      pmid: "12661036",
      title: "Expression of NKX3.1 in normal and malignant tissues",
      journal: "Prostate",
      year: 2003,
      doi: "10.1002/pros.10210",
    }),
    "33126153": article({
      pmid: "33126153",
      title: "Utility of NKX3.1 immunohistochemistry in the differential diagnosis of seminal vesicles versus prostatic tissue in needle biopsy",
      journal: "Ann Diagn Pathol",
      year: 2020,
      doi: "10.1016/j.anndiagpath.2020.151644",
    }),
    "39617100": article({
      pmid: "39617100",
      title: "NKX3.1 Helps Distinguish Hyalinizing Clear Cell Carcinoma From Other Clear Cell Salivary Gland Neoplasms",
      journal: "Lab Invest",
      year: 2025,
      doi: "10.1016/j.labinv.2024.102205",
    }),
    "31175351": article({
      pmid: "31175351",
      title: "Utility of NKX3.1 Immunostaining in the Detection of Metastatic Prostatic Carcinoma on Fine-Needle Aspiration Smears",
      journal: "Am J Clin Pathol",
      year: 2019,
      doi: "10.1093/ajcp/aqz063",
    }),
    "17667550": article({
      pmid: "17667550",
      title: "Immunohistochemical differentiation of high-grade prostate carcinoma from urothelial carcinoma",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e31802f5d33",
    }),
    "27498545": article({
      pmid: "27498545",
      title: "Differential Immunohistochemical Profiles for Distinguishing Prostate Carcinoma and Urothelial Carcinoma",
      journal: "J Pathol Transl Med",
      year: 2016,
      doi: "10.4132/jptm.2016.06.14",
    }),
    "24996432": article({
      pmid: "24996432",
      title: "NKX3.1 is expressed in ER-positive and AR-positive primary breast carcinomas",
      journal: "J Clin Pathol",
      year: 2014,
      doi: "10.1136/jclinpath-2014-202272",
    }),
    "31972596": article({
      pmid: "31972596",
      title: "NKX3-1 Is a Useful Immunohistochemical Marker of EWSR1-NFATC2 Sarcoma and Mesenchymal Chondrosarcoma",
      journal: "Am J Surg Pathol",
      year: 2020,
      doi: "10.1097/PAS.0000000000001441",
    }),
    "32779239": article({
      pmid: "32779239",
      title: "NKX3.1 immunoreactivity is not identified in mesenchymal chondrosarcoma: a 25-case cohort study",
      journal: "Histopathology",
      year: 2021,
      doi: "10.1111/his.14231",
    }),
  },
};
