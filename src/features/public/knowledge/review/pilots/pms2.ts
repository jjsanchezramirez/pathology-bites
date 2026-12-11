import type { Pilot } from "./types";
import { article } from "./sources";

/** PMS2 (/m/protein-pms2): a drafted marker review, not yet reviewed. */
export const PMS2: Pilot = {
  slug: "protein-pms2",
  gene: "PMS2",
  markdown: `## Overview
PMS2 is a nuclear DNA mismatch repair (MMR) protein encoded by *PMS2* on 7p22.1. It is the endonuclease subunit of the MutL alpha heterodimer, which it forms with MLH1. PMS2 depends on MLH1 for its stability, but MLH1 does not depend on PMS2. PMS2 is therefore lost whenever MLH1 is lost, and isolated loss of PMS2 points to a defect in *PMS2* itself or, less often, in *MLH1*. This dependency makes PMS2, together with MSH6, the basis of two-antibody MMR screening. Heterozygous germline *PMS2* variants cause a lower-penetrance form of Lynch syndrome, and biallelic variants are the most frequent cause of constitutional mismatch repair deficiency (CMMRD). For the other proteins of the panel see MLH1, MSH2 and MSH6.

## Normal tissue
Nuclear staining of intestinal crypt epithelium, endometrium, lymphocytes, fibroblasts, smooth muscle and endothelium, with the same distribution as MLH1. Only nuclear staining is counted.

> Lymphocytes, stromal cells and non-neoplastic epithelium are the internal control. Loss is called only when tumour nuclei are completely negative and the internal control is positive. Absence of staining in both tumour and normal cells is a failed stain, unless CMMRD is suspected.

## Diagnostic use
### Screening with PMS2 and MSH6
- In 344 colorectal carcinomas stained with all four antibodies, 104 lost at least one MMR protein and 100 showed concordant loss of MLH1 with PMS2 or of MSH2 with MSH6. Compared with the four-antibody panel, PMS2 and MSH6 alone had a sensitivity and specificity of 100%.{20632815}
- In 232 colorectal carcinomas from patients at increased risk of Lynch syndrome, every MLH1-abnormal tumour was also PMS2-abnormal, and 9 of 50 PMS2-abnormal tumours (18%) retained MLH1.{19701074}
- When PMS2 is lost, MLH1 is added to separate combined MLH1/PMS2 loss, which is worked up as described under MLH1, from isolated PMS2 loss.

### Isolated loss of PMS2
- In 213 patients with suspected hereditary colorectal cancer, 98% of tumours from germline *MLH1* carriers lost both MLH1 and PMS2. Isolated PMS2 loss accounted for 8% of MSI-high tumours and explained 8 of 12 MSI-high tumours that had retained MLH1, MSH2 and MSH6; germline variants were found in *MLH1* in two and in *PMS2* in three of these patients.{16817031}
- Of 3,213 colorectal and 215 endometrial carcinomas screened prospectively, 32 showed isolated PMS2 loss, and 28 of 29 tested were MSI-high. Among 17 patients with germline testing, 35% had a pathogenic *PMS2* variant, 24% a germline *MLH1* variant, 12% a *PMS2* variant of uncertain significance and 29% no variant in either gene. Patients without a *PMS2* variant therefore need *MLH1* analysis.{25871621}
- Isolated PMS2 loss can be sporadic in endometrial carcinoma. Of 360 unselected endometrial carcinomas, 8 (2.2%) had isolated PMS2 loss, and 4 of these 8 showed heterogeneous MLH1 staining with *MLH1* promoter hypermethylation.{26848797} Methylation testing before germline *PMS2* testing avoids unnecessary genetic analysis in this setting.

### Germline testing and the PMS2CL pseudogene
*PMS2* has several pseudogenes, and *PMS2CL* closely resembles the 3' end of the gene downstream of exon 12 because of repeated sequence exchange between the two loci.{22585707} Assays that cannot tell the paralogues apart may miss a variant or assign a pseudogene variant to *PMS2*. Up to one third of pathogenic *PMS2* variants are genomic deletions, and recombination between *PMS2* and *PMS2CL* can generate deleterious hybrid alleles.{22585707} With a long-range PCR anchored in exon 10, which *PMS2CL* lacks, and MLPA for deletions, pathogenic variants were found in 22 of 59 patients whose tumours showed isolated PMS2 loss. Large deletions made up 37% of the variants, and no pathogenic *PMS2* variant was found in 27 patients whose tumours had other staining patterns.{20205264} Germline testing should be sent to a laboratory that uses pseudogene-specific methods.

### Penetrance of PMS2-associated Lynch syndrome
In 284 families with 4,878 first- and second-degree relatives, the cumulative risk of colorectal cancer to age 80 was 13% for male and 12% for female *PMS2* carriers, against 6.6% and 4.7% in the general population. The risk of endometrial cancer was 13% against 2.4%, and there was no clear increase in ovarian, gastric, hepatobiliary, bladder, renal, brain, small bowel or other cancers.{30161022} Because penetrance is low, probands with isolated PMS2 loss often have no suggestive family history, which is one reason universal tumour screening detects them.

### Constitutional mismatch repair deficiency
Biallelic germline variants in an MMR gene cause CMMRD, a childhood cancer predisposition syndrome. In a French cohort of 31 patients with 67 tumours, 37% of tumours were Lynch-associated malignancies, 33% brain tumours and 25% haematological malignancies, with a median age at first tumour of 6.9 years. *PMS2* was the affected gene in 18 of the 31 patients.{26318770} In CMMRD the affected protein is absent from both tumour and non-neoplastic cells, so a missing internal control in a child or young adult with cancer should raise this possibility rather than be dismissed as a technical failure.

### Immune checkpoint inhibitor therapy
Isolated PMS2 loss identifies an MMR-deficient tumour for the purpose of immune checkpoint inhibitor therapy, as does combined MLH1/PMS2 loss (see MLH1).

## Negative or weak staining
| Diagnosis | PMS2 | Other markers |
|---|---|---|
| **MLH1-related** | | |
| Carcinoma with *MLH1* promoter hypermethylation | Lost, with MLH1 | BRAF V600E (colorectal), *MLH1* methylation |
| Carcinoma with germline *MLH1* variant | Lost with MLH1 in 98%{16817031}; MLH1 retained with some variants{25871621} | MLH1, germline testing |
| **PMS2-related** | | |
| Lynch syndrome, germline *PMS2* variant | Lost, MLH1 retained{20205264} | Pseudogene-specific germline testing |
| Endometrial carcinoma with heterogeneous MLH1 | Lost, MLH1 heterogeneous{26848797} | *MLH1* methylation |
| CMMRD, *PMS2* biallelic | Lost in tumour and normal cells | MLH1 retained |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- PMS2 staining is often weak, and resection specimens show weaker MLH1 and PMS2 staining, more patchiness and central artefacts than biopsies. In biopsies MLH1 was the stain most often indeterminate, mostly because of punctate or weak nuclear staining, and a shorter MLH1 primary incubation corrected this. MMR status could be assigned in 92 of 97 paired biopsies and resections, with full concordance.{37284845}
- Weak but definite nuclear staining in tumour cells is retained expression. Loss requires completely negative tumour nuclei with a positive internal control in the same field.
- Poor or delayed fixation and neoadjuvant chemoradiation weaken staining, especially in the centre of large blocks and in sparse residual tumour. Repeat on a better-fixed block or the pretreatment biopsy before reporting isolated loss.
- Isolated PMS2 loss with patchy or heterogeneous MLH1 staining suggests *MLH1* methylation rather than a germline *PMS2* variant.{26848797}
- A negative or uncertain germline *PMS2* result after isolated PMS2 loss can reflect pseudogene interference or a missed deletion, as well as an *MLH1* variant.{20205264}{25871621}
- Retained PMS2 does not exclude every *PMS2* variant, since some missense variants leave immunoreactive protein. MSI testing is added when clinical suspicion remains.

## Synonyms
[[x-names]]
`,
  sources: {
    "20632815": article({
      pmid: "20632815",
      title: "Immunohistochemistry for PMS2 and MSH6 alone can replace a four antibody panel for mismatch repair deficiency screening in colorectal adenocarcinoma",
      journal: "Pathology",
      year: 2010,
      doi: "10.3109/00313025.2010.493871",
    }),
    "19701074": article({
      pmid: "19701074",
      title:
        "Immunohistochemistry as first-line screening for detecting colorectal cancer patients at risk for hereditary nonpolyposis colorectal cancer syndrome: a 2-antibody panel may be as predictive as a 4-antibody panel",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181b15aa2",
    }),
    "16817031": article({
      pmid: "16817031",
      title: "The added value of PMS2 immunostaining in the diagnosis of hereditary nonpolyposis colorectal cancer",
      journal: "Fam Cancer",
      year: 2006,
      doi: "10.1007/s10689-006-0005-9",
    }),
    "25871621": article({
      pmid: "25871621",
      title:
        "Germline MLH1 Mutations Are Frequently Identified in Lynch Syndrome Patients With Colorectal and Endometrial Carcinoma Demonstrating Isolated Loss of PMS2 Immunohistochemical Expression",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000425",
    }),
    "26848797": article({
      pmid: "26848797",
      title:
        "Isolated Loss of PMS2 Immunohistochemical Expression is Frequently Caused by Heterogenous MLH1 Promoter Hypermethylation in Lynch Syndrome Screening for Endometrial Cancer Patients",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000606",
    }),
    "22585707": article({
      pmid: "22585707",
      title:
        "Improved multiplex ligation-dependent probe amplification analysis identifies a deleterious PMS2 allele generated by recombination with crossover between PMS2 and PMS2CL",
      journal: "Genes Chromosomes Cancer",
      year: 2012,
      doi: "10.1002/gcc.21966",
    }),
    "20205264": article({
      pmid: "20205264",
      title: "Clinical analysis of PMS2: mutation detection and avoidance of pseudogenes",
      journal: "Hum Mutat",
      year: 2010,
      doi: "10.1002/humu.21230",
    }),
    "30161022": article({
      pmid: "30161022",
      title: "Cancer Risks for PMS2-Associated Lynch Syndrome",
      journal: "J Clin Oncol",
      year: 2018,
      doi: "10.1200/JCO.2018.78.4777",
    }),
    "26318770": article({
      pmid: "26318770",
      title: "Constitutional mismatch repair deficiency syndrome: clinical description in a French cohort",
      journal: "J Med Genet",
      year: 2015,
      doi: "10.1136/jmedgenet-2015-103299",
    }),
    "37284845": article({
      pmid: "37284845",
      title: "Evaluating mismatch repair deficiency in colorectal cancer biopsy specimens",
      journal: "Histochem Cell Biol",
      year: 2023,
      doi: "10.1007/s00418-023-02202-8",
    }),
  },
};
