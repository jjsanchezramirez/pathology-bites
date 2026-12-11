import type { Pilot } from "./types";
import { article } from "./sources";

/** CD138 (/m/cd138): a drafted marker review, not yet reviewed. */
export const CD138: Pilot = {
  slug: "cd138",
  gene: "SDC1",
  markdown: `## Overview
CD138 is syndecan-1, a transmembrane heparan sulphate proteoglycan encoded by *SDC1* on 2p24. It binds extracellular matrix proteins and growth factors, takes part in cell adhesion, and is cleaved from the cell surface as a soluble ectodomain. The plasma cell antibody B-B4 was raised against myeloma cells, reacted with all myeloma cell lines and tumour samples tested and with no other peripheral blood, marrow or tonsil cells, and was shown by cloning of its antigen to recognise syndecan-1.{8759892} Within the haematolymphoid system CD138 marks terminal B-cell (plasmacytic) differentiation. Outside it the protein is widely expressed by epithelia, so a positive stain shows plasma cell lineage only after a haematolymphoid origin has been established.{14983940}

## Normal tissue
Strong membranous staining of plasma cells, with weaker staining of plasmablasts and some late post-germinal centre B cells. In reactive lymph nodes, CD138 was confined to post-germinal centre cells that also expressed IRF4 (MUM1) and lacked BCL6.{11157493} Naive B cells, germinal centre B cells, T cells and myeloid cells are negative. Outside the haematolymphoid system, squamous epithelium (keratinocytes), hepatocytes and many glandular epithelia stain, usually on the basolateral membrane. Normal urothelium stains diffusely and strongly.{27305940} Stromal and extracellular staining by shed syndecan-1 is common near tumours.{14983940}

> Scattered polytypic plasma cells in almost every tissue are the internal positive control. Lymphocytes in the same field are the negative control, and squamous or urothelial epithelium shows that the stain is working in the epithelial compartment.

## Diagnostic use
### Plasma cell neoplasms
- CD138 stained the neoplastic plasma cells in all 43 marrow biopsies with multiple myeloma in one series, together with reactive plasma cells and the plasmacytic component of lymphoplasmacytic lymphoma.{14983940} Plasma cell myeloma is the WHO 5th edition term; the ICC 2022 uses multiple myeloma.
- The plasma cell percentage on a CD138-stained trephine or clot section is usually higher than on the aspirate smear, because myeloma is patchy and aspirates are diluted with blood. In 150 sample sets from 120 patients, smear and flow cytometry counts underestimated plasma cells compared with CD138-stained biopsy or clot sections, and the gap widened with haemodilution. Of 103 patients classified as monoclonal gammopathy of undetermined significance (MGUS) on the smear, 59 were reclassified as smouldering myeloma on CD138-stained sections.{27140172} When the two methods disagree, the higher count is used for classification.
- Clonality is shown with kappa and lambda light chains. Immunohistochemistry can be obscured by interstitial immunoglobulin, and RNA in situ hybridisation for light chain mRNA gives a cleaner signal on trephines. In a prospective study, CD138 with kappa, lambda and CD56 immunohistochemistry classified 11 of 19 suspected myelomas that lacked 10% plasma cells on the aspirate, and CD56 was positive in about 63% of myelomas and negative in all reactive plasmacytoses.{30766858}
- Aberrant antigens support a neoplastic population: CD56 (see CD56), CD117 and cyclin D1 (see cyclin D1), with loss of CD19 and CD45 by flow cytometry. Cyclin D1 was detected in all myelomas with t(11;14) in one series, while CD56 was found in myeloma, MGUS and lymphoplasmacytic lymphoma alike and did not separate them.{17721267} These markers are read on CD138-positive cells and do not replace light chain restriction.

### Large B-cell lymphomas with plasmablastic differentiation
- Plasmablastic lymphoma, primary effusion lymphoma and ALK-positive large B-cell lymphoma share a terminal B-cell phenotype: CD20 and PAX5 are absent or weak, and CD138, CD38 and IRF4 (MUM1) are expressed. In HIV-related lymphomas the BCL6-negative, MUM1-positive, CD138-positive profile was found in all 10 primary effusion lymphomas and all 7 oral plasmablastic lymphomas.{11157493}
- Plasmablastic lymphoma is separated from plasmablastic myeloma by clinical findings, EBV and *MYC* status. In a meta-analysis of 277 reported cases, 66% were EBV positive and the rate of *MYC* aberrations was 78% in HIV-positive, 44% in immunocompetent and 38% in post-transplant patients.{24832164}
- Primary effusion lymphoma requires KSHV/HHV8 (LANA) staining, and ALK-positive large B-cell lymphoma requires ALK. Both should be stained for whenever a CD20-negative large cell lymphoma expresses CD138.
- Diffuse large B-cell lymphoma, NOS with plasmablastic or immunoblastic features keeps CD20 and PAX5, which separates it from plasmablastic lymphoma.

### Lymphoplasmacytic and marginal zone lymphoma
CD138 highlights the plasma cell component of lymphoplasmacytic lymphoma and of marginal zone lymphoma with plasmacytic differentiation. The clonal plasmacytic component was CD138 positive in 3 of 3 extranodal and 1 nodal marginal zone lymphoma in one series.{14983940} Light chain staining on the CD138-positive cells shows whether the plasma cells share the restriction of the B-cell component.

### Chronic endometritis
Stromal plasma cells are the diagnostic finding in chronic endometritis but are hard to see among stromal cells, predecidual change and menstrual breakdown. In 47 endometrial biopsies for abnormal bleeding, CD138 found plasma cells in 20, of which only 7 had been diagnosed as chronic endometritis on haematoxylin and eosin.{15335255} No validated threshold exists; most laboratories report the number of stromal plasma cells per high-power field. The endometrial glandular epithelium also stains and is ignored.

### Carcinomas
CD138 stained 30 of 33 carcinomas of various types and 12 of 23 mesenchymal, melanocytic and other tumours.{14983940} Plasmacytoid urothelial carcinoma was positive in 94% of 17 cases, with CK7 in 94% and CK20 in 31%.{19011563} Normal urothelium and conventional urothelial carcinomas also stain diffusely, so CD138 does not identify the plasmacytoid subtype.{27305940}

## Negative or weak staining
| Diagnosis | CD138 | Other markers |
|---|---|---|
| **Large B-cell and Burkitt lymphomas** | | |
| Diffuse large B-cell lymphoma, NOS | Negative in most; positive in rare immunoblastic cases{14983940} | CD20, PAX5, IRF4 (MUM1) |
| Burkitt lymphoma | Negative{11157493} | CD10, BCL6, MYC |
| **Hodgkin lymphoma** | | |
| Classic Hodgkin lymphoma | Negative in 19 cases{14983940}; positive in 15 of 16 HIV-associated cases{11157493} | CD30, CD15, PAX5 (weak) |
| **Other** | | |
| Germinal centre B cells, T cells, myeloid cells | Negative | CD20, CD3, MPO |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A CD138-positive poorly differentiated tumour is not a plasma cell neoplasm until keratin, light chains and a haematolymphoid marker have been stained. Metastatic carcinoma in the marrow was CD138 positive in 5 of 9 cases.{14983940}
- Plasmacytoid urothelial carcinoma in a small biopsy can be mistaken for plasmacytoma or chronic cystitis because of its morphology and CD138 expression.{19011563} Add keratin and GATA3.
- Reactive plasma cells are present in almost every infiltrate and are polytypic. A count of CD138-positive cells alone does not show a neoplasm; light chain restriction does.
- Plasma cells and plasmablasts stain on the membrane with some cytoplasmic staining. Granular stromal or extracellular staining from shed syndecan-1 is not a cellular result.{14983940}
- Plasma cell counts on aspirate smears and by flow cytometry are lower than on CD138-stained sections.{27140172} CD138 can also be lost from plasma cells in samples held before flow cytometry. Use the trephine or clot count for classification.
- Plasmablastic lymphoma, primary effusion lymphoma and ALK-positive large B-cell lymphoma are CD20 negative and can be missed on a B-cell panel. Stain CD138, IRF4, EBER, HHV8 and ALK on any large cell lymphoma lacking CD20 and PAX5.

## Synonyms
[[x-names]]
`,
  sources: {
    "8759892": article({
      pmid: "8759892",
      title: "A plasmocyte selective monoclonal antibody (B-B4) recognizes syndecan-1",
      journal: "Br J Haematol",
      year: 1996,
      doi: "10.1046/j.1365-2141.1996.d01-1811.x",
    }),
    "14983940": article({
      pmid: "14983940",
      title: "CD138 (syndecan-1), a plasma cell marker immunohistochemical profile in hematopoietic and nonhematopoietic neoplasms",
      journal: "Am J Clin Pathol",
      year: 2004,
      doi: "10.1309/617D-WB5G-NFWX-HW4L",
    }),
    "11157493": article({
      pmid: "11157493",
      title:
        "Expression profile of MUM1/IRF4, BCL-6, and CD138/syndecan-1 defines novel histogenetic subsets of human immunodeficiency virus-related lymphomas",
      journal: "Blood",
      year: 2001,
      doi: "10.1182/blood.v97.3.744",
    }),
    "27305940": article({
      pmid: "27305940",
      title:
        "CD138 Expression Is Observed in the Urothelial Epithelium and in Various Urothelial Carcinomas, and Cannot Be Evidence for Plasmacytoid Urothelial Carcinoma",
      journal: "Int J Surg Pathol",
      year: 2016,
      doi: "10.1177/1066896916653673",
    }),
    "27140172": article({
      pmid: "27140172",
      title:
        "Quantification of bone marrow plasma cell infiltration in multiple myeloma: usefulness of bone marrow aspirate clot with CD138 immunohistochemistry",
      journal: "Hematol Oncol",
      year: 2017,
      doi: "10.1002/hon.2300",
    }),
    "30766858": article({
      pmid: "30766858",
      title: "Role of CD138, CD56, and light chain immunohistochemistry in suspected and diagnosed plasma cell myeloma: A prospective study",
      journal: "South Asian J Cancer",
      year: 2019,
      doi: "10.4103/sajc.sajc_64_17",
    }),
    "17721267": article({
      pmid: "17721267",
      title:
        "Correlation of plasma cell percentages by CD138 immunohistochemistry, cyclin D1 status, and CD56 expression with clinical parameters and overall survival in plasma cell myeloma",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2007,
      doi: "10.1097/01.pai.0000213136.93912.84",
    }),
    "24832164": article({
      pmid: "24832164",
      title:
        "Clinicopathologic comparison of plasmablastic lymphoma in HIV-positive, immunocompetent, and posttransplant patients: single-center series of 25 cases and meta-analysis of 277 reported cases",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000234",
    }),
    "15335255": article({
      pmid: "15335255",
      title: "Routine syndecan-1 immunohistochemistry aids in the diagnosis of chronic endometritis",
      journal: "Arch Pathol Lab Med",
      year: 2004,
      doi: "10.5858/2004-128-1000-RSIAIT",
    }),
    "19011563": article({
      pmid: "19011563",
      title: "Plasmacytoid urothelial carcinoma: detailed analysis of morphology with clinicopathologic correlation in 17 cases",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318186c45e",
    }),
  },
};
