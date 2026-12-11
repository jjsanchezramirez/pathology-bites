import type { Pilot } from "./types";
import { article } from "./sources";

/** MLH1 (/m/protein-mlh1): a drafted marker review, not yet reviewed. */
export const MLH1: Pilot = {
  slug: "protein-mlh1",
  gene: "MLH1",
  markdown: `## Overview
MLH1 is a nuclear DNA mismatch repair (MMR) protein encoded by *MLH1* on 3p22.2. It forms the MutL alpha heterodimer with PMS2, which is recruited after the MutS complexes (MSH2 with MSH6 or MSH3) recognise a replication error. PMS2 is unstable without MLH1, so loss of MLH1 takes PMS2 with it. MLH1 can also pair with PMS1 and MLH3 and therefore persists when PMS2 alone is lost. MMR deficiency produces microsatellite instability (MSI) and a very high tumour mutation burden. The stain is used to screen for Lynch syndrome, to recognise sporadic MMR-deficient tumours caused by *MLH1* promoter hypermethylation, and to select patients for immune checkpoint inhibitor therapy. It is read as retained or lost; there is no overexpression threshold. For the partner protein see PMS2, and for the MutS proteins see MSH2 and MSH6.

## Normal tissue
Nuclear staining in epithelial and non-epithelial cells: intestinal crypts (strongest at the crypt base), endometrial glands and stroma, lymphocytes in germinal centres and interfollicular areas, fibroblasts, smooth muscle and endothelium. Only nuclear staining is counted.

> Lymphocytes, stromal cells and non-neoplastic crypts in the same section are the internal control. Loss is called only when tumour nuclei are completely negative next to positive internal control nuclei.{19701074}

## Diagnostic use
### The four-antibody and two-antibody panels
The standard panel is MLH1, PMS2, MSH2 and MSH6, read as two pairs. In 232 colorectal carcinomas from patients at increased risk of Lynch syndrome, 70 lost at least one protein. Concurrent loss of MLH1 and PMS2 was the most common abnormality (17% of cases). Every MLH1-abnormal tumour was also PMS2-abnormal, while 9 of 50 PMS2-abnormal tumours had isolated PMS2 loss, so PMS2 and MSH6 alone detected every abnormality found by the four-antibody panel.{19701074} Laboratories that screen with PMS2 and MSH6 add MLH1 and MSH2 when either is lost.

| Pattern | Usual cause | Next step |
|---|---|---|
| MLH1 and PMS2 lost | *MLH1* promoter hypermethylation (sporadic) or germline *MLH1* variant | BRAF V600E and/or *MLH1* methylation; germline testing if unmethylated |
| PMS2 alone lost | Germline *PMS2* variant, or an *MLH1* variant that leaves immunoreactive but inactive protein{25871621} | See PMS2 |
| MSH2 and MSH6 lost, or MSH6 alone lost | Germline *MSH2*, *EPCAM* or *MSH6* variant, or somatic events | See MSH2 and MSH6 |
| All four retained | MMR proficient in most cases | MSI testing if clinical suspicion is high |

### Colorectal carcinoma: sporadic or Lynch syndrome
- In 1,066 patients with newly diagnosed colorectal adenocarcinoma, 19.5% had MSI and 23 (2.2%) had Lynch syndrome. Ten of the 23 probands were older than 50 years and five met neither the Amsterdam criteria nor the Bethesda guidelines, which supports testing every colorectal carcinoma regardless of age or family history.{15872200}
- Most MLH1/PMS2-deficient colorectal carcinomas are sporadic. Biallelic *MLH1* promoter hypermethylation arises in the serrated, CpG island methylator phenotype pathway and is typical of right-sided tumours in older patients.
- In a pooled review, *BRAF* V600E was found in 1.4% of 550 tumours from MMR germline variant carriers but in 63.5% of 332 variant-negative tumours with *MLH1* methylation or MLH1 loss.{22368298} A V600E mutation therefore points to a sporadic tumour, but its absence does not exclude one. For the VE1 antibody see BRAF V600E.
- Usual sequence after MLH1/PMS2 loss: *BRAF* V600E testing, then *MLH1* promoter methylation testing in V600E-negative tumours, then germline testing when the promoter is unmethylated.

### Endometrial carcinoma
In 605 consecutive endometrial carcinomas tested with all four antibodies and methylation analysis, 40 were MMR deficient without *MLH1* methylation, and only 3 of these had MLH1/PMS2 loss; the other 37 had lost MSH2 and/or MSH6. Of the patients with a confirmed germline variant, 41% lacked every traditional screening indicator (age 50 or younger, Bethesda-type history, MMR-associated morphology, lower uterine segment origin).{25229768} Most MLH1-deficient endometrial carcinomas are therefore methylated and sporadic. *BRAF* V600E is rare in endometrial carcinoma, so MLH1-deficient tumours go directly to methylation testing. MMR deficiency also defines one of the four molecular groups of endometrial carcinoma (see p53).

### Immune checkpoint inhibitor therapy
MMR-deficient tumours carry many frameshift neoantigens. In patients with advanced MMR-deficient cancers of 12 different types treated with PD-1 blockade, objective responses were seen in 53% and complete responses in 21%, regardless of tissue of origin.{28596308} Loss of any MMR protein by immunohistochemistry, including MLH1 loss from sporadic methylation, qualifies a tumour as MMR deficient for this purpose.

### Other tumours
- Gastric carcinoma of the MSI molecular subtype usually shows MLH1/PMS2 loss from *MLH1* promoter hypermethylation.
- Of 120 resected non-ampullary small intestinal adenocarcinomas, 21 (18%) were MMR deficient. These tumours lost MSH2 and MSH6 more often and MLH1 and PMS2 less often than MMR-deficient colorectal carcinomas, and none had distant metastasis.{30381262}
- Sebaceous neoplasms are screened for the Muir-Torre variant of Lynch syndrome. In 216 consecutive sebaceous neoplasms, 143 (66%) were MMR deficient: 63% had lost MSH2 and MSH6, 19% MLH1 and PMS2, 15% MSH6 alone and 3% PMS2 alone.{26826402} Loss in a sebaceous tumour prompts germline evaluation and is not by itself a diagnosis of Muir-Torre syndrome.
- Ovarian endometrioid and clear cell carcinoma, upper urinary tract urothelial carcinoma and other Lynch-associated tumours are stained on the same principles.

## Negative or weak staining
| Diagnosis | MLH1 | Other markers |
|---|---|---|
| **Colorectal** | | |
| Sporadic MSI carcinoma, serrated pathway | Lost, with PMS2 | BRAF V600E in about two thirds{22368298}; CDX2 often reduced |
| Lynch syndrome carcinoma, germline *MLH1* | Usually lost with PMS2; retained with isolated PMS2 loss with some variants{25871621} | BRAF V600E in 1.4%{22368298} |
| **Endometrial** | | |
| Endometrioid carcinoma with *MLH1* methylation | Lost, sometimes subclonally{27186853} | PMS2 lost; p53 wild type |
| **Other** | | |
| Sebaceous neoplasm | Lost with PMS2 in 19% of MMR-deficient tumours{26826402} | MSH2, MSH6 |
| Small intestinal adenocarcinoma | Lost less often than in colorectal carcinoma{30381262} | MSH2, MSH6 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Discrete punctate nuclear dots are not retained expression. In 161 colorectal carcinomas, 11 tumours (9 of them biopsies) showed only punctate MLH1 staining, and all of these lost PMS2; of those tested, four had *BRAF* V600E and one an *MLH1* mutation.{31566049} Read PMS2 alongside MLH1 and repeat on the resection when the biopsy is equivocal.
- Abrupt, clonal-looking loss in part of a tumour is real. Subclonal MMR loss was found in 9 of 125 endometrial carcinomas (7.2%), seven of them subclonal MLH1/PMS2 loss, and every subclonal MLH1 loss was explained by promoter methylation.{27186853} Report the pattern and test for methylation.
- Retained MLH1 does not exclude an *MLH1* defect. Among 17 patients with isolated PMS2 loss who had germline testing, 24% carried an *MLH1* variant. Three of these four variants reduced MLH1 stability and disrupted the MLH1-PMS2 complex while leaving immunoreactive protein in the tumour.{25871621}
- Loss of MLH1 with retained PMS2 is a rare, discordant pattern; repeat the stains and confirm with MSI or molecular testing before reporting.
- Neoadjuvant chemoradiation and poor fixation weaken MMR staining and can mimic loss, especially in sparse residual tumour. Stain the pretreatment biopsy when possible (see MSH6 for treatment-related MSH6 loss).
- *MLH1* methylation is rarely constitutional (present in normal tissue). A methylated tumour in a young patient or with a strong family history warrants genetic counselling.

## Synonyms
[[x-names]]
`,
  sources: {
    "19701074": article({
      pmid: "19701074",
      title:
        "Immunohistochemistry as first-line screening for detecting colorectal cancer patients at risk for hereditary nonpolyposis colorectal cancer syndrome: a 2-antibody panel may be as predictive as a 4-antibody panel",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181b15aa2",
    }),
    "25871621": article({
      pmid: "25871621",
      title:
        "Germline MLH1 Mutations Are Frequently Identified in Lynch Syndrome Patients With Colorectal and Endometrial Carcinoma Demonstrating Isolated Loss of PMS2 Immunohistochemical Expression",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000425",
    }),
    "15872200": article({
      pmid: "15872200",
      title: "Screening for the Lynch syndrome (hereditary nonpolyposis colorectal cancer)",
      journal: "N Engl J Med",
      year: 2005,
      doi: "10.1056/NEJMoa043146",
    }),
    "22368298": article({
      pmid: "22368298",
      title:
        "Correlation of tumour BRAF mutations and MLH1 methylation with germline mismatch repair (MMR) gene mutation status: a literature review assessing utility of tumour features for MMR variant classification",
      journal: "J Med Genet",
      year: 2012,
      doi: "10.1136/jmedgenet-2011-100714",
    }),
    "25229768": article({
      pmid: "25229768",
      title: "Lynch syndrome screening should be considered for all patients with newly diagnosed endometrial cancer",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000321",
    }),
    "28596308": article({
      pmid: "28596308",
      title: "Mismatch repair deficiency predicts response of solid tumors to PD-1 blockade",
      journal: "Science",
      year: 2017,
      doi: "10.1126/science.aan6733",
    }),
    "30381262": article({
      pmid: "30381262",
      title: "DNA mismatch repair deficiency but not ARID1A loss is associated with prognosis in small intestinal adenocarcinoma",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2018.10.013",
    }),
    "26826402": article({
      pmid: "26826402",
      title:
        "Importance of universal mismatch repair protein immunohistochemistry in patients with sebaceous neoplasia as an initial screening tool for Muir-Torre syndrome",
      journal: "Hum Pathol",
      year: 2016,
      doi: "10.1016/j.humpath.2015.10.005",
    }),
    "27186853": article({
      pmid: "27186853",
      title: "Unusual Mismatch Repair Immunohistochemical Patterns in Endometrial Carcinoma",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000663",
    }),
    "31566049": article({
      pmid: "31566049",
      title: "Pure Discrete Punctate Nuclear Staining Pattern for MLH1 Protein Does Not Represent Intact Nuclear Expression",
      journal: "Int J Surg Pathol",
      year: 2020,
      doi: "10.1177/1066896919878830",
    }),
  },
};
