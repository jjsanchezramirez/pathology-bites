import type { Pilot } from "./types";
import { article } from "./sources";

/** AMACR (/m/protein-amacr): a drafted marker review, not yet reviewed. */
export const AMACR: Pilot = {
  slug: "protein-amacr",
  gene: "AMACR",
  markdown: `## Overview
Alpha-methylacyl-CoA racemase (AMACR) is a peroxisomal and mitochondrial enzyme encoded by *AMACR* on 5p13. It converts (R)-alpha-methyl branched-chain fatty acyl-CoA esters to their (S) forms so that they can enter beta-oxidation. The monoclonal antibody P504S, named after the cDNA clone in which the overexpressed transcript was first found, is the reagent most laboratories use. Staining is granular and cytoplasmic, often accentuated at the luminal border. AMACR is a positive marker for prostatic adenocarcinoma and is read together with basal cell markers (see p63 and 34βE12 (HMWCK)). It is also used in renal tumour panels and in the gastrointestinal tract, where it marks dysplastic and malignant glandular epithelium.

## Normal tissue
Hepatocytes and renal tubular epithelium stain strongly. Benign prostatic glands are negative or show faint, patchy granules that are weaker than in adjacent carcinoma. Normal colonic and oesophageal mucosa, urothelium and most other epithelia are negative.

> There is no reliable internal positive control in a prostate biopsy. Read each atypical focus against the benign glands in the same core, and use an external control (prostatic carcinoma or kidney) on every run. Staining counts as positive only when it is clearly stronger than in the background benign glands.{12883245}

## Diagnostic use
### Prostate needle biopsy
- AMACR adds a positive marker for carcinoma to the negative evidence of absent basal cells. In 138 needle biopsies stained with a cocktail of AMACR, 34βE12 and p63 with two chromogens, 78 of 82 small foci of carcinoma (95%) expressed AMACR and lacked basal cells. No benign gland was both AMACR positive and basal cell negative (specificity 100%). Staining was as strong as with single stains.{15842047}
- Such cocktails (often sold as PIN4, combining AMACR with p63 and a high molecular weight keratin) allow both questions to be read on one level, which saves tissue in small foci. Interpretation of the basal cell component is covered under p63, 34βE12 (HMWCK) and CK5/6.
- Sensitivity varies with the laboratory. In 209 biopsies with small foci of carcinoma (less than 5% of a core), 88% were AMACR positive overall: 100% of in-house cases, 87.1% of cases from a single outside institution and 80% of cases from several outside institutions. Twenty-five cases (12%) showed no staining. Differences in fixation and processing were the likely cause.{12883245}
- AMACR does not establish prostatic origin. Use PSA and NKX3.1 for that question (see PSA).

### Variant patterns of acinar adenocarcinoma
Carcinomas with a deceptively benign appearance are the ones in which AMACR is most needed and least sensitive. Foamy gland carcinoma was positive in 68% of 30 biopsies and pseudohyperplastic carcinoma in 77% of 17 with P504S. Staining was often heterogeneous within a focus, and the two antibodies tested performed alike.{12766580} Atrophic pattern carcinoma and carcinoma after androgen deprivation or radiation can also show weak or absent staining, so a negative result does not argue against carcinoma in these settings.

### Benign mimics that express AMACR
- High-grade prostatic intraepithelial neoplasia (HGPIN) and intraductal carcinoma are AMACR positive. All 7 foci of HGPIN in one series stained.{12766580} Basal cells, not AMACR, separate these lesions from invasive carcinoma.
- Partial atrophy and crowded benign glands are the commonest benign lesions sent for a second opinion. In consultation biopsies, 15 of 19 cases of partial atrophy (79%) and 7 of 11 cases of crowded benign glands (64%) were AMACR positive, and basal cell staining was patchy or absent in most.{15958851}
- Adenosis (atypical adenomatous hyperplasia) was negative in 33 of 40 cases (82.5%), focally positive in 4 and diffusely positive in 3. Basal cells were patchy but present in all 40.{12131160}
- Nephrogenic adenoma of the prostatic urethra showed strong AMACR in 22 of 38 cases (58%), and 16 of 26 tested lacked 34βE12 staining.{15316323} PAX8 identifies it (see PAX8).

### Renal tumours
- Papillary renal cell carcinoma is diffusely and strongly AMACR positive. On tissue microarrays, 95% of 20 papillary carcinomas stained, but so did 93% of 27 mucinous tubular and spindle cell carcinomas, so AMACR does not separate the two.{16330937} CD10 (80% against 15%) and RCC marker were more often positive in papillary carcinoma in the same study (see CD10 and RCC marker).
- Clear cell papillary renal cell tumour is AMACR negative. In 55 tumours, the tubular and papillary components were CK7 positive, CAIX positive, CD10 negative and AMACR negative in every case.{23238627} The opposite profile (AMACR positive, CAIX focal or perinecrotic) favours papillary carcinoma; the cup-like CAIX pattern is described under CAIX.
- Diffuse AMACR has been reported in *TFE3*-rearranged renal cell carcinoma, which can mimic papillary carcinoma with clear cells (see TFE3).

### Gastrointestinal dysplasia
- In Barrett oesophagus, AMACR was negative in all 36 biopsies with intestinal metaplasia alone and positive in 38% of 16 with low-grade dysplasia, 81% of 32 with high-grade dysplasia and 72% of 36 adenocarcinomas.{16819330}
- In ulcerative colitis and Crohn disease, it was negative in non-dysplastic mucosa and positive in 96% of 26 low-grade dysplasias, 80% of 10 high-grade dysplasias and 71% of 14 carcinomas. Specificity for dysplasia was 100% in both settings.{16819330}
- In sporadic colorectal neoplasia, AMACR was strongly expressed in 79% of 38 adenomas and in 76% and 75% of well and moderately differentiated carcinomas, but in only 4% of 28 hyperplastic polyps.{14642549}

## Negative or weak staining
| Diagnosis | AMACR | Other markers |
|---|---|---|
| **Prostate** | | |
| Benign glands | Negative or faint{12883245} | Basal cells present (p63, 34βE12) |
| Adenosis | Negative in 82.5% of 40{12131160} | Patchy basal cells{12131160} |
| Foamy gland carcinoma | Negative in 32% of 30{12766580} | Basal cells absent |
| Pseudohyperplastic carcinoma | Negative in 23% of 17{12766580} | Basal cells absent |
| **Kidney** | | |
| Clear cell papillary renal cell tumour | Negative in 55 of 55{23238627} | CK7, CAIX (cup-like) |
| **Gastrointestinal tract** | | |
| Barrett oesophagus without dysplasia | Negative in 36 of 36{16819330} | p53 wild type |
| Low-grade dysplasia in Barrett oesophagus | Positive in only 38% of 16{16819330} | p53 |
| Hyperplastic polyp | Positive in 4% of 28{14642549} | |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Never diagnose prostatic carcinoma on AMACR alone. Partial atrophy, crowded benign glands, HGPIN, adenosis and nephrogenic adenoma can all stain, and several of them also lack basal cells in some glands.{15958851}{12131160}{15316323}
- A negative AMACR does not exclude carcinoma. Up to 12% of small foci were negative in one consultation series, with lower sensitivity in material from outside laboratories,{12883245} and foamy gland and pseudohyperplastic carcinomas are negative in about a quarter to a third of cases.{12766580}
- Weak, focal or non-circumferential granules in an atypical focus are hard to interpret. Compare with the adjacent benign glands on the same slide before calling a focus positive.{12883245}
- In a cocktail, red AMACR granules can be obscured by dense brown basal cell staining in tangentially cut benign glands. Review the haematoxylin and eosin level before trusting the stain.
- AMACR positivity in a prostatic gland does not prove a prostatic primary. Colorectal adenocarcinoma is AMACR positive in most cases{14642549} and can involve the prostate; add PSA, NKX3.1, CDX2 and SATB2.
- In renal tumours, AMACR supports papillary carcinoma only after mucinous tubular and spindle cell carcinoma has been considered.{16330937}

## Synonyms
[[x-names]]
`,
  sources: {
    "15842047": article({
      pmid: "15842047",
      title:
        "Using an AMACR (P504S)/34betaE12/p63 cocktail for the detection of small focal prostate carcinoma in needle biopsy specimens",
      journal: "Am J Clin Pathol",
      year: 2005,
      doi: "10.1309/1g1nk9dbgfnb792l",
    }),
    "12883245": article({
      pmid: "12883245",
      title:
        "Alpha-methylacyl-CoA racemase: a variably sensitive immunohistochemical marker for the diagnosis of small prostate cancer foci on needle biopsy",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200308000-00010",
    }),
    "12766580": article({
      pmid: "12766580",
      title:
        "Expression and diagnostic utility of alpha-methylacyl-CoA-racemase (P504S) in foamy gland and pseudohyperplastic prostate cancer",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200306000-00007",
    }),
    "15958851": article({
      pmid: "15958851",
      title:
        "Small glandular proliferations on needle biopsies: most common benign mimickers of prostatic adenocarcinoma sent in for expert second opinion",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000159520.36806.3e",
    }),
    "12131160": article({
      pmid: "12131160",
      title: "Expression of alpha-Methylacyl-CoA racemase (P504S) in atypical adenomatous hyperplasia of the prostate",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200207000-00011",
    }),
    "15316323": article({
      pmid: "15316323",
      title: "Expression of alpha-methylacyl-coenzyme A racemase in nephrogenic adenoma",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000131544.18266.a4",
    }),
    "16330937": article({
      pmid: "16330937",
      title:
        "Immunohistochemical analysis of mucinous tubular and spindle cell carcinoma and papillary renal cell carcinoma of the kidney: significant immunophenotypic overlap warrants diagnostic caution",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000180443.94645.50",
    }),
    "23238627": article({
      pmid: "23238627",
      title: "Clear cell papillary renal cell carcinoma: differential diagnosis and extended immunohistochemical profile",
      journal: "Mod Pathol",
      year: 2013,
      doi: "10.1038/modpathol.2012.204",
    }),
    "16819330": article({
      pmid: "16819330",
      title:
        "AMACR immunostaining is useful in detecting dysplastic epithelium in Barrett's esophagus, ulcerative colitis, and Crohn's disease",
      journal: "Am J Surg Pathol",
      year: 2006,
      doi: "10.1097/01.pas.0000213268.30468.b4",
    }),
    "14642549": article({
      pmid: "14642549",
      title: "A dietary enzyme: alpha-methylacyl-CoA racemase/P504S is overexpressed in colon carcinoma",
      journal: "Cancer Detect Prev",
      year: 2003,
      doi: "10.1016/j.cdp.2003.07.003",
    }),
  },
};
