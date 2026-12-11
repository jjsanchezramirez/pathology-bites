import type { Pilot } from "./types";
import { article } from "./sources";

/** MDM2 (/m/protein-mdm2): a drafted marker review, not yet reviewed. */
export const MDM2: Pilot = {
  slug: "protein-mdm2",
  gene: "MDM2",
  markdown: `## Overview
MDM2 is an E3 ubiquitin ligase encoded by *MDM2* on 12q15. It binds p53, blocks its transcriptional activity and targets it for degradation, and *MDM2* is itself a p53 target gene, so the two form a negative feedback loop. Amplification of the 12q13-15 region, which carries *MDM2* and usually *CDK4*, defines atypical lipomatous tumour/well-differentiated liposarcoma (ALT/WDLPS) and dedifferentiated liposarcoma (DDLPS), and is also found in parosteal and low-grade central osteosarcoma and in intimal sarcoma. Amplified tumours overexpress the protein, and nuclear staining is used as a surrogate for amplification. *MDM2* FISH or another copy number method is the reference test. CDK4 is usually stained alongside it (see CDK4), and p16 is often added (see p16).

## Normal tissue
Most normal cells, including mature adipocytes, fibroblasts and osteoblasts, show no staining or only faint nuclear staining in scattered cells. Reactive and stressed cells with active p53 signalling can show weak nuclear staining, and histiocytes in fat necrosis and inflamed fat may stain. Only nuclear staining is read.

> There is no dependable internal positive control. A known ALT/WDLPS or DDLPS with *MDM2* amplification is used as the external control, and weak staining confined to histiocytes or inflammatory cells is not counted as positive.

## Diagnostic use
### Atypical lipomatous tumour/well-differentiated liposarcoma and dedifferentiated liposarcoma
- In 559 soft tissue tumours, MDM2 was expressed in 97% of ALT/WDLPS and DDLPS, 5% of benign adipose tumours and 19% of other sarcomas. Specificity for ALT/WDLPS and DDLPS was 83%, against 95% for CDK4, and staining correlated with amplification measured by quantitative PCR or comparative genomic hybridisation.{16160477}
- In 129 soft tissue tumours, MDM2 detected all 19 WDLPS but stained 41% of benign adipocytic tumours (specificity 58.8%). Counting only strong, diffuse staining in more than 30% of tumour cells raised the specificity of MDM2 to 94.1% against benign adipocytic tumours and to 77.1% against other mesenchymal tumours.{19946100}
- In DDLPS, MDM2 identifies a non-lipogenic high-grade sarcoma as dedifferentiated liposarcoma, which matters most in the retroperitoneum, where pleomorphic sarcomas without a fatty component are common. MDM2 was positive in 9 of 10 DDLPS, with a specificity of 65% against other mesenchymal tumours when any staining was counted.{19946100}
- The sclerosing and inflammatory subtypes contain few atypical cells. MDM2 stained all 17 inflammatory WDLPS but also showed weak staining in 3 of 14 cases of sclerosing mesenteritis and 1 of 10 of retroperitoneal fibrosis; FISH found amplification in 15 of 17 liposarcomas and in none of the mimics.{18836421}

### Comparison with MDM2 FISH
- FISH was more sensitive and more specific than immunohistochemistry and quantitative PCR in 94 well-defined adipose tumours, and immunohistochemistry alone was often insufficient in 106 tumours of unclear diagnosis.{17895748}
- An *MDM2* to chromosome 12 centromere ratio of 2.0 or more was found in all 27 ALT/WDLPS and DDLPS and in no benign lipomatous tumour. Most spindle cell and pleomorphic lipomas showed chromosome 12 polysomy without amplification.{18500263}
- In 183 well-differentiated lipomatous tumours that could not be classified on morphology and were sent for FISH, MDM2 staining had a sensitivity of 45% and a specificity of 98% for ALT/WDLPS. Staining was restricted to the nuclei of atypical stromal cells, which are scarce in these cases, so a negative stain does not exclude ALT/WDLPS.{27508976}
- Testing has been recommended for recurrent lipomas, lipomatous tumours with equivocal atypia and tumours larger than 15 cm without diagnostic atypia; molecular testing changed the diagnosis in 18 of 405 extremity and trunk lipomatous tumours (4%).{20679883}

### Low-grade osteosarcoma
Parosteal and low-grade central osteosarcoma share 12q13-15 amplification. MDM2 stained 16 of 23 low-grade osteosarcomas (70%), and MDM2 or CDK4 stained all of them, whereas 1 of 40 benign mimics (a Nora lesion) stained for either marker. Fibrous dysplasia, myositis ossificans, osteochondroma and florid reactive periostitis were negative.{20601938} Staining supports the diagnosis on a small biopsy and does not replace correlation with imaging.

### Intimal sarcoma
- Nuclear MDM2 was found in all 42 cardiac intimal sarcomas in a series of 100 primary cardiac sarcomas, and *MDM2* amplification was confined to intimal sarcoma. MDM2 staining without amplification was also seen in 10 of 22 undifferentiated sarcomas and 5 of 26 angiosarcomas.{24625414}
- In eight pulmonary artery intimal sarcomas, six stained for MDM2 and six showed gains or amplification of 12q13-14 by comparative genomic hybridisation.{11213836}
- Staining alone does not establish intimal sarcoma in the heart; amplification is confirmed by FISH.{24625414}

## Negative or weak staining
| Diagnosis | MDM2 | Other findings |
|---|---|---|
| **Adipocytic** | | |
| Lipoma and its subtypes | Positive in 5% of benign adipose tumours{16160477}; histiocytes in fat necrosis may stain | No *MDM2* amplification{18500263} |
| Spindle cell and pleomorphic lipoma | Usually negative | Chromosome 12 polysomy without amplification{18500263}; CD34, loss of RB1 |
| Myxoid liposarcoma | Usually negative | *DDIT3* rearrangement |
| Pleomorphic liposarcoma | Usually negative | Pleomorphic lipoblasts, no 12q13-15 amplification |
| **Fibroinflammatory** | | |
| Sclerosing mesenteritis, retroperitoneal fibrosis | Negative or weak in a minority{18836421} | No *MDM2* amplification{18836421} |
| **Bone** | | |
| Fibrous dysplasia, myositis ossificans, osteochondroma | Negative{20601938} | *GNAS* mutation in fibrous dysplasia |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- MDM2 immunohistochemistry is less specific than FISH. Other sarcomas, reactive fibroinflammatory lesions and histiocytes can stain, usually weakly or focally, so a weak or patchy result in a lipomatous tumour needs FISH.{16160477}{18836421}
- A negative stain on a biopsy of a well-differentiated lipomatous tumour does not exclude ALT/WDLPS, because the atypical cells that carry the amplification may be absent from the sample.{27508976}
- Use a threshold. Counting any positive nucleus lowers specificity, and strong, diffuse staining in more than 30% of tumour cells performed best in one series.{19946100}
- Staining without amplification occurs in undifferentiated sarcomas and angiosarcoma of the heart, so a high-grade intracardiac sarcoma that stains for MDM2 still needs FISH before it is called intimal sarcoma.{24625414}
- *MDM2* amplification is not restricted to liposarcoma. A high-grade amplified sarcoma in bone or a large vessel is classified by site and morphology (dedifferentiated low-grade osteosarcoma, intimal sarcoma) rather than called DDLPS.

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
    "18836421": article({
      pmid: "18836421",
      title:
        "Detection of MDM2 gene amplification or protein expression distinguishes sclerosing mesenteritis and retroperitoneal fibrosis from inflammatory well-differentiated liposarcoma",
      journal: "Mod Pathol",
      year: 2009,
      doi: "10.1038/modpathol.2008.153",
    }),
    "17895748": article({
      pmid: "17895748",
      title:
        "Detection of MDM2-CDK4 amplification by fluorescence in situ hybridization in 200 paraffin-embedded tumor samples: utility in diagnosing adipocytic lesions and comparison with immunohistochemistry and real-time PCR",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e3180581fff",
    }),
    "18500263": article({
      pmid: "18500263",
      title: "Fluorescence in situ hybridization for MDM2 gene amplification as a diagnostic tool in lipomatous neoplasms",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.2008.84",
    }),
    "27508976": article({
      pmid: "27508976",
      title: "MDM2 and CDK4 Immunohistochemistry: Should It Be Used in Problematic Differentiated Lipomatous Tumors?: A New Perspective",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000713",
    }),
    "20679883": article({
      pmid: "20679883",
      title: "Molecular testing for lipomatous tumors: critical analysis and test recommendations based on the analysis of 405 extremity-based tumors",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181e92d0b",
    }),
    "20601938": article({
      pmid: "20601938",
      title: "Immunohistochemical analysis of MDM2 and CDK4 distinguishes low-grade osteosarcoma from benign mimics",
      journal: "Mod Pathol",
      year: 2010,
      doi: "10.1038/modpathol.2010.124",
    }),
    "24625414": article({
      pmid: "24625414",
      title: "Intimal sarcoma is the most frequent primary cardiac sarcoma: clinicopathologic and molecular retrospective analysis of 100 primary cardiac sarcomas",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000184",
    }),
    "11213836": article({
      pmid: "11213836",
      title: "Gains of 12q13-14 and overexpression of mdm2 are frequent findings in intimal sarcomas of the pulmonary artery",
      journal: "Virchows Arch",
      year: 2001,
      doi: "10.1007/s004280000313",
    }),
  },
};
