import type { Pilot } from "./types";
import { article } from "./sources";

/** CDK4 (/m/protein-cdk4): a drafted marker review, not yet reviewed. */
export const CDK4: Pilot = {
  slug: "protein-cdk4",
  gene: "CDK4",
  markdown: `## Overview
Cyclin-dependent kinase 4 (CDK4) is a serine/threonine kinase encoded by *CDK4* on 12q14.1. With a D-type cyclin it phosphorylates the retinoblastoma protein (RB) and moves the cell from G1 into S phase, and p16 blocks it (see p16 and cyclin D1). *CDK4* lies in the 12q13-15 amplicon with *MDM2*, and co-amplification drives atypical lipomatous tumour/well-differentiated liposarcoma (ALT/WDLPS), dedifferentiated liposarcoma (DDLPS) and parosteal and low-grade central osteosarcoma. Amplified tumours show strong nuclear CDK4. The stain is used together with MDM2 (see MDM2), often with p16, and amplification by FISH or another copy number method remains the reference test. CDK4 amplification is also the target of CDK4/6 inhibitors in liposarcoma.

## Normal tissue
CDK4 is present at low levels in cycling cells. Normal adipocytes, fibroblasts and osteoblasts show no nuclear staining or faint staining in scattered nuclei, and some antibodies give diffuse weak cytoplasmic staining that is not counted. Only moderate to strong nuclear staining is read as positive.

> There is no reliable internal positive control. A liposarcoma with known 12q13-15 amplification is used as the external control.

## Diagnostic use
### Atypical lipomatous tumour/well-differentiated liposarcoma and dedifferentiated liposarcoma
- In 559 soft tissue tumours, CDK4 was expressed in 92% of ALT/WDLPS and DDLPS, 2% of benign adipose tumours and 6% of other sarcomas. MDM2 was more sensitive (97%) and CDK4 more specific (95% against 83%), and both correlated with gene amplification.{16160477}
- In 129 soft tissue tumours, CDK4 had a sensitivity of 68.4% and a specificity of 88.2% for WDLPS against benign adipocytic tumours, and of 70% and 96.3% for DDLPS against other mesenchymal tumours. Counting only strong, diffuse staining in more than 30% of tumour cells raised the specificity of CDK4 to 100% and 98.8%.{19946100}
- In DDLPS, nuclear CDK4 in a high-grade sarcoma without a lipogenic component supports the diagnosis, particularly in the retroperitoneum.

### How much CDK4 adds to MDM2
- In 216 adipocytic tumours, CDK4 had a sensitivity of 86% and a specificity of 89% for ALT/WDLPS and DDLPS, against 86% and 74% for MDM2. All WDLPS and 93% of DDLPS expressed at least two of CDK4, MDM2 and p16, and all three together had a sensitivity of 71% and a specificity of 98%. CDK4 with p16 discriminated better than either marker with MDM2.{22301498}
- In 101 tumours tested by FISH, adding p16 to MDM2 and CDK4 improved specificity. Every tumour positive for MDM2, CDK4 and p16 was DDLPS, and every MDM2-positive, p16-positive lipomatous tumour was ALT/WDLPS.{27597521}
- In 183 histologically ambiguous well-differentiated lipomatous tumours sent for FISH, CDK4 stained 23 of 56 ALT/WDLPS (sensitivity 41%) and 10 of 117 benign lesions (specificity 92%), against 2 of 125 benign lesions for MDM2. Both stains were insensitive in this setting, CDK4 gave more false positives than MDM2, and FISH was the more reliable test.{27508976}

### Low-grade osteosarcoma
- In 23 low-grade osteosarcomas, CDK4 stained 20 (87%) and MDM2 16 (70%); 13 expressed both, so CDK4 alone identified 7 tumours that were MDM2 negative. Every tumour expressed at least one marker, and 1 of 40 benign mimics stained, for a combined sensitivity of 100% and specificity of 97.5%.{20601938}
- In 72 low-grade osteosarcomas, 89% expressed MDM2, CDK4 or both, whereas all 107 benign fibrous and fibro-osseous lesions, including fibrous dysplasia, and all 23 primary high-grade bone sarcomas used as controls were negative.{21336260}
- Co-expression of MDM2 and CDK4 in a high-grade osteosarcoma points to dedifferentiation of a low-grade osteosarcoma. Of 107 high-grade osteosarcomas, 7 co-expressed both markers and 6 of these contained a low-grade component on review; none of the 11 tumours that expressed a single marker had one.{22301501}

### Other sites
- Intimal sarcoma is identified mainly by nuclear MDM2 and *MDM2* amplification (see MDM2). CDK4 staining has been studied less in this tumour and is used as a supplement.
- Liposarcomatous differentiation in a malignant phyllodes tumour of the breast lacks 12q13-15 amplification, so nuclear CDK4 and MDM2 in a lipogenic breast sarcoma favour ALT/WDLPS or DDLPS.
- Heterologous elements in DDLPS, such as metaplastic bone or rhabdomyoblastic differentiation, usually keep the nuclear CDK4 of the parent tumour.

### Predictive use
CDK4 amplification was found in 44 of 48 patients with advanced ALT/WDLPS or DDLPS screened for a trial of the CDK4/6 inhibitor palbociclib. Patients with amplification and retained RB expression had a progression-free survival of 66% at 12 weeks.{23569312} Eligibility depended on FISH and RB staining, not on CDK4 immunohistochemistry.

## Negative or weak staining
| Diagnosis | CDK4 | Other findings |
|---|---|---|
| **Adipocytic** | | |
| Lipoma and its subtypes | Positive in 2% of benign adipose tumours{16160477} and in 10 of 117 ambiguous benign lesions{27508976} | No *MDM2* amplification |
| Fat necrosis in a lipoma-like tumour | Negative in a reported case{26173427} | p16 can be diffusely positive{26173427} |
| Myxoid and pleomorphic liposarcoma | Usually negative | *DDIT3* rearrangement in myxoid liposarcoma |
| **Bone** | | |
| Fibrous dysplasia and other benign fibro-osseous lesions | Negative{21336260} | |
| Conventional high-grade osteosarcoma | Negative for both CDK4 and MDM2 in 89 of 100 tumours without a low-grade component{22301501} | |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CDK4 and MDM2 do not always agree. A tumour that expresses only one of them needs FISH, and a single positive marker in a high-grade osteosarcoma did not predict a low-grade component.{22301501}
- False positive staining in benign lipomatous lesions was as intense as in ALT/WDLPS in one series, so intensity does not separate true from false positives.{27508976}
- Interpret p16 only with CDK4. Fat necrosis in a large retroperitoneal adipocytic tumour showed diffuse p16 while CDK4 was negative and *MDM2* was not amplified.{26173427}
- Read nuclear staining only, and only in atypical stromal cells or tumour cells; cytoplasmic staining and staining of histiocytes are not counted.
- A negative CDK4 stain does not exclude ALT/WDLPS on a small biopsy, where atypical cells may be absent.{27508976}

## Synonyms
[[x-names]]
`,
  sources: {
    "16160477": article({
      pmid: "16160477",
      title:
        "MDM2 and CDK4 immunostainings are useful adjuncts in diagnosing well-differentiated and dedifferentiated liposarcoma subtypes: a comparative analysis of 559 soft tissue neoplasms with genetic data",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000170343.09562.39",
    }),
    "19946100": article({
      pmid: "19946100",
      title:
        "Can MDM2 and CDK4 make the diagnosis of well differentiated/dedifferentiated liposarcoma? An immunohistochemical study on 129 soft tissue tumours",
      journal: "J Clin Pathol",
      year: 2009,
      doi: "10.1136/jcp.2009.070201",
    }),
    "22301498": article({
      pmid: "22301498",
      title:
        "Diagnostic utility of p16, CDK4, and MDM2 as an immunohistochemical panel in distinguishing well-differentiated and dedifferentiated liposarcomas from other adipocytic tumors",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e3182417330",
    }),
    "27597521": article({
      pmid: "27597521",
      title:
        "Differential diagnosis of atypical lipomatous tumor/well-differentiated liposarcoma and dedifferentiated liposarcoma: utility of p16 in combination with MDM2 and CDK4 immunohistochemistry",
      journal: "Hum Pathol",
      year: 2017,
      doi: "10.1016/j.humpath.2016.08.009",
    }),
    "27508976": article({
      pmid: "27508976",
      title: "MDM2 and CDK4 Immunohistochemistry: Should It Be Used in Problematic Differentiated Lipomatous Tumors?: A New Perspective",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000713",
    }),
    "20601938": article({
      pmid: "20601938",
      title: "Immunohistochemical analysis of MDM2 and CDK4 distinguishes low-grade osteosarcoma from benign mimics",
      journal: "Mod Pathol",
      year: 2010,
      doi: "10.1038/modpathol.2010.124",
    }),
    "21336260": article({
      pmid: "21336260",
      title:
        "MDM2 and CDK4 immunohistochemistry is a valuable tool in the differential diagnosis of low-grade osteosarcomas and other primary fibro-osseous lesions of the bone",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2010.229",
    }),
    "22301501": article({
      pmid: "22301501",
      title: "MDM2 and CDK4 immunohistochemical coexpression in high-grade osteosarcoma: correlation with a dedifferentiated subtype",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31824230d0",
    }),
    "23569312": article({
      pmid: "23569312",
      title: "Phase II trial of the CDK4 inhibitor PD0332991 in patients with advanced CDK4-amplified well-differentiated or dedifferentiated liposarcoma",
      journal: "J Clin Oncol",
      year: 2013,
      doi: "10.1200/JCO.2012.46.5476",
    }),
    "26173427": article({
      pmid: "26173427",
      title: "p16 Expression in Fat Necrosis: A Potential Diagnostic Pitfall in the Evaluation of Differentiated Adipocytic Neoplasms",
      journal: "Int J Surg Pathol",
      year: 2015,
      doi: "10.1177/1066896915595465",
    }),
  },
};
