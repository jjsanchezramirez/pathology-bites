import type { Pilot } from "./types";
import { article } from "./sources";

/** Mammaglobin (/m/mammaglobin): a drafted marker review, not yet reviewed. */
export const MAMMAGLOBIN: Pilot = {
  slug: "mammaglobin",
  gene: "SCGB2A2",
  markdown: `## Overview
Mammaglobin A is a small secreted glycoprotein of the secretoglobin (uteroglobin) family, encoded by *SCGB2A2* on 11q12. It was identified as a transcript from breast carcinoma whose expression in adult tissues was restricted to the mammary gland, and its mRNA was raised at least tenfold over normal breast in 23% of 35 breast tumours.{8631025} The antibody gives cytoplasmic staining and is used to support breast origin in metastatic carcinoma, alongside GATA3, TRPS1, SOX10 and GCDFP-15 (see GCDFP-15). It is more sensitive than GCDFP-15 but less specific.{17145637} It also marks secretory carcinoma of the salivary gland, skin and breast.

## Normal tissue
Luminal epithelial cells of breast ducts and lobules show cytoplasmic staining of variable intensity. Myoepithelial cells and stroma are negative. Eccrine and apocrine sweat glands and salivary gland ducts are also positive. In the female genital tract, benign endocervical glands stain strongly and endometrial glands stain in part.{18580321}

> Benign breast epithelium next to the tumour is the internal positive control. Staining within a tumour is often heterogeneous, so a small biopsy can be falsely negative.

## Diagnostic use
### Primary and metastatic breast carcinoma
- Of 100 primary breast carcinomas, 81 were strongly positive, and staining did not depend on tumour grade or histological type.{10397237}
- In a survey of 121 breast carcinomas, mammaglobin stained 55.4% and GCDFP-15 23.1%, and mammaglobin staining was usually stronger and more extensive. Mammaglobin also stained 44 of 544 nonbreast tumours (8.1%).{17145637}
- In 238 breast carcinomas, 48% were positive. Most positive tumours were invasive ductal or lobular carcinomas. Expression was associated with oestrogen receptor positivity and CK5 negativity, and about half of HER2-positive tumours, which often lack ER, were mammaglobin positive.{17192791}
- In 166 metastatic breast carcinomas, any staining was seen in 95% with GATA3, 78% with mammaglobin and 65% with GCDFP-15. With an H-score cutoff above 100, the figures fell to 90%, 27% and 25%. Staining in matched primaries and metastases agreed less closely for mammaglobin than for GATA3.{25906123}
- GATA3 is the more sensitive first-line marker. Mammaglobin is added to a panel, especially when GATA3 positivity in urothelial carcinoma or mesothelioma is a concern.

### Triple-negative breast carcinoma
- Sensitivity is lowest in triple-negative tumours. In 207 triple-negative breast carcinomas compared with 152 lung adenocarcinomas, mammaglobin had a sensitivity of 38.2% and a specificity of 81.6%, and 28 lung adenocarcinomas were positive. SOX10 (sensitivity 62.3%, specificity 100%), GATA3 (30.4%, 98.7%) and GCDFP-15 (20.8%, 98%) were more specific.{30628926}
- In a comparison with epithelioid pleural mesothelioma, mammaglobin stained 18% of triple-negative and 63% of ER-positive breast carcinomas and none of 60 mesotheliomas. GATA3 stained 23% of the mesotheliomas.{24816068}
- TRPS1 is more sensitive than GATA3 in triple-negative and metaplastic carcinoma (see GCDFP-15).

### Secretory carcinoma
- Secretory carcinoma of the salivary gland was described in 16 tumours that resembled secretory carcinoma of the breast. The secretions and tumour cells were positive for mammaglobin, S100, vimentin, MUC4 and STAT5a, and the tumours carried the t(12;15) *ETV6::NTRK3* fusion, which was absent from 12 acinic cell carcinomas. All 3 breast secretory carcinomas tested carried the same fusion.{20410810}
- Strong, diffuse mammaglobin and S100 with DOG1 negativity separate secretory carcinoma from acinic cell carcinoma. Confirmation of an *ETV6* rearrangement is recommended, because co-expression is not specific: 9 of 15 polymorphous adenocarcinomas and 2 of 15 adenoid cystic carcinomas co-expressed mammaglobin and S100 in more than 25% of cells without an *ETV6* rearrangement.{24029710}
- Secretory carcinoma of the breast is usually triple negative and expresses S100, SOX10 and mammaglobin. Cutaneous secretory carcinoma has the same profile.

### Endometrial and other nonbreast positives
- Mammaglobin was found in 30 of 39 endometrioid endometrial carcinomas (77%), 4 of 13 endocervical adenocarcinomas and 2 of 16 nonendometrioid endometrial carcinomas.{18580321} It does not separate endometrial from endocervical adenocarcinoma on its own, and metastatic endometrioid carcinoma can mimic breast carcinoma.
- In 480 nonbreast and breast tumours, the only nonbreast positives were salivary gland tumours (6 of 11) and endometrial carcinomas (3 of 23). None of 106 lung carcinomas stained with this antibody.{17192791}
- Some lung carcinomas are positive. The rate differed between two series using different antibodies, from none of 106 lung carcinomas to 28 of 152 lung adenocarcinomas.{17192791}{30628926}
- Sweat gland tumours, including endocrine mucin-producing sweat gland carcinoma, can be positive, so mammaglobin does not separate a primary adnexal carcinoma from a skin metastasis of breast carcinoma.

## Negative or weak staining
| Diagnosis | Mammaglobin | Other markers |
|---|---|---|
| **Breast** | | |
| Triple-negative carcinoma | Positive in 38.2%{30628926}; 18% in another series{24816068} | SOX10{30628926}, TRPS1, GATA3 |
| Metastatic carcinoma, H-score above 100 | Positive in 27%{25906123} | GATA3 (90%){25906123} |
| **Thoracic** | | |
| Epithelioid mesothelioma | Negative in 60 of 60{24816068} | Calretinin, WT1, D2-40 |
| Lung carcinoma | 0 of 106 carcinomas{17192791}; 28 of 152 adenocarcinomas{30628926} | TTF-1, napsin A |
| **Gynaecological** | | |
| Nonendometrioid endometrial carcinoma | Positive in 2 of 16{18580321} | p53, p16, WT1 |
| Endocervical adenocarcinoma | Positive in 4 of 13{18580321} | p16, HPV in situ hybridisation |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Mammaglobin is not breast-specific. Endometrioid carcinoma, salivary gland tumours and a subset of lung adenocarcinomas stain.{18580321}{17192791}{30628926} Sweat gland tumours can also be positive. Use it with GATA3, TRPS1, ER and organ-specific markers such as PAX8 and TTF-1.
- In a woman with a history of triple-negative breast carcinoma and a new lung nodule, a mammaglobin-positive tumour may still be a primary lung adenocarcinoma. SOX10, GATA3 and GCDFP-15 discriminate better.{30628926}
- A negative result does not exclude breast origin. Sensitivity is lowest in triple-negative tumours, and staining in a metastasis may differ from that in the matched primary.{24816068}{25906123}
- Strong mammaglobin and S100 in a salivary gland tumour is not proof of secretory carcinoma. Polymorphous adenocarcinoma and adenoid cystic carcinoma can co-express both.{24029710}
- Staining is often focal and of variable intensity, so the reported sensitivity depends on the threshold used for positivity.{25906123} Antibody clones also differ.

## Synonyms
[[x-names]]
`,
  sources: {
    "8631025": article({
      pmid: "8631025",
      title: "Mammaglobin, a mammary-specific member of the uteroglobin gene family, is overexpressed in human breast cancer",
      journal: "Cancer Res",
      year: 1996,
      doi: null,
    }),
    "17145637": article({
      pmid: "17145637",
      title: "Mammaglobin vs GCDFP-15: an immunohistologic validation survey for sensitivity and specificity",
      journal: "Am J Clin Pathol",
      year: 2007,
      doi: "10.1309/TDP92PQLDE2HLEET",
    }),
    "18580321": article({
      pmid: "18580321",
      title: "Mammaglobin expression in the female genital tract: immunohistochemical analysis in benign and neoplastic endocervix and endometrium",
      journal: "Int J Gynecol Pathol",
      year: 2008,
      doi: "10.1097/PGP.0b013e31815d05ec",
    }),
    "10397237": article({
      pmid: "10397237",
      title: "Mammaglobin expression in primary, metastatic, and occult breast cancer",
      journal: "Cancer Res",
      year: 1999,
      doi: null,
    }),
    "17192791": article({
      pmid: "17192791",
      title:
        "Breast-specific expression of MGB1/mammaglobin: an examination of 480 tumors from various organs and clinicopathological analysis of MGB1-positive breast cancers",
      journal: "Mod Pathol",
      year: 2007,
      doi: "10.1038/modpathol.3800731",
    }),
    "25906123": article({
      pmid: "25906123",
      title:
        "The Novel Marker GATA3 is Significantly More Sensitive Than Traditional Markers Mammaglobin and GCDFP15 for Identifying Breast Cancer in Surgical and Cytology Specimens of Metastatic and Matched Primary Tumors",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2016,
      doi: "10.1097/PAI.0000000000000186",
    }),
    "30628926": article({
      pmid: "30628926",
      title:
        "SOX10, GATA3, GCDFP15, Androgen Receptor, and Mammaglobin for the Differential Diagnosis Between Triple-negative Breast Cancer and TTF1-negative Lung Adenocarcinoma",
      journal: "Am J Surg Pathol",
      year: 2019,
      doi: "10.1097/PAS.0000000000001216",
    }),
    "24816068": article({
      pmid: "24816068",
      title: "Diagnostic utility of immunohistochemistry in distinguishing between epithelioid pleural mesotheliomas and breast carcinomas: a comparative study",
      journal: "Hum Pathol",
      year: 2014,
      doi: "10.1016/j.humpath.2014.03.006",
    }),
    "20410810": article({
      pmid: "20410810",
      title:
        "Mammary analogue secretory carcinoma of salivary glands, containing the ETV6-NTRK3 fusion gene: a hitherto undescribed salivary gland tumor entity",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181d9efcc",
    }),
    "24029710": article({
      pmid: "24029710",
      title: "Mammaglobin and S-100 immunoreactivity in salivary gland carcinomas other than mammary analogue secretory carcinoma",
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2013.06.010",
    }),
  },
};
