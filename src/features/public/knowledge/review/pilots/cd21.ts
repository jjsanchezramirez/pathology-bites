import type { Pilot } from "./types";
import { article } from "./sources";

/** CD21 (/m/cd21): a drafted marker review, not yet reviewed. */
export const CD21: Pilot = {
  slug: "cd21",
  gene: "CR2",
  markdown: `## Overview
CD21 is complement receptor type 2 (CR2), a transmembrane glycoprotein encoded by *CR2* on 1q32. It binds the C3d fragment of complement and, with CD19 and CD81, forms a co-receptor complex that lowers the threshold for B-cell activation. It is also the receptor by which Epstein-Barr virus (EBV) attaches to B cells: antibodies to CR2 blocked binding of the virus to a B-lymphoblastoid line, and CR2 transferred onto carrier particles gave them the ability to bind EBV.{6087328} In diagnostic work CD21 is used mainly as a stain for follicular dendritic cells (FDCs). It shows whether FDC meshworks are present and what shape they have, and it marks the tumour cells of follicular dendritic cell sarcoma. The use of CD23 on lymphoma cells and its role in meshwork staining are covered on the CD23 page.

## Normal tissue
FDCs of primary and secondary follicles show strong membranous staining of a fine, interlacing network that is densest in the light zone of the germinal centre. Mature B cells of the mantle zone and marginal zone show weaker membranous staining, which is more distinct in the splenic marginal zone. Germinal centre B cells, plasma cells, T cells and histiocytes are negative or very weak. FDC meshworks are also present in acquired lymphoid follicles outside lymph nodes, for example in chronic gastritis, lymphocytic thyroiditis and salivary gland lesions.

> Residual primary or secondary follicles in the section are the internal positive control for the FDC pattern. Weak staining of mantle zone B cells shows that the run detects lower levels of antigen, but its absence does not mean failure, since B-cell staining varies with the clone and retrieval.

## Diagnostic use
### Follicular dendritic cell meshworks
After heat-induced epitope retrieval, CD21, CD23 and CD35 all detect FDCs in routinely processed paraffin sections.{11396628} The stain is read for the architecture of the meshwork, not for the lymphocytes inside it.
- Angioimmunoblastic T-cell lymphoma (nodal T follicular helper cell lymphoma, angioimmunoblastic type, in WHO 5th edition; follicular helper T-cell lymphoma, angioimmunoblastic type, in ICC 2022) shows irregular FDC meshworks outside follicles, often wrapped around high endothelial venules. All 8 cases in one series had extrafollicular meshworks positive for CD21, CD23 and CD35,{16084948} and all 9 cases in another showed large dendritic cell clusters.{11396628} WHO 5th edition lists extrafollicular FDC expansion as an essential criterion for typical and tumour cell rich cases, and the follicular type of nodal T follicular helper cell lymphoma lacks it.
- Marginal zone lymphoma colonises reactive follicles. The neoplastic cells replace germinal centre B cells and the meshwork becomes fragmented and irregular. CD21 showed disrupted meshworks in 35 of 49 nodal marginal zone lymphomas (71%).{19864232} Low-grade MALT lymphomas contained expanded meshworks.{11396628}
- Mantle cell lymphoma with a nodular pattern contains loose, expanded meshworks.{11396628} The meshworks lie between tumour cells and do not mean that the tumour cells are CD21 positive.
- Follicular lymphoma keeps a meshwork within neoplastic follicles. Six low-grade follicular lymphomas had expanded meshworks, while 5 cases with high-grade transformation had sparse or absent meshworks.{11396628} WHO 5th edition defines a diffuse area in follicular lymphoma as one without demonstrable FDCs, although remnants may persist in small residual follicles.
- Nodular lymphocyte-predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) forms large nodules held together by expanded meshworks. In one series CD21 and CD35 showed these meshworks better than CD23.{11396628} Loss of meshworks accompanies the diffuse, T-cell rich patterns. T-cell/histiocyte-rich large B-cell lymphoma had sparse or no meshworks.{11396628}
- Progressive transformation of germinal centres also forms large nodules with CD21-positive meshworks. In a comparison of 15 cases with 16 cases of nodular lymphocyte-predominant Hodgkin lymphoma, CD21 staining did not differ.{9888701}

### Follicular dendritic cell sarcoma
Follicular dendritic cell sarcoma is a tumour of spindle to ovoid cells in fascicles, whorls or storiform sheets, with small lymphocytes scattered among the tumour cells. The WHO 5th edition haematolymphoid volume requires two or more FDC markers, with lymphoid markers negative and S100 generally negative; the head and neck and thoracic volumes accept one. Loss of individual antigens is frequent, so a panel of CD21, CD23, CD35, clusterin, CXCL13 and podoplanin (D2-40) is used.{34837090} About 79% of tumours arise at extranodal sites and 7% to 10% are associated with hyaline vascular Castleman disease. Local recurrence occurs in 28% and metastasis in 27%.{34837090}
- CD35 gave the most consistent staining of the 4 FDC sarcomas in one series.{11396628}
- Clusterin was diffusely and strongly positive in all 12 FDC tumours in one study, including 2 that were negative for CD21, CD23 and CD35. Interdigitating dendritic cell tumours were negative or only focally weak.{15252304}
- CXCL13 was strongly and diffusely expressed in all 10 FDC sarcomas tested and in none of the epithelial and mesenchymal tumours used as mimics.{18792075}
- EGFR, fascin and PD-L1 are often positive, and S100, CD68, EMA and keratin may stain a minority. CD1a, langerin, CD3 and CD20 are negative.

### EBV-positive inflammatory follicular dendritic cell sarcoma
This tumour occurs almost only in the liver and spleen, with rare cases in the colon and other sites. Scattered spindle cells lie in a dense lymphoplasmacytic infiltrate, and the FDC markers are often focal. In a pooled review of 38 cases, the tumour cells expressed CD21 in 75%, CD35 in 92%, CD23 in 62%, clusterin in 75% and CNA.42 in all tested; EBER in situ hybridisation was positive in 92% and LMP1 in 90%.{24966952} WHO 5th edition treats EBV as a consistent feature of the entity, and EBER is the most reliable way to find the tumour cells among the inflammatory cells. Rare cases lack FDC markers and express SMA instead.

### Castleman disease
In the hyaline vascular subtype of unicentric Castleman disease, regressed germinal centres are rich in FDCs, and CD21 outlines small, sometimes twinned, follicles surrounded by concentric mantle zone cells. The FDCs can look enlarged and atypical. Dysplastic FDCs from 13 cases of Castleman disease strongly expressed CXCL13, as did FDC sarcomas.{18792075} Since 7% to 10% of FDC sarcomas are associated with hyaline vascular Castleman disease, a sheet-like or atypical proliferation of FDCs in such a node is assessed for early sarcoma.{34837090} For KSHV/HHV8-associated multicentric Castleman disease, see HHV8.

## Negative or weak staining
| Diagnosis | CD21 | Other markers |
|---|---|---|
| **Dendritic cell and histiocytic tumours** | | |
| FDC sarcoma with antigen loss | Negative in some{15252304} | Clusterin{15252304}, CXCL13{18792075}, CD35 |
| EBV-positive inflammatory FDC sarcoma | Negative or focal in 25%{24966952} | EBER, CD35, CNA.42{24966952} |
| Interdigitating dendritic cell sarcoma | Negative | S100; clusterin negative or weak{15252304} |
| Langerhans cell histiocytosis | Negative | CD1a, langerin, S100 |
| **Lymphomas (meshwork pattern)** | | |
| T-cell/histiocyte-rich large B-cell lymphoma | Meshworks sparse or absent{11396628} | CD20 (scattered large cells), PD-1 |
| Follicular lymphoma with high-grade transformation | Meshworks sparse or absent{11396628} | CD10, BCL6, Ki-67 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Meshwork staining can be read as staining of tumour cells. FDC processes wrap around the lymphocytes of follicular, mantle cell and marginal zone lymphomas; judge the tumour cells away from the meshwork. Neoplastic cells can themselves be CD21 positive, as in 12 of 42 splenic marginal zone lymphomas in one series.{17325486}
- Staining of B cells is weaker than staining of FDCs and varies with the antibody clone and retrieval conditions. CD21 is not used to assign B-cell lineage.
- FDC markers differ in sensitivity. CD21 and CD35 showed nodular meshworks better than CD23, and CD35 stained FDC sarcoma most consistently.{11396628} Use more than one FDC marker when the meshwork or the diagnosis depends on it.
- A negative CD21 does not exclude follicular dendritic cell sarcoma. Two of 12 tumours in one study lacked CD21, CD23 and CD35 but were clusterin positive.{15252304}
- CD21 meshworks do not separate progressive transformation of germinal centres from nodular lymphocyte-predominant Hodgkin lymphoma.{9888701} The distribution of B cells, the large cells and the T-cell rosettes decide the diagnosis.
- CD21 is the EBV receptor, but its expression says nothing about EBV infection. Use EBER in situ hybridisation (see EBV).

## Synonyms
[[x-names]]
`,
  sources: {
    "6087328": article({
      pmid: "6087328",
      title: "Epstein-Barr virus receptor of human B lymphocytes is the C3d receptor CR2",
      journal: "Proc Natl Acad Sci U S A",
      year: 1984,
      doi: "10.1073/pnas.81.14.4510",
    }),
    "11396628": article({
      pmid: "11396628",
      title:
        "Follicular dendritic cells in reactive and neoplastic lymphoid tissues: a reevaluation of staining patterns of CD21, CD23, and CD35 antibodies in paraffin sections after wet heat-induced epitope retrieval",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2001,
      doi: "10.1097/00129039-200106000-00003",
    }),
    "16084948": article({
      pmid: "16084948",
      title: "CD10 and BCL6 expression in the diagnosis of angioimmunoblastic T-cell lymphoma: utility of detecting CD10+ T cells by flow cytometry",
      journal: "Hum Pathol",
      year: 2005,
      doi: "10.1016/j.humpath.2005.05.008",
    }),
    "19864232": article({
      pmid: "19864232",
      title: "Immunoarchitectural patterns in nodal marginal zone B-cell lymphoma: a study of 51 cases",
      journal: "Am J Clin Pathol",
      year: 2009,
      doi: "10.1309/AJCPZQ1GXBBNG8OG",
    }),
    "9888701": article({
      pmid: "9888701",
      title: "Progressive transformation of germinal centers and nodular lymphocyte predominance Hodgkin's disease: a comparative immunohistochemical study",
      journal: "Am J Surg Pathol",
      year: 1999,
      doi: "10.1097/00000478-199901000-00003",
    }),
    "34837090": article({
      pmid: "34837090",
      title: "Follicular dendritic cell sarcoma",
      journal: "Pathologica",
      year: 2021,
      doi: "10.32074/1591-951X-331",
    }),
    "15252304": article({
      pmid: "15252304",
      title:
        "Clusterin expression distinguishes follicular dendritic cell tumors from other dendritic cell neoplasms: report of a novel follicular dendritic cell marker and clinicopathologic data on 12 additional follicular dendritic cell tumors and 6 additional interdigitating dendritic cell tumors",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000112536.76973.7f",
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
    "17325486": article({
      pmid: "17325486",
      title: "Splenic marginal-zone lymphoma: one or more entities? A histologic, immunohistochemical, and molecular study of 42 cases",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/01.pas.0000213419.08009.b0",
    }),
  },
};
