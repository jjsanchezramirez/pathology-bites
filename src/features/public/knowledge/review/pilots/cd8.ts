import type { Pilot } from "./types";
import { article } from "./sources";

/** CD8 (/m/cd8): a drafted marker review, not yet reviewed. */
export const CD8: Pilot = {
  slug: "cd8",
  gene: "CD8A",
  markdown: `## Overview
CD8 is the co-receptor that binds MHC class I on antigen-presenting cells and marks the cytotoxic T-cell lineage. It is a dimer of CD8 alpha (*CD8A*) with either CD8 beta (*CD8B*) or a second alpha chain; both genes lie on 2p11.2. Conventional alpha beta cytotoxic T cells carry the alpha beta heterodimer, while NK cells, some gamma delta T cells and many intestinal intraepithelial lymphocytes carry the alpha alpha homodimer. The usual paraffin antibodies (for example C8/144B) recognise CD8 alpha and stain both forms. CD8 is read with CD4 and the cytotoxic granule proteins TIA1, granzyme B and perforin. Its uses are to assign a T-cell lymphoma to the cytotoxic group, to judge the CD4:CD8 balance of an infiltrate, and to recognise splenic littoral cells.

## Normal tissue
Membranous staining of about one third of peripheral T cells in the lymph node paracortex, splenic white pulp, tonsil and mucosa. Most intraepithelial lymphocytes of the small intestine and a subset of NK cells are positive. Cortical thymocytes co-express CD4 and CD8, and medullary thymocytes are single positive. The endothelial-like littoral cells that line the sinuses of the splenic red pulp are CD8 positive, a feature unique to the spleen. B cells, plasma cells and histiocytes are negative.

> Reactive CD8-positive T cells are present in nearly every lymphoid and inflammatory biopsy and serve as the internal positive control. In spleen, the red pulp sinus lining is a second control.

## Diagnostic use
### Primary cutaneous CD8-positive aggressive epidermotropic cytotoxic T-cell lymphoma
Of 17 cutaneous T-cell lymphomas with a CD8 phenotype, 8 formed a distinct group with generalised patches, plaques, papulonodules and tumours, strong epidermotropism with spongiosis, blistering or necrosis, spread to unusual sites such as lung, testis and central nervous system but not to lymph nodes, and a median survival of 32 months. The cells expressed CD3, CD8, CD7, CD45RA, beta F1 and TIA1, and often lost CD2 and CD5. The other 9 CD8-positive cases were mycosis fungoides, pagetoid reticulosis, lymphomatoid papulosis, CD30-positive large cell lymphoma or subcutaneous panniculitis-like T-cell lymphoma, with the course of those diseases.{10433941} The same name is used in WHO 5th edition and ICC 2022.

### Primary cutaneous acral CD8-positive T-cell lymphoproliferative disorder
This lesion was first described as a slowly growing nodule of the ear. In 4 index cases a dense, monomorphic dermal infiltrate of medium-sized T cells spared the epidermis behind a grenz zone, expressed TIA1 without granzyme B, lost other T-cell antigens and was clonal in all 3 cases tested, yet behaved indolently.{18043044} Dot-like Golgi staining for CD68 is characteristic. WHO 5th edition and ICC 2022 both classify it as a lymphoproliferative disorder rather than a lymphoma.

### Subcutaneous panniculitis-like T-cell lymphoma
In an EORTC study of 83 cases, the 63 alpha beta tumours were confined to the subcutis and had a CD4-negative, CD8-positive, CD56-negative, beta F1-positive phenotype. Their 5-year overall survival was 82%, falling to 46% in patients with haemophagocytic syndrome. The 20 gamma delta tumours were CD4 and CD8 negative, often involved the epidermis and dermis, and had a 5-year survival of 11%.{17934071} The name subcutaneous panniculitis-like T-cell lymphoma is now reserved for the CD8-positive alpha beta tumour, and the gamma delta cases are classified as primary cutaneous gamma delta T-cell lymphoma.

### Hepatosplenic T-cell lymphoma
In 21 patients, medium-sized cells filled the sinusoids of the splenic red pulp, liver and bone marrow. They were CD3 positive, CD5 negative, gamma delta TCR positive, TIA1 positive and granzyme B negative. Sixteen of 18 tested cases were CD4 and CD8 negative and 15 of 18 were CD56 positive; isochromosome 7q was found in 9 of 13.{12907441} A minority of cases are CD8 positive, and some are of alpha beta type.

### Monomorphic epitheliotropic intestinal T-cell lymphoma
In 18 Hong Kong cases first reported as type II enteropathy-associated T-cell lymphoma, the usual phenotype was CD3 positive, CD5 negative, CD4 negative, CD8 positive, CD56 positive and TIA1 positive, with gamma delta TCR in 78%. The adjacent mucosa showed intraepithelial lymphocytosis without enteropathy.{21921780} The entity now has the same name in WHO 5th edition and ICC 2022. Enteropathy-associated T-cell lymphoma is more often CD8 and CD56 negative.

### Mycosis fungoides
Classic mycosis fungoides is a CD4-positive lymphoma, and a low proportion of CD8-positive cells among epidermotropic T cells supports it. In 30 mycosis fungoides biopsies compared with 28 inflammatory dermatoses, the CD8:CD3 ratio was lower in mycosis fungoides, and the difference was greater in the epidermis than in the dermis.{13679448} The ratio is supportive only and must be read with morphology and clonality. A CD8-positive phenotype occurs in mycosis fungoides, particularly in the hypopigmented form of children and adolescents. Nine of 15 hypopigmented cases had a predominantly CD8-positive infiltrate, and the microdissected epidermotropic CD8-positive cells were clonal.{11914622} Survival in hypopigmented mycosis fungoides was comparable with classic disease,{11914622} and the clinical presentation separates CD8-positive mycosis fungoides from the aggressive epidermotropic lymphoma.

### T-cell large granular lymphocytic leukaemia
The neoplastic cells are usually CD3, CD8, CD57 and TIA1 positive. In bone marrow biopsies from 36 patients, interstitial clusters of at least 8 CD8-positive cells were seen in 83% compared with 36% of 25 controls, and intrasinusoidal linear arrays of CD8, TIA1 or granzyme B positive cells were seen in 67% of cases and in no controls. CD56 and CD57 staining did not help.{11756181} WHO 5th edition uses T-large granular lymphocytic leukaemia, and ICC 2022 uses T-cell large granular lymphocytic leukaemia.

### CD4:CD8 ratio in other settings
- Bronchoalveolar lavage: a raised CD4:CD8 ratio supports sarcoidosis. A meta-analysis of 16 studies with 1,885 subjects found a pooled sensitivity of 70% and specificity of 83%.{27428439} Cut-offs near 3.5 are widely used, and a normal ratio does not exclude the disease.
- HIV infection: CD8-positive T cells expand in blood and tissue as CD4 cells fall. Diffuse infiltrative lymphocytosis syndrome is a CD8-rich infiltrate of salivary glands, lung and kidney in HIV infection that can mimic Sjögren syndrome or lymphoma.

### Splenic vascular lesions
Normal littoral cells are CD8 positive, but littoral cell angioma is not. In a study of 22 splenic vascular tumours, all 6 littoral cell angiomas had a CD34-negative, CD68-positive, CD21-positive, CD8-negative phenotype, while both splenic hamartomas were CD8 positive and CD21 and CD68 negative. Two of 4 angiosarcomas were also CD8 positive.{9236839}

## Negative or weak staining
| Diagnosis | CD8 | Other markers |
|---|---|---|
| **T-cell and NK-cell neoplasms** | | |
| Mycosis fungoides, classic | Negative on tumour cells; low epidermal CD8:CD3 ratio{13679448} | CD4, CD3; CD7 often lost |
| Hepatosplenic T-cell lymphoma | Usually negative (16 of 18){12907441} | CD3, CD56, TIA1, TCR delta |
| Primary cutaneous gamma delta T-cell lymphoma | Usually negative{17934071} | CD56, TCR delta, cytotoxic markers |
| Enteropathy-associated T-cell lymphoma | Usually negative | CD3, CD30 (variable), CD103 |
| Extranodal NK/T-cell lymphoma | Usually negative | CD56, cytoplasmic CD3, EBER |
| **Spleen** | | |
| Littoral cell angioma | Negative{9236839} | CD31, CD68, CD21, CD163 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reactive CD8-rich infiltrates are common. Drug eruptions, lichenoid and interface dermatitis, pityriasis lichenoides, lupus and viral infections, including acute EBV infection, can show dense CD8-positive T cells with atypia. Clonality, antigen loss and the clinical picture are needed before a cytotoxic lymphoma is diagnosed.
- A CD8 phenotype in a cutaneous T-cell lymphoma is not a diagnosis by itself. CD8-positive cases of mycosis fungoides, pagetoid reticulosis and lymphomatoid papulosis keep the behaviour of those diseases.{10433941}
- Loss of CD4 and CD8, or co-expression of both, in a mature T-cell population supports neoplasia but is shown more reliably by flow cytometry than by single stains on sections. Cortical thymocytes and T-lymphoblastic neoplasms are normally double positive.
- A CD8-negative lining in a splenic vascular lesion favours littoral cell angioma; CD8 positivity favours splenic hamartoma.{9236839}
- Do not count CD8-positive littoral cells as an increase in T cells when judging red pulp infiltrates in a splenectomy.

## Synonyms
[[x-names]]
`,
  sources: {
    "10433941": article({
      pmid: "10433941",
      title:
        "Primary cutaneous CD8-positive epidermotropic cytotoxic T cell lymphomas. A distinct clinicopathological entity with an aggressive clinical behavior",
      journal: "Am J Pathol",
      year: 1999,
      doi: "10.1016/S0002-9440(10)65144-9",
    }),
    "18043044": article({
      pmid: "18043044",
      title: "Indolent CD8-positive lymphoid proliferation of the ear: a distinct primary cutaneous T-cell lymphoma?",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e318068b527",
    }),
    "17934071": article({
      pmid: "17934071",
      title:
        "Subcutaneous panniculitis-like T-cell lymphoma: definition, classification, and prognostic factors: an EORTC Cutaneous Lymphoma Group Study of 83 cases",
      journal: "Blood",
      year: 2008,
      doi: "10.1182/blood-2007-04-087288",
    }),
    "12907441": article({
      pmid: "12907441",
      title: "Hepatosplenic gammadelta T-cell lymphoma is a rare clinicopathologic entity with poor outcome: report on a series of 21 patients",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2003-05-1675",
    }),
    "21921780": article({
      pmid: "21921780",
      title: "Type II enteropathy-associated T-cell lymphoma: a distinct aggressive lymphoma with frequent γδ T-cell receptor expression",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e318222dfcd",
    }),
    "13679448": article({
      pmid: "13679448",
      title: "Value of the CD8-CD3 ratio for the diagnosis of mycosis fungoides",
      journal: "Mod Pathol",
      year: 2003,
      doi: "10.1097/01.MP.0000084112.81779.BB",
    }),
    "11914622": article({
      pmid: "11914622",
      title: "Hypopigmented mycosis fungoides: frequent expression of a CD8+ T-cell phenotype",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200204000-00006",
    }),
    "11756181": article({
      pmid: "11756181",
      title: "Distinct bone marrow findings in T-cell granular lymphocytic leukemia revealed by paraffin section immunoperoxidase stains for CD8, TIA-1, and granzyme B",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.1.268",
    }),
    "27428439": article({
      pmid: "27428439",
      title: "Diagnostic Performance of Bronchoalveolar Lavage Fluid CD4/CD8 Ratio for Sarcoidosis: A Meta-analysis",
      journal: "EBioMedicine",
      year: 2016,
      doi: "10.1016/j.ebiom.2016.04.024",
    }),
    "9236839": article({
      pmid: "9236839",
      title: "Splenic vascular tumors: a histologic, immunophenotypic, and virologic study",
      journal: "Am J Surg Pathol",
      year: 1997,
      doi: "10.1097/00000478-199707000-00011",
    }),
  },
};
