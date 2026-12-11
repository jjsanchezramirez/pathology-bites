import type { Pilot } from "./types";
import { article } from "./sources";

/** Glypican-3 (/m/glypican-3): a drafted marker review, not yet reviewed. */
export const GPC3: Pilot = {
  slug: "glypican-3",
  gene: "GPC3",
  markdown: `## Overview
Glypican-3 (GPC3) is a heparan sulfate proteoglycan attached to the outer cell membrane by a glycosylphosphatidylinositol anchor and encoded by *GPC3* on Xq26. It is an oncofetal protein, expressed in fetal liver and placenta and not in normal adult liver.{18536657} Germline loss of function causes Simpson-Golabi-Behmel syndrome, an overgrowth disorder with a raised risk of embryonal tumours such as hepatoblastoma.{17949790} The antibody supports hepatocellular carcinoma (HCC) over benign hepatocellular lesions, identifies poorly differentiated HCC and marks hepatoblastoma, yolk sac tumour and choriocarcinoma.

## Normal tissue
Hepatocytes of normal adult liver are negative.{12851874} Fetal hepatocytes and placental trophoblast are positive.{18536657} Benign testis and germ cell neoplasia in situ are negative.{17122513} In a tissue microarray study using a 10% cutoff, 11 of 119 nonneoplastic liver samples (9.2%) were positive.{18480006}

> Adult liver has no reliable internal positive control. An external control such as HCC or placenta is run with each case, and staining in background hepatocytes is judged against the inflammatory activity of the liver.{17949778}

## Diagnostic use
### Hepatocellular carcinoma
- In the first immunohistochemical series, GPC3 was expressed in 21 of 29 HCCs (72%) and in no hepatocytes from normal liver or benign liver disease.{12851874}
- In 80 resected hepatocellular lesions, GPC3 was positive in 79% of HCCs: 56% of well, 83% of moderately and 89% of poorly differentiated tumours. Fibrolamellar carcinoma was positive in 64%. HCC arising in cirrhosis was more often positive than HCC in noncirrhotic liver (91% against 57%).{18536657}
- In poorly differentiated HCC, GPC3 was more sensitive than Hep Par 1 (89% against 63%), and the gap was wider for diffuse staining (83% against 21%).{18536657} It is used with Hep Par 1 and arginase-1 to establish hepatocellular origin in a poorly differentiated tumour.
- In a tissue microarray of 220 HCCs, 63.6% were positive.{18480006}
- Staining is cytoplasmic, often granular, and may show membranous or canalicular accentuation. It is frequently heterogeneous within a tumour.

### Nodules in cirrhosis
In 52 nonmalignant nodules and 53 HCCs, sensitivity and specificity for early and grade 1 HCC were 69% and 91% for GPC3, 78% and 95% for HSP70 and 59% and 86% for glutamine synthetase. When at least two of the three markers were positive, sensitivity was 72% and specificity 100%. All three were negative in every large regenerative and low-grade dysplastic nodule, in 73% of high-grade dysplastic nodules and in 3% of early and grade 1 HCCs.{17326147} In another series, all macroregenerative nodules were negative and 3 of 7 high-grade dysplastic nodules were positive.{18536657} A positive panel supports early HCC, and stromal invasion and reticulin loss remain the morphological criteria.

### Hepatocellular adenoma and focal nodular hyperplasia
All hepatocellular adenomas in one series were GPC3 negative. Well-differentiated HCCs that closely resembled adenoma were positive in half of cases, so a negative result does not exclude carcinoma.{18536657} Glutamine synthetase separates focal nodular hyperplasia, which shows a map-like pattern of anastomosing positive areas around hepatic veins, from adenoma and HCC with *CTNNB1* mutation, which stain diffusely.{18803590} See β-catenin for adenoma subtyping.

### Hepatoblastoma
All 65 hepatoblastomas in one series had cytoplasmic GPC3, strong and diffuse in more than 90%. Fetal, embryonal and small cell undifferentiated components were almost always diffusely positive, mesenchymal and teratoid components were nearly all negative, and adjacent benign liver was negative.{17949790}

### Germ cell tumours
All 24 yolk sac tumour and all 7 choriocarcinoma components were positive. Teratomas with immature elements were positive in 38% and embryonal carcinomas in 8%. Seminoma (0 of 42), mature teratoma (0 of 20) and germ cell neoplasia in situ were negative.{17122513} In a tissue microarray, 32 of 62 nonseminomatous germ cell tumours were positive.{18480006} GPC3 with SALL4 and AFP supports yolk sac tumour, and OCT4 negativity separates it from seminoma and embryonal carcinoma.

### Other positive tumours
- Squamous cell carcinoma of the lung (27 of 50) and liposarcoma (15 of 29) were among the tumours with consistent expression in a survey of 4,387 samples.{18480006}
- GPC3 mRNA and protein were found in more than 80% of melanomas and melanocytic naevi in a Japanese series, so it does not separate the two.{15475451}

## Negative or weak staining
| Diagnosis | GPC3 | Other markers |
|---|---|---|
| **Hepatocellular** | | |
| Normal adult liver | Negative{12851874} | |
| Hepatocellular adenoma | Negative in all cases{18536657} | Glutamine synthetase, β-catenin, serum amyloid A, LFABP |
| Large regenerative and low-grade dysplastic nodules | Negative{17326147} | HSP70 and glutamine synthetase negative{17326147} |
| Well-differentiated HCC | Positive in 56%{18536657} | HSP70, glutamine synthetase{17326147}, reticulin |
| Fibrolamellar carcinoma | Positive in 64%{18536657} | CK7, CD68 |
| **Hepatoblastoma components** | | |
| Mesenchymal and teratoid | Nearly all negative{17949790} | |
| **Germ cell tumours** | | |
| Seminoma | Negative in 42 of 42{17122513} | OCT4, CD117, SALL4 |
| Embryonal carcinoma | Positive in 8%{17122513} | OCT4, CD30, SOX2 |
| Mature teratoma | Negative in 20 of 20{17122513} | |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Active chronic hepatitis C induces GPC3 in benign hepatocytes. It was found in 25 of 30 biopsies with high-grade activity and none of 30 with low-grade activity, and in 20% of positive cases strong cytoplasmic staining involved more than 25% of hepatocytes.{17949778} Interpret staining with caution when necroinflammatory activity is present.
- Regenerative nodules in cirrhosis showed focal staining in 11% of cases, and high-grade dysplastic nodules can be positive. A positive stain on a needle biopsy of a cirrhotic liver does not prove HCC.{18536657}
- Sensitivity is lowest in well-differentiated HCC (56%) and in adenoma-like HCC (50%). Because staining is often patchy, a negative core biopsy does not exclude HCC.{18536657}
- Cytoplasmic granular staining occurs in both HCC and reactive hepatocytes, so the pattern does not separate them.{17949778}
- GPC3 is not specific to the liver. Yolk sac tumour, choriocarcinoma, squamous cell carcinoma of the lung, liposarcoma and melanoma can be positive, so a positive metastasis in the liver needs hepatocellular markers such as Hep Par 1 and arginase-1 before it is called HCC.{18480006}{17122513}{15475451}
- Hepatoblastoma and HCC are both positive, so GPC3 does not separate them in an older child or adolescent.{17949790}{18536657}

## Synonyms
[[x-names]]
`,
  sources: {
    "18536657": article({
      pmid: "18536657",
      title: "Utility and limitations of glypican-3 expression for the diagnosis of hepatocellular carcinoma at both ends of the differentiation spectrum",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.2008.85",
    }),
    "17949790": article({
      pmid: "17949790",
      title: "Expression of glypican 3 in hepatoblastoma: an immunohistochemical study of 65 cases",
      journal: "Hum Pathol",
      year: 2008,
      doi: "10.1016/j.humpath.2007.06.006",
    }),
    "12851874": article({
      pmid: "12851874",
      title: "Glypican-3: a novel serum and histochemical marker for hepatocellular carcinoma",
      journal: "Gastroenterology",
      year: 2003,
      doi: "10.1016/s0016-5085(03)00689-9",
    }),
    "17122513": article({
      pmid: "17122513",
      title: "Glypican 3: a novel marker in testicular germ cell tumors",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000213322.89670.48",
    }),
    "18480006": article({
      pmid: "18480006",
      title: "Glypican 3 expression in human nonneoplastic, preneoplastic, and neoplastic tissues: a tissue microarray analysis of 4,387 tissue samples",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/HCQWPWD50XHD2DW6",
    }),
    "17949778": article({
      pmid: "17949778",
      title: "Glypican-3 expression in benign liver tissue with active hepatitis C: implications for the diagnosis of hepatocellular carcinoma",
      journal: "Hum Pathol",
      year: 2008,
      doi: "10.1016/j.humpath.2007.06.004",
    }),
    "17326147": article({
      pmid: "17326147",
      title: "Diagnostic value of HSP70, glypican 3, and glutamine synthetase in hepatocellular nodules in cirrhosis",
      journal: "Hepatology",
      year: 2007,
      doi: "10.1002/hep.21531",
    }),
    "18803590": article({
      pmid: "18803590",
      title: "Over-expression of glutamine synthetase in focal nodular hyperplasia: a novel easy diagnostic tool in surgical pathology",
      journal: "Liver Int",
      year: 2009,
      doi: "10.1111/j.1478-3231.2008.01849.x",
    }),
    "15475451": article({
      pmid: "15475451",
      title: "Identification of glypican-3 as a novel tumor marker for melanoma",
      journal: "Clin Cancer Res",
      year: 2004,
      doi: "10.1158/1078-0432.CCR-04-0348",
    }),
  },
};
