import type { Pilot } from "./types";
import { article } from "./sources";

/** ERG (/m/protein-erg): a drafted marker review, not yet reviewed. */
export const ERG: Pilot = {
  slug: "protein-erg",
  gene: "ERG",
  markdown: `## Overview
ERG is a transcription factor of the ETS family encoded by *ERG* on 21q22.2. It regulates endothelial differentiation and the self-renewal of haematopoietic stem cells, and staining is nuclear. In surgical pathology ERG is a nuclear marker of endothelial differentiation, used with CD31 and CD34 for vascular tumours. *ERG* is also a fusion partner in three tumour groups: prostatic adenocarcinoma (*TMPRSS2*::*ERG*), a minority of Ewing sarcomas (*EWSR1*::*ERG*) and rare acute myeloid leukaemias (*FUS*::*ERG*). In the first two the fusion drives ERG overexpression that immunohistochemistry detects. Antibodies differ in the part of the protein they recognise, and this changes the results in epithelioid sarcoma and meningioma.

## Normal tissue
- Nuclear staining of the endothelium of arteries, veins, capillaries and lymphatics. In adult tissues ERG was restricted to endothelial cells and a subset of bone marrow precursors; early fetal mesenchyme and some fetal cartilage were also positive.{21317715}
- In the bone marrow and in extramedullary haematopoiesis, immature myeloid cells were ERG positive in all 42 samples studied. Megakaryocytes and neutrophils stained variably, and erythroid cells, mature lymphocytes and plasma cells were negative.{35307404}
- Benign prostatic glands are negative.{21317715}

> Endothelial nuclei within or next to the lesion are the internal control. In the largest series a stain was accepted only when normal endothelium was positive, and only nuclear staining was counted.{21317715}

## Diagnostic use
### Vascular tumours
- ERG marked all haemangiomas and lymphangiomas and was extensively expressed in 96 of 100 angiosarcomas, 42 of 43 epithelioid haemangioendotheliomas and all 26 Kaposi sarcomas, among 250 vascular tumours. Among 973 nonvascular mesenchymal tumours, only blastic myeloid sarcomas (7 of 10) and Ewing sarcomas (2 of 29) were positive.{21317715}
- With a second, rabbit monoclonal antibody, all 125 vascular lesions on tissue microarrays were positive.{23161713}
- The nuclear signal is easy to read in solid and epithelioid areas and is not shared by macrophages, which stain for CD31 (see CD31). ERG does not separate benign from malignant lesions or blood vessels from lymphatics (see D2-40). Kaposi sarcoma is confirmed with HHV8, and epithelioid haemangioendothelioma with CAMTA1 or TFE3.

### Prostatic adenocarcinoma
- *TMPRSS2*::*ERG* places *ERG* under the androgen-regulated promoter of *TMPRSS2*. In the study that described the fusions, 23 of 29 prostate cancers had a rearrangement of *ERG* or *ETV1*.{16254181}
- ERG protein is a surrogate for the fusion. With clone EPR3864, ERG staining predicted *ERG* rearrangement with 95.7% sensitivity and 96.5% specificity in 207 tumours. Staining was confined to carcinoma and to high-grade prostatic intraepithelial neoplasia associated with ERG-positive cancer.{20651988}
- ERG was positive in 30 of 66 prostatic adenocarcinomas in one series{21317715} and 63 of 168 (38%) in another, while all other epithelial tumours were negative.{23161713} An ERG-positive carcinoma of unknown origin therefore favours prostate, but about half of prostate cancers are negative, so PSA, NKX3.1 and other prostatic markers are needed (see PSA).
- In a needle biopsy, ERG in atypical glands supports carcinoma, together with absent basal cells (see p63 and 34βE12) and AMACR. A negative result does not argue against carcinoma.

### Ewing sarcoma with *EWSR1*::*ERG*
Roughly 5% to 10% of Ewing sarcomas carry an *ERG* fusion in place of *FLI1*. With a C-terminus antibody, 7 of 8 tumours with *EWSR1*::*ERG* showed predominantly diffuse, moderate to strong nuclear ERG, compared with very weak staining in 3 of 24 tumours with other fusions. FLI1 stained nearly all Ewing sarcomas whatever the fusion.{22766791} Strong ERG in a CD99-positive round cell sarcoma suggests the *ERG* variant; molecular testing confirms it.

### Epithelioid sarcoma
Epithelioid sarcoma labels with antibodies against the N-terminus of ERG. In 28 tumours, N-terminus ERG was nuclear in 19 (diffuse moderate or strong in 10), whereas a C-terminus antibody stained 1 of 29. FLI1 was positive in 28 of 30, CD34 in 22 of 30 and D2-40 in 22 of 31, and CD31 was negative in all 30.{24072183} Keratin, CD31 and loss of SMARCB1 (INI1) separate it from epithelioid vascular tumours (see INI1).

### Myeloid sarcoma and acute myeloid leukaemia
ERG was positive in 68.4% of myeloid sarcomas. Tumours with myeloid (granulocytic) differentiation were more often positive, tumours with pure monocytic or monoblastic differentiation were negative, and all 8 blastic plasmacytoid dendritic cell neoplasms were negative.{35307404} ERG positivity in a soft tissue infiltrate of blasts therefore does not establish a vascular tumour (see MPO, CD34 and CD117). AML with *FUS*::*ERG*, t(16;21)(p11.2;q22.2), is listed among AML with other defined genetic alterations in the WHO 5th edition; it has no specific immunophenotype. High *ERG* transcript levels have been linked to adverse outcome in some AML series, but ERG immunohistochemistry has no established prognostic role.

### Meningioma and other nonvascular tumours
With a rabbit monoclonal antibody, 6 of 15 meningiomas were ERG positive, all of them also FLI1 positive, and cross-reaction with FLI1 was proposed. The sarcomatoid component of one urothelial carcinoma was also positive.{23161713} Rare large cell carcinomas of the lung and mesotheliomas showed focal staining in another series.{21317715}

## Negative or weak staining
| Diagnosis | ERG | Other markers |
|---|---|---|
| **Prostate** | | |
| Benign prostatic glands | Negative{21317715} | p63, 34βE12 (basal cells) |
| Prostatic adenocarcinoma without *ERG* fusion | Negative in about half to two thirds{21317715}{23161713} | PSA, NKX3.1, AMACR |
| **Soft tissue and bone** | | |
| Epithelioid sarcoma, C-terminus antibody | Positive in 1 of 29{24072183} | Keratin, CD34, loss of INI1 |
| Ewing sarcoma without *ERG* fusion | Negative or very weak{22766791} | CD99, NKX2.2, FLI1 |
| **Haematolymphoid** | | |
| Myeloid sarcoma, monocytic or monoblastic | Negative{35307404} | Lysozyme, CD163, CD68 |
| Blastic plasmacytoid dendritic cell neoplasm | Negative in 8 of 8{35307404} | CD123, TCF4, CD4, CD56 |
| Erythroid cells, plasma cells, mature lymphocytes | Negative{35307404} | E-cadherin, CD138, CD3 or CD20 |
| **Epithelial** | | |
| Carcinomas other than prostate | Negative, with rare focal exceptions{21317715}{23161713} | Site-specific markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Know the antibody. N-terminus antibodies stain many epithelioid sarcomas, while C-terminus antibodies rarely do.{24072183} ERG and FLI1 share a highly homologous ETS domain near the C-terminus, so antibodies to that region can cross-react,{22766791} and the rabbit monoclonal antibody that stained 6 of 15 meningiomas was thought to cross-react with FLI1.{23161713}
- Epithelioid sarcoma is keratin, CD34, FLI1, D2-40 and sometimes ERG positive and can be mistaken for epithelioid angiosarcoma or epithelioid haemangioendothelioma. Check CD31 and INI1 before a vascular diagnosis.{24072183}
- ERG-positive myeloid blasts and extramedullary haematopoiesis can mimic a vascular lesion.{35307404} Add MPO, CD117 and CD34.
- Only nuclear staining counts, and a stain without positive endothelium is not interpretable.{21317715}
- In prostate biopsies, capillaries between small glands are ERG positive and must not be read as tumour cells. ERG in high-grade prostatic intraepithelial neoplasia usually accompanies nearby ERG-positive carcinoma and is not diagnostic of invasion by itself.{20651988}
- A negative ERG does not exclude prostatic origin, and ERG detects metastatic prostate cancer less often than PSA (see PSA).

## Synonyms
[[x-names]]
`,
  sources: {
    "21317715": article({
      pmid: "21317715",
      title: "ERG transcription factor as an immunohistochemical marker for vascular endothelial tumors and prostatic carcinoma",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e318206b67b",
    }),
    "35307404": article({
      pmid: "35307404",
      title: "Myeloid sarcoma and extramedullary hematopoiesis expand the spectrum of ERG-positive proliferations: an ancillary tool in the diagnosis",
      journal: "Hum Pathol",
      year: 2022,
      doi: "10.1016/j.humpath.2022.03.001",
    }),
    "23161713": article({
      pmid: "23161713",
      title: "ERG protein expression in human tumors detected with a rabbit monoclonal antibody",
      journal: "Am J Clin Pathol",
      year: 2012,
      doi: "10.1309/AJCP3K5VUFALZTKC",
    }),
    "16254181": article({
      pmid: "16254181",
      title: "Recurrent fusion of TMPRSS2 and ETS transcription factor genes in prostate cancer",
      journal: "Science",
      year: 2005,
      doi: "10.1126/science.1117679",
    }),
    "20651988": article({
      pmid: "20651988",
      title: "Antibody-based detection of ERG rearrangement-positive prostate cancer",
      journal: "Neoplasia",
      year: 2010,
      doi: "10.1593/neo.10726",
    }),
    "22766791": article({
      pmid: "22766791",
      title: "Expression of ERG, an Ets family transcription factor, identifies ERG-rearranged Ewing sarcoma",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2012.97",
    }),
    "24072183": article({
      pmid: "24072183",
      title: "ERG and FLI1 protein expression in epithelioid sarcoma",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.161",
    }),
  },
};
