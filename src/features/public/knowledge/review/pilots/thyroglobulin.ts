import type { Pilot } from "./types";
import { article } from "./sources";

/** Thyroglobulin (/m/thyroglobulin): a drafted marker review, not yet reviewed. */
export const THYROGLOBULIN: Pilot = {
  slug: "thyroglobulin",
  gene: "TG",
  markdown: `## Overview
Thyroglobulin is a large dimeric glycoprotein encoded by *TG* on 8q24. Thyroid follicular cells synthesise it, secrete it into the follicle lumen and iodinate it, and it serves as the scaffold on which thyroxine and triiodothyronine are formed and stored as colloid. Its transcription depends on TTF-1 and PAX8. Staining is cytoplasmic in follicular cells and intense in colloid. Thyroglobulin is the most specific immunohistochemical marker of follicular cell differentiation, but it is lost as tumours dedifferentiate and it diffuses readily out of damaged follicles, so it is read together with TTF-1 and PAX8.

## Normal tissue
Granular cytoplasmic staining of follicular epithelium, strongest at the apical pole, and strong homogeneous staining of colloid. C cells, parathyroid, thymus and the surrounding soft tissue do not synthesise thyroglobulin. Ectopic and heterotopic thyroid tissue, including lingual thyroid, thyroglossal duct remnants, benign thyroid inclusions and the thyroid component of ovarian teratomas, is positive.

> Normal follicles next to the tumour are the internal positive control. Colloid stains so strongly that it can mask the tumour cells, so assess the cytoplasm of the tumour cells themselves and ignore colloid and stroma.

## Diagnostic use
### Primary tumours of follicular cell origin
- In a series of 43 primary thyroid tumours, thyroglobulin stained 8 of 8 papillary carcinomas, 3 of 4 follicular carcinomas, 6 of 6 oncocytic carcinomas and 4 of 7 poorly differentiated carcinomas. Both medullary carcinomas were negative.{10981870}
- Of 47 primary and 7 metastatic follicular carcinomas, only 2 tumours failed to stain, and both were poorly differentiated. Poorly differentiated tumours that were positive stained more weakly, and oncocytic and clear cell follicular carcinomas often showed faint, patchy staining with large negative areas, which limits interpretation of small biopsies.{3061922}
- In poorly differentiated and differentiated high-grade carcinoma, staining is typically reduced and focal, often as a paranuclear dot in solid and insular areas.

### Metastatic carcinoma of thyroid origin
- Thyroglobulin was positive in 10 of 16 (63%) metastases of thyroid carcinoma, against 12 of 16 (75%) for TTF-1. All 16 were CK20 negative and 15 were CK7 positive.{10981870}
- A positive result in tumour cells at a distant site is strong evidence of thyroid follicular origin, since no other carcinoma synthesises thyroglobulin. TTF-1 is more sensitive but is shared with lung carcinoma (see TTF-1), and PAX8 is shared with renal, Müllerian and other carcinomas. The three markers are used as a panel.
- In bone, lung or lymph node metastases with solid or poorly differentiated growth, a negative thyroglobulin stain does not exclude a thyroid primary. In the same series, TTF-1 was more sensitive than thyroglobulin in poorly differentiated carcinomas and metastases.{10981870}

### Poorly differentiated and anaplastic carcinoma
- Thyroglobulin was absent in all but 1 of 35 anaplastic carcinomas. TTF-1 was present in 2 of 9 squamoid tumours and absent in the rest, but both markers stained entrapped differentiated components.{11014583}
- All 11 anaplastic carcinomas in another series lost thyroglobulin and TTF-1, while 4 (36%) retained PAX8.{30075157} In a study of 28 anaplastic carcinomas, PAX8 was expressed in 79%, TTF-1 in 18% and TTF-2 in 7%.{18084247}
- PAX8 is therefore the most useful follicular lineage marker in anaplastic carcinoma. Thyroglobulin staining in such a tumour usually marks a residual differentiated component or entrapped follicles. The differentiated areas of combined follicular and undifferentiated carcinomas stained for thyroglobulin, while the undifferentiated areas were negative.{3061922}

### Medullary carcinoma
Medullary carcinoma arises from C cells and is negative for thyroglobulin and positive for calcitonin, CEA and chromogranin. Non-neoplastic follicles are often trapped at its edge. In 45 medullary carcinomas, 20 contained scattered entrapped follicular cells at the periphery that were thyroglobulin and PAX8 positive and calcitonin and monoclonal CEA negative, while the tumour cells were negative with monoclonal PAX8 (MRQ-50).{31912298} In one medullary carcinoma that grew around follicles throughout the tumour, some tumour cells stained for both thyroglobulin and calcitonin, but duplex in situ hybridisation found no cell expressing both messenger RNAs, and the thyroglobulin staining was judged to be false positive.{32522910} Mixed medullary and follicular carcinoma requires both cell lines within the tumour itself and is rare.

### Struma ovarii
Struma ovarii is a teratoma composed mainly of thyroid tissue. In a series of 103 cases, thyroglobulin was positive in 19 of 21 tumours stained, TTF-1 in 24 of 25 and PAX8 in 18 of 19.{40670922} Thyroglobulin confirms the follicular nature of the strumal component in strumal carcinoid and in thyroid-type carcinoma arising in struma ovarii, and identifies thyroid tissue in peritoneal deposits.

### Thyroglobulin in needle washout fluid
Thyroglobulin measured in the saline rinse of a lymph node aspiration needle is a laboratory immunoassay, not an immunostain. In a meta-analysis of 24 studies and 2,865 lymph nodes, pooled sensitivity for metastatic differentiated thyroid carcinoma was 95.0% and specificity 94.5%. Accuracy was higher after thyroidectomy than in patients with an intact thyroid.{24617715}

## Negative or weak staining
| Diagnosis | Thyroglobulin | Other markers |
|---|---|---|
| **Thyroid, follicular cell origin** | | |
| Anaplastic carcinoma | Negative in 34 of 35{11014583} and 11 of 11{30075157} | PAX8 (36% to 79%){30075157}{18084247}, keratins |
| Poorly differentiated carcinoma | Positive in 4 of 7{10981870}; often weak or focal{3061922} | TTF-1, PAX8 |
| Oncocytic and clear cell follicular carcinoma | Often weak and patchy{3061922} | TTF-1, PAX8 |
| **Thyroid, other** | | |
| Medullary carcinoma | Negative; entrapped follicles positive{31912298} | Calcitonin, CEA, chromogranin |
| Metastatic renal cell carcinoma | Negative in 5 of 5{3061922} | PAX8, CA9, CD10 |
| Parathyroid adenoma and carcinoma | Negative | PTH, GATA3, chromogranin |
| Intrathyroid thymic carcinoma | Negative | CD5, p63 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Thyroglobulin leaks from damaged follicles and is taken up by adjacent cells. Tumours that infiltrate thyroid parenchyma, including medullary carcinoma, metastases to the thyroid and carcinomas invading from the larynx or oesophagus, can show false positive staining close to follicles.{32522910} Score only cells away from residual follicles, and confirm thyroid origin with TTF-1 and PAX8.
- Sinus histiocytes in lymph nodes draining thyroid tumours can contain thyroglobulin. In 87 lymph nodes from 21 thyroid malignancies, 32 showed thyroglobulin-positive histiocytes in the subcapsular and medullary sinuses, while none of 11 control nodes did. This should not be read as metastatic carcinoma.{11304850}
- Entrapped non-neoplastic follicles inside medullary carcinoma, anaplastic carcinoma and metastases to the thyroid are positive and do not belong to the tumour.{31912298}{11014583}
- A negative stain does not exclude follicular cell origin in poorly differentiated or anaplastic carcinoma, or in a small biopsy of oncocytic carcinoma. Add PAX8 and TTF-1.{3061922}{18084247}
- Thyroglobulin does not separate a metastasis from benign thyroid inclusions in a cervical lymph node. Morphology and the location of the follicles decide.
- Needle washout thyroglobulin is a biochemical assay. Its result is reported separately from cytology and is not equivalent to an immunostain on a cell block.{24617715}

## Synonyms
[[x-names]]
`,
  sources: {
    "10981870": article({
      pmid: "10981870",
      title: "Thyroid transcription factor-1, thyroglobulin, cytokeratin 7, and cytokeratin 20 in thyroid neoplasms",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2000,
      doi: "10.1097/00129039-200009000-00004",
    }),
    "3061922": article({
      pmid: "3061922",
      title: "Thyroglobulin immunostaining in follicular thyroid carcinoma: relationship to the degree of differentiation and cell type",
      journal: "Histopathology",
      year: 1988,
      doi: "10.1111/j.1365-2559.1988.tb02002.x",
    }),
    "11014583": article({
      pmid: "11014583",
      title: "Variable expression of keratins and nearly uniform lack of thyroid transcription factor 1 in thyroid anaplastic carcinoma",
      journal: "Hum Pathol",
      year: 2000,
      doi: "10.1053/hupa.2000.16667",
    }),
    "30075157": article({
      pmid: "30075157",
      title: "Anaplastic thyroid carcinoma: an epidemiologic, histologic, immunohistochemical, and molecular single-institution study",
      journal: "Hum Pathol",
      year: 2018,
      doi: "10.1016/j.humpath.2018.07.027",
    }),
    "18084247": article({
      pmid: "18084247",
      title: "Diagnostic utility of thyroid transcription factors Pax8 and TTF-2 (FoxE1) in thyroid epithelial neoplasms",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.3801002",
    }),
    "31912298": article({
      pmid: "31912298",
      title: "Do You Know the Details of Your PAX8 Antibody? Monoclonal PAX8 (MRQ-50) Is Not Expressed in a Series of 45 Medullary Thyroid Carcinomas",
      journal: "Endocr Pathol",
      year: 2020,
      doi: "10.1007/s12022-019-09603-3",
    }),
    "32522910": article({
      pmid: "32522910",
      title: "False-positive staining of thyroglobulin distinguished from mixed medullary and follicular thyroid carcinoma by duplex in situ hybridization",
      journal: "Endocr J",
      year: 2020,
      doi: "10.1507/endocrj.EJ20-0169",
    }),
    "40670922": article({
      pmid: "40670922",
      title: "A retrospective case series at a tertiary hospital in china: ultrasonographic features of Struma ovarii",
      journal: "BMC Cancer",
      year: 2025,
      doi: "10.1186/s12885-025-14606-x",
    }),
    "11304850": article({
      pmid: "11304850",
      title: "Thyroglobulin immunoreactivity in lymph node histiocytes: a potential diagnostic pitfall",
      journal: "J Clin Pathol",
      year: 2001,
      doi: "10.1136/jcp.54.4.314",
    }),
    "24617715": article({
      pmid: "24617715",
      title: "Thyroglobulin in lymph node fine-needle aspiration washout: a systematic review and meta-analysis of diagnostic accuracy",
      journal: "J Clin Endocrinol Metab",
      year: 2014,
      doi: "10.1210/jc.2014-1098",
    }),
  },
};
