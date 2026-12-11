import type { Pilot } from "./types";
import { article } from "./sources";

/** TLE1 (/m/protein-tle1): a drafted marker review, not yet reviewed. */
export const TLE1: Pilot = {
  slug: "protein-tle1",
  gene: "TLE1",
  markdown: `## Overview
Transducin-like enhancer of split 1 (TLE1) is a nuclear transcriptional corepressor of the Groucho/TLE family, encoded by *TLE1* on 9q21. TLE proteins repress Wnt signalling and other differentiation programmes. Gene expression profiling studies repeatedly identified *TLE1* as one of the transcripts that best separate synovial sarcoma from other sarcomas, including malignant peripheral nerve sheath tumour (MPNST).{17255769} The SS18::SSX fusion protein binds the *TLE1* locus on chromatin, which links its overexpression to the defining fusion.{32141887} The antibody is a sensitive screening marker for synovial sarcoma, but many spindle cell, nerve sheath, mesothelial and cutaneous tumours also stain, so a positive result needs confirmation by an SS18::SSX fusion-specific antibody or molecular testing.

## Normal tissue
Nuclear staining of variable intensity is seen in basal keratinocytes, adipocytes, perineurial cells, endothelial cells and mesothelial cells.{19363472} Sebaceous glands and hair follicle epithelium also stain.{30608261} Only nuclear staining is counted.

> Endothelial cells and basal keratinocytes act as internal positive controls. Because weak staining is common in non-synovial tumours, record both intensity and extent, and treat only moderate to strong, diffuse nuclear staining as supporting synovial sarcoma.

## Diagnostic use
### Synovial sarcoma
- In the original tissue microarray study, a pan-TLE monoclonal antibody and a TLE1 polyclonal antibody both gave intense or diffuse nuclear staining in 91 of 94 molecularly confirmed synovial sarcomas. Schwannoma and solitary fibrous tumour occasionally showed moderate staining, and 40 other mesenchymal tumour types stained rarely and weakly.{17255769}
- In a prospective series of soft tissue tumours in which synovial sarcoma was a real consideration, TLE1 was diffusely and intensely positive in all 35 confirmed synovial sarcomas. Among 73 other tumours, staining was seen in 1 of 43 MPNSTs, one fibrosarcoma and one pleomorphic sarcoma. TLE1 performed better than BCL2, EMA and keratin, with a positive predictive value of 92% and a negative predictive value of 100%.{19809272}
- On whole sections of 73 synovial sarcomas, 60 (82%) were positive: 18 of 23 biphasic, 22 of 28 monophasic and 20 of 22 poorly differentiated tumours. Only 7 of 47 MPNSTs and 4 of 49 solitary fibrous tumours stained, mostly weakly, and fibrosarcomatous dermatofibrosarcoma protuberans and Ewing sarcoma were negative.{21571956}

### Tumours that also express TLE1
- In a whole-section study of 163 bone and soft tissue tumours, 18 of 20 synovial sarcomas were positive, but so were 53 of 143 other tumours (37%), 36 of them with staining in more than 25% of cells. Every schwannoma, 33% of neurofibromas and 30% of MPNSTs expressed TLE1.{19363472}
- Within the skin, TLE1 stained 25 of 26 sebaceous adenomas, 8 of 10 sebaceomas, 17 of 19 sebaceous carcinomas, 19 of 20 basal cell carcinomas and 12 of 19 squamous cell carcinomas, as well as a subset of melanomas.{30608261}
- Reported specificity varies with the antibody and protocol used, and with the tumour types chosen as controls.{19363472}{28800015}

### Pleuropulmonary synovial sarcoma and mesothelioma
TLE1 was positive in 11 of 15 primary pleuropulmonary synovial sarcomas confirmed by FISH, and negative in 10 mesotheliomas, 5 carcinomas and 10 other thoracic sarcomas used as controls.{22071579} A separate study found TLE1 in 28 of 29 mesotheliomas of all subtypes, with more than 25% of cells positive in 20.{20857142} TLE1 does not reliably separate sarcomatoid or biphasic mesothelioma from synovial sarcoma; mesothelial markers (see calretinin, D2-40 and WT1) and fusion testing are used instead.

### Round cell tumours
Poorly differentiated synovial sarcoma can resemble Ewing sarcoma. In tumours confirmed by RT-PCR, NKX2.2 was 75% sensitive and 91.7% specific for Ewing sarcoma and was never seen in synovial sarcoma. TLE1 was at best 75% specific for synovial sarcoma, depending on the antibody, but a negative TLE1 result had a negative predictive value of 100%.{28800015} CD99 is positive in both (see CD99).

### SS18::SSX fusion-specific and SSX C-terminus antibodies
- A rabbit monoclonal antibody raised against the SS18::SSX breakpoint (clone E9X9V) gave strong diffuse nuclear staining in 95 of 100 genetically confirmed synovial sarcomas and in none of 300 histological mimics. An antibody to the SSX C-terminus (clone E5A2C) stained all 100 synovial sarcomas but also 13 of the 300 other tumours.{32141887}
- In an independent cohort, the fusion-specific antibody stained 34 of 39 synovial sarcoma samples (87%) and the SSX C-terminus antibody 36 (92%). None of 580 other tumours stained for SS18::SSX, while 39 were positive for the SSX C-terminus. False negative results were linked to poorly handled small biopsies and decalcified tissue.{32559341}
- Compared with these antibodies, TLE1 is a sensitive first-line stain whose negative result argues against synovial sarcoma, while a positive result is not diagnostic on its own. A positive fusion-specific stain confirms the diagnosis; a negative one in a small or decalcified sample is followed by FISH or RNA sequencing.{32559341}

## Negative or weak staining
| Diagnosis | TLE1 | Other markers |
|---|---|---|
| **Spindle cell sarcomas** | | |
| Malignant peripheral nerve sheath tumour | Positive in 7 of 47, mostly weak{21571956}; 1 of 43 in a prospective series{19809272} | S100, SOX10, H3K27me3 loss |
| Solitary fibrous tumour | Positive in 4 of 49, mostly weak{21571956} | STAT6, CD34 |
| Fibrosarcomatous dermatofibrosarcoma protuberans | Negative in 20{21571956} | CD34, *COL1A1::PDGFB* |
| **Round cell sarcomas** | | |
| Ewing sarcoma | Negative in 23{21571956}; specificity antibody dependent{28800015} | CD99, NKX2.2{28800015} |
| **Thoracic tumours** | | |
| Mesothelioma | Negative in 10{22071579}; positive in 28 of 29 in another series{20857142} | Calretinin, WT1, D2-40 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Schwannoma, neurofibroma and MPNST can show moderate to strong TLE1. Do not use TLE1 to separate synovial sarcoma from a nerve sheath tumour; SOX10 and S100 favour the nerve sheath tumour, and fusion testing confirms synovial sarcoma.{19363472}
- Mesothelioma can be TLE1 positive, so a TLE1-positive spindle cell tumour of the pleura is not synovial sarcoma until the fusion is shown.{20857142}
- Sebaceous tumours, basal cell carcinoma, squamous cell carcinoma and some melanomas stain, which matters in cutaneous and subcutaneous spindle cell differentials.{30608261}
- Weak or focal nuclear staining is common in other sarcomas and should not be read as positive.{21571956}
- A negative SS18::SSX fusion-specific stain does not exclude synovial sarcoma in a decalcified or poorly fixed biopsy.{32559341}

## Synonyms
[[x-names]]
`,
  sources: {
    "17255769": article({
      pmid: "17255769",
      title: "TLE1 as a diagnostic immunohistochemical marker for synovial sarcoma emerging from gene expression profiling studies",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/01.pas.0000213330.71745.39",
    }),
    "19809272": article({
      pmid: "19809272",
      title: "Prospective evaluation of TLE1 as a diagnostic immunohistochemical marker in synovial sarcoma",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181b7ed36",
    }),
    "21571956": article({
      pmid: "21571956",
      title: "Immunohistochemical staining for TLE1 distinguishes synovial sarcoma from histologic mimics",
      journal: "Am J Clin Pathol",
      year: 2011,
      doi: "10.1309/AJCP45SSNAOPXYXU",
    }),
    "19363472": article({
      pmid: "19363472",
      title: "TLE1 expression is not specific for synovial sarcoma: a whole section study of 163 soft tissue and bone neoplasms",
      journal: "Mod Pathol",
      year: 2009,
      doi: "10.1038/modpathol.2009.47",
    }),
    "30608261": article({
      pmid: "30608261",
      title: "Frequent TLE1 Expression in Cutaneous Neoplasms",
      journal: "Am J Dermatopathol",
      year: 2019,
      doi: "10.1097/DAD.0000000000001186",
    }),
    "28800015": article({
      pmid: "28800015",
      title: "The Utility of NKX2.2 and TLE1 Immunohistochemistry in the Differentiation of Ewing Sarcoma and Synovial Sarcoma",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2019,
      doi: "10.1097/PAI.0000000000000573",
    }),
    "22071579": article({
      pmid: "22071579",
      title: "TLE1 is expressed in the majority of primary pleuropulmonary synovial sarcomas",
      journal: "Virchows Arch",
      year: 2011,
      doi: "10.1007/s00428-011-1160-4",
    }),
    "20857142": article({
      pmid: "20857142",
      title: "TLE1 expression in malignant mesothelioma",
      journal: "Virchows Arch",
      year: 2010,
      doi: "10.1007/s00428-010-0975-8",
    }),
    "32141887": article({
      pmid: "32141887",
      title: "A Novel SS18-SSX Fusion-specific Antibody for the Diagnosis of Synovial Sarcoma",
      journal: "Am J Surg Pathol",
      year: 2020,
      doi: "10.1097/PAS.0000000000001447",
    }),
    "32559341": article({
      pmid: "32559341",
      title:
        "When used together SS18-SSX fusion-specific and SSX C-terminus immunohistochemistry are highly specific and sensitive for the diagnosis of synovial sarcoma and can replace FISH or molecular testing in most cases",
      journal: "Histopathology",
      year: 2020,
      doi: "10.1111/his.14190",
    }),
  },
};
