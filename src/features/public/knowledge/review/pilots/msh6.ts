import type { Pilot } from "./types";
import { article } from "./sources";

/** MSH6 (/m/protein-msh6): a drafted marker review, not yet reviewed. */
export const MSH6: Pilot = {
  slug: "protein-msh6",
  gene: "MSH6",
  markdown: `## Overview
MSH6 is a nuclear DNA mismatch repair (MMR) protein encoded by *MSH6* on 2p16.3, close to *MSH2*. It pairs with MSH2 in the MutS alpha heterodimer, which recognises single base mismatches and small insertion or deletion loops. MSH6 depends on MSH2 for its stability, so MSH2 loss takes MSH6 with it, whereas a defect in *MSH6* causes isolated MSH6 loss with retained MSH2 (see MSH2). MSH6 and PMS2 are the two screening antibodies of a two-antibody mismatch repair panel. MSH6 is the mismatch repair protein most prone to weak, patchy and treatment-related staining, and these patterns are the main source of misinterpretation.

## Normal tissue
Nuclear staining in the lower half of intestinal crypts, basal squamous cells, endometrial glands and stroma, germinal centres, lymphocytes, fibroblasts and endothelial cells. Intensity follows proliferation: resting cells stain weakly, and MSH6 staining in colorectal carcinoma decreases in the same areas as Ki-67 (see Ki-67).{28232158} Only nuclear staining is counted.

> Lymphocytes, stromal cells and non-neoplastic crypt bases are the internal control. Their staining must be present in the field being assessed before tumour cells are called MSH6 deficient.

## Diagnostic use
### Two-antibody screening with PMS2
Because MSH2 loss always brings MSH6 loss and MLH1 loss brings PMS2 loss, MSH6 and PMS2 together detect abnormalities of all four proteins. In 232 colorectal carcinomas, every tumour with abnormal MSH2 was also abnormal for MSH6, and 6 of 20 (30%) MSH6-abnormal tumours showed isolated MSH6 loss.{19701074} In 432 colorectal, gynaecological, sebaceous and other tumours, concurrent MSH2 and MSH6 loss was found in 33 (8%), isolated loss in 14 of 47 (30%) MSH6-abnormal tumours, and isolated MLH1 or MSH2 loss in none. Among sebaceous neoplasms with abnormal staining, 18 of 24 (75%) involved MSH6.{21499234} MSH2 and MLH1 are added when a screening antibody is abnormal.

### Isolated MSH6 loss
Isolated, complete MSH6 loss with retained MSH2, MLH1 and PMS2 suggests a germline *MSH6* variant, although double somatic *MSH6* mutations account for some cases. Microsatellite testing is less sensitive for these tumours: in a series of 432 tumours, 14 of 18 (78%) tumours with abnormal staining that were microsatellite stable or low were MSH6 abnormal.{21499234} In 146 *MSH6* mutation carriers, microsatellite testing detected 86% of colorectal tumours, while immunohistochemistry predicted the mutation with a sensitivity of 90%.{15236168} Immunohistochemistry is therefore preferred over microsatellite testing alone when an *MSH6* defect is possible.

### MSH6-associated Lynch syndrome
*MSH6* carriers have a lower colorectal cancer risk than *MLH1* and *MSH2* carriers, a higher relative share of endometrial carcinoma, and later onset. In 146 carriers from 20 families, the cumulative risk at age 70 was 71% for endometrial carcinoma, 69% for colorectal carcinoma in men and 30% in women; women had a lower colorectal and a higher endometrial risk than *MLH1* and *MSH2* carriers.{15236168} In a larger study of 113 families, the estimated colorectal cancer risk to age 70 was 22% in men and 10% in women, rising to 44% and 20% by age 80, and the endometrial cancer risk was 26% to age 70 and 44% to age 80.{20028993} The rise between 70 and 80 reflects the later onset of tumours in *MSH6* carriers.

### Endometrial carcinoma
In universal screening of 233 endometrial carcinomas, 60 (27%) had abnormal staining: 51 had MLH1 and PMS2 loss, nearly all with *MLH1* promoter methylation, 2 had MSH2 and MSH6 loss, and 6 had isolated MSH6 loss. Lynch syndrome was confirmed in 5 patients (2.1%).{29107668} Isolated MSH6 loss is a larger share of the hereditary patterns in endometrial than in colorectal carcinoma, in keeping with the endometrial predominance of *MSH6* carriers. Complete MSH6 loss places a tumour in the mismatch repair deficient molecular group and qualifies it as mismatch repair deficient for immune checkpoint inhibitor therapy (see MSH2 and p53).

### Treatment effect after neoadjuvant therapy
Chemoradiation can reduce MSH6 staining in microsatellite stable tumours. Of 51 colorectal carcinomas resected after neoadjuvant therapy, 10 (20%) showed decreased MSH6 staining with retained MLH1, PMS2 and MSH2. Nine of these had loss in less than 100% of tumour cells and intact MSH6 in the pretreatment biopsy, and all ten were microsatellite stable.{21107085} In a second series, 12 of 50 treated microsatellite stable carcinomas had loss of MSH6 in 20% to 100% of tumour cells, and 8 of 64 untreated microsatellite stable carcinomas had loss in 10% to 50%. In both groups, MSH6 and Ki-67 were lost together in the same areas, whereas three carcinomas from germline *MSH6* carriers showed complete MSH6 loss with Ki-67 still positive.{28232158} Stain the pretreatment biopsy before reporting MSH6 deficiency in a treated resection.

### Heterogeneous loss in MLH1 or PMS2 deficient tumours
Tumours that are already mismatch repair deficient can acquire frameshift mutations in a coding (C)8 tract in *MSH6* exon 5, causing clonal or patchy MSH6 loss. In 420 colorectal carcinomas, 9 (2%) showed MSH6 staining in fewer than 5% of tumour cells; five were MLH1 or PMS2 deficient and four were MLH1, PMS2 and MSH2 intact but had received chemotherapy or chemoradiation. The (C)8 tract was mutated in four of seven tumours tested, all in the MLH1 or PMS2 deficient group.{22918162} Of 22 tumours with heterogeneous MSH6 loss, the 18 colorectal carcinomas all had complete loss of MLH1, PMS2 or both, and heterogeneous loss was not associated with germline *MSH6* mutation. All 16 tumours from *MSH6* carriers in the same study showed complete loss.{26099011}

### Treated gliomas
Temozolomide can select for *MSH6* inactivation in gliomas. Two of nine gliomas recurrent after alkylating chemotherapy had very high numbers of somatic mutations with an alkylator signature, and each carried inactivating somatic *MSH6* mutations.{16618716} In matched samples, *MSH6* mutations were present after treatment and absent before it; the post-treatment hypermutation was not associated with microsatellite instability, and knockdown of MSH6 in a glioblastoma cell line increased resistance to temozolomide.{19584161} Loss of MSH6 staining in a recurrent glioma therefore reflects treatment and does not imply Lynch syndrome.

## Negative or weak staining
| MSH6 pattern | Other proteins | Usual interpretation |
|---|---|---|
| **Complete loss** | | |
| MSH6 lost in all tumour cells | MSH2 lost | *MSH2* or *EPCAM* defect (see MSH2) |
| MSH6 lost in all tumour cells | MSH2, MLH1, PMS2 intact | Germline or somatic *MSH6* defect |
| **Partial or weak loss** | | |
| Clonal or heterogeneous loss | MLH1 and/or PMS2 lost | Secondary *MSH6* (C)8 tract mutation{22918162}{26099011} |
| Patchy reduced staining after therapy | MLH1, PMS2, MSH2 intact | Treatment effect; check pretreatment biopsy{21107085} |
| Loss in a recurrent glioma | Variable | Temozolomide-selected *MSH6* mutation{19584161} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Reduced or patchy MSH6 staining in a treated resection is not evidence of Lynch syndrome. Compare with the pretreatment biopsy, which usually shows intact staining.{21107085}
- MSH6 staining tracks proliferation, so areas of low Ki-67 can show weak MSH6 in microsatellite stable tumours.{28232158} Assess well-proliferating, well-fixed tumour next to a positive internal control.
- In a tumour with MLH1 and PMS2 loss, heterogeneous MSH6 loss is usually a secondary somatic event and does not call for *MSH6* germline testing. A germline defect in MLH1 or PMS2 is still possible (see MLH1 and PMS2).{26099011}
- Tumours from germline *MSH6* carriers showed complete, not heterogeneous, loss in reported series.{26099011} Patchy loss should be confirmed before referral.
- Microsatellite stable or low results do not exclude an *MSH6* defect.{21499234}
- Weak MSH6 staining with intact MSH2 can result from delayed fixation, especially in the centre of resections. Repeat the stain on another block or the biopsy when the internal control is also weak.

## Synonyms
[[x-names]]
`,
  sources: {
    "28232158": article({
      pmid: "28232158",
      title: "Neoadjuvant therapy in microsatellite-stable colorectal carcinoma induces concomitant loss of MSH6 and Ki-67 expression",
      journal: "Hum Pathol",
      year: 2017,
      doi: "10.1016/j.humpath.2017.02.003",
    }),
    "19701074": article({
      pmid: "19701074",
      title:
        "Immunohistochemistry as first-line screening for detecting colorectal cancer patients at risk for hereditary nonpolyposis colorectal cancer syndrome: a 2-antibody panel may be as predictive as a 4-antibody panel",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181b15aa2",
    }),
    "21499234": article({
      pmid: "21499234",
      title:
        "A two-antibody mismatch repair protein immunohistochemistry screening approach for colorectal carcinomas, skin sebaceous tumors, and gynecologic tract carcinomas",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2011.55",
    }),
    "15236168": article({
      pmid: "15236168",
      title: "Cancer risk in hereditary nonpolyposis colorectal cancer due to MSH6 mutations: impact on counseling and surveillance",
      journal: "Gastroenterology",
      year: 2004,
      doi: "10.1053/j.gastro.2004.03.068",
    }),
    "20028993": article({
      pmid: "20028993",
      title: "Risks of Lynch syndrome cancers for MSH6 mutation carriers",
      journal: "J Natl Cancer Inst",
      year: 2010,
      doi: "10.1093/jnci/djp473",
    }),
    "29107668": article({
      pmid: "29107668",
      title: "Universal screening for Lynch syndrome in endometrial cancers: frequency of germline mutations and identification of patients with Lynch-like syndrome",
      journal: "Hum Pathol",
      year: 2017,
      doi: "10.1016/j.humpath.2017.10.022",
    }),
    "21107085": article({
      pmid: "21107085",
      title: "Neoadjuvant therapy induces loss of MSH6 expression in colorectal carcinoma",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181f906cc",
    }),
    "22918162": article({
      pmid: "22918162",
      title: "Secondary mutation in a coding mononucleotide tract in MSH6 causes loss of immunoexpression of MSH6 in colorectal carcinomas with MLH1/PMS2 deficiency",
      journal: "Mod Pathol",
      year: 2013,
      doi: "10.1038/modpathol.2012.138",
    }),
    "26099011": article({
      pmid: "26099011",
      title: "Heterogenous MSH6 loss is a result of microsatellite instability within MSH6 and occurs in sporadic and hereditary colorectal and endometrial carcinomas",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000459",
    }),
    "16618716": article({
      pmid: "16618716",
      title: "A hypermutation phenotype and somatic MSH6 mutations in recurrent human malignant gliomas after alkylator chemotherapy",
      journal: "Cancer Res",
      year: 2006,
      doi: "10.1158/0008-5472.CAN-06-0127",
    }),
    "19584161": article({
      pmid: "19584161",
      title: "MSH6 mutations arise in glioblastomas during temozolomide therapy and mediate temozolomide resistance",
      journal: "Clin Cancer Res",
      year: 2009,
      doi: "10.1158/1078-0432.CCR-08-3012",
    }),
  },
};
