import type { Pilot } from "./types";
import { article } from "./sources";

/** HMWCK (/m/hmwck): a drafted marker review, not yet reviewed. */
export const HMWCK: Pilot = {
  slug: "hmwck",
  markdown: `## Overview
High molecular weight cytokeratin (HMWCK) in diagnostic practice usually refers to the mouse monoclonal antibody 34βE12, also sold as keratin 903. It reacts with keratins 1, 5, 10 and 14, which are found in the basal cells of stratified and glandular epithelia and in the maturing layers of squamous epithelium. Simple glandular epithelia, which express keratins 8 and 18, do not stain. Staining is cytoplasmic. The antibody is used to show basal cells in prostate biopsies, to support a urothelial or squamous origin in a poorly differentiated carcinoma, and to separate usual ductal hyperplasia from atypical intraductal proliferations of the breast. CK5/6 and p63 serve many of the same purposes (see CK5/6 and p63); this page covers what is particular to 34βE12.

## Normal tissue
Basal and suprabasal cells of the epidermis and squamous mucosa, urothelium, basal cells of the prostate, bronchus and salivary ducts, and myoepithelial cells of the breast and salivary glands. Bile duct and pancreatic duct epithelium can stain, and a subset of luminal cells in breast ducts is positive. Prostatic secretory cells, hepatocytes, renal tubules, intestinal epithelium and mesenchymal cells are negative.

> Basal cells of benign prostatic glands in the same core are the internal positive control. A negative focus can be interpreted only when nearby benign glands show a continuous basal layer.

## Diagnostic use
### Prostate needle biopsy: basal cells
- Benign glands have a basal cell layer and invasive acinar adenocarcinoma lacks one. In 100 consecutive carcinomas on needle biopsy, absence of basal cell staining in the malignant glands had a specificity of 98.6% for both 34βE12 and p63, and both antibodies marked basal cells in more than 99% of benign glands. 34βE12 labelled a higher proportion of the basal cells in each benign gland than p63 (92% against 87%).{15536326}
- Some benign glands lack staining. In the same series, 17 cases contained benign glands with no basal cell staining with either marker.{15536326} Absent basal cells in a few atypical glands support carcinoma only when the morphology is already suspicious.
- 34βE12 is often combined with p63 in one cocktail so that cytoplasmic and nuclear basal cell staining add together. In 37 atypical biopsies and resections, the cocktail stained more strongly and less variably than either antibody alone, although it resolved only one additional case.{15487448}
- AMACR (P504S) adds a positive marker for carcinoma. It stained 69 of 73 minimal carcinomas (1 mm or less) and none of 69 benign biopsies, and 34βE12 confirmed the absence of basal cells in all 73 cancers.{12218573} A triple cocktail of 34βE12, p63 and AMACR with two chromogens is widely used.

### Prostate: benign mimics
- Partial atrophy is the most common benign mimic of carcinoma on biopsy. Of 198 cases stained with the triple cocktail, 62 (31%) showed no basal cells and 137 (69%) were AMACR positive. Basal cell labelling was below 5% in a further 42 cases.{18408595}
- Adenosis (atypical adenomatous hyperplasia) and atrophy usually show a fragmented, patchy basal layer rather than none. Scattered basal cells in a lobular transition zone proliferation favour adenosis.
- Nephrogenic adenoma of the prostatic urethra can extend into the stroma and mimic carcinoma. 34βE12 was diffuse in 1, focal in 4 and negative in 4 of 9 cases, while CK7 stained all 9 and PSA and PSAP were focally positive in 4 of 11 and 5 of 10.{11395559} PAX8 positivity supports nephrogenic adenoma.

### Intraductal carcinoma and high-grade PIN
Both retain basal cells, at least in part. In 27 biopsies with intraductal carcinoma of the prostate and no invasive tumour, basal cells were confirmed in every case by HMWCK, p63 or both. All six later prostatectomies contained invasive carcinoma of Gleason score 8 or 9.{16980940} Basal cell staining around large, expanded glands with solid or dense cribriform growth therefore does not exclude an aggressive tumour.

### Urothelial versus prostatic carcinoma
In 36 poorly differentiated urothelial and 42 poorly differentiated prostatic carcinomas, HMWCK stained 97% and 2%, p63 stained 92% and 0%, and PSA stained 95% of the prostatic tumours. A panel of PSA with HMWCK and p63 classified 95% of prostatic and 97% of urothelial carcinomas and resolved 81% of 26 difficult cases.{16707367} Heat retrieval increases sensitivity: all 20 high-grade urothelial carcinomas stained diffusely after microwave pretreatment, whereas fewer than half the tumour cells stained in 20% after enzyme digestion.{12558749} GATA3 and NKX3.1 are now added to this panel.

### Breast intraductal proliferations
Usual ductal hyperplasia contains a mixture of positive and negative cells, while atypical ductal hyperplasia and low-grade ductal carcinoma in situ (DCIS) are clonal luminal proliferations that stain weakly or not at all. In 200 intraductal lesions, all 35 hyperplasias stained intensely, while 90% of 150 DCIS and 80% of 15 atypical hyperplasias were negative or only focally and weakly positive.{10478664} CK5/6 is more often used for this question (see CK5/6).

### Squamous and other carcinomas
Squamous cell carcinomas at all sites are strongly positive, including basaloid and poorly differentiated tumours. Cholangiocarcinoma and pancreatic ductal adenocarcinoma often stain, while hepatocellular, renal cell and most prostatic carcinomas are negative. For squamous versus glandular carcinoma of the lung, see p40 and CK5/6.

## Negative or weak staining
| Diagnosis | HMWCK (34βE12) | Other markers |
|---|---|---|
| **Prostate** | | |
| Acinar adenocarcinoma | No basal cells; specificity 98.6%{15536326} | AMACR, NKX3.1 |
| Partial atrophy | No basal cells in 31% of 198{18408595} | AMACR positive in 69%{18408595} |
| Nephrogenic adenoma | Negative in 4 of 9, focal in 4{11395559} | CK7{11395559}, PAX8 |
| Poorly differentiated prostatic carcinoma | Positive in 2% of 42{16707367} | PSA, NKX3.1 |
| **Breast** | | |
| Ductal carcinoma in situ | Negative or focal and weak in 90% of 150{10478664} | ER (uniform), CK5/6 loss |
| Atypical ductal hyperplasia | Negative or focal and weak in 80% of 15{10478664} | ER (uniform) |
| **Other** | | |
| Hepatocellular and renal cell carcinoma | Usually negative | Arginase-1, PAX8 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Basal cells can persist in carcinoma. Among 3,198 consultation biopsies with unequivocal carcinoma, 36 (1.1%) had at least focal 34βE12 staining in a basal cell distribution. All 25 reviewed cases were Gleason score 6, staining was usually patchy, and p63 confirmed basal cells in 9 of 12 restained cases. High-grade PIN lay next to the cancer in 16 of 25.{12218571} Diagnose carcinoma with basal cell staining only when the morphology is unequivocal.
- High-grade PIN and intraductal carcinoma keep basal cells, so patchy staining around crowded atypical glands next to PIN may reflect outpouching of PIN.{12218571}{16980940}
- Atrophy, partial atrophy, adenosis and nephrogenic adenoma can lack basal cells in some glands.{18408595}{11395559} Never diagnose carcinoma on a negative stain alone.
- 34βE12 is sensitive to fixation and retrieval. With microwave retrieval, rare positive tumour cells appeared in 2 of 20 prostatic carcinomas that were negative after enzyme digestion.{12558749} Scattered staining of tumour cells, rather than a peripheral layer, is not basal cell staining. Each laboratory should validate its retrieval method.
- High-grade urothelial carcinoma is not uniformly positive (3% negative in one series),{16707367} and sarcomatoid and some glandular tumours can be weak. A negative stain does not exclude a urothelial primary.

## Synonyms
[[x-names]]
`,
  sources: {
    "15536326": article({
      pmid: "15536326",
      title: "Comparison of 34betaE12 and P63 in 100 consecutive prostate carcinoma diagnosed by needle biopsies",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2004,
      doi: "10.1097/00129039-200412000-00001",
    }),
    "15487448": article({
      pmid: "15487448",
      title: "Usefulness of basal cell cocktail (34betaE12 + p63) in the diagnosis of atypical prostate glandular proliferations",
      journal: "Am J Clin Pathol",
      year: 2004,
      doi: "10.1309/WRM5-1C70-P1NB-FE4K",
    }),
    "12218573": article({
      pmid: "12218573",
      title: "P504S/alpha-methylacyl-CoA racemase: a useful marker for diagnosis of small foci of prostatic carcinoma on needle biopsy",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200209000-00007",
    }),
    "18408595": article({
      pmid: "18408595",
      title: "Partial atrophy on prostate needle biopsy cores: a morphologic and immunohistochemical study",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31815a0508",
    }),
    "11395559": article({
      pmid: "11395559",
      title: "Nephrogenic adenoma of the prostatic urethra: a mimicker of prostate adenocarcinoma",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200106000-00013",
    }),
    "16980940": article({
      pmid: "16980940",
      title: "Intraductal carcinoma of the prostate on needle biopsy: Histologic features and clinical significance",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800702",
    }),
    "16707367": article({
      pmid: "16707367",
      title:
        "Prostate-specific antigen, high-molecular-weight cytokeratin (clone 34betaE12), and/or p63: an optimal immunohistochemical panel to distinguish poorly differentiated prostate adenocarcinoma from urothelial carcinoma",
      journal: "Am J Clin Pathol",
      year: 2006,
      doi: "10.1309/V1RY-91NK-X5AR-W2Q5",
    }),
    "12558749": article({
      pmid: "12558749",
      title: "High molecular weight cytokeratin antibody (clone 34betaE12): a sensitive marker for differentiation of high-grade invasive urothelial carcinoma from prostate cancer",
      journal: "Histopathology",
      year: 2003,
      doi: "10.1046/j.1365-2559.2003.01560.x",
    }),
    "10478664": article({
      pmid: "10478664",
      title:
        "Use of keratin 35betaE12 as an adjunct in the diagnosis of mammary intraepithelial neoplasia-ductal type--benign and malignant intraductal proliferations",
      journal: "Am J Surg Pathol",
      year: 1999,
      doi: "10.1097/00000478-199909000-00007",
    }),
    "12218571": article({
      pmid: "12218571",
      title:
        "Can basal cells be seen in adenocarcinoma of the prostate?: an immunohistochemical study using high molecular weight cytokeratin (clone 34betaE12) antibody",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200209000-00005",
    }),
  },
};
