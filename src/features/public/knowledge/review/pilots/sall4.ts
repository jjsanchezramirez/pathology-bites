import type { Pilot } from "./types";
import { article } from "./sources";

/** SALL4 (/m/protein-sall4): a drafted marker review, not yet reviewed. */
export const SALL4: Pilot = {
  slug: "protein-sall4",
  gene: "SALL4",
  markdown: `## Overview
SALL4 (sal-like protein 4) is a zinc-finger transcription factor encoded by *SALL4* on 20q13.{16998462} It keeps embryonic stem cells pluripotent and self-renewing, and it is expressed in several fetal tissues. In adults it is confined to germ cells and a small pool of haematopoietic progenitors.{24525512}{16998462} Only nuclear staining counts. SALL4 is a broad marker of germ cell tumours: it stains germ cell neoplasia in situ (GCNIS), seminoma, dysgerminoma, embryonal carcinoma and yolk sac tumour, and it is more sensitive than AFP and glypican-3 for yolk sac tumour.{19390421} It is not specific for germ cell lineage, so a SALL4-positive, OCT3/4-negative tumour needs a wider differential (see OCT3/4).

## Normal tissue
In a 10-week embryo SALL4 was present in oocytes, intestine, kidney and some hepatocytes; in adult tissues it was found only in germ cells.{24525512} In the adult testis spermatogonia and a few primary spermatocytes stain, and Sertoli, Leydig and other non-germ cells are negative.{19390421} The fetal stomach expresses SALL4 at 9 weeks of gestation and loses it afterwards.{20182341} With a polyclonal antibody, CD34-positive haematopoietic stem and progenitor cells were the only benign marrow cells that stained.{16998462}

> Spermatogonia along the basement membrane of non-neoplastic seminiferous tubules are the internal positive control in orchiectomy specimens. Most other tissues have no positive cells, so a block of seminoma or yolk sac tumour serves as the external control.

## Diagnostic use
### Testicular germ cell tumours
- In 110 primary testicular germ cell tumours, all GCNIS, seminoma and embryonal carcinoma components showed strong SALL4 and OCT4 in more than 90% of tumour cells. All 31 yolk sac tumours, prepubertal and postpubertal, stained strongly in more than 90% of cells and were OCT4 negative.{19390421}
- In the same series AFP stained 29 of 31 yolk sac tumours, often focally and patchily, and glypican-3 stained all 31 but in fewer than 30% of cells in 14 (45%).{19390421}
- Both spermatocytic tumours stained in 80% to 95% of cells with weak to moderate intensity. Mononuclear trophoblast in choriocarcinoma stained variably, and teratomas stained focally (4 of 7 prepubertal and 23 of 27 postpubertal).{19390421}
- SALL4 does not separate the germ cell tumour types from each other. OCT3/4, CD117, CD30 and glypican-3 identify the individual components (see OCT3/4, CD117 and glypican-3).

### Ovarian germ cell tumours and clear cell carcinoma
In 98 ovarian germ cell tumours, SALL4 stained more than 90% of cells in all yolk sac tumours (29), dysgerminomas (18), gonadoblastomas (6) and embryonal carcinomas (6), and 11 of 15 immature teratomas variably. Of 45 clear cell carcinomas, only 3 stained, each in fewer than 15% of cells. AFP and glypican-3 stained 83% and 69% of yolk sac tumours but also 35% and 28% of clear cell carcinomas. CK7 and EMA stained all clear cell carcinomas and were absent or focal in yolk sac tumour.{19295406}

### Metastatic and extragonadal germ cell tumours
In 90 metastatic germ cell tumours from testis, ovary and extragonadal sites, all seminomas (22), dysgerminomas (7) and embryonal carcinomas (22) and 14 of 15 yolk sac tumours showed strong staining in more than 90% of cells. Five of 7 choriocarcinomas and 9 of 18 teratomas stained variably. Of 170 metastatic somatic tumours, only 10 oesophageal, gastric and colonic adenocarcinomas stained, weakly and in fewer than 25% of cells.{19365862} In a mediastinal, retroperitoneal or sacrococcygeal mass, SALL4 with keratin and OCT3/4 identifies a germ cell tumour, and the SALL4-positive, OCT3/4-negative pattern points to yolk sac tumour.

### Teratoma
Mature teratoma is largely negative, but intestinal-type and some squamous epithelia within it express SALL4.{24525512} Immature teratomas stain variably.{19295406}

### Gastric and hepatoid carcinomas
SALL4 stained 15% of 338 gastric carcinomas, mainly of intestinal type. All 31 alpha-fetoprotein (AFP) producing gastric carcinomas were positive, diffusely in 24, and diffuse staining was seen in 89% of hepatoid, 57% of glandular and 39% of clear cell patterns. All 60 hepatocellular carcinomas and 6 hepatoblastomas in the same study were negative.{20182341} Gastric adenocarcinoma with enteroblastic differentiation, with clear cells and glands resembling fetal gut, belongs to this AFP-producing group. SALL4 with HepPar-1 and arginase-1 helps separate hepatoid gastric carcinoma from hepatocellular carcinoma.

### Hepatocellular carcinoma
In 236 hepatocellular carcinomas from a Western centre, only 3 (1.3%) were SALL4 positive, and these had higher grade and shorter survival. Earlier Asian series reported SALL4 in more than half of cases.{24805857}

### Other non-germ cell tumours
- In 3,215 tumours stained with clone 6E3, SALL4 was present in 20% or more of ovarian serous carcinomas, high-grade urothelial carcinomas and gastric adenocarcinomas, often in poorly differentiated areas and sometimes in most tumour cells. It was found in 5% or fewer of breast, colorectal, prostatic and squamous cell carcinomas. Rhabdoid tumours of the kidney and other sites and Wilms tumour commonly expressed SALL4, and the positive non-germ cell tumours lacked OCT4 and NANOG.{24525512}
- In 12 SMARCA4-deficient thoracic tumours, SALL4 was expressed in 10, with CD34 and SOX2 in 10 each and keratin in 6 (see BRG1).{28256572}
- With a polyclonal antibody, SALL4 was found in 12 of 16 B-lymphoblastic leukaemias/lymphomas and in none of the other lymphomas or plasma cell myelomas.{16998462} Constitutive expression was also reported in 81 primary acute myeloid leukaemias.{16763212}

## Negative or weak staining
| Diagnosis | SALL4 | Other markers |
|---|---|---|
| **Germ cell tumours** | | |
| Choriocarcinoma | Variable, in mononuclear trophoblast{19390421} | hCG, GATA3 |
| Mature teratoma | Negative, or focal in intestinal-type and squamous epithelium{24525512} | Lineage markers of each tissue |
| Spermatocytic tumour | Weak to moderate{19390421} | OCT3/4 negative{19390421} |
| **Somatic tumours** | | |
| Leydig and Sertoli cell tumours | Negative in 14 of 14{19390421} | SF-1, inhibin, calretinin |
| Ovarian clear cell carcinoma | Focal in 3 of 45{19295406} | CK7, EMA{19295406}, napsin A |
| Hepatocellular carcinoma | Negative in 60 of 60{20182341}; positive in 1.3% of 236{24805857} | HepPar-1, arginase-1, glypican-3 |
| Hepatoblastoma | Negative in 6 of 6{20182341} | Glypican-3, beta-catenin |
| Metastatic carcinoma and melanoma | Focal and weak in 10 of 170{19365862} | Site-specific markers |
| Mature lymphomas and plasma cell myeloma | Negative{16998462} | CD45, CD20, CD3, CD138 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- SALL4 is not specific for germ cell tumours. Poorly differentiated gastric, urothelial and ovarian serous carcinomas can stain in most tumour cells, mimicking a germ cell tumour.{24525512} These carcinomas are OCT3/4 negative,{24525512} so a SALL4-positive carcinoma in an older patient needs OCT3/4, CK7 and site markers before a germ cell origin is accepted.
- Hepatoid gastric carcinoma is usually SALL4 positive and hepatocellular carcinoma usually negative,{20182341} but a minority of hepatocellular carcinomas, often high grade, express SALL4.{24805857}
- Ovarian clear cell carcinoma can stain focally,{19295406} and it shares AFP and glypican-3 positivity with yolk sac tumour. Diffuse SALL4 with absent or focal CK7 and EMA favours yolk sac tumour.{19295406}
- An undifferentiated SALL4-positive tumour may be a rhabdoid tumour, a SMARCA4-deficient tumour or Wilms tumour.{24525512}{28256572} Check INI1 and BRG1 (see INI1 and BRG1). SMARCB1-deficient sinonasal carcinoma can also express the neuroendocrine transcription factor INSM1 (see INSM1).
- Leukaemic blasts can be SALL4 positive with some antibodies.{16998462}{16763212} Clone 6E3 was negative in all haematopoietic tumours in one large series,{24525512} so reactivity depends on the reagent. A SALL4-positive small round cell infiltrate needs CD45, CD34 and TdT (see TdT).
- Spermatogonia stain,{19390421} so SALL4 alone does not identify GCNIS. Diagnose GCNIS from morphology with strong nuclear OCT3/4.

## Synonyms
[[x-names]]
`,
  sources: {
    "16998462": article({
      pmid: "16998462",
      title: "Differential expression of the novel oncogene, SALL4, in lymphoma, plasma cell myeloma, and acute lymphoblastic leukemia",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800694",
    }),
    "24525512": article({
      pmid: "24525512",
      title: "SALL4 expression in germ cell and non-germ cell tumors: a systematic immunohistochemical study of 3215 cases",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000116",
    }),
    "19390421": article({
      pmid: "19390421",
      title: "SALL4 is a novel diagnostic marker for testicular germ cell tumors",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181a13eef",
    }),
    "20182341": article({
      pmid: "20182341",
      title:
        "SALL4 represents fetal gut differentiation of gastric cancer, and is diagnostically useful in distinguishing hepatoid gastric carcinoma from hepatocellular carcinoma",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181d1dcdd",
    }),
    "19295406": article({
      pmid: "19295406",
      title:
        "SALL4 is a novel sensitive and specific marker of ovarian primitive germ cell tumors and is particularly useful in distinguishing yolk sac tumor from clear cell carcinoma",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318198177d",
    }),
    "19365862": article({
      pmid: "19365862",
      title: "SALL4 is a novel sensitive and specific marker for metastatic germ cell tumors, with particular utility in detection of metastatic yolk sac tumors",
      journal: "Cancer",
      year: 2009,
      doi: "10.1002/cncr.24308",
    }),
    "24805857": article({
      pmid: "24805857",
      title: "SALL4 immunoreactivity predicts prognosis in Western hepatocellular carcinoma patients but is a rare event: a study of 236 cases",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000218",
    }),
    "28256572": article({
      pmid: "28256572",
      title: "Clinicopathological and molecular characterization of SMARCA4-deficient thoracic sarcomas with comparison to potentially related entities",
      journal: "Mod Pathol",
      year: 2017,
      doi: "10.1038/modpathol.2017.11",
    }),
    "16763212": article({
      pmid: "16763212",
      title: "SALL4, a novel oncogene, is constitutively expressed in human acute myeloid leukemia (AML) and induces AML in transgenic mice",
      journal: "Blood",
      year: 2006,
      doi: "10.1182/blood-2006-02-001594",
    }),
  },
};
