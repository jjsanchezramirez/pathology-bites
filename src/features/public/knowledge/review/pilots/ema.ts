import type { Pilot } from "./types";
import { article } from "./sources";

/** EMA (/m/ema): a drafted marker review, not yet reviewed. */
export const EMA: Pilot = {
  slug: "ema",
  gene: "MUC1",
  markdown: `## Overview
Epithelial membrane antigen (EMA) was first defined with antisera raised against human milk fat globule membranes.{6164473} The antibodies in diagnostic use recognise MUC1, a heavily glycosylated transmembrane mucin encoded by *MUC1* on 1q22. EMA is used as a second marker of epithelial differentiation alongside keratin, and in the diagnosis of meningioma, perineurioma, synovial sarcoma and some lymphomas and plasma cell neoplasms.

## Normal tissue
Glandular and ductal epithelia show membranous staining of the luminal surface, with weaker cytoplasmic staining.{6164473} Breast, salivary and sweat glands, pancreatic and bile ducts, distal renal tubules, endometrium and respiratory epithelium are positive. Plasma cells, perineurial cells, arachnoid (meningothelial) cells and mesothelium are also positive. Ependyma shows luminal membrane staining with dot-like and ring-like cytoplasmic staining in the subependymal layer.{2763805} Hepatocytes, adrenal cortex, germ cells, lymphocytes and most mesenchymal cells are negative.

> Plasma cells and the perineurium of small nerves serve as internal positive controls.

## Diagnostic use
### Epithelial differentiation
EMA survives formalin fixation and paraffin embedding and stains most carcinomas, including many anaplastic ones.{6164473} It helps separate undifferentiated carcinoma from lymphoma, identify spindle cell carcinoma and detect small metastatic deposits. In carcinoma the staining often covers the whole cell membrane rather than the luminal surface alone. Use it with a keratin, since several non-epithelial tumours are EMA positive.

### Meningioma
Almost all meningiomas express EMA (59 of 61 in one series), usually as membranous staining that may be patchy in the fibrous subtype.{24393170} In a tissue microarray of meningiomas and their mimics, SSTR2A was the most sensitive marker (95.2%), and coexpression of SSTR2A and EMA was the most specific combination, except against synovial sarcoma.{28340171}

### Perineurioma
All 81 soft tissue perineuriomas in the largest series were EMA positive; 64% expressed CD34, 29% claudin-1 and 5% S100 protein.{15958848} The staining is membranous along thin cell processes and is often faint. EMA does not separate perineurioma from meningioma; SSTR2 and progesterone receptor are positive in most meningiomas and in only 1 of 20 perineuriomas.{24393170}

### Synovial sarcoma
EMA and keratin mark the epithelial component of biphasic tumours and focal epithelial differentiation in monophasic and poorly differentiated tumours. EMA is part of the basic soft tissue triage panel with keratin, CD34, S100 protein, desmin and smooth muscle actin.{24111893} Staining is often focal; confirm with SS18::SSX immunohistochemistry or fusion testing.

### Lymphoma and plasma cell neoplasms
- All 123 ALK-positive lymphomas in a large series expressed EMA and lacked CD15, which helps separate ALK-positive anaplastic large cell lymphoma from classic Hodgkin lymphoma.{9490693}
- ALK-negative anaplastic large cell lymphoma is EMA positive less often.
- Plasma cell neoplasms and plasmablastic lymphoma are often EMA positive.
- The LP cells of nodular lymphocyte predominant Hodgkin lymphoma are EMA positive in a subset of cases; Hodgkin and Reed-Sternberg cells of classic Hodgkin lymphoma are usually negative.

### Ependymoma
Differentiated ependymomas reproduce the normal ependymal pattern of luminal membrane and dot-like or ring-like cytoplasmic staining, which corresponds to microlumens. In one series 11 of 13 differentiated ependymomas showed these patterns and the anaplastic tumours were negative.{2763805}

## Negative or weak staining
| Diagnosis | EMA | Other markers |
|---|---|---|
| **Carcinomas and germ cell tumours** | | |
| Hepatocellular carcinoma | Usually negative | HepPar-1, arginase-1 |
| Adrenal cortical carcinoma | Negative | SF-1, inhibin, melan-A |
| Seminoma, embryonal carcinoma, yolk sac tumour | Usually negative | SALL4, OCT4, CD30, glypican-3 |
| Basal cell carcinoma | Usually negative | Ber-EP4 |
| **Soft tissue tumours** | | |
| Synovial sarcoma, primary pulmonary and mediastinal | Positive in 29 of 53{17464314} | Keratin, TLE1, SS18::SSX |
| Schwannoma | Negative; capsule positive | S100 protein, SOX10 |
| Solitary fibrous tumour | Usually negative or focal | STAT6, CD34 |
| **Lymphomas** | | |
| Classic Hodgkin lymphoma | Usually negative | CD30, CD15, weak PAX5 |
| ALK-negative anaplastic large cell lymphoma | Variable | CD30, T-cell markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Plasma cells, anaplastic large cell lymphoma and some other lymphomas are EMA positive. A poorly differentiated EMA-positive tumour needs keratin and CD45 before it is called a carcinoma.
- The capsule of a schwannoma and the perineurium of entrapped nerves are EMA positive; this does not indicate perineurioma or a hybrid tumour.
- Faint membranous staining in perineurioma is easily missed at low magnification.
- EMA is shared by meningioma, perineurioma and synovial sarcoma; SSTR2A, STAT6 and SOX10 separate meningioma from most of its mimics.{28340171}
- Invasive micropapillary carcinoma shows staining on the outer (stromal) surface of cell clusters. This reversed polarity is a feature of the tumour, not an artefact.

## Synonyms
[[x-names]]
`,
  sources: {
    "6164473": article({
      pmid: "6164473",
      title:
        "Distribution of epithelial membrane antigen in normal and neoplastic tissues and it value in diagnostic tumor pathology",
      journal: "Cancer",
      year: 1981,
      doi: "10.1002/1097-0142(19810401)47:7<1786::aid-cncr2820470711>3.0.co;2-8",
    }),
    "2763805": article({
      pmid: "2763805",
      title: "Distribution of epithelial membrane antigen in normal and neoplastic human ependyma",
      journal: "Acta Neuropathol",
      year: 1989,
      doi: "10.1007/BF00687763",
    }),
    "24393170": article({
      pmid: "24393170",
      title: "Comparative study of soft tissue perineurioma and meningioma using a five-marker immunohistochemical panel",
      journal: "Histopathology",
      year: 2014,
      doi: "10.1111/his.12366",
    }),
    "28340171": article({
      pmid: "28340171",
      title: "Immunohistochemical Approach to the Differential Diagnosis of Meningiomas and Their Mimics",
      journal: "J Neuropathol Exp Neurol",
      year: 2017,
      doi: "10.1093/jnen/nlx008",
    }),
    "15958848": article({
      pmid: "15958848",
      title: "Soft tissue perineurioma: clinicopathologic analysis of 81 cases including those with atypical histologic features",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000155166.86409.d2",
    }),
    "24111893": article({
      pmid: "24111893",
      title: "Immunohistochemistry of soft tissue tumours - review with emphasis on 10 markers",
      journal: "Histopathology",
      year: 2014,
      doi: "10.1111/his.12298",
    }),
    "9490693": article({
      pmid: "9490693",
      title: "ALK-positive lymphoma: a single disease with a broad spectrum of morphology",
      journal: "Blood",
      year: 1998,
      doi: null,
    }),
    "17464314": article({
      pmid: "17464314",
      title:
        "Primary pulmonary and mediastinal synovial sarcoma: a clinicopathologic study of 60 cases and comparison with five prior series",
      journal: "Mod Pathol",
      year: 2007,
      doi: "10.1038/modpathol.3800795",
    }),
  },
};
