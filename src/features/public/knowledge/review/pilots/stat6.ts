import type { Pilot } from "./types";
import { article } from "./sources";

/** STAT6 (/m/protein-stat6): a drafted marker review, not yet reviewed. */
export const STAT6: Pilot = {
  slug: "protein-stat6",
  gene: "STAT6",
  markdown: `## Overview
Signal transducer and activator of transcription 6 (STAT6) is a latent cytoplasmic transcription factor encoded by *STAT6* on 12q13. Interleukin 4 and interleukin 13 activate it through JAK kinases, after which phosphorylated STAT6 enters the nucleus. In solitary fibrous tumour (SFT), a small intrachromosomal inversion fuses *NAB2* to *STAT6*, and the chimeric protein, which keeps the carboxy terminus of STAT6, accumulates in the nucleus. Diagnostic antibodies to the carboxy terminus therefore act as a surrogate for the fusion, which is hard to detect by FISH because the two genes lie close together.{24030747} In haematopathology STAT6 is read in a different way: as a sign of activated JAK-STAT signalling in classical Hodgkin lymphoma and primary mediastinal large B-cell lymphoma, and as the protein product of a gene that is mutated in a subset of follicular lymphomas.

## Normal tissue
Tissues without the fusion show cytoplasmic staining and no nuclear relocation.{23575898} The amount of cytoplasmic background depends on the antibody: with the polyclonal SC-20 antibody more than half of all cases, meningiomas included, showed cytoplasmic staining, whereas the rabbit monoclonal YE361 gave no cytoplasmic signal and a stronger nuclear signal in tumours with the fusion.{26448189}

> Normal tissue offers no dependable nuclear internal control. Run a known SFT as the external positive control, and score only crisp nuclear staining in the lesional cells.

## Diagnostic use
### Solitary fibrous tumour
- Nuclear STAT6 was found in 59 of 60 SFTs (98%) outside the central nervous system, usually diffuse and intense. Among 171 other mesenchymal tumours and sarcomatoid mesotheliomas, only three dedifferentiated liposarcomas and one deep fibrous histiocytoma stained, and all four weakly.{24030747}
- In a series of 689 tumours, 34 of 35 pleural SFTs showed strong nuclear STAT6. Moderate to strong nuclear staining was also seen in 5 of 68 dedifferentiated liposarcomas, 2 of 130 undifferentiated pleomorphic sarcomas and 1 of 63 cases of nodular fasciitis.{24702701}
- STAT6 replaces CD34 as the confirmatory marker. CD34 and BCL2 are positive in most SFTs but also in many mimics; see CD34 and BCL2.
- The fusion is present in dedifferentiated SFT, but STAT6 staining was atypical or absent in 9 of 11 dedifferentiated tumours. A negative stain in a high-grade sarcoma with an adjacent conventional SFT component does not exclude the diagnosis, and fusion testing is used instead.{26022454}

### Meningeal solitary fibrous tumour
The CNS tumour formerly called haemangiopericytoma is the same entity as SFT, and the WHO 5th edition retains only the name solitary fibrous tumour, with a CNS grade. Nuclear STAT6 was seen in 35 of 37 meningeal haemangiopericytomas, 25 of 25 meningeal SFTs and none of 87 meningiomas.{23575898} In a second series, 96% of 76 meningeal SFTs and none of 181 meningiomas showed nuclear STAT6, a sensitivity of 96% and specificity of 100%. ALDH1 and CD34 were proposed for the rare STAT6-negative case.{26448189} Fibrous meningioma is the main mimic and is EMA and SSTR2A positive and STAT6 negative.

### Classical Hodgkin lymphoma
Phosphorylated STAT6 was detected in Hodgkin and Reed-Sternberg (HRS) cells in 25 of 32 cases of classical Hodgkin lymphoma (78%) and in only 4 of 24 non-Hodgkin lymphomas, and the activation was driven by interleukin 13 made by the HRS cells.{11781246} With the total STAT6 antibody YE361, nuclear staining of HRS cells was found in 46 of 57 classical Hodgkin lymphomas (80%), usually with cytoplasmic staining as well, and in none of 34 nodular lymphocyte predominant Hodgkin lymphomas. Nuclear staining had a positive predictive value of 100% and a negative predictive value of 85.7% for classical Hodgkin lymphoma against nodular lymphocyte predominant Hodgkin lymphoma and other mimics.{31822802} STAT6 is used beside CD30, CD15, PAX5 and the B-cell programme markers, not in place of them.

### Primary mediastinal large B-cell lymphoma
Nuclear phosphorylated STAT6 was seen in 8 of 11 primary mediastinal large B-cell lymphomas and 1 of 10 diffuse large B-cell lymphomas. Unlike in classical Hodgkin lymphoma, the activation did not depend on autocrine interleukin 4 or 13, and *JAK2* was amplified in 2 of 6 cases tested.{15044251} Nuclear STAT6 was also found in mediastinal grey zone lymphoma.{31822802} The WHO 5th edition lists *STAT6* and *SOCS1* mutations among the genetic findings that can help separate primary mediastinal large B-cell lymphoma from diffuse large B-cell lymphoma, NOS, in difficult cases.

### Follicular lymphoma
Activating *STAT6* mutations, clustered at residue D419 in the DNA binding domain, were found in 11% of 114 follicular lymphomas, and they increased nuclear residence of STAT6.{25428220} They are more frequent in follicular lymphoma without *BCL2* rearrangement. In 11 diffuse, CD23-positive, mostly inguinal follicular lymphomas, 9 of 11 tested had *STAT6* mutations, and 9 of 11 lacked the IGH::BCL2 translocation; nuclear phosphorylated STAT6 was found in the mutated cases.{26965583} STAT6 staining is not used to diagnose follicular lymphoma, and mutation status is established by sequencing.

## Negative or weak staining
| Diagnosis | Nuclear STAT6 | Other markers |
|---|---|---|
| **Mimics of solitary fibrous tumour** | | |
| Dedifferentiated liposarcoma | Positive in 4 of 35, all with *STAT6* amplification{24457460} | MDM2, CDK4, *MDM2* amplification |
| Deep fibrous histiocytoma | Weak in 1 case{24030747} | Factor XIIIa, CD34 (subset) |
| Meningioma, including fibrous type | Negative in 87 and 181 cases{23575898}{26448189} | EMA, SSTR2A, PR |
| Dedifferentiated SFT | Atypical or absent in 9 of 11{26022454} | *NAB2::STAT6* fusion testing |
| Synovial sarcoma, MPNST | Negative | TLE1 and SS18 fusion (synovial sarcoma); S100, SOX10 and H3K27me3 loss (MPNST) |
| **Lymphoma** | | |
| Nodular lymphocyte predominant Hodgkin lymphoma | Negative in 34 of 34{31822802} | CD20, OCT2, BOB1 |
| Diffuse large B-cell lymphoma, NOS | Phospho-STAT6 in 1 of 10{15044251} | CD20, PAX5 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Only nuclear staining counts. Cytoplasmic staining is expected in tissues without the fusion and is heavier with polyclonal antibodies.{23575898}{26448189}
- Dedifferentiated liposarcoma with *STAT6* amplification can show nuclear STAT6. In 35 dedifferentiated liposarcomas, 4 (11%) stained, three multifocally with moderate to strong intensity and one weakly; all four had *STAT6* amplification by FISH.{24457460} *STAT6* lies near *MDM2* and *CDK4* on 12q, so MDM2 staining or *MDM2* FISH is used whenever an SFT-like tumour arises in the retroperitoneum, mediastinum or groin.
- Rare mimics stain: weak staining in a deep fibrous histiocytoma, and moderate to strong nuclear staining in 2 of 130 undifferentiated pleomorphic sarcomas and 1 of 63 cases of nodular fasciitis.{24030747}{24702701} Read any STAT6 result with the morphology and the rest of the panel.
- Loss of STAT6 in dedifferentiated SFT can lead to a diagnosis of unclassified sarcoma. Look for a conventional SFT component and test for the fusion.{26022454}
- In lymphoma, STAT6 is a supporting marker. A nuclear stain in large atypical cells does not separate classical Hodgkin lymphoma from primary mediastinal large B-cell lymphoma or mediastinal grey zone lymphoma.{31822802}

## Synonyms
[[x-names]]
`,
  sources: {
    "24030747": article({
      pmid: "24030747",
      title: "Nuclear expression of STAT6 distinguishes solitary fibrous tumor from histologic mimics",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.164",
    }),
    "23575898": article({
      pmid: "23575898",
      title: "Meningeal hemangiopericytoma and solitary fibrous tumors carry the NAB2-STAT6 fusion and can be diagnosed by nuclear expression of STAT6 protein",
      journal: "Acta Neuropathol",
      year: 2013,
      doi: "10.1007/s00401-013-1117-6",
    }),
    "26448189": article({
      pmid: "26448189",
      title: "Differential Diagnosis of Meningeal SFT-HPC and Meningioma: Which Immunohistochemical Markers Should Be Used?",
      journal: "Am J Surg Pathol",
      year: 2016,
      doi: "10.1097/PAS.0000000000000526",
    }),
    "24702701": article({
      pmid: "24702701",
      title: "Nuclear relocation of STAT6 reliably predicts NAB2-STAT6 fusion for the diagnosis of solitary fibrous tumour",
      journal: "Histopathology",
      year: 2014,
      doi: "10.1111/his.12431",
    }),
    "26022454": article({
      pmid: "26022454",
      title: "Solitary fibrous tumors: loss of chimeric protein expression and genomic instability mark dedifferentiation",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2015.70",
    }),
    "11781246": article({
      pmid: "11781246",
      title: "Signal transducer and activator of transcription 6 is frequently activated in Hodgkin and Reed-Sternberg cells of Hodgkin lymphoma",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.2.618",
    }),
    "31822802": article({
      pmid: "31822802",
      title: "Diagnostic utility of STAT6(YE361) expression in classical Hodgkin lymphoma and related entities",
      journal: "Mod Pathol",
      year: 2020,
      doi: "10.1038/s41379-019-0428-0",
    }),
    "15044251": article({
      pmid: "15044251",
      title: "Constitutive STAT6 activation in primary mediastinal large B-cell lymphoma",
      journal: "Blood",
      year: 2004,
      doi: "10.1182/blood-2003-10-3545",
    }),
    "25428220": article({
      pmid: "25428220",
      title: "Activating STAT6 mutations in follicular lymphoma",
      journal: "Blood",
      year: 2015,
      doi: "10.1182/blood-2014-06-582650",
    }),
    "26965583": article({
      pmid: "26965583",
      title:
        "Characterization of a variant of t(14;18) negative nodal diffuse follicular lymphoma with CD23 expression, 1p36/TNFRSF14 abnormalities, and STAT6 mutations",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2016.51",
    }),
    "24457460": article({
      pmid: "24457460",
      title: "STAT6 is amplified in a subset of dedifferentiated liposarcoma",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.247",
    }),
  },
};
