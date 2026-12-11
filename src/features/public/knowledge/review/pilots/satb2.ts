import type { Pilot } from "./types";
import { article } from "./sources";

/** SATB2 (/m/protein-satb2): a drafted marker review, not yet reviewed. */
export const SATB2: Pilot = {
  slug: "protein-satb2",
  gene: "SATB2",
  markdown: `## Overview
Special AT-rich sequence-binding protein 2 (SATB2) is a nuclear matrix-associated transcription factor and chromatin regulator encoded by *SATB2* on 2q33.1. It is needed for osteoblast differentiation, craniofacial development and the specification of cortical neurons. Among epithelia, its expression is restricted to the glandular cells of the lower gastrointestinal tract.{21677534} Only nuclear staining is read. The stain has two diagnostic uses: assigning a lower gastrointestinal origin to a carcinoma or neuroendocrine tumour, and recognising osteoblastic differentiation in bone and soft tissue tumours. It is more specific than CDX2 for the colon, rectum and appendix and is used beside it (see CDX2).

## Normal tissue
Nuclear staining of the surface and crypt epithelium of the appendix, colon and rectum. Gastric, small intestinal, pancreatic and biliary epithelium are negative or only rarely weakly positive. Osteoblasts lining bone trabeculae are positive. In the kidney, SATB2 is found in the straight part of the proximal tubules and in the thin descending limbs of the loop of Henle.{36744623} Subsets of neurons in the cerebral cortex express the protein.

> Colonic crypts or osteoblasts rimming bone in the section serve as the internal positive control.

## Diagnostic use
### Colorectal adenocarcinoma
- In tissue microarrays of 1,882 primary and metastatic colorectal carcinomas from 9 cohorts, SATB2 was positive in 85%, and 97% were positive for SATB2, CK20 or both.{21677534}
- In a prospective study of 840 routine cases in which CK20 was ordered, SATB2 had a sensitivity of 93% and a specificity of 77% for colorectal origin. With CK7 and CK20 added, specificity reached 100%.{24713733}
- SATB2 is read with CK7, CK20 and CDX2 (see CK7 and CK20). A CK7-negative, CK20-positive, CDX2-positive and SATB2-positive carcinoma is the classic colorectal profile. SATB2 positivity in a CK7-positive mucinous tumour raises the possibility of a lower gastrointestinal or appendiceal primary.

### Pulmonary metastases and lung primaries
In 629 primary lung cancers and 422 pulmonary metastases, SATB2 and CK20 were the more specific markers of gastrointestinal origin. SATB2 was expressed in 5% of mucinous primary lung adenocarcinomas and in none of the TTF-1-negative non-mucinous ones, whereas CDX2, CDH17 and GPA33 stained 25% to 50% of the latter group. No single marker or combination fully separated primary lung cancer from gastrointestinal metastasis.{37349623} TTF-1 and napsin A remain the positive lung markers (see TTF-1 and napsin A).

### Mucinous tumours involving the ovary
- In 128 mucinous neoplasms, SATB2 was positive in 78.8% of lower gastrointestinal tumours, 11.5% of upper gastrointestinal tumours and 1.7% of primary ovarian mucinous neoplasms. CDX2 and CK20 were less discriminating: CDX2 stained 50% of upper gastrointestinal and 38.3% of primary ovarian neoplasms. A panel of CK7, SATB2 and PAX8 separated primary from secondary tumours with up to 77.1% sensitivity and 99% specificity.{26535987}
- SATB2 stained 93.8% of 32 appendiceal mucinous neoplasms and only 1 of 40 ovarian mucinous tumours. PAX8 was positive in 70% of the ovarian tumours and in none of the appendiceal ones.{26542609} Any SATB2 positivity in an ovarian mucinous tumour should prompt a search for an appendiceal or colorectal primary (see PAX8).

### Neuroendocrine neoplasms
- SATB2 was expressed in 96% of rectosigmoid and 79% of appendiceal well-differentiated neuroendocrine tumours and in 7% of well-differentiated tumours of other sites, with much stronger staining in the lower gastrointestinal group. Any staining was 86% sensitive and 93% specific for a lower gastrointestinal origin.{31233624}
- In a second series, all 15 rectal or rectosigmoid and all 22 appendiceal well-differentiated tumours were positive. Prostatic (32%) and bladder (38%) small cell carcinomas, pulmonary small cell carcinomas (21%) and 1 of 30 lung carcinoid tumours also stained.{31595536}
- Rectal L-cell tumours are often CDX2 negative or weak, so SATB2 is the preferred transcription factor for them.
- Merkel cell carcinoma expressed SATB2 in 79% of cases with strong staining. An H-score of 150 or more was 69% sensitive and 90% specific for Merkel cell carcinoma among poorly differentiated neuroendocrine carcinomas.{31233624} CK20, neurofilament and Merkel cell polyomavirus stains remain the first-line markers (see CK20).

### Osteosarcoma and osteoblastic differentiation
In 215 bone and soft tissue tumours, nuclear SATB2 was found in all skeletal osteosarcomas, osteoblastomas, osteoid osteomas and fibrous dysplasias, in 89% of extraskeletal osteosarcomas, 83% of giant cell tumours and 50% of chondromyxoid fibromas. In other tumours, staining was largely limited to areas of heterologous bone formation, and tumours with dense sclerotic collagen were negative.{23701429} SATB2 therefore helps separate true osteoid from hyalinised collagen, but it does not distinguish osteosarcoma from benign bone-forming lesions. Dedifferentiated chondrosarcoma, malignant mesenchymoma and carcinosarcoma with osteosarcomatous elements stain in the bone-forming component.

### Renal and other non-gastrointestinal tumours
SATB2 was expressed in 57% of 50 nephrogenic adenomas, all of which were PAX8 positive, a combination that can suggest intestinal adenocarcinoma in a bladder biopsy.{36744623} In 57 clear cell renal cell carcinomas, tumour cell staining was on average similar to that of proximal tubules, and lower expression predicted a worse outcome.{29374710} Mucinous tumours arising in ovarian teratoma can carry a lower intestinal phenotype with SATB2 expression.

## Negative or weak staining
| Diagnosis | SATB2 | Other markers |
|---|---|---|
| **Gastrointestinal and pancreatobiliary** | | |
| Gastric, pancreatic and biliary adenocarcinoma | 11.5% of upper gastrointestinal mucinous adenocarcinomas{26535987} | CK7, CDX2 (variable), SMAD4 |
| Jejunoileal and pancreatic neuroendocrine tumours | Largely negative; 7% of non-lower gastrointestinal tumours{31233624} | CDX2 (midgut), ISL1, PAX8 (pancreas) |
| **Thoracic** | | |
| Mucinous primary lung adenocarcinoma | 5%{37349623} | CK7, HNF4 alpha |
| Non-mucinous TTF-1-negative lung adenocarcinoma | None{37349623} | CK7, napsin A |
| **Gynaecological** | | |
| Primary ovarian mucinous neoplasm | 1.7% and 1 of 40{26535987}{26542609} | CK7, PAX8 |
| **Soft tissue** | | |
| Sclerosing soft tissue tumours without bone | Negative{23701429} | Lineage-specific markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Osteoblasts rimming reactive or metaplastic bone are SATB2 positive. Heterotopic ossification in a carcinoma, scar or soft tissue lesion, and bone formation in a non-osteogenic sarcoma, can be overread as osteosarcoma.{23701429} Interpret SATB2 in bone tumours only with the morphology and radiology.
- About 15% of colorectal carcinomas are SATB2 negative,{21677534} more often when the tumour is poorly differentiated, medullary or mismatch repair deficient. A negative stain does not exclude a colorectal primary; combine with CK20 and CDX2.
- SATB2 is not specific for colorectal origin. It stains Merkel cell carcinoma, a subset of extrapulmonary small cell carcinomas,{31595536} osteoblastic tumours, nephrogenic adenoma and renal tubular epithelium.{36744623}
- SATB2 is weaker or less consistent in gastric and small intestinal adenocarcinomas than in colorectal ones, so its absence in a CDX2-positive tumour favours an upper gastrointestinal or pancreatobiliary primary but does not prove it.
- Thresholds differ between studies. Weak staining in a few nuclei of a mucinous ovarian tumour still deserves a clinical search for an appendiceal lesion.{26542609}

## Synonyms
[[x-names]]
`,
  sources: {
    "21677534": article({
      pmid: "21677534",
      title: "SATB2 in combination with cytokeratin 20 identifies over 95% of all colorectal carcinomas",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e31821c3dae",
    }),
    "36744623": article({
      pmid: "36744623",
      title: "SATB2 as a Marker of the Proximal Nephron: Expression in Nephrogenic Adenoma and Correlation With Other Renal Tubular Markers",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2023,
      doi: "10.1097/PAI.0000000000001103",
    }),
    "24713733": article({
      pmid: "24713733",
      title: "The role of SATB2 as a diagnostic marker for tumors of colorectal origin: Results of a pathology-based clinical prospective study",
      journal: "Am J Clin Pathol",
      year: 2014,
      doi: "10.1309/AJCPWW2URZ9JKQJU",
    }),
    "37349623": article({
      pmid: "37349623",
      title: "Diagnostic gastrointestinal markers in primary lung cancer and pulmonary metastases",
      journal: "Virchows Arch",
      year: 2024,
      doi: "10.1007/s00428-023-03583-w",
    }),
    "26535987": article({
      pmid: "26535987",
      title:
        "Immunohistochemistry in the Diagnosis of Mucinous Neoplasms Involving the Ovary: The Added Value of SATB2 and Biomarker Discovery Through Protein Expression Database Mining",
      journal: "Int J Gynecol Pathol",
      year: 2016,
      doi: "10.1097/PGP.0000000000000238",
    }),
    "26542609": article({
      pmid: "26542609",
      title:
        "Immunohistochemical characterization of appendiceal mucinous neoplasms and the value of special AT-rich sequence-binding protein 2 in their distinction from primary ovarian mucinous tumours",
      journal: "Histopathology",
      year: 2016,
      doi: "10.1111/his.12899",
    }),
    "31233624": article({
      pmid: "31233624",
      title:
        "SATB2 in neuroendocrine neoplasms: strong expression is restricted to well-differentiated tumours of lower gastrointestinal tract origin and is most frequent in Merkel cell carcinoma among poorly differentiated carcinomas",
      journal: "Histopathology",
      year: 2020,
      doi: "10.1111/his.13943",
    }),
    "31595536": article({
      pmid: "31595536",
      title: "SATB2 protein expression by immunohistochemistry is a sensitive and specific marker of appendiceal and rectosigmoid well differentiated neuroendocrine tumours",
      journal: "Histopathology",
      year: 2020,
      doi: "10.1111/his.14012",
    }),
    "23701429": article({
      pmid: "23701429",
      title: "SATB2 is a novel marker of osteoblastic differentiation in bone and soft tissue tumours",
      journal: "Histopathology",
      year: 2013,
      doi: "10.1111/his.12138",
    }),
    "29374710": article({
      pmid: "29374710",
      title: "Decreased Expression of SATB2 Associates with Tumor Growth and Predicts Worse Outcome in Patients with Clear Cell Renal Cell Carcinoma",
      journal: "Anticancer Res",
      year: 2018,
      doi: "10.21873/anticanres.12292",
    }),
  },
};
