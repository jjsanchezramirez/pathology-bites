import type { Pilot } from "./types";
import { article } from "./sources";

/** BOB1 (/m/bob1): a drafted marker review, not yet reviewed. */
export const BOB1: Pilot = {
  slug: "bob1",
  gene: "POU2AF1",
  markdown: `## Overview
BOB1 (B-cell Oct-binding protein 1, also called OBF1 or OCA-B) is a transcriptional coactivator encoded by *POU2AF1* on 11q23. It does not bind DNA by itself. It joins OCT1 or OCT2 on octamer motifs and increases transcription of immunoglobulin genes and other B-cell genes. Its expression in B cells is induced by B-cell receptor, CD40 ligand and interleukin 4 signals, and mice lacking it in B cells formed no germinal centres, although primary follicles, the marginal zone and plasma cells developed.{9724642} Diagnostic use parallels OCT2: BOB1 helps to separate classic Hodgkin lymphoma from nodular lymphocyte predominant Hodgkin lymphoma and large B-cell lymphomas, and to show B-cell lineage when CD20 and PAX5 are lost. Unlike most B-cell markers it is retained in plasma cell neoplasms. See OCT2 for the partner transcription factor.

## Normal tissue
Nuclear staining of B cells, strongest in germinal centre B cells, where the protein is highly expressed.{9724642} In reactive tissue all immunoglobulin-expressing B cells contained BOB1 and OCT2, and germinal centre centroblasts and monocytoid B cells expressed both although they lacked immunoglobulin.{14694522} Reactive plasma cells usually stain. T cells in tissue sections are negative or weak. BOB1 is not restricted to B cells, however: stimulation of Jurkat T cells and murine thymocytes induced its expression and transactivating function.{9211847} Histiocytes and non-lymphoid cells are negative.

> Germinal centre and mantle zone B cells are the internal positive control. Compare the intensity in large atypical cells with the small B cells on the same slide.

## Diagnostic use
### Classic Hodgkin lymphoma
- In 32 cases of classic Hodgkin lymphoma, HRS cells lacked BOB1, OCT2 or both, together with immunoglobulin, whereas LP cells in 35 cases of nodular lymphocyte predominant Hodgkin lymphoma kept both factors and expressed immunoglobulin.{11154228} Loss may affect only one of the two factors, so both are stained.
- Combined absence of PU.1 with absence of OCT2, BOB1 or both was found only in HRS cells and not in any normal B-cell subset or B-cell non-Hodgkin lymphoma studied.{14694522}
- In a tissue microarray of 109 lymphomas, PAX5, OCT1, OCT2, BOB1 and PU.1 were expressed in every NLPHL, while classic Hodgkin lymphoma expressed PAX5, OCT1, OCT2 and BOB1 variably and lacked PU.1 in every case.{16648862}
- Sensitivity and specificity figures for combined OCT2 and BOB1 loss are given under OCT2. Decreased BOB1 is part of the desirable phenotype of HRS cells in the WHO 5th edition; the name classic Hodgkin lymphoma is shared with ICC 2022. The other markers are covered under CD30 and CD15.

### Nodular lymphocyte predominant Hodgkin lymphoma and large B-cell lymphomas
LP cells of nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) express BOB1 with the other B-cell transcription factors.{11154228}{16648862} BOB1 is also retained in T-cell/histiocyte-rich large B-cell lymphoma, primary mediastinal large B-cell lymphoma and most diffuse large B-cell lymphomas, and is one of the B-cell markers that may support mediastinal grey zone lymphoma (WHO 5th edition; mediastinal gray zone lymphoma in ICC 2022). See OCT2 for these differentials.

### Anaplastic large cell lymphoma and Hodgkin-like tumours
BOB1, PAX5 and PU.1 were not detected in any ALCL in the tissue microarray study, whereas OCT1 was present in all ALCLs.{16648862} In a series of tumours once called Hodgkin-like ALCL, PAX5 was expressed in 88% of 87 classic Hodgkin lymphomas, 0 of 11 ALK-positive ALCLs, 77% of 26 Hodgkin-like ALCLs and 18% of 17 ALK-negative ALCLs. Most PAX5-positive tumours lacked OCT2, BOB1 or both, and only 4 classic Hodgkin lymphomas kept both.{17577776} A PAX5-positive, BOB1-negative CD30-positive tumour therefore favours classic Hodgkin lymphoma over ALCL.

### B-cell lineage without conventional B-cell markers
In 34 B-cell lymphomas with absent or weak CD20, CD79a and PAX5, including ALK-positive large B-cell lymphoma, plasmablastic lymphoma and primary effusion lymphoma with its extracavitary form, BOB1 was positive in 85% and OCT2 in 74%. Ninety-four per cent expressed at least one of them, and none of 51 non-B-cell neoplasms expressed either.{27319306} BOB1 was the more sensitive of the two in that series.

### Plasma cell neoplasms
- Myeloma cells keep BOB1. In bone marrow from 37 patients with myeloma, *POU2AF1* mRNA was higher in CD138-positive plasma cells than in CD138-negative cells. In tissue microarrays from 169 patients, high BOB1 protein was linked to longer survival (hazard ratio 0.46) and high OCT2 to shorter survival (hazard ratio 1.74).{21438833}
- *POU2AF1* at 11q23 was identified as an amplification target in myeloma cell lines. Reducing its expression slowed myeloma cell growth, and it directly activated *TNFRSF17*, the gene for B-cell maturation antigen (BCMA).{17621271}
- Because plasma cell neoplasms are BOB1 positive, the stain does not separate plasmablastic lymphoma from plasmablastic myeloma. Clinical findings, imaging, EBER, MYC and the pattern of other B-cell markers decide that distinction.

## Negative or weak staining
| Diagnosis | BOB1 | Other markers |
|---|---|---|
| **Lymphoid neoplasms** | | |
| Classic Hodgkin lymphoma | Absent or weak in HRS cells{11154228}{16648862} | PAX5 (weak), CD30, CD15, OCT2 |
| Anaplastic large cell lymphoma | Not detected{16648862} | ALK, CD30, OCT1 positive{16648862} |
| ALK-positive ALCL | Usually negative | PAX5 negative in 11 of 11{17577776} |
| Plasmablastic lymphoma, primary effusion lymphoma, ALK-positive large B-cell lymphoma | Positive in 85% of 34 such tumours{27319306} | OCT2, MUM1, CD138 |
| **Non-lymphoid** | | |
| Non-B-cell neoplasms | 0 of 51{27319306} | Lineage markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Grade weak BOB1 in HRS cells against the background small B cells. Germinal centre B cells stain more strongly than mantle cells, so a remnant follicle next to the tumour is not a fair comparison.
- Loss of only one factor is common in classic Hodgkin lymphoma. A BOB1-positive tumour with absent OCT2 still fits, so stain both.{11154228}
- Plasma cells are BOB1 positive. In plasma cell-rich classic Hodgkin lymphoma and in marrow biopsies, do not mistake them for positive HRS cells or for B cells.
- Reed-Sternberg-like immunoblasts in infectious mononucleosis keep BOB1 and OCT2; see CD30.
- A negative BOB1 does not exclude B lineage in a plasmablastic or primary effusion tumour; 15% of the 34 tumours without conventional B-cell markers were BOB1 negative, and OCT2 rescued some of them.{27319306}
- Only nuclear staining is scored. Faint cytoplasmic or background staining is not a positive result.
- BOB1 can be induced in activated T cells, so weak nuclear staining of scattered T cells does not mean B-cell lineage.{9211847} Interpret lineage from the full panel.

## Synonyms
[[x-names]]
`,
  sources: {
    "9724642": article({
      pmid: "9724642",
      title: "OCA-B integrates B cell antigen receptor-, CD40L- and IL 4-mediated signals for the germinal center pathway of B cell development",
      journal: "EMBO J",
      year: 1998,
      doi: "10.1093/emboj/17.17.5066",
    }),
    "14694522": article({
      pmid: "14694522",
      title:
        "Differential Emu enhancer activity and expression of BOB.1/OBF.1, Oct2, PU.1, and immunoglobulin in reactive B-cell populations, B-cell non-Hodgkin lymphomas, and Hodgkin lymphomas",
      journal: "J Pathol",
      year: 2004,
      doi: "10.1002/path.1485",
    }),
    "9211847": article({
      pmid: "9211847",
      title: "Inducible expression and phosphorylation of coactivator BOB.1/OBF.1 in T cells",
      journal: "Science",
      year: 1997,
      doi: "10.1126/science.277.5323.221",
    }),
    "11154228": article({
      pmid: "11154228",
      title:
        "Down-regulation of BOB.1/OBF.1 and Oct2 in classical Hodgkin disease but not in lymphocyte predominant Hodgkin disease correlates with immunoglobulin transcription",
      journal: "Blood",
      year: 2001,
      doi: "10.1182/blood.v97.2.496",
    }),
    "16648862": article({
      pmid: "16648862",
      title:
        "Expression profiling of transcription factors Pax-5, Oct-1, Oct-2, BOB.1, and PU.1 in Hodgkin's and non-Hodgkin's lymphomas: a comparative study using high throughput tissue microarrays",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800622",
    }),
    "17577776": article({
      pmid: "17577776",
      title:
        "Hodgkin-like anaplastic large cell lymphoma (previously designated in the REAL classification) has same immunophenotypic features to classical Hodgkin lymphoma",
      journal: "Leuk Lymphoma",
      year: 2007,
      doi: "10.1080/10428190701342000",
    }),
    "27319306": article({
      pmid: "27319306",
      title: "Oct2 and Bob1 are sensitive and specific markers in lineage determination of B cell lymphomas with no expression of conventional B cell markers",
      journal: "Histopathology",
      year: 2016,
      doi: "10.1111/his.13017",
    }),
    "21438833": article({
      pmid: "21438833",
      title: "Expression and prognostic significance of Oct2 and Bob1 in multiple myeloma: implications for targeted therapeutics",
      journal: "Leuk Lymphoma",
      year: 2011,
      doi: "10.3109/10428194.2010.548535",
    }),
    "17621271": article({
      pmid: "17621271",
      title:
        "POU2AF1, an amplification target at 11q23, promotes growth of multiple myeloma cells by directly regulating expression of a B-cell maturation factor, TNFRSF17",
      journal: "Oncogene",
      year: 2008,
      doi: "10.1038/sj.onc.1210637",
    }),
  },
};
