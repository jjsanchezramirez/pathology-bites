import type { Pilot } from "./types";
import { article } from "./sources";

/** CD10 (/m/cd10): a drafted marker review, not yet reviewed. */
export const CD10: Pilot = {
  slug: "cd10",
  gene: "MME",
  markdown: `## Overview
CD10 (neprilysin, neutral endopeptidase, common acute lymphoblastic leukaemia antigen or CALLA) is a zinc-dependent cell surface metalloprotease encoded by *MME* on 3q25. In haematopathology it marks germinal centre B cells and their tumours, B-lymphoblasts and the neoplastic cells of T-follicular helper (TFH) lymphomas. Outside the lymphoid system it marks endometrial stroma and is used in renal and cutaneous differentials. Its specificity is low, so it is read within a panel.

## Normal tissue
Membranous and cytoplasmic staining of germinal centre B cells, B-cell precursors (haematogones), neutrophils, endometrial stromal cells, the brush border of renal proximal tubules and small intestinal enterocytes, bile canaliculi and breast myoepithelial cells. Mantle zone, marginal zone and interfollicular lymphocytes are negative.

> Germinal centres and neutrophils are internal positive controls in lymphoid tissue; proliferative endometrial stroma serves the same purpose in uterine samples.

## Diagnostic use
### Germinal centre B-cell lymphomas
- In reactive lymph nodes CD10 is restricted to germinal centre cells. In follicular lymphoma it was expressed in 39 of 50 cases, by both follicular and interfollicular neoplastic cells.{10843287} CD10-positive B cells outside follicles favour follicular lymphoma over reactive hyperplasia.
- Expression can be weaker or lost in higher-grade follicular lymphoma; BCL6 and LMO2 help in CD10-negative cases.
- Burkitt lymphoma was CD10 and BCL6 positive in all 20 cases studied.{10843287} Uniform CD10, absent or weak BCL2 and a proliferation index near 100% support the diagnosis, together with demonstration of *MYC* rearrangement.
- Marginal zone and mantle cell lymphomas were CD10 negative in every case in the same series.{10843287}

### Diffuse large B-cell lymphoma: cell of origin
The Hans algorithm assigns germinal centre B-cell (GCB) type when CD10 is positive in at least 30% of tumour cells, or when CD10 is negative, BCL6 positive and MUM1 negative; all other cases are non-GCB. In the original tissue microarray series of 152 cases, 42% were GCB and 58% non-GCB, with 5-year overall survival of 76% and 34%.{14504078} A CD10-positive large B-cell lymphoma also raises transformed follicular lymphoma and high-grade B-cell lymphoma with *MYC* and *BCL2* rearrangements.

### T-follicular helper lymphomas
CD10-positive neoplastic T cells were found in 27 of 30 angioimmunoblastic T-cell lymphomas and in none of 10 peripheral T-cell lymphomas or 10 reactive nodes; microdissection confirmed that they belonged to the clone.{11781247} The positive cells are often a minority. PD1, ICOS, CXCL13 and BCL6 establish the TFH phenotype, and CD21 shows the expanded follicular dendritic cell meshworks.

### Endometrial stromal tumours
All normal endometrial stroma, the endometrial stromal nodule and all 13 low-grade endometrial stromal sarcomas (ESS) in one series were CD10 positive, often diffusely and strongly; most cellular leiomyomas and adult granulosa cell tumours were negative.{11532038} High-grade ESS was positive in 4 of 6 cases, usually focally.{11532038} In a second series CD10 stained 22 of 26 ESS and 1 of 25 cellular leiomyomas, while h-caldesmon was negative in all ESS and positive in 24 of 25 leiomyomas.{14751141}

### Renal cell carcinoma
CD10 stained 58 of 62 clear cell and 13 of 14 papillary renal cell carcinomas, none of 19 chromophobe carcinomas and 3 of 9 oncocytomas.{10680888} In a metastasis, CD10 with PAX8 and CA9 supports clear cell renal cell carcinoma.

### Atypical fibroxanthoma and other positive tumours
Atypical fibroxanthoma was CD10 positive in 27 of 31 cases, compared with 3 of 22 spindle cell squamous cell carcinomas and none of 20 melanomas; specificity improves when only strong, diffuse staining is counted.{20184665} Keratins, p63, SOX10 and desmin are still required to exclude mimics. Other CD10-positive lesions include solid pseudopapillary neoplasm of the pancreas, mesonephric remnants and carcinoma (luminal pattern), hepatocellular carcinoma (canalicular pattern) and B-lymphoblastic leukaemia.

## Negative or weak staining
| Diagnosis | CD10 | Other markers |
|---|---|---|
| **Mature B-cell neoplasms** | | |
| Marginal zone lymphoma (nodal, extranodal, splenic) | Negative{10843287} | CD20; CD5, CD23 and cyclin D1 negative |
| Mantle cell lymphoma | Negative{10843287} | Cyclin D1, SOX11, CD5 |
| Chronic lymphocytic leukaemia / small lymphocytic lymphoma | Negative | CD5, CD23, LEF1 |
| Follicular lymphoma, subset | Negative in 11 of 50{10843287} | BCL6, LMO2, BCL2 |
| Diffuse large B-cell lymphoma, non-GCB | Negative or below 30%{14504078} | MUM1, BCL6 |
| Nodular lymphocyte predominant Hodgkin lymphoma | Negative in LP cells{10843287} | CD20, BCL6, OCT2 |
| **T-cell lymphomas** | | |
| Peripheral T-cell lymphoma, NOS | No CD10-positive T cells{11781247} | PD1, ICOS, CXCL13 to exclude a TFH phenotype |
| **Uterine and ovarian tumours** | | |
| Cellular leiomyoma | Usually negative or weak{11532038}{14751141} | Desmin, h-caldesmon |
| Adult granulosa cell tumour | Usually negative{11532038} | Inhibin, calretinin, SF1, FOXL2 |
| **Renal and cutaneous tumours** | | |
| Chromophobe renal cell carcinoma | Negative{10680888} | CD117, CK7 (diffuse) |
| Renal oncocytoma | Negative or focal{10680888} | CD117, CK7 (scattered cells) |
| Melanoma, spindle cell and desmoplastic | Negative{20184665} | SOX10, S100 |
| Spindle cell squamous cell carcinoma | Usually negative{20184665} | Keratins, p63, p40 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD10 is expressed by several dermal and soft tissue tumours that mimic atypical fibroxanthoma, including myxofibrosarcoma, undifferentiated pleomorphic sarcoma, dermatofibroma and dermatofibrosarcoma protuberans.{20175824}
- Reactive germinal centre B cells and residual follicles are CD10 positive. In a suspected TFH lymphoma, confirm that the positive cells are T cells by comparison with CD3 or by double staining.
- Some leiomyomas and leiomyosarcomas show focal or weak CD10, and ESS often expresses desmin and actin.{11532038}{14751141} Use a panel with h-caldesmon, and rely on morphology at the tumour edge.
- Many carcinomas besides renal cell carcinoma express CD10. CD10 alone does not establish a renal primary.
- Haematogones are CD10 positive and can mimic residual B-lymphoblastic leukaemia in bone marrow; TdT, CD34 and flow cytometry separate them.

## Synonyms
[[x-names]]
`,
  sources: {
    "10843287": article({
      pmid: "10843287",
      title: "CD10 and BCL-6 expression in paraffin sections of normal lymphoid tissue and B-cell lymphomas",
      journal: "Am J Surg Pathol",
      year: 2000,
      doi: "10.1097/00000478-200006000-00010",
    }),
    "14504078": article({
      pmid: "14504078",
      title: "Confirmation of the molecular classification of diffuse large B-cell lymphoma by immunohistochemistry using a tissue microarray",
      journal: "Blood",
      year: 2004,
      doi: "10.1182/blood-2003-05-1545",
    }),
    "11781247": article({
      pmid: "11781247",
      title: "Neoplastic T cells in angioimmunoblastic T-cell lymphoma express CD10",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.2.627",
    }),
    "11532038": article({
      pmid: "11532038",
      title:
        "CD10 is a sensitive and diagnostically useful immunohistochemical marker of normal endometrial stroma and of endometrial stromal neoplasms",
      journal: "Histopathology",
      year: 2001,
      doi: "10.1046/j.1365-2559.2001.01215.x",
    }),
    "14751141": article({
      pmid: "14751141",
      title: "Immunohistochemical markers in differential diagnosis of endometrial stromal sarcoma and cellular leiomyoma",
      journal: "Gynecol Oncol",
      year: 2004,
      doi: "10.1016/j.ygyno.2003.08.038",
    }),
    "10680888": article({
      pmid: "10680888",
      title: "Use of antibodies to RCC and CD10 in the differential diagnosis of renal neoplasms",
      journal: "Am J Surg Pathol",
      year: 2000,
      doi: "10.1097/00000478-200002000-00006",
    }),
    "20184665": article({
      pmid: "20184665",
      title:
        "CD10, p63 and CD99 expression in the differential diagnosis of atypical fibroxanthoma, spindle cell squamous cell carcinoma and desmoplastic melanoma",
      journal: "J Cutan Pathol",
      year: 2010,
      doi: "10.1111/j.1600-0560.2010.01534.x",
    }),
    "20175824": article({
      pmid: "20175824",
      title: "CD10-positive myxofibrosarcomas: a pitfall in the differential diagnosis of atypical fibroxanthoma",
      journal: "J Cutan Pathol",
      year: 2010,
      doi: "10.1111/j.1600-0560.2010.01532.x",
    }),
  },
};
