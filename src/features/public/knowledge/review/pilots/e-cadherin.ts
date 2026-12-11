import type { Pilot } from "./types";
import { article } from "./sources";

/** E-cadherin (/m/e-cadherin): a drafted marker review, not yet reviewed. */
export const ECADHERIN: Pilot = {
  slug: "e-cadherin",
  gene: "CDH1",
  markdown: `## Overview
E-cadherin is a calcium-dependent transmembrane adhesion glycoprotein encoded by *CDH1* on 16q22.1. Its extracellular domains bind E-cadherin on neighbouring cells, and its cytoplasmic tail binds p120 catenin and β-catenin, which anchor the adherens junction to the actin cytoskeleton (see β-catenin). Normal epithelium shows a continuous, sharp membranous line. Inactivation of both *CDH1* alleles, usually a truncating mutation with loss of the other allele, produces the discohesive single-cell growth of lobular breast carcinoma, diffuse gastric carcinoma and plasmacytoid urothelial carcinoma. In these settings the diagnostic signal is loss of membranous staining. In the bone marrow, E-cadherin is used as a positive marker of early erythroid precursors.

## Normal tissue
Membranous staining of nearly all epithelia, including luminal cells of breast ducts and lobules, gastric and intestinal mucosa, urothelium, squamous epithelium, hepatocytes and renal tubules. Breast myoepithelial cells stain more weakly than luminal cells. Mesenchymal cells, endothelium and lymphocytes are negative. In the marrow, proerythroblasts and early erythroblasts show membranous and cytoplasmic staining that fades as the cells mature, and mature red cells, granulocytes and megakaryocytes are negative.

> Normal ducts and lobules next to a breast tumour, and normal foveolar epithelium in the stomach, are the internal positive control. Myoepithelial cells around lobular carcinoma in situ keep their membranous staining and should not be read as tumour staining.

## Diagnostic use
### Lobular and ductal breast neoplasia
- In 183 invasive and 198 in situ carcinomas, all 100 invasive ductal carcinomas and 131 ductal carcinomas in situ (DCIS) showed moderate to strong membranous staining. Complete loss was seen in 41 of 42 invasive lobular carcinomas and 50 of 53 cases of lobular carcinoma in situ (LCIS).{11190811}
- Invasive carcinomas with mixed ductal and lobular features showed complete loss, uniform retention or focal loss of staining, and the focal pattern matched areas with lobular morphology.{11190811}
- The main use is separation of LCIS and atypical lobular hyperplasia from low-grade solid DCIS, and of classic or pleomorphic invasive lobular carcinoma from solid or poorly differentiated ductal carcinoma, when morphology is equivocal.

### p120 catenin
When E-cadherin is lost, p120 catenin no longer binds the membrane and accumulates diffusely in the cytoplasm, so lobular neoplasia gives a positive cytoplasmic signal instead of an absent one. Ductal neoplasia shows membranous p120. In 126 primary and metastatic breast lesions, the p120 pattern classified every case correctly as ductal or lobular and was most helpful in early lobular neoplasia. Among tumours that mimic lobular carcinoma, only diffusely infiltrating gastric and rectal carcinomas showed diffuse cytoplasmic p120.{17325485} E-cadherin and p120 are commonly stained as a pair.

### Aberrant E-cadherin expression in lobular carcinoma
- Four of 25 invasive lobular carcinomas stained for E-cadherin, and each also contained tumour cells with abnormal staining. In one tumour, a solid E-cadherin positive component and a classic negative component shared the same in-frame *CDH1* deletion with loss of the wild-type allele, so the protein detected was probably nonfunctional.{18379416}
- Among 202 breast carcinomas with a somatic *CDH1* alteration, E-cadherin was lost in 155 (77%) and retained in 47 (23%). Seventeen percent of invasive lobular carcinomas (29 of 168) were E-cadherin positive, and most of the positive cases still carried truncating alterations. Half of the positive tumours (24 of 47) had first been classified as ductal or mixed on the strength of the stain alone.{32599083}
- A tumour with classic lobular morphology is diagnosed as lobular even when E-cadherin is expressed.{32599083}

### Diffuse gastric carcinoma and hereditary diffuse gastric cancer
- Hereditary diffuse gastric cancer is an autosomal dominant syndrome of diffuse gastric carcinoma and lobular breast carcinoma, caused mostly by germline *CDH1* inactivating variants and less often by *CTNNA1* variants. Prophylactic total gastrectomy is the recommended risk-reducing option for carriers of pathogenic *CDH1* variants.{32758476}
- The link was first shown in a New Zealand kindred with early-onset diffuse gastric cancer, which carried a splice-site mutation in exon 7 that truncated the protein. Truncating mutations were found in two other families.{9537325}
- Prophylactic gastrectomies from carriers contained 1 to 161 foci of early intramucosal signet ring cell carcinoma each. Seven of nine stomachs showed in situ signet ring cell carcinoma, and signet ring cells spread in a pagetoid pattern beneath the foveolar and glandular epithelium.{15141383}
- Sporadic poorly cohesive gastric carcinoma often shows reduced, fragmented or cytoplasmic E-cadherin. The stain supports the morphological diagnosis but does not identify germline carriers, which requires genetic testing.

### Plasmacytoid urothelial carcinoma
Truncating somatic *CDH1* alterations were found in 84% of plasmacytoid urothelial carcinomas and were specific to this subtype.{26901067} In 48 tumours stained, E-cadherin was lost in 57%, CD138 was positive in 83% and GATA3 in 96%.{31054897} The discohesive cells resemble plasma cells, lobular breast carcinoma and diffuse gastric carcinoma. CD138 positivity is a trap for a plasma cell neoplasm, and loss of E-cadherin is shared with the breast and gastric mimics, so keratins, GATA3 and clinical findings are needed.

### Erythroid precursors and acute erythroid leukaemia
E-cadherin marks immature erythroid cells and is negative in myeloblasts. Among 84 acute myeloid leukaemias of erythroid, megakaryocytic, monocytic and granulocytic types, all 5 acute erythroid leukaemias were positive, and the only other positive case was a megakaryoblastic leukaemia that coexpressed glycophorin A. In myelodysplastic neoplasms with left-shifted erythroid hyperplasia, E-cadherin with CD117 and CD34 separated erythroid precursors from myeloblasts for the blast count.{24713736} In acute erythroid leukaemia (formerly pure erythroid leukaemia), E-cadherin highlights the sheets of proerythroblasts, which are often CD34 negative and only partly glycophorin A positive. CD71 marks erythroid cells at all stages, while E-cadherin is restricted to the earliest ones.

### Other uses
Undifferentiated and dedifferentiated endometrial carcinomas, and many non-endometrioid endometrial carcinomas, show reduced or absent E-cadherin, which supports the morphological impression but is not specific. Signet ring cell carcinomas of the colorectum and appendix can also lose E-cadherin.

## Negative or weak staining
| Diagnosis | E-cadherin | Other markers |
|---|---|---|
| **Breast** | | |
| Invasive lobular carcinoma | Lost in 41 of 42{11190811}; positive in 17%{32599083} | p120 (cytoplasmic){17325485}, GATA3, ER |
| Lobular carcinoma in situ | Lost in 50 of 53{11190811} | p120 (cytoplasmic){17325485} |
| Ductal carcinoma, invasive and in situ | Retained in 231 of 231{11190811} | p120 (membranous){17325485} |
| **Stomach** | | |
| Diffuse (poorly cohesive) carcinoma | Often reduced or abnormal | p120 (cytoplasmic){17325485}, CDX2 (variable) |
| **Urinary tract** | | |
| Plasmacytoid urothelial carcinoma | Lost in 57%{31054897} | GATA3, CD138{31054897} |
| **Bone marrow** | | |
| Myeloblasts | Negative{24713736} | CD34, CD117 |
| Acute erythroid leukaemia | Positive{24713736} | CD71, glycophorin A, CD117 (subset) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Lobular carcinoma can show weak, fragmented, beaded or cytoplasmic staining instead of a complete loss. Only a continuous, strong membranous line counts as retained expression, and p120 or β-catenin helps in doubtful cases.{18379416}{17325485}
- Complete or partial membranous E-cadherin does not exclude lobular carcinoma when the morphology is classic lobular.{32599083}
- Some ductal carcinomas show reduced or patchy staining, particularly high-grade tumours. Partial loss in a cohesive tumour with ductal architecture should not prompt reclassification as lobular.
- Myoepithelial cells, entrapped normal epithelium and lymphocyte-rich stroma can be mistaken for tumour staining around lobular carcinoma in situ and in sparse infiltrates.
- Loss of E-cadherin is not specific to breast. Diffuse gastric, plasmacytoid urothelial and some colorectal signet ring cell carcinomas share it, so a metastasis with lost E-cadherin still needs site-specific markers.{17325485}{31054897}
- In marrow, E-cadherin positive proerythroblasts can be miscounted as myeloblasts on morphology. Pair it with CD34 and CD117.{24713736}

## Synonyms
[[x-names]]
`,
  sources: {
    "11190811": article({
      pmid: "11190811",
      title: "Differential expression of E-cadherin in lobular and ductal neoplasms of the breast and its biologic and diagnostic implications",
      journal: "Am J Clin Pathol",
      year: 2001,
      doi: "10.1309/FDHX-L92R-BATQ-2GE0",
    }),
    "17325485": article({
      pmid: "17325485",
      title: "Lobular versus ductal breast neoplasms: the diagnostic utility of p120 catenin",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/01.pas.0000213386.63160.3f",
    }),
    "18379416": article({
      pmid: "18379416",
      title: "Aberrant expression of E-cadherin in lobular carcinomas of the breast",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318158d6c5",
    }),
    "32599083": article({
      pmid: "32599083",
      title: "E-cadherin immunohistochemical expression in invasive lobular carcinoma of the breast: correlation with morphology and CDH1 somatic alterations",
      journal: "Hum Pathol",
      year: 2020,
      doi: "10.1016/j.humpath.2020.06.002",
    }),
    "32758476": article({
      pmid: "32758476",
      title: "Hereditary diffuse gastric cancer: updated clinical practice guidelines",
      journal: "Lancet Oncol",
      year: 2020,
      doi: "10.1016/S1470-2045(20)30219-9",
    }),
    "9537325": article({
      pmid: "9537325",
      title: "E-cadherin germline mutations in familial gastric cancer",
      journal: "Nature",
      year: 1998,
      doi: "10.1038/32918",
    }),
    "15141383": article({
      pmid: "15141383",
      title: "Model of the early development of diffuse gastric cancer in E-cadherin mutation carriers and its implications for patient screening",
      journal: "J Pathol",
      year: 2004,
      doi: "10.1002/path.1564",
    }),
    "26901067": article({
      pmid: "26901067",
      title: "Frequent somatic CDH1 loss-of-function mutations in plasmacytoid variant bladder cancer",
      journal: "Nat Genet",
      year: 2016,
      doi: "10.1038/ng.3503",
    }),
    "31054897": article({
      pmid: "31054897",
      title: "Plasmacytoid/diffuse urothelial carcinoma: a single-institution immunohistochemical and molecular study of 69 patients",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2019.04.012",
    }),
    "24713736": article({
      pmid: "24713736",
      title: "E-cadherin is a specific marker for erythroid differentiation and has utility, in combination with CD117 and CD34, for enumerating myeloblasts in hematopoietic neoplasms",
      journal: "Am J Clin Pathol",
      year: 2014,
      doi: "10.1309/AJCP8M4QQTAZPGRP",
    }),
  },
};
