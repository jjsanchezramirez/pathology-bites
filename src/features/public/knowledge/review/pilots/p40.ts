import type { Pilot } from "./types";
import { article } from "./sources";

/** p40 (/m/p40): a drafted marker review, not yet reviewed. */
export const P40: Pilot = {
  slug: "p40",
  gene: "TP63",
  markdown: `## Overview
p40 is an antibody to ΔNp63, the group of *TP63* isoforms that lack the N-terminal transactivation domain. It does not detect the TAp63 isoforms, which are recognised together with ΔNp63 by the standard p63 antibody (clone 4A4).{22056955} ΔNp63 is the form expressed by the basal cells of stratified and glandular epithelia, so p40 marks squamous, basal and myoepithelial cells with higher specificity than p63. Only nuclear staining is counted. See p63 for the pan-isoform antibody.

## Normal tissue
Nuclear staining of the basal cells of squamous epithelium, urothelium and bronchial epithelium. Basal cells of prostatic glands{23668398} and basal and myoepithelial cells of the salivary glands{26230372} and breast{25850754} are positive. Thymic epithelial cells are positive.{25979154} Luminal and glandular cells, alveolar pneumocytes, lymphocytes and stromal cells are negative.

> Basal cells of benign prostatic glands, the myoepithelial layer of normal breast ducts and the basal layer of squamous mucosa are internal positive controls. In the breast, myoepithelial staining with p40 can be weaker than with p63, so compare with the internal control before calling a layer absent.{28549030}

## Diagnostic use
### Squamous cell carcinoma of the lung
- In 470 tumours, p40 and p63 both stained 100% of 81 pulmonary squamous cell carcinomas. p63 also stained 31% of 237 adenocarcinomas and 54% of 152 large cell lymphomas, while p40 stained 3% of adenocarcinomas and no lymphomas, for a specificity of 98% against 60% for p63. Adenocarcinomas with p40 staining had no more than 5% positive cells.{22056955}
- In 580 primary lung tumours, p40 stained 96.8% of 158 squamous cell carcinomas, 4.6% of adenocarcinomas, none of 50 carcinoid tumours, 3.6% of 107 large cell neuroendocrine carcinomas, 1.5% of 68 small cell carcinomas and 1 of 41 mesotheliomas. p40 performed better than p63, CK5/6, desmocollin 3 and SOX2.{24805133}
- TTF-1 and p40 form the first-line panel for poorly differentiated non-small cell carcinoma in small biopsies. Diffuse p40 with negative TTF-1 favours squamous cell carcinoma. p40 also separates basaloid squamous cell carcinoma from small cell and large cell neuroendocrine carcinoma.{24805133} See CK5/6 for the second-line squamous marker.

### Prostate needle biopsies
In 640 radical prostatectomies, p40 and p63 stained basal cells in an identical pattern in 88% of cases. Nuclear staining of carcinoma cells was seen in 0.6% of tumours with p40 and 1.4% with p63, so aberrant tumour cell staining is less frequent with p40. Cytoplasmic p40 staining of tumour cells occurred in 59.6% of carcinomas, which limits its use in cocktails with AMACR.{23668398} As with p63, absent basal cells in a few glands supports carcinoma only together with morphology.

### Breast lesions
p40 outlines the myoepithelial layer around benign glands and carcinoma in situ. In 35 high-grade DCIS, p40 and p63 stained a similar proportion of myoepithelial nuclei, p40 staining was strong in 31 (89%) and moderate in 4, and it was less heterogeneous than CK5/6.{25850754} In another series of 34 lesions, p40 showed reduced intensity compared with internal controls in up to 70% of cases against 8% for p63, and the authors preferred p63.{28549030}

### Salivary gland tumours
In 105 salivary gland tumours, p40 and p63 highlighted basal, myoepithelial and squamoid cells in biphasic, myoepithelial and excretory duct type tumours. All ductal tumours were p40 negative, but 13 of 13 polymorphous and cribriform adenocarcinomas, 7 of 9 canalicular adenomas and 3 of 5 secretory carcinomas showed some p63 staining.{26230372} A p63 positive, p40 negative profile therefore favours a purely ductal tumour over a biphasic one such as adenoid cystic carcinoma or pleomorphic adenoma.

### Urothelial and squamous carcinoma of unknown primary
p40 stained 87% of 89 muscle-invasive urothelial carcinomas, against 99% for GATA3, and strong p40 staining was associated with shorter survival.{27594510} In cytology specimens, p40 was positive in 80.6% of metastatic urothelial carcinomas and 90.9% of squamous cell carcinomas, while GATA3 separated the two.{24711443} A p40 positive metastatic carcinoma is squamous or urothelial, and GATA3, uroplakin and HPV studies point to the primary site.

### NUT carcinoma and thymic tumours
- NUT carcinoma is a poorly differentiated carcinoma with abrupt keratinisation and a *NUTM1* rearrangement. Every tumour in a series of nine primary pulmonary NUT carcinomas expressed keratin, p63 or p40, and NUT protein.{26001144} p40 positivity in a monotonous undifferentiated tumour of a young patient calls for NUT immunohistochemistry.
- In 66 thymomas, 12 thymic squamous cell carcinomas and 6 undifferentiated thymic carcinomas, p40 stained 97%, 100% and 50% respectively, as well as all normal thymus.{25979154} p40 confirms a thymic epithelial tumour but does not separate thymoma from thymic carcinoma; CD5 and CD117 are used for that question.

## Negative or weak staining
| Diagnosis | p40 | Other markers |
|---|---|---|
| **Lung** | | |
| Adenocarcinoma | 3%, focal{22056955}; 4.6%{24805133} | TTF-1, napsin A |
| Small cell and large cell neuroendocrine carcinoma | 1.5% and 3.6%{24805133} | INSM1, synaptophysin |
| Mesothelioma | 1 of 41{24805133} | Calretinin, WT1, D2-40 |
| **Other** | | |
| Large cell lymphoma | Negative in 152{22056955} | CD45, CD20 |
| Prostatic adenocarcinoma | Nuclear in 0.6%{23668398} | AMACR, NKX3.1 |
| Polymorphous adenocarcinoma, salivary | Negative, p63 positive{26230372} | S100, SOX10 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A negative p40 does not exclude squamous cell carcinoma. In the series of 580 lung tumours, 5 of 158 squamous carcinomas were negative.{24805133} A keratinising tumour remains squamous regardless of the stain, and a carcinoma negative for both TTF-1 and p40 should prompt consideration of NUT carcinoma and SMARCA4-deficient tumours.
- Focal p40 in a small fraction of cells occurs in adenocarcinoma, where staining involved no more than 5% of cells.{22056955} Squamous differentiation requires diffuse nuclear staining.
- p40 is not site-specific. Squamous cell carcinoma of any origin, urothelial carcinoma, thymic epithelial tumours and NUT carcinoma are all positive.{24711443}{25979154}
- Count only nuclear staining. Cytoplasmic staining of tumour cells, frequent in prostatic carcinoma, is not basal cell staining.{23668398}
- Myoepithelial staining in breast lesions can be weaker with p40 than with p63.{28549030} When a myoepithelial layer appears absent, confirm with a second marker such as calponin or smooth muscle myosin heavy chain.
- Entrapped benign bronchial basal cells or squamous metaplasia in a biopsy are p40 positive and should not be read as tumour.

## Synonyms
[[x-names]]
`,
  sources: {
    "22056955": article({
      pmid: "22056955",
      title: "p40 (ΔNp63) is superior to p63 for the diagnosis of pulmonary squamous cell carcinoma",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2011.173",
    }),
    "24805133": article({
      pmid: "24805133",
      title: "p40 is the best marker for diagnosing pulmonary squamous cell carcinoma: comparison with p63, cytokeratin 5/6, desmocollin-3, and sox2",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2014,
      doi: "10.1097/PAI.0b013e3182980544",
    }),
    "23668398": article({
      pmid: "23668398",
      title: "Comparison of p40 (ΔNp63) and p63 expression in prostate tissues, which one is the superior diagnostic marker for basal cells?",
      journal: "Histopathology",
      year: 2013,
      doi: "10.1111/his.12116",
    }),
    "25850754": article({
      pmid: "25850754",
      title: "Immunostaining of ∆Np63 (using the p40 antibody) is equal to that of p63 and CK5/6 in high-grade ductal carcinoma in situ of the breast",
      journal: "Virchows Arch",
      year: 2015,
      doi: "10.1007/s00428-015-1766-z",
    }),
    "28549030": article({
      pmid: "28549030",
      title: "P40 Immunostain Does Not Outperform p63 as a Myoepithelial Cell Marker in the Daily Practice of Breast Pathology",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2018,
      doi: "10.1097/PAI.0000000000000507",
    }),
    "26230372": article({
      pmid: "26230372",
      title: "Comparison of p63 and p40 (ΔNp63) as Basal, Squamoid, and Myoepithelial Markers in Salivary Gland Tumors",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2016,
      doi: "10.1097/PAI.0000000000000222",
    }),
    "27594510": article({
      pmid: "27594510",
      title: "A combination of p40, GATA-3 and uroplakin II shows utility in the diagnosis and prognosis of muscle-invasive urothelial carcinoma",
      journal: "Pathology",
      year: 2016,
      doi: "10.1016/j.pathol.2016.05.008",
    }),
    "24711443": article({
      pmid: "24711443",
      title: "Usefulness of GATA3 and p40 immunostains in the diagnosis of metastatic urothelial carcinoma in cytology specimens",
      journal: "Cancer Cytopathol",
      year: 2014,
      doi: "10.1002/cncy.21424",
    }),
    "26001144": article({
      pmid: "26001144",
      title: "Primary Pulmonary NUT Midline Carcinoma: Clinical, Radiographic, and Pathologic Characterizations",
      journal: "J Thorac Oncol",
      year: 2015,
      doi: "10.1097/JTO.0000000000000545",
    }),
    "25979154": article({
      pmid: "25979154",
      title: "Desmoglein 3 and p40 immunoreactivity in neoplastic and nonneoplastic thymus: a potential adjunct to help resolve selected diagnostic and staging problems",
      journal: "Ann Diagn Pathol",
      year: 2015,
      doi: "10.1016/j.anndiagpath.2015.04.006",
    }),
  },
};
