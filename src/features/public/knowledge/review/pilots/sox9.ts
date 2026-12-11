import type { Pilot } from "./types";
import { article } from "./sources";

/** SOX9 (/m/protein-sox9): a drafted marker review, not yet reviewed. */
export const SOX9: Pilot = {
  slug: "protein-sox9",
  gene: "SOX9",
  markdown: `## Overview
SOX9 is a transcription factor of the SRY-related HMG-box family encoded by *SOX9* on 17q24.3. It drives the condensation and differentiation of chondrocytes, specifies Sertoli cells in the developing testis, and maintains progenitor and ductal cells in the intestine, pancreas, liver, hair follicle and central nervous system. Heterozygous loss-of-function mutations cause campomelic dysplasia, a skeletal dysplasia with bowed long bones that is often accompanied by XY sex reversal.{8001137} Staining is nuclear. SOX9 is expressed by many normal tissues and tumour types, so it supports cartilaginous or Sertoli cell differentiation within a panel and does not establish either alone.

## Normal tissue
Strong nuclear staining of chondrocytes in hyaline cartilage and the growth plate, Sertoli cells, cholangiocytes and the canals of Hering, pancreatic ductal and centroacinar cells, and the outer root sheath of the hair follicle.{20105172} In the intestine SOX9 is expressed by crypt base epithelium as a target of Wnt/β-catenin signalling.{15240568} In the adult brain it is a nuclear marker of astrocytes, and it is also expressed by ependymal cells and by progenitor cells in the neurogenic zones.{28336567}

> Chondrocytes, intestinal crypts, bile ducts and astrocytes, depending on the sample, serve as the internal positive control. Count only nuclear staining.

## Diagnostic use
### Cartilaginous tumours
- In 106 bone and soft tissue tumours, moderate to strong nuclear SOX9 was seen in 14 of 20 chondrosarcomas (70%), and in the single mesenchymal chondrosarcoma and chondroblastoma in the tissue microarray.{20484142}
- Enchondroma, atypical cartilaginous tumour and central chondrosarcoma are SOX9 positive. Staining does not separate benign from malignant cartilaginous tumours or predict grade; *IDH1* and *IDH2* sequencing supports a central cartilaginous tumour (see IDH1 R132H).
- SOX9 does not separate chondrosarcoma from chordoma. In 103 skull base chondroid tumours, SOX9 stained both, consistent with shared notochordal and cartilaginous expression. Cytokeratin with brachyury detected chordoma with 98% sensitivity and 100% specificity (see brachyury).{18820665}

### Mesenchymal chondrosarcoma
In 90 small round cell tumours, SOX9 stained 21 of 22 mesenchymal chondrosarcomas in both the primitive small cell and the cartilaginous components. Neuroblastoma, rhabdomyosarcoma, Ewing sarcoma, desmoplastic small round cell tumour, small cell carcinoma, Merkel cell carcinoma, small cell osteosarcoma and lymphoblastic and diffuse large B-cell lymphomas were all negative.{12673561} The small cells are also CD99 positive, and the cartilage islands are S100 positive (see CD99 and S100). WHO lists SOX9 in the round cells as a desirable criterion for orbital tumours, and *HEY1::NCOA2* fusion is the defining molecular finding.

### Extraskeletal myxoid chondrosarcoma
Despite its name, this tumour lacks true cartilaginous differentiation and is defined by *NR4A3* rearrangement. All 5 cases tested in one series were SOX9 negative,{12673561} so SOX9 is not used to confirm the diagnosis.

### Sertoli cells and sex cord-stromal tumours
- In 120 testicular sex cord-stromal tumours, SOX9 was positive in 47% overall and favoured sex cord over stromal elements (62% against 27%). No single marker was specific for a subtype, and SF-1 was the most sensitive (see SF-1 and inhibin).{34232606}
- Sertoli cell tumours with *CTNNB1* mutation show nuclear β-catenin and cyclin D1 and lose SOX9, whereas Sertoli cell tumours without the mutation and non-neoplastic Sertoli cells express it (see β-catenin).{28204871}

### Basal cell carcinoma and adnexal tumours
SOX9 was expressed in all subtypes of basal cell carcinoma studied and in all adnexal tumours analysed, while Bowen disease and Merkel cell carcinoma were negative.{18333897} During hair follicle development SOX9 is confined to the outer root sheath and nuclear β-catenin to the matrix; basal cell carcinoma follows the outer root sheath pattern and pilomatricoma the matrix pattern.{20105172} SOX9 does not separate basal cell carcinoma from trichoepithelioma or other follicular tumours.

### Glial cells and gliomas
Normal and reactive astrocytes are SOX9 positive, and reactive astrocytes upregulate it after injury.{28336567} Astrocytic gliomas and ependymomas also express SOX9. It therefore does not separate glioma from gliosis and has no role in WHO CNS5 classification; IDH1 R132H, ATRX and p53 are used instead (see ATRX).

### Gastrointestinal, pancreatic and hepatobiliary tissue
SOX9 marks the proliferative crypt base and increases in colorectal adenomas and carcinomas with Wnt pathway activation. In the liver it highlights the ductular reaction and intermediate hepatobiliary cells, and in the pancreas it marks ducts and acinar-ductal metaplasia. These patterns reflect progenitor or ductal phenotype and are not used to assign a primary site.

## Negative or weak staining
| Diagnosis | SOX9 | Other markers or tests |
|---|---|---|
| **Bone and soft tissue** | | |
| Extraskeletal myxoid chondrosarcoma | Negative (5 of 5){12673561} | *NR4A3* rearrangement |
| Ewing sarcoma | Negative in 9 of 9{12673561}; positive in 2 of 5{20484142} | CD99, NKX2.2, *EWSR1* rearrangement |
| Rhabdomyosarcoma, neuroblastoma, desmoplastic small round cell tumour | Negative{12673561} | Myogenin, PHOX2B, WT1 |
| **Haematolymphoid** | | |
| Lymphoblastic lymphoma, diffuse large B-cell lymphoma | Negative{12673561} | TdT, CD20 |
| **Skin** | | |
| Squamous cell carcinoma in situ (Bowen disease), Merkel cell carcinoma | Negative{18333897} | p40, CK20, INSM1 |
| **Testis** | | |
| Sertoli cell tumour with *CTNNB1* mutation | Lost{28204871} | Nuclear β-catenin, cyclin D1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- SOX9 is not specific for cartilage. It stained 16 of 18 synovial sarcomas, 4 of 15 osteosarcomas and 2 of 5 Ewing sarcomas in one series.{20484142} Do not use it alone to call a tumour chondroid.
- Chordoma expresses SOX9 as strongly as chondrosarcoma; use brachyury and keratin.{18820665}
- A small round cell tumour with SOX9 and CD99 may be mesenchymal chondrosarcoma, not Ewing sarcoma. Look for cartilage islands and test for *HEY1::NCOA2*.{12673561}
- Absent SOX9 does not exclude a Sertoli cell tumour, since *CTNNB1*-mutated tumours lose it.{28204871}
- Reactive astrocytes are positive, so SOX9 cannot identify infiltrating glioma cells.{28336567}
- Cytoplasmic staining is not interpreted.

## Synonyms
[[x-names]]
`,
  sources: {
    "8001137": article({
      pmid: "8001137",
      title: "Autosomal sex reversal and campomelic dysplasia are caused by mutations in and around the SRY-related gene SOX9",
      journal: "Cell",
      year: 1994,
      doi: "10.1016/0092-8674(94)90041-8",
    }),
    "20105172": article({
      pmid: "20105172",
      title:
        "Basal cell carcinoma and pilomatrixoma mirror human follicular embryogenesis as reflected by their differential expression patterns of SOX9 and β-catenin",
      journal: "Br J Dermatol",
      year: 2010,
      doi: "10.1111/j.1365-2133.2010.09630.x",
    }),
    "15240568": article({
      pmid: "15240568",
      title: "SOX9 is an intestine crypt transcription factor, is regulated by the Wnt pathway, and represses the CDX2 and MUC2 genes",
      journal: "J Cell Biol",
      year: 2004,
      doi: "10.1083/jcb.200311021",
    }),
    "28336567": article({
      pmid: "28336567",
      title: "SOX9 Is an Astrocyte-Specific Nuclear Marker in the Adult Brain Outside the Neurogenic Regions",
      journal: "J Neurosci",
      year: 2017,
      doi: "10.1523/JNEUROSCI.3199-16.2017",
    }),
    "20484142": article({
      pmid: "20484142",
      title:
        "Sox9 expression is not limited to chondroid neoplasms: variable occurrence in other soft tissue and bone tumors with frequent expression by synovial sarcomas",
      journal: "Int J Surg Pathol",
      year: 2010,
      doi: "10.1177/1066896910367650",
    }),
    "18820665": article({
      pmid: "18820665",
      title:
        "Brachyury, SOX-9, and podoplanin, new markers in the skull base chordoma vs chondrosarcoma differential: a tissue microarray-based comparative analysis",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.2008.144",
    }),
    "12673561": article({
      pmid: "12673561",
      title: "Sox9, a master regulator of chondrogenesis, distinguishes mesenchymal chondrosarcoma from other small blue round cell tumors",
      journal: "Hum Pathol",
      year: 2003,
      doi: "10.1053/hupa.2003.41",
    }),
    "34232606": article({
      pmid: "34232606",
      title:
        "Immunohistochemical Characterization of 120 Testicular Sex Cord-Stromal Tumors With an Emphasis on the Diagnostic Utility of SOX9, FOXL2, and SF-1",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001704",
    }),
    "28204871": article({
      pmid: "28204871",
      title: "The role of beta-catenin mutation and SOX9 expression in sex cord-stromal tumours of the testis",
      journal: "Virchows Arch",
      year: 2017,
      doi: "10.1007/s00428-017-2090-6",
    }),
    "18333897": article({
      pmid: "18333897",
      title: "SOX9 expression is a general marker of basal cell carcinoma and adnexal-related neoplasms",
      journal: "J Cutan Pathol",
      year: 2008,
      doi: "10.1111/j.1600-0560.2007.00815.x",
    }),
  },
};
