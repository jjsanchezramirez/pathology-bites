import type { Pilot } from "./types";
import { article } from "./sources";

/** TTF-1 (/m/ttf-1): a drafted marker review, not yet reviewed. */
export const TTF1: Pilot = {
  slug: "ttf-1",
  gene: "NKX2-1",
  markdown: `## Overview
Thyroid transcription factor 1 (TTF-1) is a homeodomain transcription factor encoded by *NKX2-1* on 14q13.3. It is needed for the development of the lung, thyroid and ventral forebrain, and in the adult it drives transcription of surfactant proteins in the lung and of thyroglobulin and thyroperoxidase in the thyroid. Only nuclear staining is read. TTF-1 supports a lung or thyroid origin for a carcinoma, but it is also expressed in small cell carcinomas of many sites and in a minority of other carcinomas, and the rate of such staining depends on the antibody clone.

## Normal tissue
Nuclear staining of type II pneumocytes and of the club (Clara) cells and other non-ciliated cells of the bronchioles. Ciliated and basal cells of large airways are weak or negative, and alveolar macrophages are negative. In the thyroid, both follicular cells and C cells are positive. In the brain, expression is limited to parts of the diencephalon, including the hypothalamus and the pituicytes of the posterior pituitary.

> Type II pneumocytes in adjacent lung, or normal thyroid follicles, are the internal positive control. Alveolar macrophages are TTF-1 negative but napsin A positive and should not be counted with either stain.{19740516}

## Diagnostic use
### Lung adenocarcinoma
- In a tissue microarray study, TTF-1 stained 69 of 95 (73%) lung adenocarcinomas and napsin A stained 79 of 95 (83%). Thirteen tumours were napsin A positive only and 2 were TTF-1 positive only, so 85% were positive with at least one marker. Squamous cell carcinomas of the lung, adenocarcinomas of the colon, pancreas and breast, and mesotheliomas were negative for both.{19740516}
- In poorly differentiated non-small cell carcinoma on a small biopsy, TTF-1 positivity favours adenocarcinoma and p40 favours squamous cell carcinoma (see p63).

### Clone 8G7G3/1 and clone SPT24
The two clones in wide use differ in sensitivity, and SPT24 stains more nonpulmonary tumours in several studies.
- In 86 primary lung adenocarcinomas, SPT24 stained 84% and 8G7G3/1 stained 65%. SPT24 also stained 4 of 90 primary colorectal adenocarcinomas and 4 of 41 colorectal metastases to the lung, none of which were positive with 8G7G3/1.{15861215}
- In a comparison across many primary sites, SPT24 detected more lung tumours of every type, including squamous cell carcinomas and carcinoid tumours. Both clones stained a small number of nonpulmonary carcinomas, including 5.1% of invasive urothelial carcinomas, 2.5% of colonic carcinomas and 1.8% of salivary gland carcinomas, while pancreatic and breast carcinomas and head and neck squamous carcinomas were negative.{19887917}
- In ovarian and uterine tumours, SPT24 with a sensitive detection system stained up to 26% of surgical specimens of all major histological types and 82% of uterine carcinosarcomas.{19047914}
- SPT24 stained up to 25% of 91 gastric adenocarcinomas, most of which were negative with 8G7G3/1, and some were also napsin A positive.{26469324}

### Small cell carcinoma and neuroendocrine tumours
TTF-1 is not specific for small cell carcinoma of the lung. Of extrapulmonary small cell carcinomas, 44% were positive, including 4 of 4 prostatic, 2 of 4 bladder and 1 of 7 cervical tumours. Gastrointestinal carcinoids, pancreatic neuroendocrine tumours, paragangliomas and Merkel cell carcinomas were all negative, and all 8 medullary thyroid carcinomas were strongly positive.{10757334} TTF-1 therefore cannot identify the primary site of a small cell carcinoma, but it helps separate metastatic small cell carcinoma in the skin from Merkel cell carcinoma (see CK20). Among well-differentiated neuroendocrine tumours of unknown origin, TTF-1 favours lung or thyroid (see synaptophysin and chromogranin).

### Invasive mucinous adenocarcinoma of the lung
Invasive mucinous adenocarcinoma is often TTF-1 negative and can express intestinal markers, which makes it hard to separate from metastatic mucinous adenocarcinoma of the gut or pancreas. HNF4 alpha was expressed in 33 of 37 resected invasive mucinous adenocarcinomas, and lung adenocarcinomas with HNF4 alpha expression were associated with negative TTF-1, positive CDX2 and *KRAS* mutation.{23108025} Clinical and radiological correlation is needed in this setting.

### Thyroid tumours
Papillary, follicular and medullary carcinomas are TTF-1 positive. In one series, all 81 thyroid tumours except one papillary carcinoma were positive.{19740516} Anaplastic carcinoma usually loses TTF-1: it was present in 2 of 9 squamoid tumours and absent in all other anaplastic carcinomas of a 35-case series, apart from entrapped differentiated components. Thyroglobulin was absent in all but one.{11014583} PAX8 is more often retained in anaplastic carcinoma.

### Other TTF-1 positive tumours
Mesonephric-like adenocarcinoma of the uterus and ovary is often TTF-1 positive. In a study of gynaecological adenocarcinomas, TTF-1 stained 5 of 5 mesonephric-like carcinomas but 1 of 8 mesonephric carcinomas, with a specificity of 99%; GATA3 often showed an inverse pattern.{30148742} Tumours of the posterior pituitary (pituicytoma, granular cell tumour and spindle cell oncocytoma) are TTF-1 positive and keratin negative.

## Negative or weak staining
| Diagnosis | TTF-1 | Other markers |
|---|---|---|
| **Lung** | | |
| Squamous cell carcinoma | Negative in 48 of 48 in one series{19740516}; a subset positive with SPT24{19887917} | p40, CK5/6 |
| Invasive mucinous adenocarcinoma | Often negative{23108025} | HNF4 alpha{23108025}, CK7, CK20 (variable) |
| **Thyroid** | | |
| Anaplastic carcinoma | Usually lost{11014583} | PAX8, keratin (variable) |
| **Neuroendocrine** | | |
| Merkel cell carcinoma | Negative{10757334} | CK20 (dot-like), neurofilament |
| Gastrointestinal and pancreatic neuroendocrine tumours | Negative{10757334} | CDX2, ISL1 |
| **Other** | | |
| Mesothelioma | Negative{19740516} | Calretinin, WT1, D2-40 |
| Breast, pancreatic and colorectal adenocarcinoma | Negative with 8G7G3/1{19740516}; rare colorectal cases positive with SPT24{15861215} | GATA3 (breast), CDX2 and SATB2 (colorectal) |
| Renal cell carcinoma | Negative{19740516} | PAX8; napsin A in 79% of papillary type{19740516} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Know the clone. SPT24 is more sensitive for lung tumours but stains a larger share of gynaecological, gastric and colorectal adenocarcinomas than 8G7G3/1.{15861215}{19047914}{26469324} A TTF-1-positive adenocarcinoma in the lung of a patient with a known endometrial, ovarian or gastrointestinal primary still needs a site-specific panel.
- Napsin A does not rescue specificity. It is positive in most papillary renal cell carcinomas and about a third of clear cell renal cell carcinomas,{19740516} and in some SPT24-positive gastric adenocarcinomas.{26469324}
- Granular cytoplasmic staining of hepatocytes and hepatocellular carcinoma is seen with some antibodies. In one study it was present in 37 of 40 hepatocellular carcinomas, 2 of 20 cholangiocarcinomas and 1 of 20 metastatic carcinomas.{16627262} It is not nuclear staining and does not indicate lung or thyroid origin.
- A TTF-1-positive small cell carcinoma can arise in the prostate, bladder, cervix or elsewhere.{10757334}
- Thyroid carcinoma metastatic to the lung is TTF-1 positive. Add thyroglobulin and PAX8 when the morphology is follicular or papillary.
- Weak or absent staining in anaplastic thyroid carcinoma and in invasive mucinous adenocarcinoma does not exclude a thyroid or lung primary.{11014583}{23108025}

## Synonyms
[[x-names]]
`,
  sources: {
    "19740516": article({
      pmid: "19740516",
      title: "Napsin A and thyroid transcription factor-1 expression in carcinomas of the lung, breast, pancreas, colon, kidney, thyroid, and malignant mesothelioma",
      journal: "Hum Pathol",
      year: 2010,
      doi: "10.1016/j.humpath.2009.06.014",
    }),
    "15861215": article({
      pmid: "15861215",
      title: "Variable sensitivity and specificity of TTF-1 antibodies in lung metastatic adenocarcinoma of colorectal origin",
      journal: "Mod Pathol",
      year: 2005,
      doi: "10.1038/modpathol.3800422",
    }),
    "19887917": article({
      pmid: "19887917",
      title: "Comparison of thyroid transcription factor-1 expression by 2 monoclonal antibodies in pulmonary and nonpulmonary primary tumors",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2010,
      doi: "10.1097/PAI.0b013e3181bdf4e7",
    }),
    "19047914": article({
      pmid: "19047914",
      title:
        "TTF-1 expression in ovarian and uterine epithelial neoplasia and its potential significance, an immunohistochemical assessment with multiple monoclonal antibodies and different secondary detection systems",
      journal: "Int J Gynecol Pathol",
      year: 2009,
      doi: "10.1097/PGP.0b013e3181804bc6",
    }),
    "26469324": article({
      pmid: "26469324",
      title: "Unexpected TTF-1 Positivity in a Subset of Gastric Adenocarcinomas",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2016,
      doi: "10.1097/PAI.0000000000000244",
    }),
    "10757334": article({
      pmid: "10757334",
      title: "Thyroid transcription factor-1 is expressed in extrapulmonary small cell carcinomas but not in other extrapulmonary neuroendocrine tumors",
      journal: "Mod Pathol",
      year: 2000,
      doi: "10.1038/modpathol.3880044",
    }),
    "23108025": article({
      pmid: "23108025",
      title: "HNF4α as a marker for invasive mucinous adenocarcinoma of the lung",
      journal: "Am J Surg Pathol",
      year: 2013,
      doi: "10.1097/PAS.0b013e31826be303",
    }),
    "11014583": article({
      pmid: "11014583",
      title: "Variable expression of keratins and nearly uniform lack of thyroid transcription factor 1 in thyroid anaplastic carcinoma",
      journal: "Hum Pathol",
      year: 2000,
      doi: "10.1053/hupa.2000.16667",
    }),
    "30148742": article({
      pmid: "30148742",
      title: "A Comparison of GATA3, TTF1, CD10, and Calretinin in Identifying Mesonephric and Mesonephric-like Carcinomas of the Gynecologic Tract",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000001142",
    }),
    "16627262": article({
      pmid: "16627262",
      title: "Cytoplasmic staining of TTF-1 in the differential diagnosis of hepatocellular carcinoma vs cholangiocarcinoma and metastatic carcinoma of the liver",
      journal: "Am J Clin Pathol",
      year: 2006,
      doi: "10.1309/59TN-EFAL-UL5W-J94M",
    }),
  },
};
