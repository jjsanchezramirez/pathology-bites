import type { Pilot } from "./types";
import { article } from "./sources";

/** CD3 (/m/cd3): a drafted marker review, not yet reviewed. */
export const CD3: Pilot = {
  slug: "cd3",
  gene: "CD3E",
  markdown: `## Overview
CD3 is the signalling complex that sits beside the T-cell receptor (TCR) on the T-cell surface. It is made of gamma, delta, epsilon and zeta chains, encoded by *CD3G*, *CD3D* and *CD3E* on 11q23 and *CD247* on 1q24. The antibodies used on paraffin sections, both the rabbit polyclonal and the common monoclonal clones, recognise the cytoplasmic tail of the epsilon chain (*CD3E*), so they detect surface and cytoplasmic CD3 alike. CD3 is the most lineage-specific of the pan-T-cell markers and is the backbone of every T-cell and NK-cell panel. It is read with CD2, CD5, CD7, CD4 and CD8, and loss of one or more of these is a common clue to a neoplastic T-cell population.

## Normal tissue
Mature T cells show membranous and cytoplasmic staining in the paracortex and interfollicular zones of lymph nodes, the periarteriolar sheaths of the spleen, scattered cells within germinal centres and mantle zones, and intraepithelial lymphocytes of the gut and skin. Cortical and medullary thymocytes are positive. NK cells lack the surface TCR and CD3 complex but contain cytoplasmic CD3 epsilon, so they stain with epsilon-directed antibodies. B cells, plasma cells, histiocytes and epithelial cells are negative.

> Reactive T cells are present in almost every lymphoid biopsy and are the internal positive control. A CD3-negative tumour should have well-stained background T cells before the result is accepted.

## Diagnostic use
### Detection in paraffin sections
A rabbit antibody raised against a 13-amino acid peptide from the cytoplasmic domain of CD3 epsilon stained normal T cells strongly in formalin-fixed, paraffin-embedded tissue. In 96 previously phenotyped T-cell lymphomas the paraffin results closely matched those on frozen sections.{2531171} Epsilon-directed antibodies remain the standard reagents.

### Surface versus cytoplasmic CD3
Flow cytometry separates surface CD3 (sCD3) from cytoplasmic CD3 (cCD3), while immunohistochemistry on tissue sections usually cannot. Mature alpha beta and gamma delta T cells express both. NK cells and their tumours express cCD3 epsilon without sCD3. In 34 nasal-type NK/T-cell lymphomas arising outside the nose, the usual phenotype was CD2 positive, CD56 positive, CD3 epsilon positive in paraffin and negative for surface CD3 (Leu4), and 94% harboured EBV.{9192774}

### Extranodal NK/T-cell lymphoma
The WHO 5th edition names this entity extranodal NK/T-cell lymphoma; the International Consensus Classification (ICC 2022) keeps the older name extranodal NK/T-cell lymphoma, nasal type. Tumour cells are cCD3 positive, sCD3 negative, CD56 positive, CD5 negative and positive for TIA1, granzyme B or perforin, with EBER in nearly every cell. Some cases are of true T-cell lineage and express a TCR. A CD3 stain that is positive in a CD56-positive, EBER-positive angiocentric infiltrate does not mean the tumour is of T-cell lineage; see CD56.

### T-lymphoblastic leukaemia/lymphoma
In both classifications cCD3 is the lineage-defining T-cell marker of T-lymphoblastic leukaemia/lymphoma, with TdT, CD1a, CD34 or CD99 showing immaturity. sCD3 is present in a subset. Early T-precursor ALL (a type of T-ALL in WHO 5th edition and a separate entity in ICC 2022) is cCD3 positive but lacks CD1a and CD8, has absent or dim CD5 and expresses myeloid or stem cell markers. cCD3 can be dim in this group, which matters when acute undifferentiated leukaemia is in the differential. For T-lineage assignment in mixed phenotype acute leukaemia, cCD3 must be bright, close to the intensity of residual mature T cells by flow cytometry.

### Peripheral T-cell lymphomas
Loss of one or more pan-T-cell antigens is common in mature T-cell lymphomas. In 148 PTCL, NOS and 45 angioimmunoblastic cases, loss of CD5 or CD7 was the usual aberrancy, regardless of subtype.{16636342} CD3 itself is retained more often than CD5 or CD7. Anaplastic large cell lymphoma (ALCL) is the main exception. Only 2 of 47 ALCLs expressed TCR beta protein, compared with 27 of 29 other PTCLs, and both TCR-positive ALCLs lacked CD3 and ZAP-70.{15297316} Among 67 ALK-positive ALCLs, CD3 was positive in 92% of CD8-positive tumours but in only 24% of CD8-negative ones.{32032618} A CD30-positive anaplastic tumour that is CD3 negative still needs CD2, CD4, CD5, CD43, cytotoxic markers and ALK before T-cell lineage is excluded; see CD30.

### Mycosis fungoides and Sézary syndrome
Epidermotropic CD3-positive, usually CD4-positive T cells are the substrate of mycosis fungoides. CD7 is the antigen most often lost. In an EORTC study of erythrodermic biopsies, CD7 was expressed by fewer than half of the T cells in 33 of 51 Sézary syndrome cases (65%) but in only 2 of 35 erythrodermic inflammatory dermatoses (6%).{25864856} Loss of CD2, CD3 or CD5 is less frequent and is more often seen in tumour-stage disease. Antigen loss supports the diagnosis only when it is clearly confined to the atypical epidermotropic cells.

### Reactive T-cell background in B-cell and Hodgkin lymphomas
In classic Hodgkin lymphoma and nodular lymphocyte predominant Hodgkin lymphoma (WHO 5th edition; nodular lymphocyte predominant B-cell lymphoma in ICC 2022), CD3 shows the T-cell rich background and the rosettes of T cells around the neoplastic cells. In NLPHL the rosetting T cells are mostly CD4 and PD1 positive. In T-cell/histiocyte-rich large B-cell lymphoma, scattered large B cells sit in a diffuse background of small T cells and histiocytes. In 12 such cases the background T cells were more often CD8 and TIA1 positive than CD57 positive, a profile that helps separate it from NLPHL.{12207783}

### Aberrant CD3 in non-T-cell neoplasms
Hodgkin and Reed-Sternberg cells rarely express T-cell antigens. In 259 classic Hodgkin lymphomas, 12 (5%) expressed at least one T-cell marker, but only 2 expressed CD3, and fewer than 1% had a clonal TCR gamma rearrangement.{16056244} CD3 in diffuse large B-cell lymphoma is very rare. A review of 33 cases found that CD3 was cytoplasmic in 78.6% and often weak and partial, and that 57.1% of tested cases were EBV positive.{27431583} B-cell transcription factors (PAX5, OCT2, BOB1) and clonality studies assign lineage in such cases.

## Negative or weak staining
| Diagnosis | CD3 | Other markers |
|---|---|---|
| **T-cell and NK-cell neoplasms** | | |
| ALCL, ALK-positive and ALK-negative | Often negative{15297316}{32032618} | CD30, CD2, CD4, CD43, cytotoxic markers, ALK |
| Mycosis fungoides, tumour stage | Occasionally lost | CD2, CD5, CD4; CD7 often lost{25864856} |
| Extranodal NK/T-cell lymphoma | cCD3 positive, sCD3 negative{9192774} | CD56, cytotoxic markers, EBER |
| Early T-precursor ALL | cCD3 positive, sometimes dim | TdT, CD7, CD34, CD117 |
| **B-cell and Hodgkin lymphomas** | | |
| Classic Hodgkin lymphoma | Rarely positive in HRS cells{16056244} | CD30, CD15, PAX5 (weak) |
| Diffuse large B-cell lymphoma | Rarely positive, usually cytoplasmic{27431583} | CD20, PAX5, EBER |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A cCD3-positive, cytotoxic, EBER-positive infiltrate is not always neoplastic. Nine young patients with acute EBV infection of the upper aerodigestive tract had diffuse cCD3-positive cytotoxic, CD56-negative T cells, most of them EBV infected; the TCR was polyclonal in all 5 cases tested and all resolved without chemotherapy.{30488123}
- Tissue immunohistochemistry cannot reliably separate sCD3 from cCD3. NK-cell tumours and many T-lymphoblastic neoplasms stain in paraffin, so CD3 positivity alone does not establish a mature T-cell lymphoma.{9192774}
- Absent CD3 does not exclude T-cell lineage. ALCL frequently lacks CD3 and the TCR.{15297316} Check CD2, CD4, CD5, CD7, CD43 and cytotoxic markers.
- Judge antigen loss against the reactive T cells in the same section. Weak staining that affects every T cell is a technical problem, not loss.
- Rare B-cell lymphomas, especially EBV-positive ones, and rare Hodgkin lymphomas express CD3. Confirm lineage with B-cell transcription factors and, if needed, clonality testing.{27431583}{16056244}

## Synonyms
[[x-names]]
`,
  sources: {
    "2531171": article({
      pmid: "2531171",
      title: "Detection of T cells in paraffin wax embedded tissue using antibodies against a peptide sequence from the CD3 antigen",
      journal: "J Clin Pathol",
      year: 1989,
      doi: "10.1136/jcp.42.11.1194",
    }),
    "9192774": article({
      pmid: "9192774",
      title: "Nonnasal lymphoma expressing the natural killer cell marker CD56: a clinicopathologic study of 49 cases of an uncommon aggressive neoplasm",
      journal: "Blood",
      year: 1997,
      doi: null,
    }),
    "16636342": article({
      pmid: "16636342",
      title: "Marker expression in peripheral T-cell lymphoma: a proposed clinical-pathologic prognostic score",
      journal: "J Clin Oncol",
      year: 2006,
      doi: "10.1200/JCO.2005.03.6327",
    }),
    "15297316": article({
      pmid: "15297316",
      title: "Anaplastic large cell lymphomas lack the expression of T-cell receptor molecules or molecules of proximal T-cell receptor signaling",
      journal: "Blood",
      year: 2004,
      doi: "10.1182/blood-2004-03-1037",
    }),
    "32032618": article({
      pmid: "32032618",
      title:
        "CD8 expression in anaplastic large cell lymphoma correlates with noncommon morphologic variants and T-cell antigen expression suggesting biological differences with CD8-negative anaplastic large cell lymphoma",
      journal: "Hum Pathol",
      year: 2020,
      doi: "10.1016/j.humpath.2020.01.005",
    }),
    "25864856": article({
      pmid: "25864856",
      title:
        "Histopathological and immunophenotypical criteria for the diagnosis of Sézary syndrome in differentiation from other erythrodermic skin diseases: a European Organisation for Research and Treatment of Cancer (EORTC) Cutaneous Lymphoma Task Force Study of 97 cases",
      journal: "Br J Dermatol",
      year: 2015,
      doi: "10.1111/bjd.13832",
    }),
    "12207783": article({
      pmid: "12207783",
      title: "T-cell/histiocyte-rich large B-cell lymphoma is a disseminated aggressive neoplasm: differential diagnosis from Hodgkin's lymphoma",
      journal: "Histopathology",
      year: 2002,
      doi: "10.1046/j.1365-2559.2002.01466.x",
    }),
    "16056244": article({
      pmid: "16056244",
      title: "Rare expression of T-cell markers in classical Hodgkin's lymphoma",
      journal: "Mod Pathol",
      year: 2005,
      doi: "10.1038/modpathol.3800473",
    }),
    "27431583": article({
      pmid: "27431583",
      title:
        "Epstein-Barr virus-negative diffuse large B cell lymphoma with aberrant expression of CD3 and other T cell-associated antigens: report of three cases with a review of the literature",
      journal: "Ann Hematol",
      year: 2016,
      doi: "10.1007/s00277-016-2749-0",
    }),
    "30488123": article({
      pmid: "30488123",
      title:
        "Acute Epstein-Barr virus-positive cytotoxic T cell lymphoid hyperplasia in the upper aerodigestive tract, mimicking extranodal natural killer/T cell lymphoma, nasal type",
      journal: "Virchows Arch",
      year: 2019,
      doi: "10.1007/s00428-018-2498-7",
    }),
  },
};
