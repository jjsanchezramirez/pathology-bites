import type { Pilot } from "./types";
import { article } from "./sources";

/** CD56 (/m/cd56): a drafted marker review, not yet reviewed. */
export const CD56: Pilot = {
  slug: "cd56",
  gene: "NCAM1",
  markdown: `## Overview
CD56 is the neural cell adhesion molecule (NCAM), a membrane glycoprotein of the immunoglobulin superfamily encoded by *NCAM1* on 11q23. The leukocyte antigen Leu-19, found on NK cells and on T cells with MHC-unrestricted cytotoxicity, was shown to be the same molecule as the NCAM of neural tissue.{2471777} In surgical pathology CD56 is a sensitive but nonspecific marker of neuroendocrine differentiation. In haematopathology it marks NK-cell neoplasms, aberrant plasma cells in myeloma, blastic plasmacytoid dendritic cell neoplasm (BPDCN) and a subset of acute myeloid leukaemia. Staining is membranous.

## Normal tissue
Membranous staining of NK cells, a minority of cytotoxic T cells,{2471777} neurons, peripheral nerves, neuroendocrine cells (pancreatic islets, adrenal medulla, enteroendocrine and bronchial neuroendocrine cells), thyroid follicular epithelium,{19153015} regenerating skeletal muscle fibres and the ductular reaction of the liver. Polyclonal plasma cells in marrow, lymph node, tonsil and gut mucosa are nearly always negative.{1695113}

> Nerve twigs and scattered NK cells are internal positive controls; in thyroid samples, non-neoplastic follicles serve the same purpose.

## Diagnostic use
### Neuroendocrine neoplasms
In 345 primary lung neoplasms, CD56 stained 95% of small cell carcinomas, 92% of large cell neuroendocrine carcinomas and all carcinoid tumours, for an overall sensitivity of 97%. Its specificity was 87%, lower than that of INSM1 (97%), chromogranin (98%) and synaptophysin (90%).{30154579} In a separate tissue microarray series, CD56 stained 8.6% of 511 non-small cell lung carcinomas, more often squamous cell carcinoma than adenocarcinoma, and this staining had no prognostic value.{17197916} A neuroendocrine diagnosis therefore rests on morphology with synaptophysin, chromogranin or INSM1, and CD56 is a supporting marker.

### Small cell carcinoma in crushed biopsies
All 20 small cell carcinomas in bronchial biopsies with heavy crush artefact showed strong CD56 in 75% to 100% of recognisable tumour cells, including crushed areas, whereas TTF-1 and keratin stained little in those areas. CD45 was negative in the carcinomas and positive in crushed lymphoid controls.{16126882}

### NK-cell and NK-like T-cell neoplasms
In 22 extranodal NK/T-cell lymphomas, CD56 was positive in 82%, CD3 in 91%, TIA-1 in 100%, granzyme B in 95% and perforin in 86%; TIA-1 and EBER were the most sensitive markers.{21867533} A CD56-negative lymphoma with the right morphology, cytotoxic markers and EBER remains in this category. CD56 is also expressed by aggressive NK-cell leukaemia, hepatosplenic T-cell lymphoma, monomorphic epitheliotropic intestinal T-cell lymphoma and primary cutaneous γδ T-cell lymphoma, and by a subset of T-cell large granular lymphocytic leukaemia.

### Plasma cell neoplasms
Plasma cells strongly expressed CD56 in 43 of 55 cases of multiple myeloma (78%). Patients with monoclonal gammopathy of undetermined significance showed at most weak staining of a minority of plasma cells, and polyclonal plasma cells were nearly negative. The 12 CD56-negative myelomas were mostly aggressive.{1695113} In a marrow biopsy, CD56 on CD138-positive cells supports a neoplastic population, but light chain restriction establishes clonality, and absence of CD56 does not exclude myeloma. Plasma cell leukaemia is often CD56 negative.

### Blastic plasmacytoid dendritic cell neoplasm
BPDCN was first recognised as a CD4-positive, CD56-positive neoplasm lacking B-cell, T-cell and myeloid markers. In 23 such cases the cells also expressed CD123, HLA-DR, CD45RA and CD68 and lacked CD16, CD57 and CD117.{11861268} In 45 skin biopsies from 33 patients, one of CD4, CD56, CD123 and TCL1 was negative in 11 biopsies and two were negative in 4.{19956058} A CD56-negative case can still be BPDCN when CD123, TCF4 and TCL1 are expressed.

### Acute myeloid leukaemia
CD56 was found on blasts in 37 of 152 newly diagnosed cases of acute myeloid leukaemia (24%), mostly of FAB M2 and M5 type. CD56-positive cases had a lower complete remission rate (36% against 68%) and shorter median survival (6 against 12 months).{11480556} CD56 is frequent in AML with t(8;21) and in monocytic leukaemias, and monocytic leukaemia cutis can coexpress CD4 and CD56 like BPDCN.

### Thyroid
In 185 thyroid samples, diffuse CD56 was present in normal, hyperplastic, inflamed and neoplastic follicular epithelium, but was absent or below 10% in papillary thyroid carcinoma, including the follicular variant.{19153015} CD56 loss is read with HBME-1, galectin-3 and CK19 and does not override nuclear features. Medullary thyroid carcinoma is CD56 positive as a neuroendocrine tumour.

### Other positive tumours
Wilms tumour, neuroblastoma, rhabdomyosarcoma, synovial sarcoma, schwannoma and other nerve sheath tumours, adult granulosa cell tumour, solid pseudopapillary neoplasm and Merkel cell carcinoma are usually CD56 positive. Many small round cell tumours express it, so CD56 does not separate small cell carcinoma from its mimics.

## Negative or weak staining
| Diagnosis | CD56 | Other markers |
|---|---|---|
| **Neuroendocrine carcinomas** | | |
| Small cell carcinoma of the lung, subset | Negative in 5%{30154579} | INSM1, synaptophysin, TTF-1 |
| Large cell neuroendocrine carcinoma of the lung, subset | Negative in 8%{30154579} | Synaptophysin, INSM1, chromogranin |
| **Haematolymphoid** | | |
| Polyclonal plasma cells | Nearly always negative{1695113} | CD138, polytypic light chains |
| Multiple myeloma, subset | Negative in 22%{1695113} | CD138, cyclin D1, CD117, light chain restriction |
| Extranodal NK/T-cell lymphoma, subset | Negative in 18%{21867533} | EBER, TIA-1, granzyme B, cytoplasmic CD3 |
| BPDCN, subset | Occasionally negative{19956058} | CD123, TCF4, TCL1, CD4 |
| **Thyroid** | | |
| Papillary thyroid carcinoma | Negative or below 10%{19153015} | HBME-1, galectin-3, CK19 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD56 is the least specific of the common neuroendocrine markers and stains a minority of non-small cell lung carcinomas.{30154579}{17197916} Do not diagnose a neuroendocrine neoplasm on CD56 alone.
- Reactive NK cells and cytotoxic T cells in inflamed tissue are CD56 positive. Scattered positive lymphoid cells do not indicate an NK-cell neoplasm; EBER, cytotoxic markers and the distribution of the infiltrate are needed.
- Myeloid sarcoma and leukaemia cutis with monocytic differentiation can be CD4 and CD56 positive and mimic BPDCN. Lysozyme, myeloperoxidase, CD123 and TCF4 separate them.
- CD56 is expressed by many small round cell tumours, including rhabdomyosarcoma, neuroblastoma, Wilms tumour and synovial sarcoma. Use lineage markers before calling a small cell neoplasm neuroendocrine.
- Nerve twigs, islets and entrapped neuroendocrine cells stain strongly. Do not count them as tumour positivity.
- Normal and hyperplastic thyroid follicles retain CD56, so residual non-neoplastic follicles inside a nodule should not be read as retained staining in a papillary carcinoma.{19153015}

## Synonyms
[[x-names]]
`,
  sources: {
    "2471777": article({
      pmid: "2471777",
      title: "Identity of Leu-19 (CD56) leukocyte differentiation antigen and neural cell adhesion molecule",
      journal: "J Exp Med",
      year: 1989,
      doi: "10.1084/jem.169.6.2233",
    }),
    "30154579": article({
      pmid: "30154579",
      title:
        "Insulinoma-associated protein 1 (INSM1) is a sensitive and highly specific marker of neuroendocrine differentiation in primary lung neoplasms: an immunohistochemical study of 345 cases, including 292 whole-tissue sections",
      journal: "Mod Pathol",
      year: 2019,
      doi: "10.1038/s41379-018-0122-7",
    }),
    "17197916": article({
      pmid: "17197916",
      title: "Nonsmall cell lung carcinoma with neuroendocrine differentiation--an entity of no clinical or prognostic significance",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/01.pas.0000213319.04919.97",
    }),
    "16126882": article({
      pmid: "16126882",
      title: "CD56: a useful tool for the diagnosis of small cell lung carcinomas on biopsies with extensive crush artefact",
      journal: "J Clin Pathol",
      year: 2005,
      doi: "10.1136/jcp.2004.023044",
    }),
    "21867533": article({
      pmid: "21867533",
      title: "Aberrant antigenic expression in extranodal NK/T-cell lymphoma: a multi-parameter study from Thailand",
      journal: "Diagn Pathol",
      year: 2011,
      doi: "10.1186/1746-1596-6-79",
    }),
    "1695113": article({
      pmid: "1695113",
      title: "Plasma cells in multiple myeloma express a natural killer cell-associated antigen: CD56 (NKH-1; Leu-19)",
      journal: "Blood",
      year: 1990,
      doi: null,
    }),
    "11861268": article({
      pmid: "11861268",
      title: "Clinical and biologic features of CD4(+)CD56(+) malignancies",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.5.1556",
    }),
    "19956058": article({
      pmid: "19956058",
      title:
        "Cutaneous manifestations of blastic plasmacytoid dendritic cell neoplasm-morphologic and phenotypic variability in a series of 33 patients",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181c5e26b",
    }),
    "11480556": article({
      pmid: "11480556",
      title: "CD56 antigenic expression in acute myeloid leukemia identifies patients with poor clinical prognosis",
      journal: "Leukemia",
      year: 2001,
      doi: "10.1038/sj.leu.2402174",
    }),
    "19153015": article({
      pmid: "19153015",
      title: "Diagnostic utility of CD56 immunohistochemistry in papillary carcinoma of the thyroid",
      journal: "Pathol Res Pract",
      year: 2009,
      doi: "10.1016/j.prp.2008.11.011",
    }),
  },
};
