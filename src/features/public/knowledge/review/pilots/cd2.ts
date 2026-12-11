import type { Pilot } from "./types";
import { article } from "./sources";

/** CD2 (/m/protein-cd2): a drafted marker review, not yet reviewed. */
export const CD2: Pilot = {
  slug: "protein-cd2",
  gene: "CD2",
  markdown: `## Overview
CD2 is a transmembrane glycoprotein of the immunoglobulin superfamily, encoded by *CD2* on 1p13. It was described as T11, as lymphocyte function-associated antigen 2 (LFA-2) and as the sheep erythrocyte rosette receptor. It appears early in thymocyte development and is present on all mature T cells, and it binds LFA-3 (CD58) with high affinity to mediate adhesion and costimulation.{2951597} NK cells also express CD2. It is one of the pan-T-cell antigens read with CD3, CD5 and CD7 (see CD3, CD5 and CD7), and it is retained more often than CD5 or CD7 in mature T-cell neoplasms. Outside lymphoid cells, CD2 is aberrantly expressed by neoplastic mast cells and by a subset of acute myeloid leukaemias, the microgranular variant of acute promyelocytic leukaemia in particular. Staining is membranous; paraffin antibodies work, but flow cytometry is more sensitive for dim expression.

## Normal tissue
Membranous staining of T cells in the paracortex and interfollicular zones of lymph nodes, the thymic cortex and medulla, the splenic periarteriolar sheaths and intraepithelial and lamina propria T cells. NK cells are positive, and in tissue they are seen as scattered positive cells without surface CD3. B cells, plasma cells, granulocytes, monocytes and normal or reactive mast cells are negative.

> Background T cells are the internal positive control in almost every lymphoid sample. In a marrow trephine stained for mast cell aberrancy, the T cells are positive and reactive mast cells are negative, so both controls are on the slide.

## Diagnostic use
### Mature T-cell lymphomas
- CD2 is part of the panel used to show T-cell lineage and to look for antigen loss. Loss of CD5 or CD7 is the usual aberrancy in peripheral T-cell lymphoma (see CD5 and CD7); CD2 and CD3 are lost less often, and their loss is stronger evidence of neoplasia because reactive T cells rarely lose them.
- Anaplastic large cell lymphoma often lacks several T-cell antigens. In 35 primary cutaneous anaplastic large cell lymphomas, CD2 was positive in 78% of 27 tested, CD3 in 62% of 34 and CD5 in 48% of 31, and 31% lacked several T-cell markers at once.{24394302} CD2 is therefore useful in a CD30-positive tumour that is CD3 negative (see CD30 and CD3).
- Classic mycosis fungoides is CD2, CD3, CD4 and CD5 positive, with frequent loss or dimming of CD7. In the WHO 5th edition, loss of CD2 and CD5, reduced CD4 and loss of TCR beta are described in advanced disease. The name is the same in the ICC 2022. Loss of CD2 in an early patch lesion is uncommon and should be interpreted only when it is confined to the atypical epidermotropic cells.

### Extranodal NK/T-cell lymphoma
- The typical phenotype is CD2 positive, cytoplasmic CD3 epsilon positive, surface CD3 negative and CD56 positive, with cytotoxic granule proteins and EBV-encoded small RNA (EBER) in most tumour cells. In 84 cases on a tissue microarray, CD2 was positive in 93% of 74 tested, compared with CD3 in 84%, CD56 in 58%, CD30 in 35% and CD5 in 27%; EBV was found in 87%.{18701406}
- CD2 is more sensitive than CD56 in this lymphoma, so a CD56-negative tumour with the right morphology, cytotoxic markers and EBER remains in the category (see CD56). The polyclonal or epsilon-chain CD3 antibodies used on paraffin sections detect cytoplasmic CD3 and do not separate NK from T lineage (see CD3).
- Extranodal NK/T-cell lymphoma is the WHO 5th edition name; the ICC 2022 name (extranodal NK/T-cell lymphoma, nasal type) was not checked against the ICC text.

### Aggressive NK-cell leukaemia
Aggressive NK-cell leukaemia (WHO 5th edition; ICC 2022 name not checked against the ICC text) shares the CD2-positive, surface CD3-negative, CD56-positive NK phenotype. In 12 cases from one centre, the neoplastic cells were CD56 and CD94 positive and surface CD3, CD5 and CD57 negative in all, CD2 positive in 10 of 12, CD16 positive in 5 of 7 and CD7 positive in 6 of 11. EBER was positive in 9 of 12, and median survival was 2 months.{32590457} The presentation in blood, marrow, liver and spleen, rather than the phenotype, separates it from extranodal NK/T-cell lymphoma.

### T-lymphoblastic leukaemia/lymphoma
Lymphoblasts of T lineage express cytoplasmic CD3 with variable CD1a, CD2, CD5, CD7, CD4 and CD8, together with TdT or CD34. CD7 is the most consistently expressed pan-T-cell antigen and CD2 is common but not constant. Early T-precursor lymphoblastic leukaemia is defined by absent CD1a and CD8, absent or dim CD5 and expression of stem cell or myeloid antigens, and CD2 is not part of its definition. CD2, CD7 and CD56 without cytoplasmic CD3 also raise the rare NK-lymphoblastic leukaemia/lymphoma, which requires exclusion of blastic plasmacytoid dendritic cell neoplasm.

### Systemic mastocytosis
- Reactive mast cells lack CD2. In indolent systemic mastocytosis, flow cytometry of marrow showed constant CD2 and CD25 on mast cells, both absent from all normal controls.{9531582}
- In both the WHO 5th edition and the ICC 2022, expression of CD25, CD2 or CD30 by mast cells in marrow or another extracutaneous organ counts as one minor criterion; the three markers carry equal weight and any one is enough. CD30 was added by the 2020 consensus conference.{34901755} The ICC wording was not checked against the ICC text.
- CD2 adds little to CD25. In 886 marrow samples studied by flow cytometry, the combined CD25 or CD2 criterion had a sensitivity of 100% and a specificity of 99.0%, while CD25 alone had the same sensitivity and a specificity of 99.2%. Adding CD2 did not raise sensitivity and lowered specificity, and the phenotypic criterion was less sensitive in tissues other than marrow.{22222639}
- In well-differentiated systemic mastocytosis the mast cells are round and fully granulated. In 33 such patients, marrow mast cells were CD30 positive with absent (79%) or low (21%) CD25, CD2 or both, and only 30% carried a *KIT* mutation.{26100086}
- The CD117 and tryptase aggregates of the major criterion and the CD25 and CD30 data are given under CD117, CD25 and CD30.

### Acute myeloid leukaemia
- CD2 is expressed by a subset of acute promyelocytic leukaemias (WHO 5th edition: acute promyelocytic leukaemia with *PML::RARA* fusion; ICC 2022: APL with t(15;17)(q24.1;q21.2)/*PML::RARA*). In 196 molecularly confirmed cases, CD2 was found in 28% and CD34 in 23%. Both were associated with the microgranular (M3v) morphology and the bcr3 isoform, and the two could be co-expressed on the same cells.{9734655}
- In 38 cases, 32% were CD34 positive. Of these, 83% were CD2 positive and 75% had microgranular or hypogranular morphology, against 15% CD2 positivity in CD34-negative cases.{11279655}
- CD2 on a myeloid population with low side scatter, CD34 and absent HLA-DR raises microgranular acute promyelocytic leukaemia. It is a prompt for urgent *PML::RARA* testing and is not lineage evidence for a T-cell or mixed phenotype leukaemia (see HLA-DR and CD13).

## Negative or weak staining
| Diagnosis | CD2 | Other markers |
|---|---|---|
| **Mature T-cell neoplasms** | | |
| Primary cutaneous anaplastic large cell lymphoma | Negative in 22% of 27{24394302} | CD30, CD4, cytotoxic markers |
| Advanced-stage mycosis fungoides | Lost in a subset | CD3, CD4; CD7 often lost |
| **NK-cell neoplasms** | | |
| Extranodal NK/T-cell lymphoma | Negative in 7% of 74{18701406} | Cytoplasmic CD3, TIA-1, granzyme B, EBER |
| Aggressive NK-cell leukaemia | Negative in 2 of 12{32590457} | CD56, CD94, EBER |
| **Mast cell lesions** | | |
| Reactive mast cells | Negative{9531582} | Tryptase, CD117 |
| Well-differentiated systemic mastocytosis | Absent or low{26100086} | CD30 |
| **Myeloid neoplasms** | | |
| Hypergranular acute promyelocytic leukaemia | Usually negative; CD2 is associated with microgranular morphology{9734655} | MPO, CD13, CD33; HLA-DR and CD34 negative |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD2 is not lineage specific. Mast cells in systemic mastocytosis, microgranular acute promyelocytic leukaemia and some other acute myeloid leukaemias express it.{9734655}{22222639} A CD2-positive blast population needs myeloid markers before T lineage is assigned.
- In marrow sections, T cells within and around mast cell aggregates are CD2 positive and can be mistaken for aberrant mast cells. Confirm co-expression with tryptase or CD117 by double staining or serial sections, and prefer CD25 and CD30, since CD2 adds little sensitivity.{22222639}
- A negative CD2 stain does not exclude systemic mastocytosis. Well-differentiated systemic mastocytosis is often CD2 and CD25 negative or low, and CD30 is the more useful marker there.{26100086}
- CD2 with cytoplasmic CD3 and CD56 is shared by NK cells and NK-cell neoplasms. EBER, cytotoxic markers, the clinical setting and T-cell receptor clonality are needed to separate extranodal NK/T-cell lymphoma, aggressive NK-cell leukaemia and NK-like T-cell lymphomas.{18701406}
- Paraffin immunohistochemistry is less sensitive than flow cytometry for dim CD2. A weak or partial tissue stain is not the same as antigen loss; compare intensity with background T cells on the same slide.

## Synonyms
[[x-names]]
`,
  sources: {
    "2951597": article({
      pmid: "2951597",
      title: "The T lymphocyte glycoprotein CD2 binds the cell surface ligand LFA-3",
      journal: "Nature",
      year: 1987,
      doi: "10.1038/326400a0",
    }),
    "24394302": article({
      pmid: "24394302",
      title: "Phenotypic variability in primary cutaneous anaplastic large T-cell lymphoma: a study on 35 patients",
      journal: "Am J Dermatopathol",
      year: 2014,
      doi: "10.1097/DAD.0b013e3182a5683a",
    }),
    "18701406": article({
      pmid: "18701406",
      title: "Immunohistochemical characterization of nasal-type extranodal NK/T-cell lymphoma using a tissue microarray: an analysis of 84 cases",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/V561QTM6854W4WAV",
    }),
    "32590457": article({
      pmid: "32590457",
      title: "Genomic and Immunophenotypic Landscape of Aggressive NK-Cell Leukemia",
      journal: "Am J Surg Pathol",
      year: 2020,
      doi: "10.1097/PAS.0000000000001518",
    }),
    "9531582": article({
      pmid: "9531582",
      title: "Indolent systemic mast cell disease in adults: immunophenotypic characterization of bone marrow mast cells and its diagnostic implications",
      journal: "Blood",
      year: 1998,
      doi: null,
    }),
    "34901755": article({
      pmid: "34901755",
      title: "Updated Diagnostic Criteria and Classification of Mast Cell Disorders: A Consensus Proposal",
      journal: "Hemasphere",
      year: 2021,
      doi: "10.1097/HS9.0000000000000646",
    }),
    "22222639": article({
      pmid: "22222639",
      title: "Immunophenotyping in systemic mastocytosis diagnosis: 'CD25 positive' alone is more informative than the 'CD25 and/or CD2' WHO criterion",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2011.192",
    }),
    "26100086": article({
      pmid: "26100086",
      title: "Clinical, immunophenotypic, and molecular characteristics of well-differentiated systemic mastocytosis",
      journal: "J Allergy Clin Immunol",
      year: 2016,
      doi: "10.1016/j.jaci.2015.05.008",
    }),
    "9734655": article({
      pmid: "9734655",
      title:
        "Immunophenotype of adult and childhood acute promyelocytic leukaemia: correlation with morphology, type of PML gene breakpoint and clinical outcome. A cooperative Italian study on 196 cases",
      journal: "Br J Haematol",
      year: 1998,
      doi: "10.1046/j.1365-2141.1998.00871.x",
    }),
    "11279655": article({
      pmid: "11279655",
      title: "CD34-positive acute promyelocytic leukemia is associated with leukocytosis, microgranular/hypogranular morphology, expression of CD2 and bcr3 isoform",
      journal: "Am J Hematol",
      year: 2001,
      doi: "10.1002/ajh.1073",
    }),
  },
};
