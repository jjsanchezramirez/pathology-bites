import type { Pilot } from "./types";
import { article } from "./sources";

/** D2-40 (/m/d2-40): a drafted marker review, not yet reviewed. */
export const D240: Pilot = {
  slug: "d2-40",
  gene: "PDPN",
  markdown: `## Overview
D2-40 is a mouse monoclonal antibody that recognises podoplanin, a mucin-type transmembrane sialoglycoprotein of about 40 kDa encoded by *PDPN* on 1p36. D2-40 reacts with an oncofetal antigen present in fetal germ cells.{15891998} This antigen, first called M2A, is podoplanin. Podoplanin is named after kidney podocytes and is a structural protein of lymphatic endothelium. The stain is membranous, and its main uses are to identify lymphatic vessels and to support mesothelioma, seminoma, follicular dendritic cell tumours and adrenal cortical origin.

## Normal tissue
Membranous staining of lymphatic endothelium in all organs, with no staining of blood vessels, including arteries and capillaries.{11950918} Mesothelial cells, follicular dendritic cell meshworks in lymphoid follicles, renal podocytes, type I pneumocytes, basal keratinocytes, osteocytes, ependymal and choroid plexus cells and meningothelial cells are positive. Myoepithelial cells of the breast stain patchily and more weakly than nearby lymphatics, more often in large ducts than in lobules.{18206495} Myoepithelial cells of salivary and sweat glands may also stain. The adrenal cortex is diffusely positive and the medulla negative.{17660332} Fetal gonocytes express the antigen, and normal adult germ cells do not.

> Lymphatic channels in the stroma next to the tumour are the internal positive control. Blood vessels in the same field are an internal negative control.

## Diagnostic use
### Lymphovascular invasion
- D2-40 stained lymphatic endothelium but not blood vessel endothelium in normal tissues.{11950918} CD31 stains both. A tumour embolus in a thin channel lined by D2-40 positive endothelium is lymphatic invasion. Blood vessel invasion is shown with CD31, CD34 or ERG in a D2-40 negative vessel.
- In 303 node-negative breast carcinomas, D2-40 showed lymph vessel invasion in 27% of cases, mostly at the invasive front, and it was the only significant predictor of distant recurrence on multivariate analysis. In 13 of 17 cases called lymphovascular invasion on H&E but negative for D2-40, the spaces were also CD31 negative and were judged to be retraction artefact.{17206106}
- Retraction spaces around tumour nests lack an endothelial lining and are D2-40 negative.

### Mesothelioma
In 29 epithelioid mesotheliomas, D2-40 and a second podoplanin antibody each stained 25 (86%), with a membranous pattern, while none of 114 lung and nonpulmonary carcinomas stained. The epithelioid parts of 4 of 5 biphasic mesotheliomas were positive and all 6 sarcomatoid mesotheliomas were negative in that series.{15891998} In a later series that counted cytoplasmic as well as membranous staining, D2-40 stained 11 of 14 sarcomatoid mesotheliomas and 2 of 80 lung adenocarcinomas, for an overall sensitivity of 86% and specificity of 96%.{18162779} D2-40 is one of the positive markers in the recommended panel with calretinin, WT1 and CK5/6 (see calretinin).

### Seminoma and other germ cell tumours
Every focus of seminoma, primary or metastatic, showed strong diffuse membranous staining in more than 90% of cells. Other germ cell tumour components showed only focal cytoplasmic or partial membranous staining in a subset of cases, and only 5 of 46 non-germ cell tumours showed focal weak cytoplasmic staining.{17951198} D2-40 is read with OCT3/4, SALL4 and CD117, which also stain seminoma (see CD117). Embryonal carcinoma may show focal apical staining, so diffuse membranous staining is the pattern that supports seminoma. Dysgerminoma and germ cell neoplasia in situ share the seminoma pattern.

### Lymphatic and vascular tumours
D2-40 stained all 10 lymphangiomas and all 24 cutaneous Kaposi sarcomas at patch, plaque and nodular stages, and 3 of 7 angiosarcomas. Haemangiomas, glomus tumours, pyogenic granulomas and other blood vessel lesions were negative. CD31 stained all vascular lesions except glomus tumours and half the lymphangiomas.{11950918} Kaposi sarcoma is confirmed with HHV8 LANA-1, since D2-40 does not separate it from lymphangioma or some angiosarcomas.

### Follicular dendritic cell sarcoma
All 11 follicular dendritic cell tumours and all 9 nodal Kaposi sarcomas were strongly positive, mostly membranous. Staining in histiocytic, Langerhans cell, interdigitating dendritic cell and other spindle cell tumours was occasional and usually weak and cytoplasmic.{17951199} D2-40 is used with CD21, CD23 and CD35.

### Adrenal and central nervous system tumours
D2-40 stained neoplastic and non-neoplastic adrenal cortex strongly and diffusely in all cases, and was negative in all primary and metastatic clear cell renal cell carcinomas and in phaeochromocytomas.{17660332} In 325 central nervous system tumours, podoplanin was found in 37 of 40 ependymal tumours, all 8 choroid plexus papillomas and all 100 meningiomas, and also in 12 of 12 pilocytic astrocytomas and 29 of 35 glioblastomas. Because expression is so widespread, D2-40 has little value in classifying brain tumours.{16411134}

## Negative or weak staining
| Diagnosis | D2-40 | Other markers |
|---|---|---|
| **Serosal differentials** | | |
| Lung adenocarcinoma | Negative or rare focal{15891998}{18162779} | TTF-1, napsin A, MOC31, claudin-4 |
| **Vascular lesions** | | |
| Haemangioma, pyogenic granuloma | Negative{11950918} | CD31, ERG |
| Angiosarcoma | Positive in 3 of 7{11950918} | CD31, ERG |
| **Kidney and adrenal** | | |
| Clear cell renal cell carcinoma | Negative{17660332} | PAX8, CA9 |
| Phaeochromocytoma | Negative{17660332} | Chromogranin, GATA3 |
| **Germ cell tumours** | | |
| Yolk sac tumour, choriocarcinoma, teratoma | Negative or focal{17951198} | Glypican-3, hCG, SALL4 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Breast myoepithelium is D2-40 positive. In small ducts filled by solid ductal carcinoma in situ, or in lobular carcinoma in situ, the stretched myoepithelial cells can mimic a lymphatic channel around a tumour embolus. Use p63 or smooth muscle myosin alongside D2-40.{18206495}
- Tumour cells themselves may stain. D2-40 was positive in 42% of lung squamous cell carcinomas and focally in 3% of lung adenocarcinomas.{25343553} Use p40 and keratin markers when squamous carcinoma is in the differential of mesothelioma.
- Synovial sarcoma, angiosarcoma, some GISTs and some inflammatory myofibroblastic tumours can show D2-40 staining, usually weak or cytoplasmic.{15891998}{17951199}
- Count only membranous staining in thin channels when calling lymphatic invasion. Staining of stromal fibroblasts, myofibroblasts and basal cells around tumour can be mistaken for a vessel lining.
- D2-40 marks lymphatic differentiation and not lineage alone: Kaposi sarcoma, lymphangioma and a subset of angiosarcomas are all positive.{11950918}

## Synonyms
[[x-names]]
`,
  sources: {
    "15891998": article({
      pmid: "15891998",
      title: "D2-40 and podoplanin are highly specific and sensitive immunohistochemical markers of epithelioid malignant mesothelioma",
      journal: "Hum Pathol",
      year: 2005,
      doi: "10.1016/j.humpath.2005.01.019",
    }),
    "11950918": article({
      pmid: "11950918",
      title: "Monoclonal antibody D2-40, a new marker of lymphatic endothelium, reacts with Kaposi's sarcoma and a subset of angiosarcomas",
      journal: "Mod Pathol",
      year: 2002,
      doi: "10.1038/modpathol.3880543",
    }),
    "18206495": article({
      pmid: "18206495",
      title: "D2-40 expression by breast myoepithelium: potential pitfalls in distinguishing intralymphatic carcinoma from in situ carcinoma",
      journal: "Hum Pathol",
      year: 2008,
      doi: "10.1016/j.humpath.2007.06.018",
    }),
    "17660332": article({
      pmid: "17660332",
      title:
        "D2-40 is a sensitive and specific marker in differentiating primary adrenal cortical tumours from both metastatic clear cell renal cell carcinoma and phaeochromocytoma",
      journal: "J Clin Pathol",
      year: 2008,
      doi: "10.1136/jcp.2007.049544",
    }),
    "17206106": article({
      pmid: "17206106",
      title: "Significance of lymph vessel invasion identified by the endothelial lymphatic marker D2-40 in node negative breast cancer",
      journal: "Mod Pathol",
      year: 2007,
      doi: "10.1038/modpathol.3800728",
    }),
    "18162779": article({
      pmid: "18162779",
      title: "Podoplanin is a better immunohistochemical marker for sarcomatoid mesothelioma than calretinin",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31814faacf",
    }),
    "17951198": article({
      pmid: "17951198",
      title:
        "Diffuse membranous immunoreactivity for podoplanin (D2-40) distinguishes primary and metastatic seminomas from other germ cell tumors and metastatic neoplasms",
      journal: "Am J Clin Pathol",
      year: 2007,
      doi: "10.1309/4GMREAULY257R3AY",
    }),
    "17951199": article({
      pmid: "17951199",
      title: "Podoplanin (D2-40) is a novel marker for follicular dendritic cell tumors",
      journal: "Am J Clin Pathol",
      year: 2007,
      doi: "10.1309/7P8U659JBJCV6EEU",
    }),
    "16411134": article({
      pmid: "16411134",
      title: "Podoplanin is expressed in subsets of tumors of the central nervous system",
      journal: "Virchows Arch",
      year: 2006,
      doi: "10.1007/s00428-005-0133-x",
    }),
    "25343553": article({
      pmid: "25343553",
      title:
        "Expression of thrombomodulin, calretinin, cytokeratin 5/6, D2-40 and WT-1 in a series of primary carcinomas of the lung: an immunohistochemical study in comparison with epithelioid pleural mesothelioma",
      journal: "Tumori",
      year: 2014,
      doi: "10.1700/1660.18182",
    }),
  },
};
