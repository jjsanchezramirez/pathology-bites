import type { Pilot } from "./types";
import { article } from "./sources";

/** hCG (/m/hcg): a drafted marker review, not yet reviewed. */
export const HCG: Pilot = {
  slug: "hcg",
  gene: "CGB3",
  markdown: `## Overview
Human chorionic gonadotropin (hCG) is a glycoprotein hormone made of an alpha subunit and a beta subunit. The alpha subunit, encoded by *CGA* on 6q14, is shared with luteinising hormone, follicle-stimulating hormone and thyroid-stimulating hormone. The hormone-specific beta subunit is encoded by a cluster of genes on 19q13.33 (*CGB3*, *CGB5*, *CGB7* and *CGB8*) next to *LHB*, with which it shares most of its sequence. Most diagnostic antibodies are raised against the beta subunit. In tissue, hCG marks syncytiotrophoblast, and it is used to identify choriocarcinoma and syncytiotrophoblastic cells in germ cell tumours, and as part of the panel for gestational trophoblastic disease. Serum beta-hCG is a tumour marker for germ cell and trophoblastic tumours.

## Normal tissue
Syncytiotrophoblast of the placenta shows strong cytoplasmic staining throughout pregnancy. Cytotrophoblast is negative. Intermediate trophoblast of the implantation site is negative or focal for hCG and diffusely positive for human placental lactogen (hPL). Scattered endocrine-like cells in infant and adult lung contain the alpha subunit but lack the beta subunit, and beta subunit-positive cells are very rare in adult lung.{2429065}

> Villous syncytiotrophoblast in products of conception is the internal positive control in uterine samples. Testis and most metastatic sites have no internal control.

## Diagnostic use
### Choriocarcinoma
- Choriocarcinoma is biphasic: sheets of cytotrophoblast and intermediate trophoblast capped by syncytiotrophoblast. The syncytiotrophoblast is strongly hCG positive, and the mononuclear cells are negative or focal. GATA3 stains both cell types.
- The Ki-67 index in choriocarcinoma was 69% plus or minus 20%, against 14% in placental site trophoblastic tumour and near zero in exaggerated placental site.{9445130}
- Gestational and non-gestational choriocarcinoma look the same and stain the same. In 22 tumours genotyped by short tandem repeat analysis, 19 were gestational, 14 of them androgenetic and homozygous XX like a complete mole. The 3 non-gestational tumours lay in the ovary or pelvis.{28877059} Genotyping, not immunohistochemistry, separates the two, and the distinction alters treatment.
- Non-gestational choriocarcinoma in a male usually forms part of a mixed germ cell tumour. Its cytotrophoblast is OCT3/4 negative (see OCT3/4), and residual GCNIS in the testis supports a germ cell origin.

### Syncytiotrophoblastic cells in germ cell tumours
- Single syncytiotrophoblastic giant cells occur in seminoma and other germ cell tumours without forming choriocarcinoma. In 45 seminomas, beta-hCG stained syncytiotrophoblastic giant cells in 11 and scattered mononuclear seminoma cells in 36. Raised serum beta-hCG correlated with metastatic disease but not with invasion, and lactate dehydrogenase was the better prognostic marker.{9311009}
- Seminoma with syncytiotrophoblastic cells stays classified as seminoma. Choriocarcinoma needs the biphasic pattern with cytotrophoblast, not isolated syncytial cells.
- A mildly raised serum beta-hCG is compatible with pure seminoma. A markedly raised level should prompt further sampling for choriocarcinoma or another non-seminomatous component.

### Gestational trophoblastic disease
| Lesion | hCG | hPL | p63 | Ki-67 |
|---|---|---|---|---|
| Hydatidiform mole, complete and partial | Syncytiotrophoblast positive | Focal | Cytotrophoblast positive{15316317} | Raised in villous trophoblast |
| Choriocarcinoma | Diffuse in syncytiotrophoblast | Focal | Mononuclear cells variable | 69% (mean){9445130} |
| Placental site trophoblastic tumour | Focal | Diffuse | Negative{15316317} | 14% (mean){9445130} |
| Epithelioid trophoblastic tumour | Focal{9808132} | Focal{9808132} | Positive{15316317} | 18% (mean){9808132} |
| Exaggerated placental site | Negative or focal | Diffuse | Negative{15316317} | Near zero{9445130} |

- hCG and hPL staining does not separate complete from partial mole. p57 (loss in villous cytotrophoblast and stroma in complete mole) and molecular genotyping are used for that distinction.
- Implantation-site intermediate trophoblast and placental site trophoblastic tumour lack p63, whereas chorionic-type intermediate trophoblast and epithelioid trophoblastic tumour express it.{15316317}
- In 55 placental site trophoblastic tumours, serum hCG was raised in 77%, with a mean of 691 mIU/mL. A maximum hCG above 1000 mIU/mL was associated with worse survival.{16246400}
- In 14 epithelioid trophoblastic tumours, inhibin, keratin, EMA and E-cadherin were diffuse while hCG, hPL and PLAP were focal. Serum hCG was raised in 8 of 9 patients with data. The hyaline matrix and growth along the endocervical surface can mimic keratinising squamous cell carcinoma of the cervix.{9808132}
- The Ki-67 index in intermediate trophoblast of the normal implantation site was zero and in molar implantation sites 5.2%, which helps separate exaggerated placental site from placental site trophoblastic tumour.{9445130} See p63, Ki-67 and inhibin.

### Non-trophoblastic carcinomas
- Somatic carcinomas can make beta-hCG, either as scattered positive cells or with true trophoblastic differentiation. In 60 urothelial carcinomas, 1 showed strong, 5 weak and 6 equivocal beta-hCG staining.{1718919}
- In the lung, isolated beta-hCG-positive cells were more frequent in non-small cell carcinoma than in small cell carcinoma, and they usually lacked the alpha subunit. Alpha subunit staining was found in carcinoid tumours, tumourlets and small cell carcinoma.{2429065}
- Gastric adenocarcinoma, pulmonary pleomorphic carcinoma and other poorly differentiated carcinomas occasionally contain choriocarcinoma-like areas. In an older patient with no germ cell component and no prior gestation, hCG-positive syncytial cells in a carcinoma favour trophoblastic differentiation of a somatic tumour.

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- hCG positivity does not equal choriocarcinoma. Isolated syncytiotrophoblastic cells in seminoma, embryonal carcinoma and somatic carcinomas are hCG positive,{9311009}{1718919} and choriocarcinoma needs the biphasic morphology.
- Placental site and epithelioid trophoblastic tumours show only focal hCG and a modest serum level,{16246400}{9808132} so a weak stain does not exclude a trophoblastic tumour. Add hPL, p63, GATA3 and inhibin.
- Some beta-hCG antisera cross-react with luteinising hormone because the two beta subunits are closely related. Antibodies to the alpha subunit stain neuroendocrine cells and tumours and are not specific for trophoblast.{2429065}
- Phantom hCG: heterophilic antibodies can give a persistently positive serum test without disease. Twelve women had been diagnosed with choriocarcinoma on this basis and most received surgery or chemotherapy. Urine hCG was negative and results varied widely between assays.{10703803}
- Pituitary hCG: perimenopausal and postmenopausal women produce low levels of hCG from the pituitary (mean 6.4 and 11.6 IU/L in 36 referred cases), which suppress with high-dose oestrogen. Six of these women had received chemotherapy for presumed recurrent trophoblastic disease.{18313448}
- Distinguishing gestational from non-gestational choriocarcinoma needs genotyping, since tumours in the ovary or pelvis may be non-gestational.{28877059}

## Synonyms
[[x-names]]
`,
  sources: {
    "2429065": article({
      pmid: "2429065",
      title: "Human chorionic gonadotropin in lung and lung tumors. Immunohistochemical study on unbalanced distribution of subunits",
      journal: "Lab Invest",
      year: 1986,
      doi: null,
    }),
    "9445130": article({
      pmid: "9445130",
      title:
        "Ki-67 labeling index in the differential diagnosis of exaggerated placental site, placental site trophoblastic tumor, and choriocarcinoma: a double immunohistochemical staining technique using Ki-67 and Mel-CAM antibodies",
      journal: "Hum Pathol",
      year: 1998,
      doi: "10.1016/s0046-8177(98)90386-0",
    }),
    "28877059": article({
      pmid: "28877059",
      title: "Choriocarcinoma in Women: Analysis of a Case Series With Genotyping",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000937",
    }),
    "9311009": article({
      pmid: "9311009",
      title: "Testicular seminoma with human chorionic gonadotropin production",
      journal: "Pathol Int",
      year: 1997,
      doi: "10.1111/j.1440-1827.1997.tb04547.x",
    }),
    "15316317": article({
      pmid: "15316317",
      title:
        "p63 expression is useful in the distinction of epithelioid trophoblastic and placental site trophoblastic tumors by profiling trophoblastic subpopulations",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000130325.66448.a1",
    }),
    "9808132": article({
      pmid: "9808132",
      title: "Epithelioid trophoblastic tumor: a neoplasm distinct from choriocarcinoma and placental site trophoblastic tumor simulating carcinoma",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199811000-00010",
    }),
    "16246400": article({
      pmid: "16246400",
      title: "Placental site trophoblastic tumor: A study of 55 cases and review of the literature emphasizing factors of prognostic significance",
      journal: "Gynecol Oncol",
      year: 2006,
      doi: "10.1016/j.ygyno.2005.08.058",
    }),
    "1718919": article({
      pmid: "1718919",
      title: "Immunohistochemical detection of beta-human chorionic gonadotropin in urothelial carcinoma",
      journal: "Int Urol Nephrol",
      year: 1991,
      doi: "10.1007/BF02549722",
    }),
    "10703803": article({
      pmid: "10703803",
      title: "False diagnosis and needless therapy of presumed malignant disease in women with false-positive human chorionic gonadotropin concentrations",
      journal: "Lancet",
      year: 2000,
      doi: "10.1016/S0140-6736(00)01324-6",
    }),
    "18313448": article({
      pmid: "18313448",
      title: "Detection of perimenopause or postmenopause human chorionic gonadotropin: an unnecessary source of alarm",
      journal: "Am J Obstet Gynecol",
      year: 2008,
      doi: "10.1016/j.ajog.2007.09.034",
    }),
  },
};
