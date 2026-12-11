import type { Pilot } from "./types";
import { article } from "./sources";

/** RCC marker (/m/rccm): a drafted marker review, not yet reviewed. */
export const RCCM: Pilot = {
  slug: "rccm",
  markdown: `## Overview
RCC marker (RCCm, RCC Ma, renal cell carcinoma antigen) is a mouse monoclonal antibody, clone 66.4.C2, raised against a glycoprotein of the brush border of normal proximal renal tubules.{11717537} The antigen is not a single defined gene product. Staining is membranous, mainly along the luminal surface, with variable cytoplasmic staining. The antibody was introduced to identify primary and metastatic renal cell carcinoma. It is fairly specific but has low sensitivity in metastases and in sarcomatoid tumours, and the nuclear transcription factor PAX8 has largely replaced it. In current panels it is an optional addition to PAX8, CAIX and CD10 (see CAIX and CD10).

## Normal tissue
Brush border of the proximal convoluted tubules. In normal kidney, RCC marker and CD10 labelled the proximal tubules, while MOC31 and Ber-EP4 labelled the distal tubules.{15500648} Glomeruli, distal tubules, collecting ducts and urothelium are negative. Outside the kidney, parathyroid tumours stain: all 8 parathyroid adenomas in one study were positive.{11717537}

> Proximal tubules in adjacent normal kidney are the internal positive control and show a sharp luminal brush border pattern. They should not be counted as tumour in a needle biopsy.

## Diagnostic use
### Primary renal cell carcinoma
- In 153 primary renal cell carcinomas, 80% were positive: clear cell 84%, papillary 96%, chromophobe 45%, sarcomatoid 25% and collecting duct 0%. None of 64 other primary renal tumours stained, including 15 oncocytomas.{11717537}
- Counting only surface membrane staining, 53 of 62 clear cell and 13 of 14 papillary carcinomas were positive, while all 19 chromophobe carcinomas and all 9 oncocytomas were negative.{10680888}
- On tissue microarrays of 241 renal epithelial tumours, sensitivity was 72% overall: clear cell 72%, papillary 95%, chromophobe 91%, oncocytoma 75% and sarcomatoid 20%. Staining was much stronger in papillary and clear cell carcinoma than in the other types.{17721277}
- Results for chromophobe carcinoma and oncocytoma vary with the scoring method, so RCC marker is not used to separate them. CD117 and the CK7 pattern are more reliable (see CD117 and CK7). Papillary carcinomas often co-expressed RCC marker and Ber-EP4 (51%).{15500648}

### Metastatic renal cell carcinoma
- RCC marker stained 42 of 63 metastatic renal cell carcinomas (67%), and 83% of the positive cases had staining in 10% or more of cells. Only 2 of 108 metastases from other sites were positive, both breast carcinomas, for a specificity of 98%.{11717537}
- In a tissue microarray study, only 40% of metastatic renal cell carcinomas were positive.{17721277}
- In 27 metastatic clear cell carcinomas, PAX2 was positive in 85% and RCC marker in 70%. Membranous RCC marker staining was also found in 26 of 50 nonrenal tumours with clear cells (52%), against 5 of 50 for PAX2.{18685487}

### Why PAX8 largely replaced RCC marker
PAX8 is a nuclear transcription factor of the nephric lineage. In 99 metastatic renal cell carcinomas it was positive in 89%, compared with 76% for PAX2, and in primary tumours it stained 88% of chromophobe carcinomas and 71% of collecting duct carcinomas.{23194047} It is retained in the sarcomatoid component of 69% of sarcomatoid renal cell carcinomas,{23453625} compared with 20% to 25% for RCC marker.{11717537}{17721277} Nuclear staining is easier to read in small samples than focal membranous staining. PAX8 has its own nonrenal positives, mainly Müllerian and thyroid tumours, so it is still read in a panel.

### Nonrenal tumours
- In one series, 15 of 146 nonrenal primary tumours were positive: 5 of 17 breast carcinomas, 8 of 8 parathyroid adenomas and 2 of 7 embryonal carcinomas.{11717537}
- On tissue microarrays, 76 of 362 nonrenal tumours stained at least focally (specificity 79%), including 37 of 170 adrenocortical neoplasms, 11 of 29 colonic, 9 of 27 breast, 5 of 18 prostatic, 3 of 18 melanomas, 3 of 21 lung carcinomas and 3 of 3 parathyroid tumours. Eight of 28 normal adrenal cores also stained.{17721277}
- All 8 yolk sac tumours were positive. In embryonal carcinoma, staining was confined to yolk sac components (21 of 26 tumours), and embryonal carcinoma cells, seminoma and dysgerminoma were negative.{12777992}
- Among papillary tumours, RCC marker stained 23 of 24 papillary renal cell carcinomas but also 9 of 9 papillary thyroid carcinomas, 8 of 10 ovarian and 4 of 9 uterine serous carcinomas and 3 of 3 choroid plexus papillomas.{21102195}
- Epithelioid mesothelioma was positive in 8%, compared with 50% of renal cell carcinomas, so a positive result favours carcinoma in a pleural tumour.{15188136}

## Negative or weak staining
| Diagnosis | RCC marker | Other markers |
|---|---|---|
| **Renal tumours** | | |
| Chromophobe renal cell carcinoma | Membranous staining in 0 of 19{10680888}; positive in 45%{11717537} | CD117, CK7 (diffuse) |
| Oncocytoma | Negative in 15 of 15{11717537} and 9 of 9{10680888} | CD117, CK7 (scattered cells) |
| Collecting duct carcinoma | Negative{11717537} | PAX8, high molecular weight keratin |
| Sarcomatoid renal cell carcinoma | Positive in 20% to 25%{11717537}{17721277} | PAX8 (69%){23453625}, keratin |
| Metastatic renal cell carcinoma | Negative in 33%{11717537} to 60%{17721277} | PAX8 (89%){23194047}, PAX2, CAIX |
| **Other tumours** | | |
| Epithelioid mesothelioma | Positive in 8%{15188136} | Calretinin, WT1, CK5/6 |
| Seminoma and embryonal carcinoma cells | Negative{12777992} | OCT3/4, CD117, CD30 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A negative result does not exclude renal cell carcinoma. Sensitivity is lowest in metastases and in sarcomatoid carcinoma,{11717537}{17721277} and high-grade tumours often show weak or focal staining. PAX8 is the more sensitive marker in these settings.{23194047}{23453625}
- Staining is often focal, so a small biopsy or cell block can be falsely negative.
- A positive result does not prove a renal primary. Breast carcinoma, parathyroid tumours, adrenocortical neoplasms, yolk sac tumour, papillary thyroid carcinoma and serous carcinoma of the ovary and uterus can all stain.{11717537}{17721277}{12777992}{21102195}
- RCC marker does not reliably separate clear cell renal cell carcinoma from adrenocortical neoplasms.{17721277} PAX8 and SF-1 are used instead (see SF-1).
- Clear cell tumours of other sites stained in about half of cases in one study, including parathyroid carcinoma and ovarian clear cell carcinoma, which can also express PAX2.{18685487}
- Studies differ on how they score membranous and cytoplasmic staining, which explains the wide range reported for chromophobe carcinoma and oncocytoma.{10680888}{17721277} Only membranous or brush border-like staining should be counted.
- Entrapped proximal tubules in a renal biopsy are strongly positive and must not be read as tumour.

## Synonyms
[[x-names]]
`,
  sources: {
    "11717537": article({
      pmid: "11717537",
      title: "Diagnosing primary and metastatic renal cell carcinoma: the use of the monoclonal antibody 'Renal Cell Carcinoma Marker'",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200112000-00003",
    }),
    "15500648": article({
      pmid: "15500648",
      title:
        "The diagnostic utility of MOC31, BerEP4, RCC marker and CD10 in the classification of renal cell carcinoma and renal oncocytoma: an immunohistochemical analysis of 328 cases",
      journal: "Histopathology",
      year: 2004,
      doi: "10.1111/j.1365-2559.2004.01962.x",
    }),
    "10680888": article({
      pmid: "10680888",
      title: "Use of antibodies to RCC and CD10 in the differential diagnosis of renal neoplasms",
      journal: "Am J Surg Pathol",
      year: 2000,
      doi: "10.1097/00000478-200002000-00006",
    }),
    "17721277": article({
      pmid: "17721277",
      title: "Expression of renal cell carcinoma antigen (RCC) in renal epithelial and nonrenal tumors: diagnostic Implications",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2007,
      doi: "10.1097/01.pai.0000213144.70148.8e",
    }),
    "18685487": article({
      pmid: "18685487",
      title:
        "The utility of PAX-2 in distinguishing metastatic clear cell renal cell carcinoma from its morphologic mimics: an immunohistochemical study with comparison to renal cell carcinoma marker",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318176dba7",
    }),
    "23194047": article({
      pmid: "23194047",
      title: "PAX2 and PAX8 expression in primary and metastatic renal tumors: a comprehensive comparison",
      journal: "Arch Pathol Lab Med",
      year: 2012,
      doi: "10.5858/arpa.2012-0072-OA",
    }),
    "23453625": article({
      pmid: "23453625",
      title: "Use of PAX8 and GATA3 in diagnosing sarcomatoid renal cell carcinoma and sarcomatoid urothelial carcinoma",
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2012.12.012",
    }),
    "12777992": article({
      pmid: "12777992",
      title: "Renal cell carcinoma antigen is expressed by yolk sac tumors and yolk sac elements of embryonal carcinomas",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2003,
      doi: "10.1097/00129039-200306000-00003",
    }),
    "21102195": article({
      pmid: "21102195",
      title:
        "The utility of PAX-2 and renal cell carcinoma marker immunohistochemistry in distinguishing papillary renal cell carcinoma from nonrenal cell neoplasms with papillary features",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2010,
      doi: "10.1097/PAI.0b013e3181e78ff8",
    }),
    "15188136": article({
      pmid: "15188136",
      title: "The diagnostic utility of immunohistochemistry in distinguishing between mesothelioma and renal cell carcinoma: a comparative study",
      journal: "Hum Pathol",
      year: 2004,
      doi: "10.1016/j.humpath.2003.11.013",
    }),
  },
};
