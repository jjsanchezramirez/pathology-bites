import type { Pilot } from "./types";
import { article } from "./sources";

/** CK19 (/m/ck19): a drafted marker review, not yet reviewed. */
export const CK19: Pilot = {
  slug: "ck19",
  gene: "KRT19",
  markdown: `## Overview
Cytokeratin 19 (CK19) is a 40 kDa type I (acidic) intermediate filament protein encoded by *KRT19* in the type I keratin cluster on 17q21. It is the smallest human keratin and lacks the usual tail domain, so it can form filaments with type II partners such as CK8 without a dedicated pair. It is expressed in simple and ductal epithelia and in the basal layer of some non-keratinising squamous epithelia. In practice it separates biliary from hepatocellular differentiation, supports papillary thyroid carcinoma in a panel, carries prognostic weight in hepatocellular carcinoma and pancreatic neuroendocrine tumours, and is the mRNA target of one-step nucleic acid amplification (OSNA) for sentinel lymph nodes. Staining is cytoplasmic. See CK7 for the companion keratin used in primary site work.

## Normal tissue
Bile ducts, cholangioles and the canals of Hering are positive, as is gallbladder epithelium. Mature hepatocytes are negative for CK7 and CK19 and express CK8 and CK18 instead.{16932016} Pancreatic ducts and centroacinar cells stain, while acinar cells and islet cells do not.{15316313} Ducts of the breast, salivary glands and sweat glands, gastrointestinal and endometrial glandular epithelium, urothelium and mesothelium are positive. Normal thyroid follicular cells are negative or weakly and focally positive.

> Interlobular bile ducts and ductules in a liver sample, and ducts in pancreas, breast or salivary gland, are reliable internal positive controls. Surrounding hepatocytes and islet cells act as internal negative controls.

## Diagnostic use
### Biliary versus hepatocellular differentiation
- Biliary epithelium expresses CK7 and CK19, while hepatocytes and well-differentiated hepatocellular nodules do not.{16932016} Intrahepatic cholangiocarcinoma is usually CK19 positive, and most hepatocellular carcinomas are negative. CK19 is read with HepPar1, arginase-1 and glypican-3 for hepatocellular differentiation.
- CK19 does not separate cholangiocarcinoma from metastatic adenocarcinoma of the pancreas, stomach or other upper gastrointestinal sites, which are also usually positive. Site-specific markers and imaging are needed for that question.
- In the canals of Hering and the ductular reaction, CK19 shows the hepatic progenitor and ductular compartment. CK19 and CK7 are the standard stains for this compartment in biopsies of chronic biliary and hepatitic disease.

### Hepatocellular carcinoma with progenitor features
- In 109 hepatocellular carcinomas from Caucasian patients, 6% were CK7 negative and CK19 positive and 10% expressed both keratins, so about 17% contained CK19-positive cells. CK19 expression was associated with high serum alpha-fetoprotein and tumour alpha-fetoprotein staining, and CK19-positive tumours recurred more often after liver transplantation (hazard ratio 12.5, 31 patients).{16879391}
- In a tissue microarray cohort of 137 hepatocellular carcinomas, 18.2% expressed keratin 19, usually with another stemness marker such as EpCAM. Keratin 19-positive tumours were larger, more often showed major vessel invasion and had shorter overall and disease-free survival. In a second cohort of 237 tumours, keratin 19 was an independent predictor of shorter disease-free survival and was associated with microvascular invasion, fibrous stroma and absent capsule.{22045674}
- A CK19-positive hepatocellular carcinoma remains hepatocellular when HepPar1 or arginase-1 is positive. Reporting CK19 positivity identifies a more aggressive subgroup and does not change the diagnosis to combined hepatocellular cholangiocarcinoma, which needs morphologically distinct cholangiocarcinoma.

### Papillary thyroid carcinoma
- Papillary thyroid carcinoma usually shows diffuse, strong cytoplasmic CK19, whereas benign follicular lesions are negative or focally positive. In 295 thyroid lesions, CK19 had a sensitivity of 90.3% and a specificity of 83.1% for differentiated thyroid carcinoma, against 94.7% and 95.5% for galectin-3 and 91.3% and 69.7% for HBME-1. Co-expression of galectin-3 with CK19 or with HBME-1 was found in 93.2% of carcinomas and in none of the benign nodules.{17728499}
- Specificity depends on the threshold. CK19 stained 16 of 16 classic and 11 of 12 follicular variant papillary carcinomas, but also 7 of 9 follicular adenomas and 4 of 7 follicular carcinomas, and only diffuse, intense staining was recommended as a positive result.{12162676}
- In 30 papillary hyperplasias and 30 papillary carcinomas, CK19 and galectin-3 stained a substantial proportion of the benign cases, while HBME-1 was uncommon in them.{12746563} CK19 supports a diagnosis made on nuclear features and is not used alone. See CD56 for the loss of CD56 in papillary carcinoma.

### Pancreatic neuroendocrine tumours
- Normal islet cells are CK19 negative. In 101 resected pancreatic endocrine tumours, CK19 staining was the only independent predictor of survival on multivariate analysis among those tested. None of the CK19-negative patients died of disease, while 10 of 28 CK19-positive patients died of disease and 3 were alive with disease.{15316313}
- A later series of 145 tumours tested two antibodies. CK19 predicted survival only with clone RCK108 and mainly in insulinomas, not in nonfunctioning tumours, and only the Ki-67 index and metastases were independent predictors.{17394496} CK19 is therefore not part of routine grading, which rests on Ki-67 and mitotic count.

### Sentinel lymph nodes in breast cancer
OSNA measures *KRT19* mRNA in homogenised lymph node tissue rather than staining a section. Cut-offs of 250 and 5,000 copies per microlitre separated non-metastatic nodes, micrometastases and macrometastases. In 325 nodes from 101 patients, OSNA of half a node agreed with three-level histology, including CK19 immunohistochemistry, in 98.2%, with no false positives in 144 negative nodes from node-negative patients.{17699859} The method assumes that the primary tumour expresses CK19, and the homogenised tissue is not available for morphology.

## Negative or weak staining
| Diagnosis | CK19 | Other markers |
|---|---|---|
| **Liver** | | |
| Hepatocellular carcinoma, most | Negative; positive in about 17% to 18%{16879391}{22045674} | HepPar1, arginase-1, glypican-3 |
| Hepatocellular adenoma and focal nodular hyperplasia (hepatocytes) | Negative{16932016} | Ductular reaction positive in focal nodular hyperplasia |
| **Pancreas** | | |
| Normal islets and CK19-negative neuroendocrine tumours | Negative{15316313} | Synaptophysin, chromogranin |
| **Thyroid** | | |
| Follicular adenoma and nodular hyperplasia | Negative or focal; can be positive{12162676}{12746563} | HBME-1, galectin-3 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Benign thyroid lesions express CK19. Reactive and regenerating follicular cells in thyroiditis, papillary hyperplasia and follicular adenoma can stain, sometimes strongly.{12162676}{12746563} Count only diffuse, strong staining in a lesion with the nuclear features of papillary carcinoma.
- Oncocytic (Hürthle) cells in lymphocytic thyroiditis and oncocytic tumours can show CK19, so staining in an oncocytic lesion is weak evidence for papillary carcinoma.
- Fine needle aspiration tracts and areas of repair in the thyroid contain reactive, CK19-positive epithelium.
- Ductular reaction at the edge of a liver tumour, in cirrhotic septa and in focal nodular hyperplasia is CK19 positive. Entrapped bile ductules within or beside a hepatocellular carcinoma must not be read as a cholangiocellular component.
- CK19 positivity in a hepatocellular carcinoma does not make it a cholangiocarcinoma or a combined tumour; confirm hepatocellular markers in the same cells.{22045674}
- Prognostic data in pancreatic neuroendocrine tumours differ by antibody clone, so results from one clone should not be applied to another.{17394496}

## Synonyms
[[x-names]]
`,
  sources: {
    "16932016": article({
      pmid: "16932016",
      title: "Diagnostic utility of immunohistochemistry in hepatocellular carcinoma, its variants and their mimics",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2006,
      doi: "10.1097/00129039-200609000-00003",
    }),
    "15316313": article({
      pmid: "15316313",
      title: "Cytokeratin 19 is a powerful predictor of survival in pancreatic endocrine tumors",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000135525.11566.b4",
    }),
    "16879391": article({
      pmid: "16879391",
      title:
        "The clinicopathological and prognostic relevance of cytokeratin 7 and 19 expression in hepatocellular carcinoma. A possible progenitor cell origin",
      journal: "Histopathology",
      year: 2006,
      doi: "10.1111/j.1365-2559.2006.02468.x",
    }),
    "22045674": article({
      pmid: "22045674",
      title: 'Human hepatocellular carcinomas with "Stemness"-related marker expression: keratin 19 expression and a poor prognosis',
      journal: "Hepatology",
      year: 2011,
      doi: "10.1002/hep.24559",
    }),
    "17728499": article({
      pmid: "17728499",
      title:
        "Diagnostic value of galectin-3, HBME-1, cytokeratin 19, high molecular weight cytokeratin, cyclin D1 and p27(kip1) in the differential diagnosis of thyroid nodules",
      journal: "J Korean Med Sci",
      year: 2007,
      doi: "10.3346/jkms.2007.22.4.621",
    }),
    "12162676": article({
      pmid: "12162676",
      title: "Interpretation of RET immunostaining in follicular lesions of the thyroid",
      journal: "Am J Clin Pathol",
      year: 2002,
      doi: "10.1309/53UC-4U88-RRTN-H33G",
    }),
    "12746563": article({
      pmid: "12746563",
      title:
        "Distinction between papillary thyroid hyperplasia and papillary thyroid carcinoma by immunohistochemical staining for cytokeratin 19, galectin-3, and HBME-1",
      journal: "Endocr Pathol",
      year: 2003,
      doi: "10.1385/ep:14:1:55",
    }),
    "17394496": article({
      pmid: "17394496",
      title: "Prognostic and biological significance of cytokeratin 19 in pancreatic endocrine tumours",
      journal: "Histopathology",
      year: 2007,
      doi: "10.1111/j.1365-2559.2007.02662.x",
    }),
    "17699859": article({
      pmid: "17699859",
      title: "One-step nucleic acid amplification for intraoperative detection of lymph node metastasis in breast cancer patients",
      journal: "Clin Cancer Res",
      year: 2007,
      doi: "10.1158/1078-0432.CCR-06-2512",
    }),
  },
};
