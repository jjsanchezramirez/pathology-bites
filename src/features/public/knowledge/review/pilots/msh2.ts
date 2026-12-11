import type { Pilot } from "./types";
import { article } from "./sources";

/** MSH2 (/m/protein-msh2): a drafted marker review, not yet reviewed. */
export const MSH2: Pilot = {
  slug: "protein-msh2",
  gene: "MSH2",
  markdown: `## Overview
MSH2 is a nuclear DNA mismatch repair (MMR) protein encoded by *MSH2* on 2p21. It forms the MutS alpha heterodimer with MSH6, which recognises base mismatches and small insertion or deletion loops, and the MutS beta heterodimer with MSH3. MSH2 is the obligate partner: when MSH2 is lost, MSH6 is degraded and lost with it, whereas loss of MSH6 leaves MSH2 intact. Immunohistochemistry for MSH2 is read with MSH6, MLH1 and PMS2 to screen tumours for mismatch repair deficiency, which identifies candidates for Lynch syndrome testing and patients eligible for immune checkpoint inhibitors.

## Normal tissue
Nuclear staining in all proliferating and many resting cells: the lower half of colonic and small intestinal crypts, the basal layers of squamous epithelium, endometrial glands and stroma, germinal centre B cells, lymphocytes, fibroblasts and endothelial cells. Staining is strongest in proliferating compartments. Only nuclear staining is counted; cytoplasmic staining is disregarded.

> Stromal cells, lymphocytes and non-neoplastic crypt bases in the same section are the internal control. Loss in tumour cells can be reported only where these cells stain. Results are reported as intact or lost, not positive or negative, to avoid confusion with "positive for deficiency".

## Diagnostic use
### Screening panel and staining patterns
MSH2 loss is almost always accompanied by MSH6 loss. In 232 colorectal carcinomas from patients at increased risk of Lynch syndrome, concurrent MSH2 and MSH6 loss was seen in 6%, and every tumour with abnormal MSH2 was also abnormal for MSH6.{19701074} For this reason a two-antibody panel of MSH6 and PMS2 detects nearly all abnormalities, with MSH2 and MLH1 added when either screening antibody is abnormal (see MSH6, PMS2 and MLH1). In population-based screening of 1,066 colorectal carcinomas, 208 (19.5%) had microsatellite instability and 23 (2.2%) patients had Lynch syndrome; immunohistochemistry alone and microsatellite testing alone each missed two probands.{15872200}

### Germline and somatic causes of MSH2 loss
Unlike MLH1 loss, which is usually due to sporadic promoter hypermethylation, loss of MSH2 with MSH6 points to an inherited defect, and germline testing is indicated. Causes include point mutations and large rearrangements in *MSH2*, and heterozygous deletions of the 3' end of *EPCAM*, the gene immediately upstream. These deletions remove the *EPCAM* polyadenylation signal, so transcription reads through into *MSH2* and methylates its promoter in tissues that express EpCAM.{19098912} In 26 Lynch syndrome tumours lacking MSH2, absence of EpCAM staining was seen in four, all from carriers of *EPCAM* deletions, whereas EpCAM was retained in every tumour from patients with *MSH2* mutations. Two *EPCAM* deletion carriers had EpCAM-positive tumours, so retained EpCAM does not exclude a deletion.{21115857}

A minority of MSH2-deficient tumours have no germline variant. In 32 patients with mismatch repair deficient colorectal or endometrial carcinomas, no germline mutation and no *MLH1* methylation, 22 (69%) carried two somatic mutations in the gene whose protein was lost, and 6 (19%) were false positive screening results.{25194673} Tumour sequencing is used when germline testing is negative.

### Muir-Torre syndrome and sebaceous neoplasms
Muir-Torre syndrome is the Lynch syndrome phenotype with sebaceous neoplasms or keratoacanthomas. In a series of 41 patients with Muir-Torre syndrome, germline mutations were found predominantly in *MSH2*.{15235030} Of 86 patients referred after a sebaceous neoplasm, 25 (29%) had a germline mismatch repair mutation. Immunohistochemistry on the sebaceous tumour detected 13 of 16 carriers (81% sensitivity), and 10 of 12 patients with more than one sebaceous neoplasm were carriers. Loss of MSH2 in a sebaceous neoplasm was not diagnostic of Lynch syndrome by itself.{25006859}

### Upper urinary tract urothelial carcinoma
Upper tract urothelial carcinoma is part of the Lynch syndrome spectrum, mainly in *MSH2* carriers. In 215 upper tract urothelial carcinomas studied by immunohistochemistry, 12 tumours with mismatch repair loss showed combined MSH2 and MSH6 loss and two isolated MSH6 loss, while MLH1 and PMS2 were retained in every case. Intratumoural lymphocytes and pushing borders were associated with loss.{27713421} Urothelial carcinoma of the bladder is less often involved.

### Colorectal and endometrial carcinoma
By age 70, *MSH2* carriers had an estimated cumulative risk of 48% for colorectal carcinoma, 21% for endometrial carcinoma and 24% for ovarian carcinoma in 256 French families.{21642682} Mismatch repair deficient colorectal carcinomas often show tumour-infiltrating lymphocytes, a Crohn-like reaction and mucinous, signet ring or medullary differentiation; medullary carcinoma is frequently CDX2 negative (see CDX2). In endometrial carcinoma, mismatch repair deficiency defines one of the four molecular groups, assigned after *POLE* mutation and before p53 status (see p53).

### Other Lynch syndrome tumours
Ovarian, small intestinal, gastric, biliary and pancreatic carcinomas, and glioblastoma, can arise in *MSH2* carriers. MSH2 and MSH6 loss is also reported in a subset of prostate carcinomas and adrenocortical carcinomas from carriers. Any of these tumours with MSH2 and MSH6 loss should prompt referral for genetic counselling.

### Immune checkpoint inhibitors
Mismatch repair deficiency predicts response to PD-1 blockade regardless of the site of origin. In patients with advanced mismatch repair deficient cancers of 12 types objective radiographic responses were seen in 53% and complete responses in 21%.{28596308} Loss of MSH2 and MSH6 qualifies a tumour as mismatch repair deficient for this purpose.

## Negative or weak staining
| Pattern | MSH2 | MSH6 | Usual cause |
|---|---|---|---|
| **MutS pair** | | | |
| MSH2 and MSH6 lost | Lost | Lost | Germline *MSH2* or *EPCAM* defect; rarely double somatic *MSH2* mutations{19098912}{25194673} |
| MSH6 lost alone | Intact | Lost | Germline or somatic *MSH6* defect, or treatment effect (see MSH6) |
| **MutL pair** | | | |
| MLH1 and PMS2 lost | Intact | Intact | Usually *MLH1* promoter hypermethylation (see MLH1) |
| PMS2 lost alone | Intact | Intact | Germline *PMS2* defect (see PMS2) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Score only nuclear staining and compare it with the internal control in the same field. Tumour staining clearly weaker than the control should be repeated and, if it persists, investigated further.
- Poor or delayed fixation reduces staining in the centre of resection specimens. Biopsies and well-fixed edges are more reliable, and loss confined to an area without stained stromal cells is not interpretable.
- Isolated MSH2 loss with retained MSH6 was not observed in large screening series and suggests a technical problem or an unusual variant.{19701074}
- Intact MSH2 does not exclude Lynch syndrome. Some missense variants produce a non-functional protein that keeps its epitope, so a strong family history still warrants genetic counselling.
- Loss of MSH2 in normal crypts, lymphocytes and stroma as well as in the tumour suggests constitutional mismatch repair deficiency, a biallelic syndrome of childhood, and should not be dismissed as a failed stain.
- *EPCAM* deletions can give heterogeneous or mosaic MSH2 loss, because silencing depends on EpCAM transcription in each cell.{19098912}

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
    "15872200": article({
      pmid: "15872200",
      title: "Screening for the Lynch syndrome (hereditary nonpolyposis colorectal cancer)",
      journal: "N Engl J Med",
      year: 2005,
      doi: "10.1056/NEJMoa043146",
    }),
    "19098912": article({
      pmid: "19098912",
      title: "Heritable somatic methylation and inactivation of MSH2 in families with Lynch syndrome due to deletion of the 3' exons of TACSTD1",
      journal: "Nat Genet",
      year: 2009,
      doi: "10.1038/ng.283",
    }),
    "21115857": article({
      pmid: "21115857",
      title: "Analysis of EPCAM protein expression in diagnostics of Lynch syndrome",
      journal: "J Clin Oncol",
      year: 2011,
      doi: "10.1200/JCO.2010.32.0820",
    }),
    "25194673": article({
      pmid: "25194673",
      title: "Colon and endometrial cancers with mismatch repair deficiency can arise from somatic, rather than germline, mutations",
      journal: "Gastroenterology",
      year: 2014,
      doi: "10.1053/j.gastro.2014.08.041",
    }),
    "15235030": article({
      pmid: "15235030",
      title: "A genotype-phenotype correlation in HNPCC: strong predominance of msh2 mutations in 41 patients with Muir-Torre syndrome",
      journal: "J Med Genet",
      year: 2004,
      doi: "10.1136/jmg.2003.012997",
    }),
    "25006859": article({
      pmid: "25006859",
      title: "Screening for germline mismatch repair mutations following diagnosis of sebaceous neoplasm",
      journal: "JAMA Dermatol",
      year: 2014,
      doi: "10.1001/jamadermatol.2014.1217",
    }),
    "27713421": article({
      pmid: "27713421",
      title: "Upper tract urothelial carcinomas: frequency of association with mismatch repair protein loss and lynch syndrome",
      journal: "Mod Pathol",
      year: 2017,
      doi: "10.1038/modpathol.2016.171",
    }),
    "21642682": article({
      pmid: "21642682",
      title: "Cancer risks associated with germline mutations in MLH1, MSH2, and MSH6 genes in Lynch syndrome",
      journal: "JAMA",
      year: 2011,
      doi: "10.1001/jama.2011.743",
    }),
    "28596308": article({
      pmid: "28596308",
      title: "Mismatch repair deficiency predicts response of solid tumors to PD-1 blockade",
      journal: "Science",
      year: 2017,
      doi: "10.1126/science.aan6733",
    }),
  },
};
