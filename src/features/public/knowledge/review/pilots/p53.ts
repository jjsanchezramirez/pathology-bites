import type { Pilot } from "./types";
import { article } from "./sources";

/** p53 (/m/p53): a drafted marker review, not yet reviewed. */
export const P53: Pilot = {
  slug: "p53",
  gene: "TP53",
  markdown: `## Overview
p53 is a nuclear tumour suppressor protein and transcription factor encoded by *TP53* on 17p13.1. Wild-type p53 is degraded within minutes, so normal cells show only scattered, weakly to moderately stained nuclei. Missense mutations usually stabilise the protein and cause nuclear accumulation, while truncating mutations and deletions usually abolish it. The immunostain is therefore read as a pattern, not as positive or negative, and an abnormal pattern serves as a surrogate for *TP53* mutation.

## Normal tissue
Scattered nuclei of variable intensity in proliferating compartments: basal and parabasal cells of squamous epithelium, the lower crypts of the gut, germinal centres and stromal cells. Staining is never uniform and strong across a whole epithelium. Only nuclear staining counts as normal.

> Stromal fibroblasts, endothelial cells and lymphocytes show weak, patchy nuclear staining and are the internal control. A tumour can be called null only when these cells stain in the same section.

## Diagnostic use
### Reading the pattern
| Pattern | Appearance | Interpretation |
|---|---|---|
| Wild type | Nuclei of mixed intensity, from negative to strong, in a minority to a majority of cells | No detectable mutation in most cases |
| Overexpression | Strong nuclear staining in nearly all tumour cells | Usually a missense mutation |
| Complete absence (null) | No tumour nuclei stained, with a positive internal control | Usually a truncating mutation or deletion |
| Cytoplasmic | Cytoplasmic staining, with or without nuclear staining | A subset of loss of function mutations |

In 171 high-grade serous and 80 endometrioid carcinomas of the ovary tested against sequencing, any abnormal pattern with the best performing assay predicted a deleterious *TP53* mutation with a sensitivity of 0.96 and a specificity of 1.00 after review of discordant cases. Cytoplasmic staining was seen in 2.3% of high-grade serous carcinomas.{27840695}

### Endometrial carcinoma: molecular classification
The p53 abnormal (p53abn) group of the molecular classification corresponds to the serous-like, copy number high group of The Cancer Genome Atlas. It is assigned after *POLE* exonuclease domain mutation and mismatch repair deficiency have been excluded. In the ProMisE classifier, the four groups differed in overall, disease-specific and progression-free survival, and p53abn tumours had the worst prognosis.{28061006} In a population-based series of 452 women, 12.2% of tumours were p53abn, and classification of the biopsy agreed with the hysterectomy specimen with a kappa of 0.88.{29432521}

On endometrial biopsies, p53 staining matched *TP53* sequencing in 92.3% of tumours overall and in 95.1% after exclusion of mismatch repair deficient and *POLE*-mutated tumours. All 63 serous carcinomas that were mismatch repair proficient and *POLE* wild type had a mutant pattern.{31829441} Subclonal mutant staining was seen in 5.1% of cases, and four of these nine were mismatch repair deficient or *POLE*-mutated.{31829441}

### High-grade serous carcinoma and serous tubal intraepithelial carcinoma
Deleterious *TP53* mutations were present in 169 of 171 (99%) high-grade serous carcinomas.{27840695} A mutant pattern supports high-grade serous carcinoma over low-grade serous carcinoma, which shows wild-type staining. Serous tubal intraepithelial carcinoma shows an abnormal p53 pattern together with a high Ki-67 index. In consecutive pelvic serous carcinomas, 93% of tubal intraepithelial carcinomas involved the fimbria, and five of five shared an identical *TP53* mutation with the concurrent ovarian carcinoma.{17255760} The p53 signature, a short stretch of morphologically benign tubal epithelium with strong p53 and a low Ki-67 index, is not diagnostic of malignancy.

### Vulvar squamous lesions
HPV-independent vulvar squamous cell carcinoma and differentiated vulvar intraepithelial neoplasia (dVIN) usually carry *TP53* mutations. One study described four mutant patterns (basal overexpression, parabasal or diffuse overexpression, null and cytoplasmic) and two wild-type patterns (scattered, and mid-epithelial with basal sparing). These patterns matched *TP53* status in 95% of invasive carcinomas and 93% of in situ lesions. The mid-epithelial pattern occurred only in p16-positive, HPV-associated lesions.{32203095} Basal overexpression in dVIN involves a continuous band of strongly stained basal cells, often with extension into the suprabasal layers.

### Barrett oesophagus
In a case-control study within a prospective cohort of 720 patients with Barrett oesophagus, with p53 assessed in more than 12,000 biopsies from 635 patients, p53 overexpression increased the adjusted relative risk of progression to high-grade dysplasia or adenocarcinoma 5.6-fold, and loss of expression 14.0-fold. Aberrant p53 raised the positive predictive value of low-grade dysplasia for progression from 15% to 33%.{23256952}

### Haematological neoplasms
In bone marrow, strong nuclear staining in myeloid precursors and blasts is a screen for *TP53* mutation. Biallelic *TP53* inactivation defines a distinct type of myelodysplastic neoplasm in the WHO classification. In 143 core biopsies of acute myeloid leukaemia, staining in more than 5% of cells was associated with *TP53* genotype and karyotype, and more than 15% positive cells was associated with a median overall survival of 102 days against 435 days.{27934876} In mantle cell lymphoma, expression in more than 50% of tumour cells predicted shorter time to treatment failure, independent of the MIPI score and the Ki-67 index, in 365 patients from European MCL Network trials.{29196411}

## Negative or weak staining
| Diagnosis | Usual p53 pattern | Other markers |
|---|---|---|
| **Gynaecological** | | |
| Low-grade serous carcinoma | Wild type | WT1, PAX8; Ki-67 low |
| Low-grade endometrioid carcinoma | Wild type | ER, PR; mismatch repair proteins |
| HPV-associated squamous lesions and adenocarcinoma | Null-like reduction or mid-epithelial staining{32238876} | p16 (block-type), HPV ISH |
| **Other** | | |
| Non-dysplastic Barrett mucosa | Wild type | |
| Mantle cell lymphoma without *TP53* alteration | Scattered nuclei | Cyclin D1, SOX11 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A null pattern is a mutant pattern, not a negative result. Confirm a positive internal control before reporting complete absence, since poor fixation or a failed run gives the same picture.
- HPV-associated carcinomas of the lower genital tract can show markedly reduced (null-like) staining, seen in 56% of squamous cell carcinomas and 90% of endocervical adenocarcinomas in one series, or mid-epithelial staining with basal sparing. Neither should be read as a *TP53* mutant pattern. All cases in that series had block-type p16 staining.{32238876}
- Strong scattered wild-type staining and weak basal overexpression can be confused in vulvar lesions.{32203095} In dVIN, look for a continuous basal band rather than isolated strong nuclei.
- Wild-type staining does not exclude a mutation. About 4.1% of high-grade serous carcinomas had a wild-type pattern despite a loss of function mutation.{27840695}
- In an endometrial carcinoma, subclonal mutant staining (an abrupt change from a wild-type to a mutant pattern within the tumour) raises the possibility of a mismatch repair deficient or *POLE*-mutated tumour, which take precedence in the molecular classification.{31829441}

## Synonyms
[[x-names]]
`,
  sources: {
    "27840695": article({
      pmid: "27840695",
      title: "Optimized p53 immunohistochemistry is an accurate predictor of TP53 mutation in ovarian carcinoma",
      journal: "J Pathol Clin Res",
      year: 2016,
      doi: "10.1002/cjp2.53",
    }),
    "28061006": article({
      pmid: "28061006",
      title: "Confirmation of ProMisE: A simple, genomics-based clinical classifier for endometrial cancer",
      journal: "Cancer",
      year: 2017,
      doi: "10.1002/cncr.30496",
    }),
    "29432521": article({
      pmid: "29432521",
      title: "Final validation of the ProMisE molecular classifier for endometrial carcinoma in a large population-based case series",
      journal: "Ann Oncol",
      year: 2018,
      doi: "10.1093/annonc/mdy058",
    }),
    "31829441": article({
      pmid: "31829441",
      title: "p53 immunohistochemistry is an accurate surrogate for TP53 mutational analysis in endometrial carcinoma biopsies",
      journal: "J Pathol",
      year: 2020,
      doi: "10.1002/path.5375",
    }),
    "17255760": article({
      pmid: "17255760",
      title: "Intraepithelial carcinoma of the fimbria and pelvic serous carcinoma: Evidence for a causal relationship",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/01.pas.0000213335.40358.47",
    }),
    "32203095": article({
      pmid: "32203095",
      title:
        "Major p53 immunohistochemical patterns in in situ and invasive squamous cell carcinomas of the vulva and correlation with TP53 mutation status",
      journal: "Mod Pathol",
      year: 2020,
      doi: "10.1038/s41379-020-0524-1",
    }),
    "32238876": article({
      pmid: "32238876",
      title:
        "p53 Immunohistochemical patterns in HPV-related neoplasms of the female lower genital tract can be mistaken for TP53 null or missense mutational patterns",
      journal: "Mod Pathol",
      year: 2020,
      doi: "10.1038/s41379-020-0527-y",
    }),
    "23256952": article({
      pmid: "23256952",
      title: "Aberrant p53 protein expression is associated with an increased risk of neoplastic progression in patients with Barrett's oesophagus",
      journal: "Gut",
      year: 2013,
      doi: "10.1136/gutjnl-2012-303594",
    }),
    "27934876": article({
      pmid: "27934876",
      title:
        "Immunohistochemistry for p53 is a useful tool to identify cases of acute myeloid leukemia with myelodysplasia-related changes that are TP53 mutated, have complex karyotype, and have poor prognosis",
      journal: "Mod Pathol",
      year: 2017,
      doi: "10.1038/modpathol.2016.206",
    }),
    "29196411": article({
      pmid: "29196411",
      title: "Expression of TP53 is associated with the outcome of MCL independent of MIPI and Ki-67 in trials of the European MCL Network",
      journal: "Blood",
      year: 2018,
      doi: "10.1182/blood-2017-07-797019",
    }),
  },
};
