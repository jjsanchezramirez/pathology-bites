import type { Pilot } from "./types";
import { article } from "./sources";

/** CD200 (/m/protein-cd200): a drafted marker review, not yet reviewed. */
export const CD200: Pilot = {
  slug: "protein-cd200",
  gene: "CD200",
  markdown: `## Overview
CD200 (OX-2 membrane glycoprotein) is a type I transmembrane glycoprotein of the immunoglobulin superfamily, encoded by *CD200* on 3q13. It has no signalling motif of its own; it binds CD200R on myeloid cells and some lymphocytes and delivers an inhibitory signal that damps macrophage and T-cell responses. In haematopathology it is used mainly by flow cytometry, as one of the antigens that separate chronic lymphocytic leukaemia/small lymphocytic lymphoma (CLL/SLL) from mantle cell lymphoma (MCL), hairy cell leukaemia (HCL) from its mimics, and abnormal from normal B-cell precursors and plasma cells. On paraffin sections it stains CLL/SLL, Hodgkin and Reed-Sternberg cells and follicular helper T (TFH) cells. Outside the haematolymphoid system it marks most well-differentiated neuroendocrine neoplasms. It is read with CD5, CD23, cyclin D1 and SOX11 for small B-cell lymphomas (see CD5, CD23, cyclin D1 and SOX11) and with CD38 and CD138 for plasma cells.

## Normal tissue
Mature B cells express CD200 at moderate intensity by flow cytometry, and normal B-cell precursors (haematogones) also express it. Most mature T cells are negative, but TFH cells in germinal centres are positive, including those that surround the neoplastic cells of nodular lymphocyte predominant Hodgkin lymphoma (nodular lymphocyte predominant B-cell lymphoma in ICC 2022).{21164290} Normal marrow plasma cells, granulocytes and monocytes are negative or dim. Outside the lymphoid system, neurons, some vascular endothelium and neuroendocrine cells express CD200.

> In a flow cytometry tube, residual normal B cells are the internal positive reference for intensity and most T cells are the negative reference. On sections, germinal centre TFH cells and endothelium serve as the internal positive control.

## Diagnostic use
### CLL/SLL and mantle cell lymphoma by flow cytometry
- Among 93 CD5-positive B-cell leukaemias, all 79 CLLs expressed CD200 on most cells. Of 14 leukaemic MCLs, 11 were negative and 3 showed CD200 on only a small minority of the CD5-positive cells.{19230971}
- In a second series, CD200 was uniformly expressed in CLL and absent in MCL, and expression was kept in CLLs with other immunophenotypic aberrancies.{22180482}
- CLL/SLL has the same name in the WHO 5th edition and ICC 2022. CD200 is added to CD5, CD23, CD79b, FMC7 and surface immunoglobulin intensity; it does not replace cyclin D1 or *CCND1* testing when MCL is in question.

### CD200-positive mantle cell lymphoma
Of 668 MCLs studied by flow cytometry, 25 (about 4%) were CD200 positive. Compared with 154 CD200-negative cases, they were more often leukaemic non-nodal (44% versus 2%), CD23 positive (76% versus 8%) and SOX11 negative (SOX11 positive in 24% versus 74%), and fewer needed treatment (50% versus 92%).{28984300} The WHO 5th edition links CD200 expression in MCL with the leukaemic non-nodal form (ICC 2022 name not checked). A CD5-positive, CD23-positive, CD200-positive leukaemia can therefore still be MCL; cyclin D1 immunohistochemistry or *CCND1* FISH is needed in any case that is not a classic CLL phenotype (see cyclin D1 and SOX11).

### Hairy cell leukaemia and its mimics
- HCL shows bright CD200. In 180 B-cell neoplasms studied by flow cytometry, HCL stained more intensely than hairy cell leukaemia variant, marginal zone lymphoma and lymphoplasmacytic lymphoma, and semiquantitative immunohistochemistry on tissue confirmed the difference.{24045551}
- In blood samples studied for clinical trials, median CD200 fluorescence intensity was 11,652 in 17 HCLs and 1,405 in 7 cases of hairy cell leukaemia variant.{31077558}
- The WHO 5th edition lists bright CD200 among the HCL antigens, with CD11c, CD25, CD103, CD123 and annexin A1. It has dropped hairy cell leukaemia variant and places these cases in splenic B-cell lymphoma/leukaemia with prominent nucleoli; the ICC 2022 keeps the term hairy cell leukaemia variant (not checked). Splenic diffuse red pulp small B-cell lymphoma and splenic marginal zone lymphoma are the other main mimics, and CD200 is read with the full hairy cell panel and BRAF V600E (see CD25, CD103, CD123 and BRAF V600E).

### Plasma cell neoplasms
- More than 70% of plasma cell myelomas expressed CD200 by flow cytometry in one series.{22180482} The *CD200* gene was expressed by myeloma cells in 78% of 112 newly diagnosed patients and was not expressed by the other marrow cells.{16946299}
- Because normal plasma cells are negative or dim, CD200 on a CD38-positive, CD138-positive population is one of the optional aberrant antigens in myeloma panels. It is read with CD19, CD45, CD56, CD117 and CD27 and does not prove clonality without light chain restriction (see CD38, CD138 and CD56).
- The prognostic direction is not consistent. After high-dose therapy and stem cell transplantation, patients whose myeloma cells lacked *CD200* had longer event-free survival (24 against 14 months), independent of ISS stage and beta2-microglobulin.{16946299} The flow cytometry series instead found that loss of CD200 might be associated with more aggressive disease.{22180482}
- Plasma cell myeloma is the WHO 5th edition term and multiple myeloma the ICC 2022 term.

### B-lymphoblastic leukaemia/lymphoma
CD200 was expressed in nearly all B-lymphoblastic leukaemias, and in 55% it was abnormally bright or dim compared with normal B-cell precursors.{22180482} Gene expression profiling of 270 childhood B-ALLs against normal CD19-positive, CD10-positive progenitors, followed by flow cytometry of 200 B-ALLs and 61 non-leukaemic marrows including haematogones, identified CD200 as one of 22 differentially expressed antigens. In six-marker combinations these antigens detected 1 leukaemic cell among 100,000 marrow cells, and the results correlated well with molecular residual disease testing.{21487112} CD200 is therefore used with CD10, CD20, CD34, CD38 and CD45 to separate residual blasts from haematogones. The name B-lymphoblastic leukaemia/lymphoma is used in both classifications.

### Paraffin immunohistochemistry
- On paraffin sections, CD200 stained all 23 CLLs in lymph node and marrow trephine and none of 44 MCLs.{19230971} It is useful when flow cytometry is not available, together with CD5, CD23, LEF1, cyclin D1 and SOX11.
- In a survey of B-cell neoplasms by immunohistochemistry, CD200 was positive in CLL/SLL, HCL and several other B-cell lymphoproliferative disorders, in B-lymphoblastic leukaemia/lymphoma, and in the neoplastic cells of classic Hodgkin lymphoma.{20959655} Positivity in a paraffin section therefore indicates a B-cell or Hodgkin lineage process to be typed with other markers, not CLL specifically.
- Primary mediastinal large B-cell lymphoma is usually CD200 positive and is read with CD23, MAL and CD30 (see CD23 and CD30).

### Follicular helper T cells and angioimmunoblastic T-cell lymphoma
CD200 is expressed by TFH cells in reactive lymphoid tissue, as shown by single and double staining. The neoplastic cells of angioimmunoblastic T-cell lymphoma (nodal T-follicular helper cell lymphoma, angioimmunoblastic type, in the WHO 5th edition; follicular helper T-cell lymphoma, angioimmunoblastic type, in ICC 2022) stained with a pattern like that of PD-1 and CXCL13, while only a minority of other T-cell neoplasms were positive. CD200-positive peripheral T-cell lymphomas, NOS may include cases of TFH origin.{21164290} CD200 is used as one antigen in a TFH panel with PD-1, ICOS, CXCL13, BCL6 and CD10 (see PD-1, BCL6 and CD10).

### Neuroendocrine and other solid tumours
In 391 neuroendocrine neoplasms, CD200 was positive in 87%: 83% of pulmonary small cell carcinomas, 68% of pulmonary carcinoids, 86% of Merkel cell carcinomas, 95% of gastrointestinal neuroendocrine tumours and 93% of pancreatic neuroendocrine tumours. Twenty percent of 157 non-neuroendocrine carcinomas were also positive, and in gastrointestinal and pancreatic tumours loss of CD200 went with higher grade.{28821198} It is a supporting marker beside synaptophysin, chromogranin and INSM1 (see those pages). Some melanomas and other carcinomas also express CD200.

## Negative or weak staining
| Diagnosis | CD200 | Other markers |
|---|---|---|
| **Small B-cell neoplasms** | | |
| Mantle cell lymphoma, conventional | Negative{19230971}{22180482} | Cyclin D1, SOX11, CD5 |
| Leukaemic non-nodal mantle cell lymphoma | Positive in a subset{28984300} | Cyclin D1, *CCND1* FISH; SOX11 often negative |
| Hairy cell leukaemia variant (splenic B-cell lymphoma/leukaemia with prominent nucleoli) | Dim compared with HCL{24045551}{31077558} | CD25, CD123 and annexin A1 usually negative; BRAF V600E wild type{31077558} |
| Marginal zone and lymphoplasmacytic lymphoma | Weaker than HCL{24045551} | CD5 and CD10 negative; *MYD88* for lymphoplasmacytic lymphoma |
| **Plasma cell neoplasms** | | |
| Plasma cell myeloma | Negative in under 30%{22180482} | CD19, CD45, CD56, CD117, light chains |
| **T-cell lymphomas** | | |
| Peripheral T-cell lymphoma, NOS (non-TFH) | Positive in a minority{21164290} | PD-1, ICOS, CXCL13 for TFH phenotype |
| **Solid tumours** | | |
| Higher-grade gastrointestinal and pancreatic neuroendocrine neoplasms | More often negative{28821198} | Synaptophysin, INSM1, Ki-67 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD200 positivity does not exclude MCL. CD200-positive MCL is often CD23 positive, SOX11 negative and leukaemic non-nodal, a phenotype that mimics CLL; test cyclin D1 or *CCND1* when the CLL score is not typical.{28984300}
- CD200 is expressed by many B-cell neoplasms other than CLL, including HCL, B-lymphoblastic leukaemia and classic Hodgkin lymphoma. A positive stain is read as part of a panel, not as a CLL marker on its own.{20959655}
- Intensity carries the information in HCL. Compare the tumour with the residual normal B cells in the same tube; dim or moderate staining does not support HCL.{24045551}{31077558}
- In B-lymphoblastic leukaemia, both blasts and haematogones express CD200. Residual disease is called on deviation from the normal maturation pattern in several antigens, not on CD200 positivity.{21487112}{22180482}
- In angioimmunoblastic T-cell lymphoma, CD200 also stains the normal TFH cells of reactive follicles and of nodular lymphocyte predominant Hodgkin lymphoma. Interpret it with architecture, T-cell aberrancy and clonality.{21164290}
- In neuroendocrine work-up, one in five non-neuroendocrine carcinomas was positive. CD200 does not establish neuroendocrine differentiation without synaptophysin or chromogranin.{28821198}
- The two prognostic studies in myeloma reached opposite conclusions, and CD200 is not used to guide treatment.{16946299}{22180482}

## Synonyms
[[x-names]]
`,
  sources: {
    "21164290": article({
      pmid: "21164290",
      title: "CD200 (OX-2 membrane glycoprotein) is expressed by follicular T helper cells and in angioimmunoblastic T-cell lymphoma",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e31820065c9",
    }),
    "19230971": article({
      pmid: "19230971",
      title: "CD200 expression may help in differential diagnosis between mantle cell lymphoma and B-cell chronic lymphocytic leukemia",
      journal: "Leuk Res",
      year: 2009,
      doi: "10.1016/j.leukres.2009.01.017",
    }),
    "22180482": article({
      pmid: "22180482",
      title: "Diagnostic usefulness and prognostic impact of CD200 expression in lymphoid malignancies and plasma cell myeloma",
      journal: "Am J Clin Pathol",
      year: 2012,
      doi: "10.1309/AJCP59UORCYZEVQO",
    }),
    "28984300": article({
      pmid: "28984300",
      title:
        "CD200 expression in mantle cell lymphoma identifies a unique subgroup of patients with frequent IGHV mutations, absence of SOX11 expression, and an indolent clinical course",
      journal: "Mod Pathol",
      year: 2018,
      doi: "10.1038/modpathol.2017.135",
    }),
    "24045551": article({
      pmid: "24045551",
      title:
        "CD200 flow cytometric assessment and semiquantitative immunohistochemical staining distinguishes hairy cell leukemia from hairy cell leukemia-variant and other B-cell lymphoproliferative disorders",
      journal: "Am J Clin Pathol",
      year: 2013,
      doi: "10.1309/AJCPEBK31VQQNDDR",
    }),
    "31077558": article({
      pmid: "31077558",
      title: "Differential Expression of CD43, CD81, and CD200 in Classic Versus Variant Hairy Cell Leukemia",
      journal: "Cytometry B Clin Cytom",
      year: 2019,
      doi: "10.1002/cyto.b.21785",
    }),
    "16946299": article({
      pmid: "16946299",
      title: "CD200 is a new prognostic factor in multiple myeloma",
      journal: "Blood",
      year: 2006,
      doi: "10.1182/blood-2006-06-029355",
    }),
    "21487112": article({
      pmid: "21487112",
      title: "New markers for minimal residual disease detection in acute lymphoblastic leukemia",
      journal: "Blood",
      year: 2011,
      doi: "10.1182/blood-2010-12-324004",
    }),
    "20959655": article({
      pmid: "20959655",
      title: "CD200 (OX-2 membrane glycoprotein) expression in b cell-derived neoplasms",
      journal: "Am J Clin Pathol",
      year: 2010,
      doi: "10.1309/AJCP38XRRUGSQOVC",
    }),
    "28821198": article({
      pmid: "28821198",
      title: "CD200 Expression in Neuroendocrine Neoplasms",
      journal: "Am J Clin Pathol",
      year: 2017,
      doi: "10.1093/ajcp/aqx071",
    }),
  },
};
