import type { Pilot } from "./types";
import { article } from "./sources";

/** Cyclin D1 (/m/cyclin-d1): a drafted marker review, not yet reviewed. */
export const CYCLIND1: Pilot = {
  slug: "cyclin-d1",
  gene: "CCND1",
  markdown: `## Overview
Cyclin D1 is a nuclear cell cycle regulator encoded by *CCND1* on 11q13.3. It binds CDK4 and CDK6, which phosphorylate RB1 and move the cell from G1 into S phase. Resting and germinal centre lymphocytes express little or no cyclin D1, so strong nuclear staining in a small B-cell lymphoma points to mantle cell lymphoma (MCL) with t(11;14)(q13;q32), *IGH::CCND1*. In solid tumours, overexpression follows *CCND1* amplification or rearrangement, or activation of upstream pathways such as Wnt and MAPK signalling and *BCOR* or *YWHAE* fusions. Only nuclear staining is read.

## Normal tissue
Endothelial cells, histiocytes, smooth muscle cells, fibroblasts and some epithelial cells, such as basal squamous cells, show weak to moderate nuclear staining. Mantle zone, marginal zone and germinal centre B cells and T cells are negative. Normal parathyroid glands were negative in 50 of 51 cases, with scattered positive cells in the remaining gland.{8626826}

> Endothelial cells and histiocytes within a lymphoid infiltrate are the internal positive control. Call a lymphoma cyclin D1 negative only when these cells stain in the same section, and judge weak tumour staining against them.

## Diagnostic use
### Mantle cell lymphoma
- Strong, diffuse nuclear staining in a CD5-positive small B-cell lymphoma supports MCL. With optimised heat retrieval, all 13 MCL specimens in one series showed strong, diffuse staining of most tumour cells, while chronic lymphocytic leukaemia, splenic, nodal and gastric marginal zone lymphomas and benign lymphoid infiltrates were negative.{11144927}
- The WHO 5th edition and the International Consensus Classification (ICC) both recognise classic, blastoid and pleomorphic MCL, leukaemic non-nodal MCL (SOX11 negative and cyclin D1 positive) and in situ mantle cell neoplasia, which is a cyclin D1-positive population confined to the inner mantle zone.
- SOX11 identifies cyclin D1-negative MCL. Nuclear SOX11 was found in 50 of 54 (93%) conventional MCLs and in all 12 cyclin D1-negative MCLs, and was absent in other mature B-cell neoplasms apart from 2 of 8 Burkitt lymphomas.{19880778}
- Of 40 cyclin D1-negative, SOX11-positive MCLs, 55% carried a *CCND2* rearrangement, with an immunoglobulin partner in 18 of 22 and most often a light chain locus (10 *IGK*, 5 *IGL*). Clinical features and genomic complexity matched conventional MCL, and 5-year overall survival was 48%.{23255553} Rare cases rearrange *CCND3*.

### Hairy cell leukaemia
Cyclin D1 was detected in all 14 hairy cell leukaemia specimens in one series, usually weakly and in a subpopulation of tumour cells.{11144927} The expression is not caused by t(11;14). Annexin A1, CD25, CD103 and BRAF V600E (VE1) complete the profile. Hairy cell leukaemia variant (an ICC entity; the WHO 5th edition places these cases in splenic B-cell lymphoma/leukaemia with prominent nucleoli) and splenic marginal zone lymphoma are usually cyclin D1 negative.

### Plasma cell myeloma with t(11;14)
t(11;14) is the most frequent primary translocation in plasma cell myeloma, present in about 15% to 20% of cases. The ICC lists plasma cell myeloma with CCND family translocation as a genetic subtype, while the WHO 5th edition does not subclassify myeloma by genetics. These myelomas often have small, lymphoplasmacytoid cells and express CD20. Hyperdiploid myelomas with extra copies of chromosome 11 can express cyclin D1 without the translocation. In 85 marrow biopsies with matched FISH, a cyclin D1 H-score predicted *IGH::CCND1* with a positive predictive value of 97% and a negative predictive value of 100%; in a validation set of 50 cases the values were 93% and 100%.{40407378} In a phase 1 trial of venetoclax monotherapy in 66 patients with relapsed or refractory myeloma, 12 of the 14 responses occurred in patients with t(11;14), whose response rate was 40%.{29018077}

### Chronic lymphocytic leukaemia/small lymphocytic lymphoma
Weak cyclin D1 in proliferation centres was found in 20% of 57 extramedullary biopsies. The positive cells were SOX11 negative and showed no *CCND1* translocation or gain in 5 of 5 informative cases, and the finding should not be read as focal MCL.{22706868}

### Langerhans cell histiocytosis
All 39 cases of Langerhans cell histiocytosis expressed cyclin D1 in CD1a or langerin-positive cells, strongly in at least half of the lesional cells in 22 (56%). Langerhans cells in dermatopathic lymphadenopathy and normal skin were negative, and only 4 of 18 dermatitis specimens showed weak staining in 5% to 10% of epidermal Langerhans cells.{28622183}

### Breast carcinoma
Among 245 invasive breast carcinomas, strong cyclin D1 expression (SP4 antibody) was found in 67.4% and *CCND1* amplification in 14.5%. Overexpression correlated with amplification and with ER and PR positivity, and both were inversely related to a basal-like immunophenotype. Neither was an independent prognostic factor.{16648863} Cyclin D1 staining has no role in selecting patients for CDK4/6 inhibitors, which depends on hormone receptor and HER2 status.

### Parathyroid adenoma
*CCND1* (also called *PRAD1*) is placed under the control of the *PTH* regulatory region by a chromosome 11 inversion in a subset of adenomas. Diffuse nuclear staining in 30% to 70% of cells was seen in 12 of 65 (18%) adenomas, and 2 of 4 carcinoma specimens stained strongly.{8626826} Cyclin D1 does not separate adenoma, hyperplasia and carcinoma in routine practice.

### Sarcomas
- Ewing sarcoma: strong, diffuse staining in all 20 paediatric soft tissue Ewing sarcomas and in none of 15 rhabdomyosarcomas.{25765111} It is not specific and is read with CD99, NKX2-2 and molecular testing.
- High-grade endometrial stromal sarcoma: the high-grade round cell component of all 12 tumours with *YWHAE::NUTM2* (formerly *FAM22*) fusion showed diffuse (70% or more) moderate to strong nuclear staining. This pattern was absent in 34 endometrial stromal sarcomas with *JAZF1* or equivalent rearrangements and in 21 without a detectable rearrangement, and was seen in only 2 of 8 undifferentiated uterine sarcomas and 1 of 80 leiomyosarcomas. The low-grade spindle cell component stained more weakly.{22982899} High-grade endometrial stromal sarcomas with *ZC3H7B::BCOR* or *BCOR* internal tandem duplication are also positive.
- Sarcomas with *BCOR* genetic alterations (*BCOR::CCNB3* and *BCOR* internal tandem duplication) and clear cell sarcoma of the kidney usually express cyclin D1 together with BCOR, SATB2 and TLE1.
- Desmoid fibromatosis often shows nuclear cyclin D1, a downstream target of beta-catenin. Nuclear beta-catenin is the useful stain.

## Negative or weak staining
| Diagnosis | Cyclin D1 | Other markers |
|---|---|---|
| **Small B-cell neoplasms** | | |
| Cyclin D1-negative MCL | Negative{23255553} | SOX11{19880778}; *CCND2* FISH{23255553} |
| Chronic lymphocytic leukaemia/small lymphocytic lymphoma | Negative; weak in proliferation centres in 20%{22706868} | CD5, CD23, LEF1 |
| Hairy cell leukaemia | Weak, in a subpopulation{11144927} | Annexin A1, CD25, CD103, BRAF V600E |
| Splenic, nodal and extranodal marginal zone lymphoma | Negative{11144927} | CD5 and CD10 negative |
| **Uterine and soft tissue tumours** | | |
| Low-grade endometrial stromal sarcoma | Not diffuse{22982899} | CD10, ER, PR |
| Rhabdomyosarcoma | Negative in 15 of 15{25765111} | Desmin, myogenin, MyoD1 |
| **Histiocytic and dendritic cells** | | |
| Reactive Langerhans cells | Negative, or weak in a few cells{28622183} | CD1a, langerin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Endothelial cells and histiocytes stain in every section. Do not count them as tumour cells, and compare faint tumour staining with them before reporting a lymphoma as positive or negative.
- Weak cyclin D1 in proliferation centres of chronic lymphocytic leukaemia/small lymphocytic lymphoma lacks *CCND1* rearrangement and SOX11, and is not focal MCL.{22706868}
- SOX11 is not restricted to MCL. It was positive in all 6 lymphoblastic lymphomas and in 2 of 8 Burkitt lymphomas tested,{19880778} so a blastoid cyclin D1-negative, SOX11-positive lymphoma needs TdT, CD34 and MYC studies before it is called MCL.
- Plasma cell myeloma with t(11;14) is often CD20 positive with lymphoplasmacytoid cells and can be mistaken for MCL or lymphoplasmacytic lymphoma in a trephine. CD138, light chain restriction in the plasma cells and the absence of CD5 resolve it.
- Weak staining in hairy cell leukaemia is expected and does not indicate MCL.{11144927}
- Rare diffuse large B-cell lymphomas express cyclin D1 without *CCND1* rearrangement. Confirm with SOX11 and *CCND1* FISH before diagnosing pleomorphic MCL.
- Acid decalcification of marrow trephines weakens nuclear staining. Check endothelial cells before calling a marrow infiltrate negative.
- In solid tumours cyclin D1 is a supporting marker only. Ewing sarcoma, *BCOR*-altered sarcomas, desmoid fibromatosis and many carcinomas all stain.{25765111}{22982899}

## Synonyms
[[x-names]]
`,
  sources: {
    "8626826": article({
      pmid: "8626826",
      title: "Cyclin D1/PRAD1 expression in parathyroid adenomas: an immunohistochemical study",
      journal: "J Clin Endocrinol Metab",
      year: 1996,
      doi: "10.1210/jcem.81.5.8626826",
    }),
    "11144927": article({
      pmid: "11144927",
      title: "Immunohistochemical detection of cyclin D1 using optimized conditions is highly specific for mantle cell lymphoma and hairy cell leukemia",
      journal: "Mod Pathol",
      year: 2000,
      doi: "10.1038/modpathol.3880239",
    }),
    "19880778": article({
      pmid: "19880778",
      title: "SOX11 expression is highly specific for mantle cell lymphoma and identifies the cyclin D1-negative subtype",
      journal: "Haematologica",
      year: 2009,
      doi: "10.3324/haematol.2009.010264",
    }),
    "23255553": article({
      pmid: "23255553",
      title: "CCND2 rearrangements are the most frequent genetic events in cyclin D1(-) mantle cell lymphoma",
      journal: "Blood",
      year: 2013,
      doi: "10.1182/blood-2012-08-452284",
    }),
    "40407378": article({
      pmid: "40407378",
      title: "Comparison of Immunohistochemistry With Fluorescence In Situ Hybridization for Assessment of CCND1 Rearrangement in Plasma Cell Myeloma",
      journal: "Am J Surg Pathol",
      year: 2025,
      doi: "10.1097/PAS.0000000000002421",
    }),
    "29018077": article({
      pmid: "29018077",
      title: "Efficacy of venetoclax as targeted therapy for relapsed/refractory t(11;14) multiple myeloma",
      journal: "Blood",
      year: 2017,
      doi: "10.1182/blood-2017-06-788786",
    }),
    "22706868": article({
      pmid: "22706868",
      title:
        "Chronic lymphocytic leukemia/small lymphocytic lymphoma with cyclin D1 positive proliferation centers do not have CCND1 translocations or gains and lack SOX11 expression",
      journal: "Am J Clin Pathol",
      year: 2012,
      doi: "10.1309/AJCPIVKZRMPF93ET",
    }),
    "28622183": article({
      pmid: "28622183",
      title: "Cyclin D1 Is Expressed in Neoplastic Cells of Langerhans Cell Histiocytosis but Not Reactive Langerhans Cell Proliferations",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000897",
    }),
    "16648863": article({
      pmid: "16648863",
      title: "Cyclin D1 protein overexpression and CCND1 amplification in breast carcinomas: an immunohistochemical and chromogenic in situ hybridisation analysis",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800621",
    }),
    "25765111": article({
      pmid: "25765111",
      title:
        "Cyclin D1 is a useful marker for soft tissue Ewing's sarcoma/peripheral Primitive Neuroectodermal Tumor in children and adolescents: A comparative immunohistochemical study with rhabdomyosarcoma",
      journal: "Acta Histochem",
      year: 2015,
      doi: "10.1016/j.acthis.2015.01.005",
    }),
    "22982899": article({
      pmid: "22982899",
      title: "Cyclin D1 as a diagnostic immunomarker for endometrial stromal sarcoma with YWHAE-FAM22 rearrangement",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31825fa931",
    }),
  },
};
