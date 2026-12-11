import type { Pilot } from "./types";
import { article } from "./sources";

/** CD35 (/m/cd35): a drafted marker review, not yet reviewed. */
export const CD35: Pilot = {
  slug: "cd35",
  gene: "CR1",
  markdown: `## Overview
CD35 is complement receptor type 1 (CR1), a large single-chain transmembrane glycoprotein encoded by *CR1* in the regulators of complement activation cluster on 1q32. It binds the C3b and C4b fragments of complement, helps clear immune complexes and acts as a cofactor for the inactivation of C3b. The receptor was identified as a 205 kDa glycoprotein shared by erythrocytes, neutrophils, B lymphocytes and monocytes; antibodies to it blocked C3b rosette formation by all four cell types.{6967510} In tissue sections CD35 is used as a follicular dendritic cell (FDC) marker, read together with CD21 and CD23. It shows the shape of FDC meshworks and stains the tumour cells of follicular dendritic cell sarcoma. Meshwork patterns are described in more detail on the CD21 page, and the use of CD23 on lymphoma cells on the CD23 page.

## Normal tissue
FDCs of primary and secondary follicles show strong membranous staining of an interlacing network, densest in the light zone of the germinal centre. Mantle zone and marginal zone B cells stain weakly. Erythrocytes, neutrophils and monocytes carry the receptor: one study counted about 950 binding sites per erythrocyte against about 57,000 per neutrophil and 48,000 per monocyte.{6967510} Red cells and granulocytes therefore stain weakly to moderately in many sections. Glomerular podocytes also express CR1. T cells, plasma cells and most epithelia are negative.

> A residual reactive follicle is the internal positive control for the FDC pattern. Stained neutrophils in vessels show that the run worked, but do not replace a follicle as a control for meshwork staining.

## Diagnostic use
### Follicular dendritic cell meshworks
With heat-induced epitope retrieval, CD35, CD21 and CD23 all mark FDCs reliably in routine paraffin sections.{11396628} The stain is read for the size, shape and position of the meshwork, not for the lymphocytes inside it.
- Follicular lymphoma: low-grade tumours retained expanded meshworks inside the neoplastic follicles, while 5 cases with high-grade transformation had sparse or absent meshworks.{11396628} WHO 5th edition defines a diffuse area in follicular lymphoma as one without FDCs.
- Marginal zone lymphoma: tumour cells colonise reactive follicles and replace the germinal centre, leaving a fragmented, irregular meshwork. In 49 nodal marginal zone lymphomas stained with CD21, the meshwork was disrupted in 35 (71%).{19864232} Expanded meshworks were also seen in low-grade MALT lymphoma.{11396628}
- Angioimmunoblastic T-cell lymphoma (nodal T follicular helper cell lymphoma, angioimmunoblastic type, in WHO 5th edition; follicular helper T-cell lymphoma, angioimmunoblastic type, in ICC 2022): all 8 cases in one series had extrafollicular meshworks positive for CD21, CD23 and CD35,{16084948} and all 9 cases in another had large dendritic cell clusters with each antibody.{11396628} The meshworks lie outside follicles and often surround high endothelial venules. WHO 5th edition makes extrafollicular FDC expansion an essential criterion for the typical and tumour cell rich forms. In the follicular type of nodal T follicular helper cell lymphoma, the meshworks are confined to the nodules.
- Nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022): the nodules are held together by expanded meshworks that surround the LP cells and their T-cell rosettes. In one study these meshworks were shown mainly by CD21 and CD35, and less well by CD23.{11396628} Meshworks thin out or disappear in the diffuse, T-cell rich patterns, and T-cell/histiocyte-rich large B-cell lymphoma had sparse or no meshworks.{11396628}
- Classic Hodgkin lymphoma: residual meshworks were present in grade 1 nodular sclerosis and follicular Hodgkin lymphoma, and sparse or absent in grade 2 nodular sclerosis.{11396628} The Hodgkin and Reed-Sternberg cells themselves were almost always CD35 negative in 85 cases.{23454725}

### Follicular dendritic cell sarcoma
Follicular dendritic cell sarcoma is a spindle to ovoid cell tumour growing in fascicles, whorls or storiform sheets, with small lymphocytes among the tumour cells. In the haematolymphoid volume of WHO 5th edition, the essential criteria include staining for two or more FDC markers, absence of lymphoid lineage markers and generally negative S100. Antigens are lost unevenly, so a panel is used: CD21, CD23, CD35, clusterin, CXCL13 and podoplanin (D2-40).
- In the International Lymphoma Study Group series, all 13 FDC tumours were positive for CD21 or CD35, while all 18 histiocytic sarcomas, 26 Langerhans cell tumours and 4 interdigitating dendritic cell tumours were negative for both. The FDC tumours were CD68 positive in 54%, EMA positive in 40% and S100 positive in 16%.{12121233}
- CD35 gave the most consistent staining of 4 FDC sarcomas in a comparison with CD21 and CD23.{11396628}
- Clusterin was diffusely and strongly positive in all 12 FDC tumours in one study, including 2 that lacked CD21, CD23 and CD35.{15252304}
- Podoplanin was strongly positive in all 11 FDC tumours, but also in all 9 nodal Kaposi sarcomas.{17951199}
- CXCL13 was strongly and diffusely expressed in all 10 FDC sarcomas and in none of the epithelial and mesenchymal mimics tested.{18792075}

### EBV-positive inflammatory follicular dendritic cell sarcoma
This tumour arises mostly in the liver and spleen, with rare polypoid lesions in the gut. Scattered spindle cells lie in a dense lymphoplasmacytic infiltrate and are easily overlooked. In a pooled analysis of 38 cases, the tumour cells expressed CD35 in 92%, CD21 in 75%, CD23 in 62% and clusterin in 75%; EBER was positive in 92%.{24966952} CD35 was therefore the most often positive of the three classic FDC markers in this setting. WHO 5th edition notes that FDC marker staining can be very focal and that rare cases lack FDC markers and express SMA instead; EBER in situ hybridisation finds the tumour cells most reliably (see EBV).

### Histiocytic and other dendritic cell tumours
WHO 5th edition requires histiocytic sarcoma to be negative for CD21 and CD35, together with CD1a and langerin. Interdigitating dendritic cell sarcoma is S100 positive and negative for FDC markers (see S100), and Langerhans cell neoplasms are positive for CD1a and langerin (see langerin). A spindle cell tumour that expresses CD35 in a lymph node is therefore read as FDC sarcoma until proven otherwise, provided lymphoid markers are negative.

## Negative or weak staining
| Diagnosis | CD35 | Other markers |
|---|---|---|
| **Dendritic cell and histiocytic tumours** | | |
| FDC sarcoma with antigen loss | Negative in some{15252304} | Clusterin{15252304}, CXCL13{18792075}, podoplanin{17951199} |
| Histiocytic sarcoma | Negative{12121233} | CD163, CD68, lysozyme |
| Interdigitating dendritic cell sarcoma | Negative{12121233} | S100, fascin |
| Langerhans cell histiocytosis and sarcoma | Negative{12121233} | CD1a, langerin, S100 |
| **Lymphomas** | | |
| Classic Hodgkin lymphoma (tumour cells) | Almost always negative{23454725} | CD30, CD15, fascin |
| T-cell/histiocyte-rich large B-cell lymphoma | Meshworks sparse or absent{11396628} | CD20 (scattered large cells), PD-1 |
| Follicular lymphoma with high-grade transformation | Meshworks sparse or absent{11396628} | CD10, BCL6, Ki-67 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD35 is not restricted to FDCs. Erythrocytes, neutrophils, monocytes and B cells carry the receptor,{6967510} so red cells, granulocytes and small B cells stain in many sections. Judge FDCs by their dendritic, meshwork pattern and tumour cells by their own cytology.
- Meshwork staining can be mistaken for staining of lymphoma cells. FDC processes wrap tightly around the cells of follicular, mantle cell and marginal zone lymphomas; assess the lymphoma cells away from the meshwork.
- FDC markers differ in sensitivity. CD35 stained FDC sarcoma most consistently in one series,{11396628} and was positive more often than CD21 in EBV-positive inflammatory FDC sarcoma (92% against 75%).{24966952} CD21 and CD35 both showed the meshworks of nodular lymphocyte predominant Hodgkin lymphoma better than CD23.{11396628} Use at least two FDC markers when a diagnosis depends on them.
- A negative CD35 does not exclude FDC sarcoma. Two of 12 tumours in one study were negative for CD21, CD23 and CD35 and positive for clusterin.{15252304}
- Podoplanin is a sensitive FDC marker but also stains lymphatic endothelium, Kaposi sarcoma and some other spindle cell tumours (see D2-40).{17951199} A podoplanin-positive, CD35-negative spindle cell tumour needs further markers before FDC sarcoma is diagnosed.
- Hodgkin and Reed-Sternberg cells express several dendritic cell markers, including fascin, but are almost always negative for CD21 and CD35.{23454725} Do not use fascin alone to suggest a dendritic cell tumour (see fascin).

## Synonyms
[[x-names]]
`,
  sources: {
    "6967510": article({
      pmid: "6967510",
      title:
        "Identification of the membrane glycoprotein that is the C3b receptor of the human erythrocyte, polymorphonuclear leukocyte, B lymphocyte, and monocyte",
      journal: "J Exp Med",
      year: 1980,
      doi: "10.1084/jem.152.1.20",
    }),
    "11396628": article({
      pmid: "11396628",
      title:
        "Follicular dendritic cells in reactive and neoplastic lymphoid tissues: a reevaluation of staining patterns of CD21, CD23, and CD35 antibodies in paraffin sections after wet heat-induced epitope retrieval",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2001,
      doi: "10.1097/00129039-200106000-00003",
    }),
    "19864232": article({
      pmid: "19864232",
      title: "Immunoarchitectural patterns in nodal marginal zone B-cell lymphoma: a study of 51 cases",
      journal: "Am J Clin Pathol",
      year: 2009,
      doi: "10.1309/AJCPZQ1GXBBNG8OG",
    }),
    "16084948": article({
      pmid: "16084948",
      title: "CD10 and BCL6 expression in the diagnosis of angioimmunoblastic T-cell lymphoma: utility of detecting CD10+ T cells by flow cytometry",
      journal: "Hum Pathol",
      year: 2005,
      doi: "10.1016/j.humpath.2005.05.008",
    }),
    "23454725": article({
      pmid: "23454725",
      title: "Frequent expression of follicular dendritic cell markers in Hodgkin lymphoma and anaplastic large cell lymphoma",
      journal: "J Clin Pathol",
      year: 2013,
      doi: "10.1136/jclinpath-2012-201425",
    }),
    "12121233": article({
      pmid: "12121233",
      title:
        "Tumours of histiocytes and accessory dendritic cells: an immunohistochemical approach to classification from the International Lymphoma Study Group based on 61 cases",
      journal: "Histopathology",
      year: 2002,
      doi: "10.1046/j.1365-2559.2002.01418.x",
    }),
    "15252304": article({
      pmid: "15252304",
      title:
        "Clusterin expression distinguishes follicular dendritic cell tumors from other dendritic cell neoplasms: report of a novel follicular dendritic cell marker and clinicopathologic data on 12 additional follicular dendritic cell tumors and 6 additional interdigitating dendritic cell tumors",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000112536.76973.7f",
    }),
    "17951199": article({
      pmid: "17951199",
      title: "Podoplanin (D2-40) is a novel marker for follicular dendritic cell tumors",
      journal: "Am J Clin Pathol",
      year: 2007,
      doi: "10.1309/7P8U659JBJCV6EEU",
    }),
    "18792075": article({
      pmid: "18792075",
      title: "Identification of CXCL13 as a new marker for follicular dendritic cell sarcoma",
      journal: "J Pathol",
      year: 2008,
      doi: "10.1002/path.2420",
    }),
    "24966952": article({
      pmid: "24966952",
      title: "Clinicopathologic characteristics of inflammatory pseudotumor-like follicular dendritic cell sarcoma",
      journal: "Int J Clin Exp Pathol",
      year: 2014,
      doi: null,
    }),
  },
};
