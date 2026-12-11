import type { Pilot } from "./types";
import { article } from "./sources";

/** Ki-67 (/m/ki-67): a drafted marker review, not yet reviewed. */
export const KI67: Pilot = {
  slug: "ki-67",
  gene: "MKI67",
  markdown: `## Overview
Ki-67 is a nuclear protein encoded by *MKI67*. It is present in the G1, S, G2 and M phases of the cell cycle and absent in resting (G0) cells, so the fraction of stained nuclei estimates the growth fraction of a cell population.{6206131} The original Ki-67 antibody works only on frozen tissue. MIB-1, raised against recombinant parts of the antigen, stains formalin-fixed paraffin sections after microwave antigen retrieval and is the clone in routine use.{1484317} The result is reported as a proliferation index: the percentage of tumour cell nuclei that stain.

## Normal tissue
Nuclear staining of proliferating compartments: germinal centre B cells, the parabasal layer of squamous epithelium, the bases of intestinal crypts and haematopoietic precursors in the marrow. Mantle zone lymphocytes, resting lymphocytes and most stromal cells are negative. Any nuclear staining, whatever its intensity, is counted as positive.

> Germinal centres, with mantle zones that are largely negative, serve as internal or external controls.

## Diagnostic use
### Grading of neuroendocrine tumours
In the 2019 WHO classification of digestive system tumours, well-differentiated neuroendocrine tumours (NETs) are graded G1, G2 or G3 by mitotic count and Ki-67 index. The index is counted in at least 500 cells in the areas of highest labelling (hot spots), chosen at scanning magnification, and the final grade is whichever of the two measures is higher.{31433515} Poorly differentiated neuroendocrine carcinomas are high grade by definition and are not formally graded.{31433515} Counting method affects the result. In a comparison of four methods in pancreatic NETs, visual estimation was fast but poorly reproducible, and manual counting on a printed or captured image was the most reliable.{25412850}

### Breast carcinoma
The International Ki67 in Breast Cancer Working Group accepts Ki-67 as a prognostic marker but limits its clinical use to oestrogen receptor-positive, HER2-negative carcinomas of stage T1 to T2, N0 to N1. In this group, an index of 5% or less, or 30% or more, can be used to estimate prognosis. The group recommends standardised visual scoring, attention to preanalytical handling and participation in quality assurance.{33369635} Values between these limits are not used for this purpose.

### Burkitt lymphoma
A proliferation index close to 100% is a feature of Burkitt lymphoma. In one series the mean MIB-1 index was 98.1% in Burkitt lymphoma and 66.3% in diffuse large B-cell lymphoma with *MYC* rearrangement.{12118116} A high index supports the diagnosis together with morphology, CD10 positivity, absent or weak BCL2 and *MYC* rearrangement; it does not establish it alone.

### Follicular lymphoma
The Ki-67 index of follicular lymphoma generally rises with histological grade. In one series, 24 of 142 cases were low grade by centroblast count but had a high proliferation index; these often had blastoid features and behaved more like grade 3 disease.{16224216} Report a proliferation index that is discordant with the morphological grade.

## Proliferation index thresholds
| Setting | Ki-67 index | Notes |
|---|---|---|
| **Neuroendocrine neoplasms, digestive system (WHO 2019)** | | |
| NET, G1 | Less than 3%{31433515} | Mitoses fewer than 2 per 2 mm² |
| NET, G2 | 3% to 20%{31433515} | Mitoses 2 to 20 per 2 mm² |
| NET, G3 | More than 20%{31433515} | Well differentiated |
| Neuroendocrine carcinoma | More than 20%{31433515} | Poorly differentiated; not graded |
| **Breast carcinoma, ER positive, HER2 negative, T1 to T2, N0 to N1** | | |
| Favourable prognosis | 5% or less{33369635} | Standardised visual scoring |
| Unfavourable prognosis | 30% or more{33369635} | Standardised visual scoring |
| **Lymphoma** | | |
| Burkitt lymphoma | Close to 100% (mean 98.1%){12118116} | With CD10, BCL2 and *MYC* status |
| Low-grade follicular lymphoma with high index | High for grade{16224216} | Behaviour closer to grade 3 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Values differ between laboratories. In an international study of 100 breast carcinomas scored by eight laboratories, reproducibility within a laboratory was high (intraclass correlation 0.94) but only moderate between laboratories (0.59 to 0.71). Tumour region selection, counting method and the threshold for a positive nucleus were the main sources of discordance, and formal counting was more consistent than visual estimation.{24203987}
- Cutoffs from published studies cannot be transferred to another laboratory without standardised scoring.{24203987}
- Hot spot counts depend on the region chosen. Scan the whole section at low power before choosing the hot spot, and note that a small biopsy may under-represent a heterogeneous tumour.
- Count tumour nuclei only. Proliferating lymphocytes, endothelial cells and stromal cells within a tumour are excluded.
- Visual estimation (eyeballing) is poorly reproducible.{25412850} Count cells, particularly when the value is near a grading threshold.

## Synonyms
[[x-names]]
`,
  sources: {
    "6206131": article({
      pmid: "6206131",
      title: "Cell cycle analysis of a cell proliferation-associated human nuclear antigen defined by the monoclonal antibody Ki-67",
      journal: "J Immunol",
      year: 1984,
      doi: null,
    }),
    "1484317": article({
      pmid: "1484317",
      title:
        "Monoclonal antibodies against recombinant parts of the Ki-67 antigen (MIB 1 and MIB 3) detect proliferating cells in microwave-processed formalin-fixed paraffin sections",
      journal: "J Pathol",
      year: 1992,
      doi: "10.1002/path.1711680404",
    }),
    "31433515": article({
      pmid: "31433515",
      title: "The 2019 WHO classification of tumours of the digestive system",
      journal: "Histopathology",
      year: 2020,
      doi: "10.1111/his.13975",
    }),
    "25412850": article({
      pmid: "25412850",
      title: "Calculation of the Ki67 index in pancreatic neuroendocrine tumors: a comparative analysis of four counting methodologies",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2014.156",
    }),
    "33369635": article({
      pmid: "33369635",
      title: "Assessment of Ki67 in Breast Cancer: Updated Recommendations From the International Ki67 in Breast Cancer Working Group",
      journal: "J Natl Cancer Inst",
      year: 2021,
      doi: "10.1093/jnci/djaa201",
    }),
    "12118116": article({
      pmid: "12118116",
      title: "The distinction between Burkitt lymphoma and diffuse large B-Cell lymphoma with c-myc rearrangement",
      journal: "Mod Pathol",
      year: 2002,
      doi: "10.1097/01.MP.0000019577.73786.64",
    }),
    "16224216": article({
      pmid: "16224216",
      title: "Low histologic grade follicular lymphoma with high proliferation index: morphologic and clinical features",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000172191.87176.3b",
    }),
    "24203987": article({
      pmid: "24203987",
      title: "An international Ki67 reproducibility study",
      journal: "J Natl Cancer Inst",
      year: 2013,
      doi: "10.1093/jnci/djt306",
    }),
  },
};
