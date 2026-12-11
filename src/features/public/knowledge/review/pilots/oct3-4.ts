import type { Pilot } from "./types";
import { article } from "./sources";

/** OCT3/4 (/m/oct3-4): a drafted marker review, not yet reviewed. */
export const OCT34: Pilot = {
  slug: "oct3-4",
  gene: "POU5F1",
  markdown: `## Overview
OCT3/4 (also OCT4 or OTF3) is a POU-domain transcription factor encoded by *POU5F1* on 6p21.33. With SOX2 and NANOG it maintains pluripotency in embryonic stem cells, and it is also expressed in primordial germ cells and fetal gonocytes. In tumours, nuclear OCT3/4 marks the germ cell tumours that keep a primordial germ cell or pluripotent phenotype: germ cell neoplasia in situ (GCNIS), gonadoblastoma, seminoma, dysgerminoma, germinoma and embryonal carcinoma. Differentiated germ cell tumour components and almost all somatic tumours are negative.{12727846} The diagnostic antibodies target the OCT4A isoform. *POU5F1* has several pseudogenes and other isoforms, which explains reports of non-specific staining, and only nuclear staining counts.{21847120}

## Normal tissue
Primordial germ cells and fetal gonocytes show strong nuclear staining. Expression is lost as gonocytes mature into spermatogonia during infancy. Adult spermatogonia, spermatocytes, Sertoli cells, Leydig cells, ovarian follicles and all differentiated somatic tissues are negative. In a tissue microarray of more than 100 tumour categories and 3,600 cancers, OCT3/4 protein was confined to particular germ cell tumours of adults.{12727846} Germ cells with maturation delay, common in cryptorchid and dysgenetic gonads, can keep OCT3/4 beyond infancy.{18566970}

> The adult testis and most metastatic sites contain no OCT3/4-positive cells, so there is no internal positive control. A block of seminoma or embryonal carcinoma serves as the external control.

## Diagnostic use
### Testicular germ cell tumours
- In 54 embryonal carcinoma and 51 seminoma components, more than 90% of tumour nuclei stained, with strong intensity in all but one case. Yolk sac tumour (38), mature teratoma (31), immature teratoma (20), choriocarcinoma (15) and syncytiotrophoblast cells were negative, as were all 5 spermatocytic tumours and all 22 sex cord-stromal and other non-germ cell tumours.{15223965}
- GCNIS and the germ cells of gonadoblastoma stain consistently.{12727846} GCNIS cells are enlarged, with clear cytoplasm, and sit in a row along the tubular basement membrane. Staining is strong, nuclear and involves nearly all atypical cells.
- OCT3/4 does not separate seminoma from embryonal carcinoma. All seminoma components showed diffuse nuclear SOX17 without SOX2, and all embryonal carcinomas showed SOX2 (diffuse in all but one) without SOX17.{19369635} Membranous CD117 favours seminoma and membranous CD30 favours embryonal carcinoma; see CD117 and CD30.
- Yolk sac tumour is OCT3/4 negative and SALL4 positive. Glypican-3 and alpha-fetoprotein support it but are less sensitive.{19295406}

### Ovarian and central nervous system germ cell tumours
All 33 dysgerminomas, including 3 metastases and 2 associated gonadoblastomas, showed strong nuclear staining in more than 90% of cells. Of 111 other ovarian tumours, only 4 of 14 clear cell carcinomas stained, and only focally.{15371950} Intracranial germinoma shares the seminoma profile.{12727846} In a pineal or suprasellar biopsy, OCT3/4 and SALL4 identify germinoma cells among the dense lymphoid and granulomatous infiltrate.

### Metastatic and extragonadal germ cell tumours
- In 62 retroperitoneal lymph node dissections, every embryonal carcinoma (29) and seminoma (18) component stained strongly and diffusely. Yolk sac tumour, choriocarcinoma, teratoma and primitive neuroectodermal tumour components were negative. In parallel, all 84 metastatic non-germ cell tumours were negative, including carcinomas of the lung, colon, stomach, pancreas, prostate, kidney and bladder, small cell carcinomas, melanomas and lymphomas.{15386301}
- In 93 extragonadal and metastatic germ cell tumours from the central nervous system (30), mediastinum (23), retroperitoneum and abdomen (31) and other sites (9), OCT3/4 stained 18 of 22 embryonal carcinomas. Its specificity for embryonal carcinoma (0.94) exceeded that of CD30 (0.79), which also stained 3 of 10 teratomas. For seminoma, OCT3/4 outperformed placental alkaline phosphatase in intensity and extent.{18045648}
- In an anterior mediastinal mass in a young man, a panel of OCT3/4, SALL4, CD117, CD30 and keratin separates seminoma and embryonal carcinoma from thymic carcinoma, lymphoma and metastatic carcinoma.

### Germ cell tumour panel
| Tumour | OCT3/4 | SOX17 | SOX2 | SALL4 | Other |
|---|---|---|---|---|---|
| Seminoma, dysgerminoma, germinoma | Positive{15223965}{15371950} | Positive{19369635} | Negative{19369635} | Positive{19295406} | CD117 (membranous), D2-40 |
| Embryonal carcinoma | Positive{15223965} | Negative{19369635} | Positive{19369635} | Positive{19295406} | CD30, keratin |
| Yolk sac tumour | Negative{15223965} | Variable{19369635} | Negative{19369635} | Positive{19295406} | Glypican-3 in 69% and AFP in 83% (ovary){19295406} |
| Choriocarcinoma | Negative{15223965} | Negative{19369635} | Negative{19369635} | Variable | hCG, GATA3 |

## Negative or weak staining
| Diagnosis | OCT3/4 | Other markers |
|---|---|---|
| **Germ cell tumours** | | |
| Yolk sac tumour | Negative{15223965}{15386301} | SALL4, glypican-3, AFP{19295406} |
| Choriocarcinoma | Negative{15223965} | hCG, GATA3 |
| Teratoma, mature and immature | Negative{15223965} | Lineage markers of each tissue |
| Spermatocytic tumour | Negative in 5 of 5{15223965} | SALL4, CD117 |
| **Somatic tumours** | | |
| Metastatic carcinoma, melanoma, lymphoma | Negative in 84 of 84{15386301} | Site-specific markers |
| Sex cord-stromal tumours | Negative{15223965}{15371950} | SF-1, inhibin, calretinin |
| Ovarian clear cell carcinoma | Focal in 4 of 14{15371950} | HNF1B, napsin A, PAX8 |
| Renal medullary carcinoma | Positive in 10 of 14{22301499} | INI1 loss, PAX8 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- OCT3/4 is not entirely specific for germ cell tumours. Renal medullary carcinoma stained in 10 of 14 cases, strongly in 8, while collecting duct and urothelial carcinomas were negative.{22301499} This tumour affects young patients with sickle cell trait and can present with metastases, so a poorly differentiated OCT3/4-positive carcinoma in a young adult also needs INI1 and PAX8.
- Focal nuclear staining occurs in a minority of ovarian clear cell carcinomas,{15371950} which also mimic yolk sac tumour. SALL4, glypican-3 and napsin A help.
- Cytoplasmic staining is not a positive result. It can reflect antibodies that detect OCT4B or pseudogene products, which are expressed in somatic cancers without functional nuclear OCT4A protein.{21847120}
- Germ cells with maturation delay in infants and in cryptorchid or dysgenetic gonads can retain OCT3/4, and the stain alone can overdiagnose GCNIS. Stem cell factor (KITLG) staining helps separate the two.{18566970}
- In orchiectomy specimens with delayed or poor fixation, weak or patchy staining of non-neoplastic intratubular germ cells should not be read as GCNIS. Diagnose GCNIS only with strong nuclear staining of cells with GCNIS morphology.
- A negative result does not exclude a germ cell tumour. Yolk sac tumour, choriocarcinoma, teratoma and spermatocytic tumour are negative,{15223965} and residual masses after chemotherapy often contain only teratoma.

## Synonyms
[[x-names]]
`,
  sources: {
    "12727846": article({
      pmid: "12727846",
      title: "POU5F1 (OCT3/4) identifies cells with pluripotent potential in human germ cell tumors",
      journal: "Cancer Res",
      year: 2003,
      doi: null,
    }),
    "21847120": article({
      pmid: "21847120",
      title: "Specific detection of OCT3/4 isoform A/B/B1 expression in solid (germ cell) tumours and cell lines: confirmation of OCT3/4 specificity for germ cell tumours",
      journal: "Br J Cancer",
      year: 2011,
      doi: "10.1038/bjc.2011.270",
    }),
    "18566970": article({
      pmid: "18566970",
      title: "Stem cell factor as a novel diagnostic marker for early malignant germ cells",
      journal: "J Pathol",
      year: 2008,
      doi: "10.1002/path.2378",
    }),
    "15223965": article({
      pmid: "15223965",
      title: "OCT4 staining in testicular tumors: a sensitive and specific marker for seminoma and embryonal carcinoma",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/00000478-200407000-00014",
    }),
    "19369635": article({
      pmid: "19369635",
      title: "Differential expression of SOX2 and SOX17 in testicular germ cell tumors",
      journal: "Am J Clin Pathol",
      year: 2009,
      doi: "10.1309/AJCP7MNCNBCRN8NO",
    }),
    "19295406": article({
      pmid: "19295406",
      title:
        "SALL4 is a novel sensitive and specific marker of ovarian primitive germ cell tumors and is particularly useful in distinguishing yolk sac tumor from clear cell carcinoma",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318198177d",
    }),
    "15371950": article({
      pmid: "15371950",
      title: "OCT4: a novel biomarker for dysgerminoma of the ovary",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000135528.03942.1f",
    }),
    "15386301": article({
      pmid: "15386301",
      title: "Establishing a germ cell origin for metastatic tumors using OCT4 immunohistochemistry",
      journal: "Cancer",
      year: 2004,
      doi: "10.1002/cncr.20566",
    }),
    "18045648": article({
      pmid: "18045648",
      title: "Trials of new germ cell immunohistochemical stains in 93 extragonadal and metastatic germ cell tumors",
      journal: "Hum Pathol",
      year: 2008,
      doi: "10.1016/j.humpath.2007.07.002",
    }),
    "22301499": article({
      pmid: "22301499",
      title: "Expression of OCT3/4 in renal medullary carcinoma represents a potential diagnostic pitfall",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e3182417d78",
    }),
  },
};
