import type { Pilot } from "./types";
import { article } from "./sources";

/** Perforin (/m/perforin): a drafted marker review, not yet reviewed. */
export const PERFORIN: Pilot = {
  slug: "perforin",
  gene: "PRF1",
  markdown: `## Overview
Perforin is a pore-forming protein of the cytotoxic granules of NK cells and cytotoxic T cells, encoded by *PRF1* on 10q22. After degranulation it inserts into the target cell membrane in a calcium-dependent manner and polymerises into pores through which granzymes enter. On tissue sections it gives a granular cytoplasmic stain in the same cells as granzyme B. Perforin has two uses. In surgical pathology it is one of the three cytotoxic markers, with TIA-1 and granzyme B, that assign a T-cell or NK-cell neoplasm to the cytotoxic group; see granzyme B for that spectrum, which is not repeated here. In haematology, flow cytometric measurement of perforin in NK cells screens for familial haemophagocytic lymphohistiocytosis type 2 (FHL2), caused by biallelic *PRF1* mutations.{10583959}

## Normal tissue
Granular cytoplasmic staining of NK cells, effector and memory CD8-positive T cells and gamma delta T cells. Naive T cells and most CD4-positive T cells are negative. In blood, flow cytometry with four colours established age-specific normal patterns of perforin in NK cells, CD8-positive T cells and CD56-positive T cells.{11756153} B cells, histiocytes and epithelia are negative.

> NK cells are the internal positive control on sections and in flow cytometry. A perforin result in a patient with very few NK cells is not interpretable.

## Diagnostic use
### Cytotoxic lymphomas: where perforin differs from granzyme B
Perforin and granzyme B are both activation-associated and usually agree. The differences that matter are listed here.
- Extranodal NK/T-cell lymphoma (WHO 5th edition; extranodal NK/T-cell lymphoma, nasal type, in ICC 2022). In 84 cases, perforin was positive in 86% of 77 tested and granzyme B in 83%.{18701406} In a Thai series of 22 cases, lack of perforin was linked to significantly shorter survival (P = 0.008).{21867533}
- Hepatosplenic T-cell lymphoma. All 7 gamma delta cases in one series expressed TIA-1, but perforin was detected in only one.{8943863} Absence of perforin and granzyme B is the usual non-activated profile; the WHO 5th edition records perforin in a subset.
- Monomorphic epitheliotropic intestinal T-cell lymphoma expresses TIA-1 and granzyme B more consistently than perforin, so a perforin-negative intestinal tumour can still be cytotoxic.
- Cutaneous lymphomas. In frozen sections, 4 CD8-positive cutaneous lymphomas expressed only one or two of TIA-1, perforin and granzyme B, while 3 CD56-positive cutaneous lymphomas expressed all three.{11337356}

### Germline *PRF1* variants in lymphoma
The *PRF1* p.Ala91Val variant was found in 3 of 24 NK/T-cell lymphomas, all of nasal origin, with no correlation with perforin protein expression in the tumour.{24632576} Ala91Val is a common polymorphism that reduces perforin function; a single heterozygous variant does not establish FHL2.

### Familial haemophagocytic lymphohistiocytosis type 2
- Sequencing of *PRF1* in 8 unrelated families with 10q21-22-linked FHL found homozygous nonsense mutations in 4 and missense mutations in 4. The patients' lymphocytes had defective cytotoxicity, and immunostaining showed little or no perforin in the granules.{10583959}
- In 40 Japanese patients with clinically diagnosed FHL, 11 had *PRF1* mutations (FHL2) and 10 had *UNC13D* mutations (FHL3). Most patients presented before 1 year of age, but 3 FHL2 patients with missense mutations presented at 7, 11 and 12 years. NK cell activity was deficient in all 9 FHL2 patients tested.{16365863}
- FHL3 to FHL5 (*UNC13D*, *STX11*, *STXBP2*) and the pigmentary disorders (*RAB27A*, *LYST*) impair granule release. Perforin content is normal in these patients, and the defect is detected by reduced CD107a upregulation after stimulation.

### Flow cytometric perforin screening
- Four-colour flow cytometry showed absent intracellular perforin in all cytotoxic cell types in 4 of 7 patients with primary HLH, all 4 of whom had *PRF1* mutations. Their parents, obligate heterozygous carriers, showed abnormal staining patterns. In 4 patients with EBV-associated HLH, NK cells were reduced but the proportion of perforin-positive CD8-positive T cells was markedly increased.{11756153}
- In 1,614 patients referred for HLH evaluation, the sensitivity for biallelic mutations was 96.6% for NK-cell perforin mean channel fluorescence, 93.8% for CD107a and 59.5% for NK-cell cytotoxicity, with specificities of 99.5%, 73% and 72.0%. The authors proposed adding perforin and CD107a testing to the diagnostic criteria.{28270454}

### Haemophagocytic lymphohistiocytosis diagnosis
HLH-2004 requires five of eight criteria (fever, splenomegaly, cytopenia of two lineages, hypertriglyceridaemia or hypofibrinogenaemia, haemophagocytosis, low or absent NK-cell activity, hyperferritinaemia and raised soluble IL-2 receptor), unless the family history or a molecular diagnosis is consistent with HLH.{16937360} Perforin flow cytometry is not itself a criterion, but it returns a result quickly and directs genetic testing (see CD25 for soluble IL-2 receptor). In adults, HLH is more often secondary to infection, autoimmune disease or lymphoma, including extranodal NK/T-cell lymphoma, aggressive NK-cell leukaemia and subcutaneous panniculitis-like T-cell lymphoma, and biopsy of an involved organ may be needed to find the trigger.

## Negative or weak staining
| Diagnosis | Perforin | Other markers |
|---|---|---|
| **Inherited** | | |
| FHL2, biallelic *PRF1* mutation | Absent or reduced in NK and CD8-positive T cells{11756153}{10583959} | *PRF1* sequencing |
| Heterozygous *PRF1* carriers | Abnormal pattern{11756153} | *PRF1* sequencing |
| FHL3 to FHL5 | Usually normal | CD107a degranulation assay{28270454} |
| **Lymphoid neoplasms** | | |
| Hepatosplenic T-cell lymphoma | Positive in 1 of 7{8943863} | TIA-1, CD56, TCR delta |
| Extranodal NK/T-cell lymphoma, subset | Negative in 14% of 77{18701406} | EBER, TIA-1, granzyme B |
| Monomorphic epitheliotropic intestinal T-cell lymphoma | Less consistent than TIA-1 and granzyme B | CD8, CD56, MATK |
| CD8-positive cutaneous T-cell lymphomas | Variable{11337356} | CD8, TIA-1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A normal perforin result does not exclude primary HLH. Three of 7 patients with primary HLH in one series had normal perforin-positive percentages,{11756153} and degranulation defects leave perforin content intact. Pair perforin with CD107a and genetic testing.
- Active HLH, EBV infection and treatment change the NK-cell and CD8-positive T-cell compartments. Low NK-cell numbers and expansion of perforin-positive CD8-positive T cells in EBV-associated HLH{11756153} can distort the result, so interpret it with absolute subset counts and, where possible, a family study.
- Missense *PRF1* mutations can give partial loss of perforin and late onset, including in older children.{16365863} A reduced but not absent signal should not be dismissed.
- Perforin immunostaining on paraffin sections is less widely available and less robust than TIA-1 and granzyme B. A negative stain alone does not classify a lymphoma as non-cytotoxic.
- Reactive cytotoxic T cells and NK cells are perforin positive. In lymphoma work, score only cells with tumour morphology.

## Synonyms
[[x-names]]
`,
  sources: {
    "10583959": article({
      pmid: "10583959",
      title: "Perforin gene defects in familial hemophagocytic lymphohistiocytosis",
      journal: "Science",
      year: 1999,
      doi: "10.1126/science.286.5446.1957",
    }),
    "11756153": article({
      pmid: "11756153",
      title: "Perforin expression in cytotoxic lymphocytes from patients with hemophagocytic lymphohistiocytosis and their family members",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.1.61",
    }),
    "18701406": article({
      pmid: "18701406",
      title: "Immunohistochemical characterization of nasal-type extranodal NK/T-cell lymphoma using a tissue microarray: an analysis of 84 cases",
      journal: "Am J Clin Pathol",
      year: 2008,
      doi: "10.1309/V561QTM6854W4WAV",
    }),
    "21867533": article({
      pmid: "21867533",
      title: "Aberrant antigenic expression in extranodal NK/T-cell lymphoma: a multi-parameter study from Thailand",
      journal: "Diagn Pathol",
      year: 2011,
      doi: "10.1186/1746-1596-6-79",
    }),
    "8943863": article({
      pmid: "8943863",
      title: "Hepatosplenic T-cell lymphoma: a distinct clinicopathologic entity of cytotoxic gamma delta T-cell origin",
      journal: "Blood",
      year: 1996,
      doi: null,
    }),
    "11337356": article({
      pmid: "11337356",
      title: "Differential expression of cytotoxic molecules and killer cell inhibitory receptors in CD8+ and CD56+ cutaneous lymphomas",
      journal: "Am J Pathol",
      year: 2001,
      doi: "10.1016/S0002-9440(10)64114-4",
    }),
    "24632576": article({
      pmid: "24632576",
      title: "An A91V SNP in the perforin gene is frequently found in NK/T-cell lymphomas",
      journal: "PLoS One",
      year: 2014,
      doi: "10.1371/journal.pone.0091521",
    }),
    "16365863": article({
      pmid: "16365863",
      title: "Correlation between phenotypic heterogeneity and gene mutational characteristics in familial hemophagocytic lymphohistiocytosis (FHL)",
      journal: "Pediatr Blood Cancer",
      year: 2006,
      doi: "10.1002/pbc.20511",
    }),
    "28270454": article({
      pmid: "28270454",
      title: "Perforin and CD107a testing is superior to NK cell function testing for screening patients for genetic HLH",
      journal: "Blood",
      year: 2017,
      doi: "10.1182/blood-2016-12-753830",
    }),
    "16937360": article({
      pmid: "16937360",
      title: "HLH-2004: Diagnostic and therapeutic guidelines for hemophagocytic lymphohistiocytosis",
      journal: "Pediatr Blood Cancer",
      year: 2007,
      doi: "10.1002/pbc.21039",
    }),
  },
};
