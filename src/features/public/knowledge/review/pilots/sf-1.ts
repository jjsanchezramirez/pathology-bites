import type { Pilot } from "./types";
import { article } from "./sources";

/** SF-1 (/m/sf-1): a drafted marker review, not yet reviewed. */
export const SF1: Pilot = {
  slug: "sf-1",
  gene: "NR5A1",
  markdown: `## Overview
Steroidogenic factor 1 (SF-1), also called adrenal 4-binding protein (Ad4BP), is an orphan nuclear receptor and transcription factor encoded by *NR5A1* on 9q33. It is required for the development of the adrenal cortex and gonads, drives transcription of the steroidogenic enzymes, and specifies the gonadotroph lineage in the anterior pituitary. The immunostain marks adrenocortical cells, gonadal sex cord and stromal cells and gonadotroph pituitary neuroendocrine tumours (PitNETs). SF-1 is unrelated to the splicing factor encoded by *SF1* on 11q13, and requests and antibody data sheets should name NR5A1. Only nuclear staining is counted.

## Normal tissue
Nuclear staining of all three zones of the adrenal cortex. The adrenal medulla is negative. Normal adrenal glands and normal ovaries were positive in every case in one series.{20660055} In the testis, Sertoli cells and Leydig cells stain strongly, including in atrophic, cryptorchid and immature testes.{23165333} In the ovary, granulosa cells, theca cells and ovarian stromal cells are positive. In the anterior pituitary, nuclear staining is restricted to scattered gonadotrophs, confirmed by double labelling for gonadotropins.{8964846} Germ cells and most other tissues are negative.

> Entrapped adrenal cortex, Leydig cells and Sertoli cells are the usual internal positive controls. In a pituitary sample, scattered gonadotrophs in the non-tumorous gland serve the same purpose.

## Diagnostic use
### Adrenocortical origin of an adrenal or retroperitoneal mass
- SF-1 was detected in 158 of 161 (98%) adrenocortical carcinomas, in all 52 adrenocortical adenomas and in all normal steroidogenic tissues, and in none of 73 nonsteroidogenic tumours.{20660055}
- Against metastatic clear cell renal cell carcinoma, with a threshold of at least moderate (2+) intensity, SF-1 stained 86% of 63 adrenal cortical lesions and none of 185 metastatic clear cell carcinomas. PAX8 (0% against 83%) and carbonic anhydrase IX (3% against 87%) gave the mirror image.{21490444}
- Against phaeochromocytoma, SF-1 stained 87% of 63 adrenal cortical lesions and none of 35 phaeochromocytomas. Chromogranin stained all phaeochromocytomas and no cortical lesion, while synaptophysin stained 67% of cortical lesions. At a low intensity threshold, calretinin, inhibin and melan-A stained 6% to 14% of phaeochromocytomas.{20154585} A panel of chromogranin, SF-1 and calretinin or inhibin, scored at a high intensity threshold, performed best.{20154585}
- Hepatocellular carcinoma is SF-1 negative and expresses Hep Par 1, arginase 1 and glypican-3. Adrenocortical tissue in the liver, whether an adrenal rest or direct extension of a cortical tumour, is SF-1 positive.
- SF-1 does not separate adenoma from carcinoma, since benign cortical tumours are also positive.{20660055} The Weiss system or its alternatives, mitotic count and Ki-67 index are used for that distinction.

### Prognosis in adrenocortical carcinoma
Strong SF-1 staining, present in 30% of carcinomas, carried a stage-adjusted hazard ratio of 2.46 for death and 3.91 for recurrence.{20660055} In a validation series of 75 carcinomas, high expression with the monoclonal antibody N1665 correlated with mitotic count, Ki-67 index and stage, and was less frequent in oncocytic and non-functioning tumours.{23158211}

### Sex cord-stromal tumours
- In 127 ovarian sex cord-stromal tumours (adult granulosa cell tumour, Sertoli cell tumour, Sertoli-Leydig cell tumour, steroid cell tumour and fibroma or fibrothecoma), every case expressed SF-1. Inhibin was positive in 56% to 100% and calretinin in 36% to 100% of cases, depending on the type, and both were least useful in fibroma and fibrothecoma.{19033865}
- In 120 testicular sex cord-stromal tumours, SF-1 was the most sensitive marker (91%), followed by inhibin (70%), calretinin (52%), FOXL2 (50%), SOX9 (47%) and WT1 (37%). FOXL2 favoured stromal elements, and SOX9 and calretinin favoured sex cord elements. No single marker was specific for a subtype.{34232606}
- None of 127 testicular germ cell tumours, including 72 seminomas, 25 embryonal carcinomas, 12 yolk sac tumours and 4 cases of germ cell neoplasia in situ, showed nuclear SF-1.{23165333} SF-1 therefore separates a sex cord-stromal tumour from a seminoma or a solid yolk sac tumour, read with OCT3/4 and SALL4.
- FOXL2 is a nuclear granulosa and stromal lineage marker and is used with SF-1 when inhibin and calretinin are weak; see inhibin and calretinin for the cytoplasmic markers.

### Pituitary neuroendocrine tumours
- The WHO classification of PitNETs (2022) assigns each tumour to a lineage with the transcription factors PIT1 (somatotroph, lactotroph, mammosomatotroph and thyrotroph tumours), TPIT (corticotroph tumours) and SF1 (gonadotroph tumours), with GATA3 and ER alpha as supporting markers. A null cell tumour is a diagnosis of exclusion that lacks all lineage transcription factors and hormones.{35291028}
- Gonadotroph adenomas showed nuclear SF-1, while other adenoma types stained only in areas of trapped non-tumorous gland.{8964846}
- Of 119 clinically non-functioning adenomas that were negative for all hormones, 79 (66%) were SF-1 positive gonadotroph tumours, 32 (27%) were TPIT positive corticotroph tumours and 2 were PIT1 positive. Only 6 of 119 (5%) lacked a lineage factor.{26481628} Gonadotroph tumours often stain weakly or focally for FSH beta, LH beta and alpha subunit, so SF-1 identifies many tumours that hormone stains alone would call null cell.

## Negative or weak staining
| Diagnosis | SF-1 | Other markers |
|---|---|---|
| **Adrenal region** | | |
| Metastatic clear cell renal cell carcinoma | Negative in 185 of 185{21490444} | PAX8, carbonic anhydrase IX, EMA{21490444} |
| Phaeochromocytoma | Negative in 35 of 35{20154585} | Chromogranin{20154585}, GATA3, tyrosine hydroxylase |
| Hepatocellular carcinoma | Negative | Hep Par 1, arginase 1, glypican-3 |
| Oncocytic adrenocortical carcinoma | Often weaker{23158211} | Melan-A, inhibin, calretinin |
| **Testis** | | |
| Seminoma, embryonal carcinoma, yolk sac tumour, GCNIS | Negative in 127 of 127 germ cell tumours{23165333} | OCT3/4, SALL4, CD117, CD30 |
| **Pituitary** | | |
| Corticotroph PitNET | Negative{8964846} | TPIT, ACTH |
| PIT1-lineage PitNET | Negative{8964846} | PIT1, GH, prolactin, TSH beta |
| Null cell PitNET | Negative by definition{35291028} | Keratin; no lineage factor |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Sensitivity depends on the antibody. In 75 adrenocortical carcinomas, a monoclonal antibody stained 88% and a polyclonal antibody 58%.{23158211} A negative result with an unvalidated antibody does not exclude cortical origin.
- Oncocytic adrenocortical carcinomas express less SF-1,{23158211} and sarcomatoid areas of adrenocortical carcinoma can lose it together with inhibin and melan-A.
- Adrenal cortical rests in the liver, kidney, spermatic cord and broad ligament are SF-1 positive and can be mistaken for clear cell or hepatocellular carcinoma on a small biopsy.
- In a pituitary sample, trapped normal gonadotrophs give scattered SF-1 positive cells in a non-gonadotroph tumour.{8964846} Count only diffuse staining of tumour cells.
- Some metastatic carcinomas in the sella express SF-1, GATA3 or ER. Keratin pattern, TTF-1, CDX2 and the clinical history help when a sellar tumour lacks hormone staining.
- A positive stain does not indicate hormone production. SF-1 positive gonadotroph tumours are usually clinically non-functioning.
- Cytoplasmic or granular background staining in necrotic or oncocytic tissue is not counted.

## Synonyms
[[x-names]]
`,
  sources: {
    "20660055": article({
      pmid: "20660055",
      title: "High diagnostic and prognostic value of steroidogenic factor-1 expression in adrenal tumors",
      journal: "J Clin Endocrinol Metab",
      year: 2010,
      doi: "10.1210/jc.2010-0653",
    }),
    "23165333": article({
      pmid: "23165333",
      title: "Evaluation of SF-1 expression in testicular germ cell tumors: a tissue microarray study of 127 cases",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2013,
      doi: "10.1097/PAI.0b013e318277cf5a",
    }),
    "8964846": article({
      pmid: "8964846",
      title: "The transcription activator steroidogenic factor-1 is preferentially expressed in the human pituitary gonadotroph",
      journal: "J Clin Endocrinol Metab",
      year: 1996,
      doi: "10.1210/jcem.81.6.8964846",
    }),
    "21490444": article({
      pmid: "21490444",
      title: "Immunohistochemical distinction of primary adrenal cortical lesions from metastatic clear cell renal cell carcinoma: a study of 248 cases",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182152629",
    }),
    "20154585": article({
      pmid: "20154585",
      title:
        "A tissue microarray-based comparative analysis of novel and traditional immunohistochemical markers in the distinction between adrenal cortical lesions and pheochromocytoma",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181cfb506",
    }),
    "23158211": article({
      pmid: "23158211",
      title:
        "Diagnostic and prognostic role of steroidogenic factor 1 in adrenocortical carcinoma: a validation study focusing on clinical and pathologic correlates",
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2012.07.025",
    }),
    "19033865": article({
      pmid: "19033865",
      title: "Identification of the most sensitive and robust immunohistochemical markers in different categories of ovarian sex cord-stromal tumors",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318188373d",
    }),
    "34232606": article({
      pmid: "34232606",
      title:
        "Immunohistochemical Characterization of 120 Testicular Sex Cord-Stromal Tumors With an Emphasis on the Diagnostic Utility of SOX9, FOXL2, and SF-1",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001704",
    }),
    "35291028": article({
      pmid: "35291028",
      title: "Overview of the 2022 WHO Classification of Pituitary Tumors",
      journal: "Endocr Pathol",
      year: 2022,
      doi: "10.1007/s12022-022-09703-7",
    }),
    "26481628": article({
      pmid: "26481628",
      title: "The Complementary Role of Transcription Factors in the Accurate Diagnosis of Clinically Nonfunctioning Pituitary Adenomas",
      journal: "Endocr Pathol",
      year: 2015,
      doi: "10.1007/s12022-015-9398-z",
    }),
  },
};
