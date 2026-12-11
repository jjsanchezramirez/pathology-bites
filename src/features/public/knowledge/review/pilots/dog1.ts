import type { Pilot } from "./types";
import { article } from "./sources";

/** DOG1 (/m/dog1): a drafted marker review, not yet reviewed. */
export const DOG1: Pilot = {
  slug: "dog1",
  gene: "ANO1",
  markdown: `## Overview
DOG1 (discovered on GIST 1) is anoctamin 1, also called TMEM16A, a calcium-activated chloride channel encoded by *ANO1* on 11q13. It was found by gene expression profiling of gastrointestinal stromal tumours (GISTs). The antibody is used with CD117 to confirm GIST, to mark acinar differentiation in salivary gland tumours and to support chondroblastoma. Staining is membranous, cytoplasmic or both in GIST and apical in glandular epithelium. The KIT side of the GIST workup, including KIT-negative and *PDGFRA*-mutant tumours, is covered under CD117.

## Normal tissue
Interstitial cells of Cajal in the muscularis propria and around the myenteric plexus are positive, as is gastric surface epithelium.{19606013} In salivary glands, serous acini show moderate apical membranous staining, mucous acini weaker apical staining and distal intercalated ducts variable apical staining. Myoepithelial cells, striated ducts and excretory ducts are negative.{22460810} Smooth muscle cells, Schwann cells and fibroblasts are negative.

> Interstitial cells of Cajal are the internal positive control in gastrointestinal wall samples. They can also colonise leiomyomas of the muscularis propria, and these entrapped cells must not be read as a GIST component.{19606013}

## Diagnostic use
### Gastrointestinal stromal tumour
- In 1,168 GISTs stained with clone K9, sensitivity was 94.4% for DOG1 and 94.7% for KIT, and the two were generally concordant. Gastric spindle cell GISTs were almost always positive for both. DOG1 did slightly better in gastric epithelioid GISTs, which included *PDGFRA*-mutant tumours, and KIT did slightly better in intestinal GISTs.{19606013}
- With clone DOG1.1, 370 of 425 scorable GISTs (87%) were positive, compared with 74% for CD117 and 59% for CD34. Of *PDGFRA*-mutant GISTs, 23 of 29 stained for DOG1.1 and 3 of 32 for CD117.{18223323}
- DOG1.1 stained 10 of 28 KIT-negative GISTs (36%), all 16 GISTs associated with neurofibromatosis type 1 and 9 of 11 paediatric GISTs.{19011564}
- In a multicentre study of whole sections and tissue microarrays, DOG1 and CD117 were the most sensitive and specific antibodies for GIST, and the pair was enough to confirm most histologically suspected cases. PKC theta and nestin also stained other spindle cell tumours, and CD34 was less sensitive.{20716168}
- 2.6% of GISTs of the gastrointestinal tract were negative for both DOG1 and KIT. *KIT* or *PDGFRA* mutations were found in 11 of 24 DOG1-negative GISTs, so mutation testing is needed when both stains are negative.{19606013}

### SDH-deficient GIST
SDH-deficient GISTs arise in the stomach, mostly in children and young adults, and lack *KIT* and *PDGFRA* mutations. In 66 such tumours identified by loss of SDHB, all were positive for KIT and DOG1 and almost all were negative for SMA.{21997692} DOG1 confirms the GIST lineage, and SDHB staining identifies the subtype.

### Salivary gland tumours
All 28 acinic cell carcinomas in one survey were DOG1 positive, with a mixture of strong apical membranous, cytoplasmic and complete membranous staining. Adenoid cystic carcinoma (18 of 24) and epithelial-myoepithelial carcinoma (8 of 15) were also often positive, frequently with apical staining of ductal cells and membranous or cytoplasmic staining of myoepithelial cells. Most ductal tumour types were negative or positive in only a subset.{22460810} Strong staining supports acinic cell carcinoma. Secretory carcinoma is usually negative or focal and is confirmed with mammaglobin, S100 and *ETV6* rearrangement.

### Chondroblastoma
In 9 chondroblastomas, the cellular areas contained nests of chondroblasts with membranous DOG1 that were also SMA positive and CD117 and CD34 negative. This phenotype was not found in 10 chondromyxoid fibromas or 7 giant cell tumours of bone.{22335248} The positive cells form nests among DOG1-negative chondroblasts, so staining is not diffuse.

### Other DOG1-positive tumours
- Among 935 soft tissue tumours, DOG1.1 stained 1 of 326 leiomyosarcomas and 1 of 39 synovial sarcomas. It stained fewer carcinomas, melanomas and seminomas than KIT.{18223323}
- With clone K9, uterine-type retroperitoneal leiomyoma (5 of 42), peritoneal leiomyomatosis (4 of 17) and synovial sarcoma (6 of 37) were positive. Staining was relatively common in oesophageal squamous cell carcinoma and gastric carcinoma and rare in colorectal carcinoma.{19606013}
- DOG1 stained 7 of 26 uterine leiomyosarcomas (27%), focally in 5 and diffusely in 2, while CD117 stained 3 of 26. One of 5 uterine leiomyomas was focally positive.{23038686}
- Clone K9 gave focal, mainly luminal staining in 3 of 10 colorectal and 4 of 10 endometrioid adenocarcinomas, and stained single cases of desmoplastic melanoma and malignant peripheral nerve sheath tumour.{22571292}

## Negative or weak staining
| Diagnosis | DOG1 | Other markers |
|---|---|---|
| **Gastrointestinal and soft tissue** | | |
| Leiomyoma of the muscularis propria | Negative, apart from entrapped Cajal cells{19606013} | Desmin, SMA, h-caldesmon |
| Leiomyosarcoma of soft tissue | Positive in 1 of 326{18223323} | Desmin, SMA, h-caldesmon |
| Schwannoma | Negative, trace staining in 1 of 10{22571292} | S100, SOX10 |
| Low-grade fibromyxoid sarcoma | Focal in 8 of 19 with K9, none with SP31{28965630} | MUC4, *FUS* rearrangement{28965630} |
| **Uterus** | | |
| Leiomyosarcoma | Positive in 27%, mostly focal{23038686} | Desmin, SMA, h-caldesmon |
| **Bone** | | |
| Chondromyxoid fibroma | Negative{22335248} | *GRM1* rearrangement |
| Giant cell tumour of bone | Negative{22335248} | H3.3 G34W |
| **Salivary gland** | | |
| Most ductal tumour types | Negative or positive in a subset{22460810} | Depends on tumour type |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A few DOG1-positive cells do not make a tumour a GIST. Leiomyosarcoma, synovial sarcoma, low-grade fibromyxoid sarcoma and several carcinomas can stain focally, so the result is read with morphology and a lineage panel.{23038686}{28965630}{19606013}
- Entrapped interstitial cells of Cajal in a leiomyoma are DOG1 and CD117 positive and can suggest a GIST in a small biopsy.{19606013}
- The pattern matters. GIST shows membranous and cytoplasmic staining.{19011564} Apical luminal staining of glands in colorectal, endometrioid and acinic cell carcinomas is a secretory pattern and does not indicate GIST lineage.{22571292}
- Clones differ. K9 stained 8 of 19 low-grade fibromyxoid sarcomas while SP31 stained none, and the authors regarded the two clones as similar for GIST.{28965630} Published figures for DOG1.1 and K9 are not interchangeable, so the clone in use should be known.
- A tumour with GIST morphology that is negative for both DOG1 and CD117 still needs *KIT* and *PDGFRA* testing.{19606013}{19011564}
- DOG1 shows GIST lineage only. It does not indicate mutation type or predict response to tyrosine kinase inhibitors.

## Synonyms
[[x-names]]
`,
  sources: {
    "19606013": article({
      pmid: "19606013",
      title: "DOG1 antibody in the differential diagnosis of gastrointestinal stromal tumors: a study of 1840 cases",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e3181a90e1a",
    }),
    "22460810": article({
      pmid: "22460810",
      title: "DOG1: a novel marker of salivary acinar and intercalated duct differentiation",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2012.57",
    }),
    "18223323": article({
      pmid: "18223323",
      title: "A novel monoclonal antibody against DOG1 is a sensitive and specific marker for gastrointestinal stromal tumors",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e3181238cec",
    }),
    "19011564": article({
      pmid: "19011564",
      title: "Monoclonal antibody DOG1.1 shows higher sensitivity than KIT in the diagnosis of gastrointestinal stromal tumors, including unusual subtypes",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318186b158",
    }),
    "20716168": article({
      pmid: "20716168",
      title: "DOG1 and CD117 are the antibodies of choice in the diagnosis of gastrointestinal stromal tumours",
      journal: "Histopathology",
      year: 2010,
      doi: "10.1111/j.1365-2559.2010.03624.x",
    }),
    "21997692": article({
      pmid: "21997692",
      title:
        "Succinate dehydrogenase-deficient GISTs: a clinicopathologic, immunohistochemical, and molecular genetic study of 66 gastric GISTs with predilection to young age",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182260752",
    }),
    "22335248": article({
      pmid: "22335248",
      title: "Discovered on gastrointestinal stromal tumour 1 (DOG1): a useful immunohistochemical marker for diagnosing chondroblastoma",
      journal: "Histopathology",
      year: 2012,
      doi: "10.1111/j.1365-2559.2011.04152.x",
    }),
    "23038686": article({
      pmid: "23038686",
      title: "DOG1 immunoreactivity in uterine leiomyosarcomas",
      journal: "J Clin Pathol",
      year: 2013,
      doi: "10.1136/jclinpath-2012-201150",
    }),
    "22571292": article({
      pmid: "22571292",
      title: "Discovered on gastrointestinal stromal tumours 1 (DOG1) expression in non-gastrointestinal stromal tumour (GIST) neoplasms",
      journal: "Histopathology",
      year: 2012,
      doi: "10.1111/j.1365-2559.2011.04150.x",
    }),
    "28965630": article({
      pmid: "28965630",
      title: "Expression of dog1 in low-grade fibromyxoid sarcoma: A study of 19 cases and review of the literature",
      journal: "Ann Diagn Pathol",
      year: 2017,
      doi: "10.1016/j.anndiagpath.2017.05.002",
    }),
  },
};
