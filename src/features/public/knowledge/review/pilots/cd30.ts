import type { Pilot } from "./types";
import { article } from "./sources";

/** CD30 (/m/cd30): a drafted marker review, not yet reviewed. */
export const CD30: Pilot = {
  slug: "cd30",
  gene: "TNFRSF8",
  markdown: `## Overview
CD30 is a transmembrane receptor of the tumour necrosis factor receptor superfamily, encoded by *TNFRSF8* on 1p36. It was first found on Hodgkin and Reed-Sternberg cells with the Ki-1 antibody and is an activation antigen of lymphocytes, not a lineage marker. Strong expression defines anaplastic large cell lymphoma and the primary cutaneous CD30-positive T-cell lymphoproliferative disorders, and is part of the phenotype of classic Hodgkin lymphoma. CD30 is also expressed by embryonal carcinoma and by neoplastic mast cells in advanced systemic mastocytosis. Since the arrival of brentuximab vedotin, an anti-CD30 antibody-drug conjugate, staining is also requested to document a treatment target.

## Normal tissue
Staining is membranous with a paranuclear dot in the Golgi region. In lymph node and tonsil, scattered activated lymphoid blasts (immunoblasts) are positive, mostly in interfollicular areas and around germinal centres. In normal lymphoid tissue, Ber-H2 labels activated B-cell blasts and a subset of plasma cells.{2477085} Resting lymphocytes, histiocytes and most epithelia are negative. Decidualised endometrial stromal cells express CD30 strongly.{8053487}

> Scattered interfollicular immunoblasts in reactive lymphoid tissue are the internal positive control. In a lymphoma that is CD30 negative, check that these cells have stained.

## Diagnostic use
### Paraffin detection
The Ber-H2 antibody recognises a fixation-resistant epitope and made CD30 staining possible on routine sections. It labelled Hodgkin and Reed-Sternberg cells, a variable number of cells in lymphomatoid papulosis, peripheral T-cell lymphomas and angioimmunoblastic lymphadenopathy, some large B-cell lymphomas and over 50 anaplastic large cell lymphomas. About a third of the anaplastic lymphomas lacked CD45 but all were CD30 positive, which separated them from other anaplastic tumours.{2477085}

### Classic Hodgkin lymphoma
Hodgkin and Reed-Sternberg cells are CD30 positive in almost every case, with membrane and Golgi staining. The usual profile is CD15 positive in most cases, PAX5 weak (dimmer than in background B cells), CD45 negative, CD20 negative or weak and heterogeneous, MUM1 strong and OCT2 or BOB1 reduced or absent. EBER is positive in a subset. In nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022) the LP cells are usually CD30 negative, although background immunoblasts may stain.

### Anaplastic large cell lymphoma
Systemic ALK-positive and ALK-negative ALCL show strong, uniform membrane and Golgi CD30 in nearly all tumour cells, including the hallmark cells. The names are the same in the WHO 5th edition and ICC 2022, and both recognise breast implant-associated ALCL. ALK staining, EMA, cytotoxic markers and the pattern of T-cell antigen loss complete the work-up; see CD3. A subset of ALK-negative ALCL carries a *DUSP22* rearrangement, and these tumours often lack cytotoxic markers.

### Primary cutaneous CD30-positive lymphoproliferative disorders
Lymphomatoid papulosis and primary cutaneous ALCL form the second most common group of cutaneous T-cell lymphomas. Despite the anaplastic appearance of the tumour cells, they have an excellent prognosis.{21841159} The histology of these conditions overlaps with skin involvement by systemic ALCL and with transformed mycosis fungoides, so the diagnosis depends on clinical presentation and staging.

### Transformed mycosis fungoides
Large cell transformation of mycosis fungoides can be CD30 positive or negative. In a meta-analysis of 7 studies with 323 patients, CD30 expression in the large cells was linked to a lower hazard of death (hazard ratio 0.46 on univariate and 0.50 on multivariate analysis).{33769436}

### Large B-cell lymphomas
CD30 was expressed in about 14% of 903 de novo diffuse large B-cell lymphomas treated with R-CHOP. Five-year overall survival was 79% in CD30-positive and 59% in CD30-negative cases, and the benefit held in both germinal centre and activated B-cell types.{23343832} CD30 is frequent in EBV-positive diffuse large B-cell lymphoma, and weak heterogeneous staining is common in primary mediastinal large B-cell lymphoma and mediastinal grey zone lymphoma.

### Other T-cell and NK-cell lymphomas
A variable fraction of tumour cells is CD30 positive in peripheral T-cell lymphoma, NOS, in nodal T follicular helper cell lymphoma, angioimmunoblastic type (WHO 5th edition; follicular helper T-cell lymphoma, angioimmunoblastic type in ICC 2022), in adult T-cell leukaemia/lymphoma and in a subset of extranodal NK/T-cell lymphomas. Staining in these tumours is usually patchy and weaker than in ALCL.

### Embryonal carcinoma
Embryonal carcinoma shows membranous CD30 together with OCT3/4, SOX2, SALL4 and keratin. In a study of germ cell tumours, 11 of 14 embryonal carcinomas were CD30 positive and CD117 negative, and 27 of 35 seminomas showed the reverse; no seminoma was CD30 positive and CD117 negative.{11799147} Seminoma is SOX17 positive and SOX2 negative; see CD117.

### Systemic mastocytosis
Neoplastic mast cells expressed CD30 in 11 of 13 patients with advanced systemic mastocytosis and in 12 of 45 with indolent disease, while reactive mast cells did not express CD30 mRNA.{21186345} CD30 on mast cells is a minor diagnostic criterion for systemic mastocytosis in both the WHO 5th edition and ICC 2022, alongside CD25 and CD2.

### Brentuximab vedotin
In the phase 1 study of brentuximab vedotin in relapsed CD30-positive lymphomas, mostly Hodgkin lymphoma and ALCL, 17 of 45 patients had an objective response, including 6 of 12 at the 1.8 mg/kg dose.{21047225} In the ECHELON-2 trial of 452 patients with untreated CD30-positive peripheral T-cell lymphoma, brentuximab vedotin with CHP gave a median progression-free survival of 48.2 months against 20.8 months with CHOP.{30522922} Reports for treatment planning should state the estimated percentage of positive tumour cells.

## Negative or weak staining
| Diagnosis | CD30 | Other markers |
|---|---|---|
| **Lymphoid neoplasms** | | |
| Nodular lymphocyte predominant Hodgkin lymphoma | LP cells usually negative | CD20, OCT2, BOB1, EMA |
| Diffuse large B-cell lymphoma | Positive in about 14%{23343832} | CD20, PAX5, MUM1 |
| Transformed mycosis fungoides | Positive or negative{33769436} | CD3, CD4, loss of CD7 |
| **Germ cell tumours** | | |
| Seminoma | Usually negative{11799147} | CD117, SOX17, OCT3/4 |
| **Mast cell neoplasms** | | |
| Indolent systemic mastocytosis | Positive in a minority{21186345} | CD117, tryptase, CD25 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive immunoblasts are CD30 positive. In 18 biopsies of infectious mononucleosis that had raised concern for lymphoma, Reed-Sternberg-like cells were present in 8, and in all 8 they were CD30 positive and CD15 negative, with retained BOB1 and OCT2. Most immunoblasts were MUM1 positive and CD10 and BCL6 negative.{22627742} Other viral infections, drug reactions and lymphoid hyperplasias can give the same picture.
- CD30 is not lineage specific. A CD30-positive, CD45-negative anaplastic tumour may be ALCL, Hodgkin lymphoma, embryonal carcinoma or another malignancy, so add keratin, OCT3/4, SALL4, ALK and T-cell and B-cell markers.{2477085}{11799147}
- Decidualised endometrial stroma is strongly CD30 positive and should not be mistaken for an infiltrate of large lymphoid cells in endometrial or ectopic decidua.{8053487}
- Occasional CD30 staining has been reported in some non-lymphoid tumours, including carcinomas of the pancreas and thyroid and mesothelioma. Interpret it only within a full lineage panel.
- CD30 staining in Hodgkin lymphoma and ALCL is membranous with Golgi accentuation. Weak cytoplasmic staining without this pattern is less reliable.
- CD30 expression can fall after brentuximab vedotin, so a relapse biopsy may show less staining than the diagnostic sample.

## Synonyms
[[x-names]]
`,
  sources: {
    "2477085": article({
      pmid: "2477085",
      title: "BER-H2: a new anti-Ki-1 (CD30) monoclonal antibody directed at a formol-resistant epitope",
      journal: "Blood",
      year: 1989,
      doi: null,
    }),
    "8053487": article({
      pmid: "8053487",
      title: "High expression of the CD30 molecule in human decidual cells",
      journal: "Am J Pathol",
      year: 1994,
      doi: null,
    }),
    "21841159": article({
      pmid: "21841159",
      title:
        "EORTC, ISCL, and USCLC consensus recommendations for the treatment of primary cutaneous CD30-positive lymphoproliferative disorders: lymphomatoid papulosis and primary cutaneous anaplastic large-cell lymphoma",
      journal: "Blood",
      year: 2011,
      doi: "10.1182/blood-2011-05-351346",
    }),
    "33769436": article({
      pmid: "33769436",
      title: "Prognostic Significance of CD30 in Transformed Mycosis Fungoides",
      journal: "Am J Clin Pathol",
      year: 2021,
      doi: "10.1093/ajcp/aqaa261",
    }),
    "23343832": article({
      pmid: "23343832",
      title:
        "CD30 expression defines a novel subgroup of diffuse large B-cell lymphoma with favorable prognosis and distinct gene expression signature: a report from the International DLBCL Rituximab-CHOP Consortium Program Study",
      journal: "Blood",
      year: 2013,
      doi: "10.1182/blood-2012-10-461848",
    }),
    "11799147": article({
      pmid: "11799147",
      title: "CD30 and CD117 (c-kit) used in combination are useful for distinguishing embryonal carcinoma from seminoma",
      journal: "J Histochem Cytochem",
      year: 2002,
      doi: "10.1177/002215540205000216",
    }),
    "21186345": article({
      pmid: "21186345",
      title: "Aberrant expression of CD30 in neoplastic mast cells in high-grade mastocytosis",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2010.224",
    }),
    "21047225": article({
      pmid: "21047225",
      title: "Brentuximab vedotin (SGN-35) for relapsed CD30-positive lymphomas",
      journal: "N Engl J Med",
      year: 2010,
      doi: "10.1056/NEJMoa1002965",
    }),
    "30522922": article({
      pmid: "30522922",
      title:
        "Brentuximab vedotin with chemotherapy for CD30-positive peripheral T-cell lymphoma (ECHELON-2): a global, double-blind, randomised, phase 3 trial",
      journal: "Lancet",
      year: 2019,
      doi: "10.1016/S0140-6736(18)32984-2",
    }),
    "22627742": article({
      pmid: "22627742",
      title: "Infectious mononucleosis mimicking lymphoma: distinguishing morphological and immunophenotypic features",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2012.70",
    }),
  },
};
