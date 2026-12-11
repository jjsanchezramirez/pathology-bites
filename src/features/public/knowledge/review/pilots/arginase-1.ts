import type { Pilot } from "./types";
import { article } from "./sources";

/** Arginase-1 (/m/arginase-1): a drafted marker review, not yet reviewed. */
export const ARG1: Pilot = {
  slug: "arginase-1",
  gene: "ARG1",
  markdown: `## Overview
Arginase-1 is a binuclear manganese enzyme of the urea cycle that hydrolyses arginine to ornithine and urea.{20661013} It is encoded by *ARG1* on 6q23. The antibody marks benign and malignant hepatocytes and is the most sensitive single marker of hepatocellular differentiation across the grades of hepatocellular carcinoma (HCC).{20661013}{26230595} It is read with HepPar-1 and glypican-3 (see HepPar-1 and glypican-3), with which it forms the usual panel for a liver mass.{22904131}

## Normal tissue
Hepatocytes show strong, diffuse staining of both nucleus and cytoplasm.{27184483} All normal liver samples and all non-neoplastic liver adjacent to HCC or to metastatic carcinoma stained in one series.{23111165} Bile duct epithelium, endothelium and Kupffer cells are negative. Unlike HepPar-1, arginase-1 does not stain normal small intestinal mucosa. Among blood cells, arginase-1 is constitutively present in granulocytes, where it lies in the azurophil granules of neutrophils; monocytes and lymphocytes lack it.{15546957}

> Background hepatocytes are the internal positive control. Neutrophils within vessels or inflamed stroma also stain and should not be counted as tumour cells.

## Diagnostic use
### Hepatocellular carcinoma
- In 151 HCCs, arginase-1 was positive in 96.0% overall: 100% of well, 96.2% of moderately and 85.7% of poorly differentiated tumours. HepPar-1 stained 46.4% of the poorly differentiated group, and no tumour was HepPar-1 positive and arginase-1 negative.{20661013}
- In 93 observations from 79 HCCs, arginase-1 was the most sensitive marker at every grade. When more than 50% of tumour cells staining was required, arginase-1 kept its lead while HepPar-1 fell to 30% in poorly differentiated tumours. Arginase-1 with glypican-3 identified all poorly differentiated HCCs.{26230595}
- Staining is usually more diffuse than with HepPar-1 or glypican-3, which helps in small samples. In 37 aspirates of HCC, 57% showed arginase-1 in more than half the tumour cells, against 41% for HepPar-1 and 32% for glypican-3.{22434791}

### HCC against metastatic adenocarcinoma and cholangiocarcinoma
- In a study of 50 HCCs, 38 metastatic carcinomas and 12 cholangiocarcinomas, arginase-1 stained 84% of HCCs, 1 of 38 metastases and 1 of 12 cholangiocarcinomas. HepPar-1 stained 70%, 6 of 38 and 2 of 12. Requiring both markers raised specificity to 100%.{23111165}
- In tissue microarrays of 1,240 surgical specimens, no nonhepatic tumour was arginase-1 positive, while 2.7% were HepPar-1 positive and 3.1% glypican-3 positive.{22904131}
- Arginase-1 helps most where HepPar-1 is weak. Scirrhous HCC was HepPar-1 positive in only 26% of 20 cases but arginase-1 positive in 85%, and arginase-1 with glypican-3 identified all of them.{23348905}

### Fibrolamellar carcinoma and hepatoblastoma
Arginase-1 stained all 9 fibrolamellar carcinomas and all 26 hepatoblastomas tested, while HepPar-1 stained 7 of 9 and 22 of 26.{32471888} Fibrolamellar carcinoma also expresses CK7 and CD68.

### Hepatoid adenocarcinoma and yolk sac tumour
- Extrahepatic hepatoid adenocarcinoma was arginase-1 positive in 5 of 8 cases, diffusely in 2 and patchily in 3. All 8 were HepPar-1 positive, so neither marker separates it from HCC.{27137985}
- Hepatoid yolk sac tumour is mostly arginase-1 negative. In 12 cases, arginase-1 stained 26%, while SALL4 and glypican-3 stained all. HCCs in the same study were arginase-1 positive in 94% and negative for SALL4, CK19 and CDX2.{32991342}
- Hepatoid teratoma in patients with testicular germ cell tumours expressed arginase-1, HepPar-1 and glypican-3 in its hepatoid cells and lacked SALL4.{32991342}

### Prostatic adenocarcinoma
Prostatic adenocarcinoma and HCC both lack CK7 and CK20 and both metastasise to bone. Of 557 prostatic carcinomas, 11.5% showed granular HepPar-1 staining, but only 1 showed the true nuclear and cytoplasmic arginase-1 pattern. A further 3.4% had weak cytoplasmic staining with one antibody lot only, which was attributed to cross-reactivity.{27184483} PSA and NKX3.1 confirm prostatic origin (see PSA).

## Negative or weak staining
| Diagnosis | Arginase-1 | Other markers |
|---|---|---|
| **Liver** | | |
| Poorly differentiated HCC | Positive in 85.7%{20661013} | Glypican-3{26230595} |
| Cholangiocarcinoma | Positive in 1 of 12{23111165} | CK7, CK19 |
| **Hepatoid tumours** | | |
| Hepatoid adenocarcinoma | Positive in 5 of 8{27137985} | CDX2, CK19 (subset){27137985} |
| Hepatoid yolk sac tumour | Positive in 26%{32991342} | SALL4, glypican-3, CDX2{32991342} |
| **Other** | | |
| Prostatic adenocarcinoma | Specific staining in 1 of 557{27184483} | PSA, NKX3.1 |
| Pancreatic adenocarcinoma | Diffuse in 2 of 15 aspirates{22434791} | CK7, CK19 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped benign hepatocytes at the edge of a metastasis or cholangiocarcinoma are strongly positive. In a needle biopsy, confirm that the stained cells are the tumour cells and not trapped liver plates.{23111165}
- Focal staining occurs in nonhepatic tumours. Arginase-1 stained adenocarcinomas of pancreatic, colorectal and breast origin in liver aspirates, diffusely in 2 of 15 pancreatic carcinomas.{22434791} One of 38 metastases in a liver series was positive.{23111165}
- Only staining of both nucleus and cytoplasm should be accepted. Weak cytoplasmic staining without nuclear staining in prostatic carcinoma was lot-dependent and nonspecific.{27184483}
- Neutrophils are positive and can mimic scattered tumour cell staining in necrotic or inflamed tumours.{15546957}
- Arginase-1 does not separate HCC from hepatocellular adenoma, focal nodular hyperplasia or dysplastic nodules, because benign hepatocytes stain. Glypican-3, reticulin and morphology are used for that question (see glypican-3).
- Hepatoid adenocarcinoma can be arginase-1 positive, and a positive result in an extrahepatic hepatoid tumour does not establish metastatic HCC.{27137985}
- A negative result does not exclude HCC, particularly in poorly differentiated tumours. Add glypican-3 and HepPar-1, and consider albumin in situ hybridisation.{26230595}{22904131}

## Synonyms
[[x-names]]
`,
  sources: {
    "20661013": article({
      pmid: "20661013",
      title: "Arginase-1: a new immunohistochemical marker of hepatocytes and hepatocellular neoplasms",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181e5dffa",
    }),
    "26230595": article({
      pmid: "26230595",
      title: "Comparison of 5 Immunohistochemical Markers of Hepatocellular Differentiation for the Diagnosis of Hepatocellular Carcinoma",
      journal: "Arch Pathol Lab Med",
      year: 2015,
      doi: "10.5858/arpa.2014-0479-OA",
    }),
    "22904131": article({
      pmid: "22904131",
      title:
        "Arginase-1, HepPar-1, and Glypican-3 are the most effective panel of markers in distinguishing hepatocellular carcinoma from metastatic tumor on fine-needle aspiration specimens",
      journal: "Am J Clin Pathol",
      year: 2012,
      doi: "10.1309/AJCPK1ZC9WNHCCMU",
    }),
    "23111165": article({
      pmid: "23111165",
      title:
        "The diagnostic value of arginase-1 immunostaining in differentiating hepatocellular carcinoma from metastatic carcinoma and cholangiocarcinoma as compared to HepPar-1",
      journal: "Diagn Pathol",
      year: 2012,
      doi: "10.1186/1746-1596-7-149",
    }),
    "15546957": article({
      pmid: "15546957",
      title: "Arginase I is constitutively expressed in human granulocytes and participates in fungicidal activity",
      journal: "Blood",
      year: 2005,
      doi: "10.1182/blood-2004-07-2521",
    }),
    "22434791": article({
      pmid: "22434791",
      title: "Arginase-1 is a more sensitive marker of hepatic differentiation than HepPar-1 and glypican-3 in fine-needle aspiration biopsies",
      journal: "Cancer Cytopathol",
      year: 2012,
      doi: "10.1002/cncy.21190",
    }),
    "23348905": article({
      pmid: "23348905",
      title: "Immunohistochemical pitfalls and the importance of glypican 3 and arginase in the diagnosis of scirrhous hepatocellular carcinoma",
      journal: "Mod Pathol",
      year: 2013,
      doi: "10.1038/modpathol.2012.243",
    }),
    "32471888": article({
      pmid: "32471888",
      title: "In situ hybridisation for albumin RNA in paediatric liver cancers compared with common immunohistochemical markers",
      journal: "J Clin Pathol",
      year: 2021,
      doi: "10.1136/jclinpath-2020-206663",
    }),
    "27137985": article({
      pmid: "27137985",
      title: "Arginase-1 is frequently positive in hepatoid adenocarcinomas",
      journal: "Hum Pathol",
      year: 2016,
      doi: "10.1016/j.humpath.2016.04.008",
    }),
    "32991342": article({
      pmid: "32991342",
      title: "Hepatoid Teratoma, Hepatoid Yolk Sac Tumor, and Hepatocellular Carcinoma: A Morphologic and Immunohistochemical Study of 30 Cases",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001588",
    }),
    "27184483": article({
      pmid: "27184483",
      title:
        "Hepatocyte differentiation markers in adenocarcinoma of the prostate: hepatocyte paraffin 1 but not arginase-1 is specifically expressed in a subset of prostatic adenocarcinoma",
      journal: "Hum Pathol",
      year: 2016,
      doi: "10.1016/j.humpath.2016.04.016",
    }),
  },
};
