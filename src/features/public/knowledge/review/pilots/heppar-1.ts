import type { Pilot } from "./types";
import { article } from "./sources";

/** HepPar-1 (/m/heppar-1): a drafted marker review, not yet reviewed. */
export const HEPPAR1: Pilot = {
  slug: "heppar-1",
  gene: "CPS1",
  markdown: `## Overview
Hepatocyte paraffin 1 (HepPar-1) is a mouse monoclonal antibody raised to react with hepatocytes in formalin-fixed, paraffin-embedded tissue.{7692729} Its antigen is carbamoyl phosphate synthetase 1 (CPS1), the rate-limiting enzyme of the urea cycle, encoded by *CPS1* on 2q34 and located in mitochondria. The protein is present in liver and small intestine but not in several other tissues tested.{18026163} The mitochondrial location explains the granular cytoplasmic staining. HepPar-1 supports hepatocellular origin in a liver mass and is used with arginase-1 and glypican-3. Its sensitivity falls in poorly differentiated tumours, and it stains a share of gastric and oesophageal adenocarcinomas.

## Normal tissue
Hepatocytes show granular cytoplasmic staining. Bile ducts, Kupffer cells, endothelium and other nonparenchymal cells of the liver are negative.{7692729} Enterocytes of the small intestine are positive.{18026163} Intestinal metaplasia in the stomach and oesophagus is also positive: HepPar-1 was expressed in all 54 biopsies of Barrett oesophagus and in 4 of 45 biopsies with reflux oesophagitis.{22180484}

> Non-neoplastic hepatocytes next to the lesion are the internal positive control. Small intestinal mucosa serves as an external control.

## Diagnostic use
### Hepatocellular carcinoma
- HepPar-1 stained 88 of 96 HCCs (92%) in one series. All 50 tumours of nuclear grade 1 or 2 were positive, compared with 37 of 44 of grade 3 and 1 of 2 of grade 4. Tumours with a compact growth pattern were less often positive (81%) than those with trabecular, pseudoglandular or scirrhous patterns (98%).{12170084}
- In 151 HCCs, HepPar-1 was positive in 84.1% overall: 100% of well, 83.0% of moderately and 46.4% of poorly differentiated tumours. Arginase-1 was positive in 96.0% overall and in 85.7% of poorly differentiated tumours, and no HCC was HepPar-1 positive and arginase-1 negative.{20661013}
- Fibrolamellar carcinoma is positive.{7692729}
- In a Mayo Clinic series, 39 of 42 HCCs (93%) were positive and all 25 cholangiocarcinomas were negative.{12645337}

### Panel for a hepatocellular neoplasm
HepPar-1 is read with arginase-1, glypican-3 (see glypican-3) and a canalicular pattern with polyclonal CEA or CD10 (see CEA and CD10). In 96 HCCs, polyclonal CEA was positive in 76%, CD10 in 52% and alpha-fetoprotein in 31%, and the four-marker panel had a positive predictive value of 97%. Three HCCs negative for all four markers were of high nuclear grade or had a sarcomatoid or compact pattern.{12170084} Arginase-1 is the more sensitive marker in poorly differentiated tumours.{20661013} Albumin in situ hybridisation was positive in every HCC that lacked HepPar-1 in one series.{12645337}

### Scirrhous hepatocellular carcinoma
Scirrhous HCC expressed HepPar-1 less often and CK7 more often than ordinary HCC in a comparison of 20 scirrhous with 69 ordinary tumours.{16178893} This profile overlaps with cholangiocarcinoma and metastatic adenocarcinoma.

### Hepatoid adenocarcinoma and yolk sac tumour
- Hepatoid tumours of the stomach and yolk sac tumours react with HepPar-1 and with an antibody to CPS1.{18026163} All 5 gastric carcinomas with hepatoid differentiation were positive in one series.{12408340}
- In 8 hepatoid adenocarcinomas with liver metastasis (7 gastric, 1 pulmonary), the tumours were positive for alpha-fetoprotein and showed canalicular polyclonal CEA, but they were often HepPar-1 negative and expressed CK19 and CK20, which separated them from HCC.{14508391}
- HepPar-1 stained 2 of 9 yolk sac tumours in a microarray study.{12591966} SALL4 and glypican-3 are more consistent markers of yolk sac tumour.

### Gastric and oesophageal adenocarcinoma
HepPar-1 is positive in many adenocarcinomas of the upper gastrointestinal tract. In one series, 7 of 10 gastric and 6 of 8 oesophageal adenocarcinomas were strongly positive.{12645337} In another, 16 of 34 gastric carcinomas were positive, and staining was not limited to signet ring cell carcinomas or to hepatoid areas.{12591966} In a third, 26 of 39 gastric carcinomas (69%) and 9 of 18 colorectal carcinomas (50%) stained. Half of the positive gastric tumours stained 5% of cells or fewer.{12408340}

### Intestinal metaplasia
Because small intestinal epithelium expresses CPS1, HepPar-1 marks intestinal differentiation in the oesophagus. In biopsies suspicious for Barrett oesophagus but lacking goblet cells, HepPar-1 was expressed in 24 of 65 and was associated with the number of metaplastic features present.{22180484} Goblet cells remain the diagnostic criterion.

## Negative or weak staining
| Diagnosis | HepPar-1 | Other markers |
|---|---|---|
| **Liver** | | |
| Poorly differentiated HCC | Positive in 46.4%{20661013} | Arginase-1 (85.7%){20661013}, glypican-3 |
| Scirrhous HCC | Lower than ordinary HCC{16178893} | CK7 often positive{16178893} |
| Cholangiocarcinoma | Negative in 25 of 25{12645337}; focal in 1 of 11{12591966} | CK7, CK19 |
| **Other** | | |
| Renal cell carcinoma | Negative in 36 of 36{12591966} | PAX8, CD10 (membranous) |
| Breast carcinoma | Negative in 85 of 85{12591966} | GATA3 |
| Pancreatic carcinoma | Negative in 11 of 11{12591966} | CK7, CK19 |
| Melanoma | Negative in 25 of 25{12591966} | SOX10, S100 |
| Adrenal cortical carcinoma | Positive in 3 of 13{12591966}; negative in another series{12645337} | SF-1, inhibin, melan-A |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Granular cytoplasmic staining occurs outside the liver. Of 311 nonhepatic epithelial tumours, 20 (6%) were positive: 15 adenocarcinomas and 5 neuroendocrine tumours. CK7 or CK20 in the adenocarcinomas and chromogranin and synaptophysin in the neuroendocrine tumours separated them from HCC.{12170084}
- A HepPar-1 positive adenocarcinoma in the liver may be metastatic gastric or oesophageal adenocarcinoma.{12645337}{12591966} Glandular morphology, CK7, CK20 and CDX2 favour metastasis.
- Sensitivity is lowest in poorly differentiated and scirrhous HCC, so a negative result does not exclude HCC.{20661013}{16178893} Add arginase-1.
- Entrapped benign hepatocytes at the edge of a metastasis or cholangiocarcinoma are positive. In a needle biopsy, confirm that the staining cells are tumour cells.
- Hepatoid adenocarcinoma can closely resemble HCC and may be HepPar-1 positive or negative. Clinical history, alpha-fetoprotein, CK19 and CK20 help.{14508391}
- Positive staining in a Barrett biopsy without goblet cells supports evolving intestinal metaplasia but does not by itself establish Barrett oesophagus.{22180484}

## Synonyms
[[x-names]]
`,
  sources: {
    "7692729": article({
      pmid: "7692729",
      title: "Hepatocyte paraffin 1: a monoclonal antibody that reacts with hepatocytes and can be used for differential diagnosis of hepatic tumors",
      journal: "Am J Pathol",
      year: 1993,
      doi: null,
    }),
    "18026163": article({
      pmid: "18026163",
      title: "The antigen for Hep Par 1 antibody is the urea cycle enzyme carbamoyl phosphate synthetase 1",
      journal: "Lab Invest",
      year: 2008,
      doi: "10.1038/labinvest.3700699",
    }),
    "22180484": article({
      pmid: "22180484",
      title: "Hepatocyte paraffin 1 antigen as a biomarker for early diagnosis of Barrett esophagus",
      journal: "Am J Clin Pathol",
      year: 2012,
      doi: "10.1309/AJCPYOBVGS4CGA8Y",
    }),
    "12170084": article({
      pmid: "12170084",
      title:
        "Hepatocyte antigen as a marker of hepatocellular carcinoma: an immunohistochemical comparison to carcinoembryonic antigen, CD10, and alpha-fetoprotein",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200208000-00002",
    }),
    "20661013": article({
      pmid: "20661013",
      title: "Arginase-1: a new immunohistochemical marker of hepatocytes and hepatocellular neoplasms",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181e5dffa",
    }),
    "12645337": article({
      pmid: "12645337",
      title: "Immunoreactivity of Hep Par 1 in hepatic and extrahepatic tumors and its correlation with albumin in situ hybridization in hepatocellular carcinoma",
      journal: "Am J Clin Pathol",
      year: 2003,
      doi: "10.1309/8l872rphejrkf5jj",
    }),
    "16178893": article({
      pmid: "16178893",
      title: "'Scirrhous' type hepatocellular carcinomas: a special reference to expression of cytokeratin 7 and hepatocyte paraffin 1",
      journal: "Histopathology",
      year: 2005,
      doi: "10.1111/j.1365-2559.2005.02230.x",
    }),
    "12408340": article({
      pmid: "12408340",
      title: "Hep Par 1 in gastric and bowel carcinomas: an immunohistochemical study",
      journal: "Pathology",
      year: 2002,
      doi: "10.1080/0031302021000009333",
    }),
    "14508391": article({
      pmid: "14508391",
      title: "Hepatoid adenocarcinoma with liver metastasis mimicking hepatocellular carcinoma: an immunohistochemical and molecular study of eight cases",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200310000-00002",
    }),
    "12591966": article({
      pmid: "12591966",
      title: "Hep par 1 antibody stain for the differential diagnosis of hepatocellular carcinoma: 676 tumors tested using tissue microarrays and conventional tissue sections",
      journal: "Mod Pathol",
      year: 2003,
      doi: "10.1097/01.MP.0000052103.13730.20",
    }),
  },
};
