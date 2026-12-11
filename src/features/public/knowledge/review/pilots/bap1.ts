import type { Pilot } from "./types";
import { article } from "./sources";

/** BAP1 (/m/protein-bap1): a drafted marker review, not yet reviewed. */
export const BAP1: Pilot = {
  slug: "protein-bap1",
  gene: "BAP1",
  markdown: `## Overview
BRCA1-associated protein 1 (BAP1) is a nuclear deubiquitinating enzyme of the ubiquitin carboxy-terminal hydrolase family, encoded by *BAP1* on 3p21.1. It removes monoubiquitin from histone H2A as part of the polycomb repressive deubiquitinase complex and acts as a tumour suppressor. Tumours inactivate both alleles by mutation, deletion or a combination of the two, and most of these events abolish nuclear protein. The stain is read as retained or lost nuclear expression, and loss in tumour cells is a surrogate for biallelic *BAP1* inactivation. Germline pathogenic variants cause the BAP1 tumour predisposition syndrome (BAP1-TPDS).{30517737}

## Normal tissue
Nuclear staining in nearly all non-neoplastic cells, including mesothelium, epithelium, melanocytes, lymphocytes, fibroblasts and endothelial cells. Normal bile ducts stain strongly and diffusely.{27864835} Faint cytoplasmic staining is common and is not interpreted.

> Inflammatory cells, stromal cells and endothelial cells in the same field are the internal positive control. Loss is called only when tumour nuclei are completely negative and these cells are positive.

## Diagnostic use
### Mesothelioma versus reactive mesothelial proliferation
- In 212 mesotheliomas, 12 benign mesothelial tumours and 42 reactive proliferations, nuclear BAP1 was lost in 139 mesotheliomas (66%) and retained in every benign mesothelial tumour. Loss was more frequent in epithelioid and biphasic tumours (69%) than in sarcomatoid and desmoplastic tumours (15%), and was usually homogeneous across the tumour.{26022455}
- In the same study, BAP1 loss in a biopsy first called reactive was followed by BAP1-negative mesothelioma in all 6 patients. In effusion cell blocks, benign mesothelial cells were always positive and 64% of mesotheliomas showed loss. BAP1 loss separated mesothelioma from lung and ovarian carcinoma with a specificity of 99% and 100% and a sensitivity of 70%.{26022455}
- BAP1 loss is evidence of malignancy, not of mesothelial lineage. Lineage is shown first with calretinin, WT1 and D2-40 (see calretinin).
- Retained BAP1 does not exclude mesothelioma. MTAP loss or *CDKN2A* homozygous deletion by FISH adds sensitivity, especially in sarcomatoid tumours (see MTAP).
- The 2021 WHO classification of pleural tumours lists BAP1, MTAP and EZH2 immunohistochemistry as useful in separating benign from malignant mesothelial proliferations, and recognises mesothelioma in situ when a single layer of surface mesothelial cells shows BAP1 or MTAP loss or *CDKN2A* homozygous deletion.{35026477}

### Uveal melanoma
- Inactivating somatic *BAP1* mutations were found in 26 of 31 (84%) metastasising uveal melanomas, and one tumour carried a germline frameshift mutation.{21051595}
- Nuclear BAP1 was absent in 35 of 68 primary uveal melanomas (51%) and in 10 of 13 hepatic metastases. Loss correlated with adverse clinical, histological and genetic features and shorter survival, and it identified tumours with disomy 3 that later metastasised. Status was concordant in all paired primary and metastatic tumours.{25058347}

### BAP1-inactivated melanocytic tumours
- Families with germline *BAP1* mutations develop multiple skin-coloured, dome-shaped melanocytic tumours that range from epithelioid naevi to atypical proliferations overlapping with melanoma, and most lesions lose the second allele.{21874003}
- The WHO name is BAP1-inactivated melanocytoma. It is a dermal, usually unpigmented proliferation of large epithelioid melanocytes with abundant cytoplasm and vesicular nuclei, often beside a conventional naevus (combined lesion). Most carry *BRAF* V600E (see BRAF V600E). The epithelioid cells lose nuclear BAP1 while the naevoid component retains it, which separates this lesion from melanoma arising in a naevus and from Spitz naevus.
- Multiple lesions in one patient suggest BAP1-TPDS and warrant germline testing.

### Clear cell renal cell carcinoma
In 1,479 clinically localised clear cell renal cell carcinomas, 10.5% were BAP1 negative, 84.8% positive and 4.6% ambiguous. Loss was associated with death from renal cell carcinoma (hazard ratio 3.06), remained independent of the UCLA integrated staging system, and stayed prognostic among low-risk tumours with an SSIGN score of 3 or less.{24382589}

### Intrahepatic cholangiocarcinoma
- Nuclear BAP1 was absent in 55 of 211 resected intrahepatic cholangiocarcinomas (26%), and loss was associated with high histological grade.{26765459}
- In 108 consecutive tumours, complete loss was seen in 21 (19.4%). Every BAP1-deficient tumour was of the small-duct type, and these tumours more often carried *IDH* mutations, produced little mucin and had lower serum CA19-9.{27864835} The prognostic direction differs between series: a trend to longer survival in one{26765459} and an independent association with survival in the other.{27864835}
- BAP1 loss in an adenocarcinoma of the liver favours intrahepatic cholangiocarcinoma over pancreatic and other extrahepatic primaries, in which loss is rare.

### Rhabdoid meningioma
*BAP1* is inactivated in a subset of high-grade rhabdoid meningiomas. Patients with BAP1-negative tumours recurred sooner than those with retained staining (26 against 116 months), and some carried germline mutations, so this tumour can be the first sign of BAP1-TPDS.{28170043}

### BAP1 tumour predisposition syndrome
In 181 families carrying 140 different germline variants, the core tumours were uveal melanoma, mesothelioma, cutaneous melanoma, renal cell carcinoma and BAP1-inactivated melanocytic tumours. Median ages of onset were lower in carriers of null variants than missense variants.{30517737} Immunohistochemistry does not distinguish germline from somatic loss; germline sequencing confirms the syndrome.

## Negative or weak staining
| Diagnosis | Nuclear BAP1 | Other markers or tests |
|---|---|---|
| **Mesothelial** | | |
| Reactive mesothelial proliferation | Retained{26022455} | MTAP retained, no *CDKN2A* deletion |
| Benign mesothelial tumours | Retained in 12 of 12{26022455} | |
| Sarcomatoid and desmoplastic mesothelioma | Lost in only 15%{26022455} | MTAP, *CDKN2A* FISH, keratins |
| **Carcinomas** | | |
| Lung adenocarcinoma | Retained in 99%{26022455} | TTF-1, napsin A |
| Ovarian carcinoma | Retained{26022455} | PAX8, ER |
| **Melanocytic** | | |
| Conventional and Spitz naevi | Retained | |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Call loss only when tumour nuclei are completely negative with a positive internal control in the same field. Weak or patchy nuclear staining is retained, not lost.
- Cytoplasmic staining without nuclear staining is read as loss; some mutations leave a protein that is excluded from the nucleus.
- Entrapped inflammatory cells and benign mesothelium are positive and can be mistaken for retained tumour staining, especially in effusion cell blocks.
- Subclonal loss occurs. In a mesothelial proliferation, a small BAP1-negative population still warrants close follow-up.{26022455}
- A retained stain does not exclude mesothelioma, uveal melanoma with poor prognosis or BAP1-TPDS, because some missense mutations preserve the epitope.

## Synonyms
[[x-names]]
`,
  sources: {
    "30517737": article({
      pmid: "30517737",
      title: "Comprehensive Study of the Clinical Phenotype of Germline BAP1 Variant-Carrying Families Worldwide",
      journal: "J Natl Cancer Inst",
      year: 2018,
      doi: "10.1093/jnci/djy171",
    }),
    "27864835": article({
      pmid: "27864835",
      title:
        "Intrahepatic cholangiocarcinoma frequently shows loss of BAP1 and PBRM1 expression, and demonstrates specific clinicopathological and genetic characteristics with BAP1 loss",
      journal: "Histopathology",
      year: 2017,
      doi: "10.1111/his.13127",
    }),
    "26022455": article({
      pmid: "26022455",
      title: "BAP1 (BRCA1-associated protein 1) is a highly specific marker for differentiating mesothelioma from reactive mesothelial proliferations",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2015.65",
    }),
    "35026477": article({
      pmid: "35026477",
      title: "The 2021 WHO Classification of Tumors of the Pleura: Advances Since the 2015 Classification",
      journal: "J Thorac Oncol",
      year: 2022,
      doi: "10.1016/j.jtho.2021.12.014",
    }),
    "21051595": article({
      pmid: "21051595",
      title: "Frequent mutation of BAP1 in metastasizing uveal melanomas",
      journal: "Science",
      year: 2010,
      doi: "10.1126/science.1194472",
    }),
    "25058347": article({
      pmid: "25058347",
      title: "Lack of BAP1 protein expression in uveal melanoma is associated with increased metastatic risk and has utility in routine prognostic testing",
      journal: "Br J Cancer",
      year: 2014,
      doi: "10.1038/bjc.2014.417",
    }),
    "21874003": article({
      pmid: "21874003",
      title: "Germline mutations in BAP1 predispose to melanocytic tumors",
      journal: "Nat Genet",
      year: 2011,
      doi: "10.1038/ng.910",
    }),
    "24382589": article({
      pmid: "24382589",
      title: "Loss of BAP1 protein expression is an independent marker of poor prognosis in patients with low-risk clear cell renal cell carcinoma",
      journal: "Cancer",
      year: 2014,
      doi: "10.1002/cncr.28521",
    }),
    "26765459": article({
      pmid: "26765459",
      title: "Loss of BAP1 Expression Occurs Frequently in Intrahepatic Cholangiocarcinoma",
      journal: "Medicine (Baltimore)",
      year: 2016,
      doi: "10.1097/MD.0000000000002491",
    }),
    "28170043": article({
      pmid: "28170043",
      title: "Germline and somatic BAP1 mutations in high-grade rhabdoid meningiomas",
      journal: "Neuro Oncol",
      year: 2017,
      doi: "10.1093/neuonc/now235",
    }),
  },
};
