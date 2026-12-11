import type { Pilot } from "./types";
import { article } from "./sources";

/** IDH1 p.R132H (/m/idh1-p-r132h-antibody): a drafted marker review, not yet reviewed. */
export const IDH1R132H: Pilot = {
  slug: "idh1-p-r132h-antibody",
  gene: "IDH1",
  markdown: `## Overview
Isocitrate dehydrogenase 1 (IDH1) is a cytosolic NADP+-dependent enzyme encoded by *IDH1* on 2q34. Heterozygous hotspot mutations at arginine 132 give the enzyme a new activity that produces the oncometabolite 2-hydroxyglutarate. The mitochondrial homologue IDH2 is mutated at the equivalent residue, arginine 172. Clone H09 is a mouse monoclonal antibody specific for the p.R132H mutant protein, which it detects on western blots and in formalin-fixed tissue.{19798509} It does not react with wild-type IDH1, other codon 132 variants (R132C, R132G, R132S, R132L) or IDH2 mutations. A negative stain therefore means "no R132H", not "IDH wild type". Positive tumour cells show strong cytoplasmic and weaker nuclear staining.{19903171}

## Normal tissue
No normal cell carries the mutation, so non-neoplastic brain, vessels and inflammatory cells are negative. Reactive astrocytes in gliosis do not stain.{19903171}

> Entrapped non-neoplastic brain is the internal negative control. A sequencing-confirmed IDH1 R132H glioma is the external positive control; there is no internal positive control.

## Diagnostic use
### Diffuse gliomas
- In 345 brain tumours, 122 showed staining. Against direct sequencing of 186 cases, the first comparison agreed in 177, and genetic retesting resolved all nine discrepancies in favour of immunohistochemistry.{19903171}
- In 1,010 diffuse gliomas, *IDH1* mutations were present in 72.7% of grade 2 and 64.0% of grade 3 astrocytomas, and in 82.0% of grade 2 and 69.5% of grade 3 oligodendrogliomas. *IDH2* mutations were found in 0.9% of grade 2 and grade 3 astrocytomas and in 4.7% and 5.2% of grade 2 and grade 3 oligodendrogliomas. R132C was associated with astrocytoma, and *IDH2* mutations occurred mainly in oligodendroglial tumours.{19554337}
- A positive stain establishes IDH-mutant status in a diffuse glioma. Astrocytoma, IDH-mutant, usually also shows loss of nuclear ATRX and a mutant p53 pattern (see p53). Oligodendroglioma, IDH-mutant and 1p/19q-codeleted, retains ATRX and requires molecular confirmation of the codeletion. For *CDKN2A/B* deletion in grading IDH-mutant astrocytoma, see p16.
- Positive staining separates IDH-mutant diffuse glioma from pilocytic astrocytoma and ependymoma, which are negative.{19903171}

### Share of R132H and when to sequence
R132H is the most frequent IDH mutation in gliomas; other *IDH1* and *IDH2* mutations make up about 10%.{31758617} About 80% of IDH mutations in primary infratentorial IDH-mutant astrocytomas are not R132H, most often IDH1 R132C or R132G and IDH2 R172S or R172G, and these tumours less often lose ATRX.{32776277} When R132H staining is negative in a diffuse glioma of a patient younger than 55 years, sequencing of *IDH1* codon 132 and *IDH2* codon 172 is required before the tumour is called IDH wild type. In patients aged 55 years or older, IDH-mutant gliomas and non-canonical mutations in glioblastoma are uncommon. In one series of patients in this age group, non-canonical mutations were still found in 2 of 54 R132H-negative lower-grade gliomas, and sequencing of immunonegative lower-grade tumours was recommended.{31758617}

### Infiltrating single cells and reactive gliosis
H09 detects single infiltrating tumour cells and separates the infiltrating edge of an IDH-mutant glioma from reactive gliosis.{19798509}{19903171} A few strongly positive cells among reactive astrocytes support infiltration by glioma in a small or peripheral biopsy. A negative result does not exclude infiltration by an IDH-wildtype or non-R132H glioma; Ki-67, p53, ATRX and molecular testing are then needed.

### Myeloid neoplasms
*IDH1* mutations occur in a subset of acute myeloid leukaemia and myelodysplastic neoplasms, and they are usually detected by sequencing panels, which also find R132C and *IDH2* variants. In one series, all 49 initial diagnostic specimens with R132H (30 acute myeloid leukaemias, 10 myelodysplastic syndromes, 4 MDS/MPN and 5 MPN) stained, and all 11 wild-type cases and 30 cases with non-R132H *IDH1* mutations were negative. Immature and mature myeloid cells stained, while erythroid precursors, lymphoid cells, endothelium and osteoblasts were negative. In follow-up marrows, up to 25% of cells stained in 8 of 20 cases that were negative by PCR, all from patients with a known R132H mutation.{29635257}

### Cholangiocarcinoma
*IDH1* and *IDH2* mutations were found in 9 of 40 (23%) intrahepatic cholangiocarcinomas and in none of 22 extrahepatic cholangiocarcinomas or 25 gallbladder carcinomas.{22180306} R132H is a minority of the *IDH1* mutations in this tumour, so sequencing, not H09 staining, is used to select patients for IDH inhibitor therapy.

### Chondrosarcoma and other cartilaginous tumours
In about 1,200 mesenchymal tumours, *IDH1* or *IDH2* mutations were found only in central and periosteal cartilaginous tumours, in at least 56% of these, from enchondroma to dedifferentiated chondrosarcoma. About 40% of the mutations were R132C, and the ratio of *IDH1* to *IDH2* mutations was 10.6 to 1. No mutations were found in osteosarcomas, peripheral chondrosarcomas or osteochondromas.{21598255} Because R132H is a minority, a negative stain is uninformative in a cartilaginous tumour, and sequencing is the test of choice.

### Sinonasal undifferentiated carcinoma
*IDH2* R172 mutations (R172S, R172T and R172M) were found in 55% of sinonasal undifferentiated carcinomas, and a multispecific mutant IDH1/2 antibody stained all 3 mutant cases tested and none of 4 wild-type cases. IDH-activating mutations were absent in 412 other head and neck tumours.{28084339} Clone 11C8B1, raised against IDH2 R172S, also stained R172T tumours and was positive in 11 of 14 (79%) sinonasal undifferentiated carcinomas and in 3 of 3 large cell neuroendocrine carcinomas.{30206411} H09 does not detect IDH2 mutations and has no role in this differential diagnosis.

## Negative or weak staining
| Diagnosis | IDH1 R132H (H09) | Other markers or tests |
|---|---|---|
| **Central nervous system** | | |
| Glioblastoma, IDH-wildtype | Negative | *EGFR* amplification, *TERT* promoter mutation, chromosome 7 gain and 10 loss |
| Infratentorial astrocytoma, IDH-mutant | Often negative (about 80% non-R132H){32776277} | *IDH1* and *IDH2* sequencing |
| Pilocytic astrocytoma, ependymoma | Negative{19903171} | *BRAF* alterations (see BRAF p.V600E), H3K27me3 |
| Reactive gliosis | Negative{19903171} | |
| **Other** | | |
| Acute myeloid leukaemia with non-R132H *IDH1* or *IDH2* mutation | Negative{29635257} | Sequencing panel |
| Chondrosarcoma with R132C or *IDH2* mutation | Negative{21598255} | Sequencing |
| Sinonasal undifferentiated carcinoma | Negative (IDH2-mutant) | IDH2 R172S/T antibody{30206411} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A negative result does not mean IDH wild type. About 10% of glioma IDH mutations are not R132H,{31758617} and most infratentorial IDH-mutant astrocytomas carry other variants.{32776277} Sequence negative diffuse gliomas in patients younger than 55 years, and in lower-grade tumours at any age.
- *IDH1* R132C and *IDH2* mutations dominate in chondrosarcoma, cholangiocarcinoma and sinonasal undifferentiated carcinoma, so H09 has low sensitivity outside the brain.{21598255}{28084339}
- Count only definite cytoplasmic staining in tumour cells. Faint diffuse staining at cautery or crush artefact, in necrosis or in macrophages is not a positive result; review an equivocal case against the H&E and a positive control.
- Small or peripheral biopsies can contain too few tumour cells. A negative stain in a sample of reactive-looking brain does not exclude a nearby glioma.
- IDH1 R132C has been found together with H3 K27M in infratentorial astrocytomas,{32776277} so an IDH mutation does not by itself exclude an H3-altered tumour.
- In follow-up bone marrow, positive cells can persist when PCR is negative, which reflects sampling or the detection limit of the molecular test.{29635257}

## Synonyms
[[x-names]]
`,
  sources: {
    "19798509": article({
      pmid: "19798509",
      title: "Monoclonal antibody specific for IDH1 R132H mutation",
      journal: "Acta Neuropathol",
      year: 2009,
      doi: "10.1007/s00401-009-0595-z",
    }),
    "19903171": article({
      pmid: "19903171",
      title: "Characterization of R132H mutation-specific IDH1 antibody binding in brain tumors",
      journal: "Brain Pathol",
      year: 2010,
      doi: "10.1111/j.1750-3639.2009.00352.x",
    }),
    "19554337": article({
      pmid: "19554337",
      title:
        "Type and frequency of IDH1 and IDH2 mutations are related to astrocytic and oligodendroglial differentiation and age: a study of 1,010 diffuse gliomas",
      journal: "Acta Neuropathol",
      year: 2009,
      doi: "10.1007/s00401-009-0561-9",
    }),
    "31758617": article({
      pmid: "31758617",
      title: "Diffuse gliomas in patients aged 55 years or over: A suggestion for IDH mutation testing",
      journal: "Neuropathology",
      year: 2020,
      doi: "10.1111/neup.12608",
    }),
    "32776277": article({
      pmid: "32776277",
      title: "Infratentorial IDH-mutant astrocytoma is a distinct subtype",
      journal: "Acta Neuropathol",
      year: 2020,
      doi: "10.1007/s00401-020-02194-y",
    }),
    "29635257": article({
      pmid: "29635257",
      title: "Characterization of IDH1 p.R132H Mutant Clones Using Mutation-specific Antibody in Myeloid Neoplasms",
      journal: "Am J Surg Pathol",
      year: 2018,
      doi: "10.1097/PAS.0000000000000970",
    }),
    "22180306": article({
      pmid: "22180306",
      title: "Frequent mutation of isocitrate dehydrogenase (IDH)1 and IDH2 in cholangiocarcinoma identified through broad-based tumor genotyping",
      journal: "Oncologist",
      year: 2012,
      doi: "10.1634/theoncologist.2011-0386",
    }),
    "21598255": article({
      pmid: "21598255",
      title:
        "IDH1 and IDH2 mutations are frequent events in central chondrosarcoma and central and periosteal chondromas but not in other mesenchymal tumours",
      journal: "J Pathol",
      year: 2011,
      doi: "10.1002/path.2913",
    }),
    "28084339": article({
      pmid: "28084339",
      title: "Recurrent IDH2 R172X mutations in sinonasal undifferentiated carcinoma",
      journal: "Mod Pathol",
      year: 2017,
      doi: "10.1038/modpathol.2016.239",
    }),
    "30206411": article({
      pmid: "30206411",
      title: "The role of a monoclonal antibody 11C8B1 as a diagnostic marker of IDH2-mutated sinonasal undifferentiated carcinoma",
      journal: "Mod Pathol",
      year: 2019,
      doi: "10.1038/s41379-018-0126-3",
    }),
  },
};
