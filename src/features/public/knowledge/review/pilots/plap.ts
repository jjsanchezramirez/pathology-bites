import type { Pilot } from "./types";
import { article } from "./sources";

/** PLAP (/m/plap): a drafted marker review, not yet reviewed. */
export const PLAP: Pilot = {
  slug: "plap",
  gene: "ALPP",
  markdown: `## Overview
Placental alkaline phosphatase (PLAP) is a heat-stable alkaline phosphatase isozyme anchored to the outer cell membrane by glycosylphosphatidylinositol. It is encoded by *ALPP* on 2q37, next to *ALPG* (*ALPPL2*), which encodes the closely related germ cell alkaline phosphatase. Diagnostic antibodies do not separate the two isozymes, and carcinoma in situ and seminoma express mainly the germ cell form, while embryonal carcinoma expresses either.{10547581} PLAP was the first widely used immunohistochemical marker of germ cell neoplasia. It is sensitive for seminoma, embryonal carcinoma and germ cell neoplasia in situ (GCNIS) but is expressed by a range of somatic carcinomas and smooth and skeletal muscle tumours, and OCT3/4 and SALL4 have largely replaced it.

## Normal tissue
Syncytiotrophoblast of the placenta stains strongly. Chorionic-type intermediate trophoblast of the chorion laeve and placental site nodule is diffusely positive, whereas implantation-site intermediate trophoblast expresses human placental lactogen instead.{10374778} Primordial germ cells, normal adult and fetal skeletal muscle and myometrium also react.{12459630} Adult spermatogonia and the germinal epithelium of the normal testis are negative, as were testicular biopsies from infertile men without GCNIS.{3538918}

> The adult testis has no internal positive control. Placenta or a known seminoma serves as the external control.

## Diagnostic use
### Testicular germ cell tumours and GCNIS
- In 89 testicular germ cell tumours stained with a polyclonal antibody, 98% of tumours with a seminoma component, 97% of embryonal carcinomas and 85% of yolk sac tumours were positive. GCNIS was present next to 53 of 63 tumours with tubules available, and stained in 98% of them. The germ cells of 11 gonadoblastomas were also positive.{3538918}
- In 203 testicular germ cell tumours, at least focal staining was seen in 99% of intratubular malignant germ cells, 96% of seminomas, 96% of embryonal carcinomas, 25% of yolk sac tumours, 45% of choriocarcinomas and 43% of syncytiotrophoblast populations. Mature and immature teratomas stained in 5% and 4%. Seminoma staining was diffuse, embryonal carcinoma staining more focal, and yolk sac tumour staining limited to a small proportion of cells.{2837430}
- The pattern in seminoma and GCNIS is membranous with a variable cytoplasmic component. Spermatocytic tumour is usually negative or weak.
- PLAP does not separate seminoma from embryonal carcinoma. Use CD117 and CD30 (see CD117 and CD30) with SOX17 and SOX2.

### Replacement by OCT3/4 and SALL4
- In 93 extragonadal and metastatic germ cell tumours, PLAP stained 13 of 22 embryonal carcinomas against 18 of 22 for OCT3/4, and OCT3/4 was stronger and more extensive. For extragonadal seminoma, OCT3/4, AP-2 gamma, D2-40 and CD117 all outperformed PLAP.{18045648}
- In 110 testicular germ cell tumours, SALL4 stained more than 90% of cells in all GCNIS, seminoma and embryonal carcinoma, and also in all 31 yolk sac tumours, which were OCT4 negative. Only 11 of 275 non-testicular tumours showed focal weak SALL4.{19390421}
- OCT3/4 is the better nuclear marker for GCNIS, seminoma and embryonal carcinoma, and SALL4 adds yolk sac tumour (see OCT3/4 and glypican-3). PLAP remains in some panels as a second germ cell marker but rarely alters the diagnosis.

### Somatic carcinomas
- Of 483 somatic tumours, 62 carcinomas were PLAP positive, mainly of female Müllerian, intestinal and lung origin, less often breast and kidney. Mesothelioma and carcinomas of the nasopharynx, adrenal, liver, pancreas, prostate and bladder were negative in that series.{3623553}
- In a tissue microarray of 16,166 samples from 131 tumour types, moderate to strong PLAP was found in endometrioid carcinoma of the endometrium (28%) and ovary (20%), gastric adenocarcinoma (22%), serous carcinoma of the ovary (17%) and uterus (11%), ampullary adenocarcinoma (15%), carcinosarcoma, oesophageal adenocarcinoma (10%), urothelial carcinoma (4%) and lung adenocarcinoma (1%). The same array showed moderate to strong staining in 96% of seminomas, 85% of embryonal carcinomas and 56% of yolk sac tumours.{34363325}
- Keratin and epithelial membrane antigen stained without protease digestion separated PLAP-positive somatic carcinomas, which were positive, from germ cell tumours, which were negative.{3623553} EMA is negative in seminoma and embryonal carcinoma and positive in most carcinomas (see EMA).

### Muscle tumours
Cytoplasmic PLAP was found in all leiomyomas and rhabdomyosarcomas tested, 7 of 15 leiomyosarcomas, 15 of 19 desmoplastic small round cell tumours, 2 of 15 gastrointestinal stromal tumours and 1 of 9 synovial sarcomas. Nodular fasciitis, scars and other soft tissue tumours were negative.{12459630} PLAP is not used as a myogenic marker in practice, but this reactivity matters when a germ cell tumour is in the differential of an abdominal or retroperitoneal small round cell or spindle cell tumour.

### Serum PLAP
Serum PLAP was raised in 88% of 16 men with metastatic seminoma before treatment and fell with response. Values above the same threshold were found in 29% of disease-free smokers and 2% of non-smokers.{2986664} Smoking limits its use, and serum PLAP is not part of routine germ cell tumour marker panels, which use alpha-fetoprotein, beta-hCG and lactate dehydrogenase.

## Negative or weak staining
| Diagnosis | PLAP | Other markers |
|---|---|---|
| **Germ cell tumours** | | |
| Yolk sac tumour | Focal in 25%{2837430}; 56% in a tissue microarray{34363325} | SALL4{19390421}, glypican-3, AFP |
| Teratoma, mature and immature | 4% to 5%{2837430} | Lineage markers of each tissue |
| Choriocarcinoma | Variable, 45%{2837430} | hCG, GATA3 |
| Spermatocytic tumour | Usually negative | SALL4{19390421}, CD117 |
| **Somatic tumours** | | |
| Mesothelioma | Negative{3623553} | Calretinin, WT1, D2-40 |
| Carcinoma of liver, pancreas, prostate | Negative{3623553} | Site-specific markers |
| Lung adenocarcinoma | 1% moderate to strong{34363325} | TTF-1, napsin A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- PLAP is sensitive but not specific for germ cell differentiation. Endometrioid, serous and gastric carcinomas can stain as strongly as seminoma, and a PLAP-positive metastasis needs OCT3/4, SALL4 and keratin or EMA before it is called a germ cell tumour.{34363325}{3623553}
- Smooth muscle tumours, rhabdomyosarcoma and desmoplastic small round cell tumour can be PLAP positive.{12459630} The cytoplasmic pattern in these tumours differs from the membranous pattern of seminoma.
- A negative or focal result does not exclude a germ cell tumour. Yolk sac tumour, teratoma and choriocarcinoma are often negative or focal,{2837430} and SALL4 is more reliable for yolk sac tumour.{19390421}
- Staining within a single germ cell tumour is heterogeneous, a feature seen in frozen and paraffin sections alike.{10547581} Small biopsies may undersample positive areas.
- Chorionic-type intermediate trophoblast in a placental site nodule or epithelioid trophoblastic tumour is PLAP positive and should not be read as a germ cell tumour in a uterine or cervical sample.{10374778}
- Raised serum PLAP in a smoker has little diagnostic value.{2986664}

## Synonyms
[[x-names]]
`,
  sources: {
    "10547581": article({
      pmid: "10547581",
      title:
        "Heterogeneity in alkaline phosphatase isozyme expression in human testicular germ cell tumours: An enzyme-/immunohistochemical and molecular analysis",
      journal: "J Pathol",
      year: 1999,
      doi: "10.1002/(SICI)1096-9896(199910)189:2<236::AID-PATH411>3.0.CO;2-J",
    }),
    "10374778": article({
      pmid: "10374778",
      title: "Placental site nodule and characterization of distinctive types of intermediate trophoblast",
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90095-3",
    }),
    "12459630": article({
      pmid: "12459630",
      title: "Detection and diagnostic utilization of placental alkaline phosphatase in muscular tissue and tumors with myogenic differentiation",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200212000-00011",
    }),
    "3538918": article({
      pmid: "3538918",
      title: "Placental alkaline phosphatase immunoreactivity in testicular germ-cell neoplasms",
      journal: "Am J Surg Pathol",
      year: 1987,
      doi: "10.1097/00000478-198701000-00003",
    }),
    "2837430": article({
      pmid: "2837430",
      title: "Placental alkaline phosphatase immunohistochemistry of intratubular malignant germ cells and associated testicular germ cell tumors",
      journal: "Hum Pathol",
      year: 1988,
      doi: "10.1016/s0046-8177(88)80172-2",
    }),
    "18045648": article({
      pmid: "18045648",
      title: "Trials of new germ cell immunohistochemical stains in 93 extragonadal and metastatic germ cell tumors",
      journal: "Hum Pathol",
      year: 2008,
      doi: "10.1016/j.humpath.2007.07.002",
    }),
    "19390421": article({
      pmid: "19390421",
      title: "SALL4 is a novel diagnostic marker for testicular germ cell tumors",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181a13eef",
    }),
    "3623553": article({
      pmid: "3623553",
      title: "Placental-like alkaline phosphatase reactivity in human tumors: an immunohistochemical study of 520 cases",
      journal: "Hum Pathol",
      year: 1987,
      doi: "10.1016/s0046-8177(87)80274-5",
    }),
    "34363325": article({
      pmid: "34363325",
      title: "Pattern of placental alkaline phosphatase (PLAP) expression in human tumors: a tissue microarray study on 12,381 tumors",
      journal: "J Pathol Clin Res",
      year: 2021,
      doi: "10.1002/cjp2.237",
    }),
    "2986664": article({
      pmid: "2986664",
      title:
        "Serum marker potential of placental alkaline phosphatase-like activity in testicular germ cell tumours evaluated by H17E2 monoclonal antibody assay",
      journal: "Br J Cancer",
      year: 1985,
      doi: "10.1038/bjc.1985.95",
    }),
  },
};
