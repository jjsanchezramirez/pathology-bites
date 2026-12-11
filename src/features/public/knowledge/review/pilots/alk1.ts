import type { Pilot } from "./types";
import { article } from "./sources";

/** ALK1 (/m/alk1): a drafted marker review, not yet reviewed. */
export const ALK1: Pilot = {
  slug: "alk1",
  gene: "ALK",
  markdown: `## Overview
Anaplastic lymphoma kinase (ALK) is a receptor tyrosine kinase of the insulin receptor superfamily encoded by *ALK* on 2p23. In adults the native receptor is confined to parts of the nervous system, so ALK staining in lymphoid, histiocytic or mesenchymal cells almost always reflects an abnormal protein. Usually this is a fusion in which the 3' kinase portion of *ALK* is joined to a partner gene that supplies a promoter and an oligomerisation domain. The partner also decides where the fusion protein sits in the cell, which produces the staining patterns described below. ALK1 is the original mouse monoclonal antibody for paraffin sections. D5F3 and 5A4 are more sensitive clones, used for lung carcinoma and other tumours with low expression. Staining is used to classify anaplastic large cell lymphoma (ALCL), to identify ALK-positive large B-cell lymphoma and ALK-positive histiocytosis, to support inflammatory myofibroblastic tumour and epithelioid fibrous histiocytoma, and to select patients with lung adenocarcinoma for ALK inhibitors.

## Normal tissue
ALK1 recognises both the 200 kD native receptor and the 80 kD NPM1::ALK fusion protein. In a survey of normal tissues, native ALK was found only in the central nervous system, in scattered neurons, glial cells and endothelial cells. Lymphoid, haematopoietic and other non-neural tissues were negative.{9028963} Reactive lymph node, tonsil and marrow therefore show no staining, and ganglion cells and neural tissue are the only expected positive cells in most surgical samples.

> Lymphoid tissue has no internal positive control. An external control of known ALK-positive ALCL is used for lymphoma work. Lung carcinoma testing needs a control that shows the low expression level typical of those tumours.

## Diagnostic use
### Anaplastic large cell lymphoma
- ALK1 labelled 39 of 73 (53%) CD30-positive ALCLs in the first paraffin study. All other lymphomas tested, including Hodgkin lymphoma and lymphomatoid papulosis, were negative.{9028963}
- ALK expression divides systemic ALCL into ALK-positive and ALK-negative ALCL in both the WHO 5th edition and ICC 2022. ALK-positive ALCL occurs mainly in children and young adults and has a better outcome. See CD30 for the CD30 pattern and the rest of the ALCL work-up.
- Strong ALK staining in a CD30-positive T-cell or null-cell lymphoma is enough for the diagnosis. The staining pattern does not change the diagnosis but indicates the likely partner gene.

| Fusion | Approximate share of ALK-positive ALCL | ALK staining pattern |
|---|---|---|
| *NPM1::ALK*, t(2;5)(p23;q35) | About 80% | Nuclear, nucleolar and cytoplasmic{9028963} |
| *TPM3::ALK*, t(1;2)(q25;p23) | Most common variant | Cytoplasmic only{10216106} |
| *ATIC*, *TFG*, *TPM4* and other partners | Rare | Diffuse cytoplasmic |
| *CLTC::ALK*, t(2;17)(p23;q23) | Rare | Granular cytoplasmic |
| *MSN::ALK*, t(2;X) | Rare | Membranous |

In the small cell and lymphohistiocytic patterns, the small tumour cells often show staining restricted to the nucleus, while the scattered large cells, usually around vessels, show the full nuclear and cytoplasmic pattern.

### ALK-positive large B-cell lymphoma
This rare lymphoma (WHO 5th edition name) is composed of immunoblastic or plasmablastic cells that lack CD20 or express it weakly, express CD138, MUM1 and EMA, and are CD30 negative or only focally positive. ALK staining is granular and cytoplasmic. All 6 cases in one series carried a simple or complex t(2;17)(p23;q23) with a *CLTC::ALK* fusion.{12763927} A minority carry *NPM1::ALK* or other partners and then show nuclear and cytoplasmic or diffuse cytoplasmic staining. EBV and HHV8 are negative, which separates it from plasmablastic lymphoma and HHV8-positive lymphomas.

### ALK-positive histiocytosis
This histiocytic neoplasm entered the WHO 5th edition haematolymphoid classification. In the largest series, 37 of 39 cases had a confirmed *ALK* rearrangement, *KIF5B::ALK* in 27 and *CLTC*, *TPM3*, *TFG*, *EML4* or *DCTN1* in single cases. Patients fell into three groups: infants with multisystem disease involving liver and haematopoietic tissue, other multisystem disease, and single-system disease. Neurological involvement was present in 49%. About a third of cases looked like xanthogranuloma, and the histiocytes expressed macrophage markers. All 11 patients treated with ALK inhibitors had a durable response.{34727172} ALK is therefore added to the panel for xanthogranuloma-like lesions in infants, in the nervous system or at unusual sites. CD1a and langerin are negative.

### Inflammatory myofibroblastic tumour
About half of conventional inflammatory myofibroblastic tumours carry an *ALK* rearrangement and most of them show diffuse cytoplasmic staining (*TPM3*, *TPM4* and other cytoplasmic partners). *CLTC* fusions give granular cytoplasmic staining. In 11 epithelioid inflammatory myofibroblastic sarcomas, ALK showed a nuclear membrane pattern in 9 and cytoplasmic staining with perinuclear accentuation in 2; desmin was positive in 10 of 11 and CD30 in all 8 tested, and the 3 cases tested by RT-PCR had *RANBP2::ALK*. These intra-abdominal tumours recurred rapidly and were often fatal.{21164297} ALK-negative tumours can carry *ROS1*, *NTRK3* or other kinase fusions.

### Lung adenocarcinoma
*ALK*-rearranged lung adenocarcinomas, mostly *EML4::ALK*, express the fusion protein at much lower levels than ALCL, and conventional immunohistochemistry often misses them. A newer, more sensitive antibody detected them in biopsies with 100% sensitivity and 99% specificity, with a kappa of 0.94 between pathologists.{20179225} The 2018 CAP, IASLC and AMP guideline accepts immunohistochemistry as an equivalent alternative to fluorescence in situ hybridisation for ALK testing.{29398453} The validated predictive assays use the D5F3 clone (Ventana ALK (D5F3) CDx, scored as positive or negative for granular cytoplasmic staining in any tumour cells) or the 5A4 clone. ALK1 is not suitable for this purpose.

### Neuroblastoma
Neuroblastoma expresses native full-length ALK. ALK protein was found in 99% of 289 neuroblastomas and was phosphorylated in 48%, mostly without an *ALK* mutation.{26687816} Activating *ALK* point mutations, mainly at F1174 and R1275, are found in a minority and are identified by sequencing, not by staining.

### Epithelioid fibrous histiocytoma
In 33 epithelioid fibrous histiocytomas, 29 (88%) showed diffuse cytoplasmic ALK of moderate to strong intensity, and all 13 positive cases tested had an *ALK* rearrangement by FISH. Forty-one other fibrous histiocytomas (conventional, cellular, atypical and aneurysmal), 10 cutaneous syncytial myoepitheliomas and 5 atypical fibroxanthomas were negative.{25857825} *SQSTM1* and *VCL* are the usual partners.

### Rhabdomyosarcoma
In 189 rhabdomyosarcoma samples from 145 patients, strong cytoplasmic ALK was seen in 81% of alveolar and 32% of embryonal tumours. Expression correlated with gain of *ALK* copy number, present in 88% of alveolar and 52% of embryonal tumours.{22184391} *ALK* fusions are not a feature of rhabdomyosarcoma, and myogenin and desmin identify it.

### Other tumours
*ALK* fusions also define ALK-rearranged renal cell carcinoma and a subset of Spitz tumours, and occur in a small fraction of thyroid, colorectal and other carcinomas. Angiomatoid fibrous histiocytoma can show cytoplasmic ALK with the sensitive clones without an *ALK* rearrangement.

## Negative or weak staining
| Diagnosis | ALK | Other markers |
|---|---|---|
| **Lymphoid neoplasms** | | |
| ALK-negative ALCL | Negative | CD30, *DUSP22* or *TP63* rearrangement in subsets |
| Classic Hodgkin lymphoma | Negative{9028963} | CD30, CD15, weak PAX5 |
| Lymphomatoid papulosis | Negative{9028963} | CD30, CD4 |
| Plasmablastic lymphoma | Negative | CD138, MUM1, EBER |
| **Histiocytic neoplasms** | | |
| Langerhans cell histiocytosis | Negative | CD1a, langerin, S100 |
| Juvenile xanthogranuloma, Erdheim-Chester disease | Negative | CD163, factor XIIIa; *BRAF* or other MAPK pathway alterations |
| **Mesenchymal tumours** | | |
| Other fibrous histiocytoma variants | Negative{25857825} | Factor XIIIa |
| ALK-negative inflammatory myofibroblastic tumour | Negative | ROS1, pan-TRK |
| **Lung carcinoma** | | |
| *ALK*-rearranged adenocarcinoma tested with ALK1 | Often negative or weak{20179225} | D5F3 or 5A4 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Choose the clone for the indication. ALK1 is calibrated for the high expression of ALCL. Lung carcinoma and other tumours with low expression need D5F3 or 5A4 with an amplified detection system.{20179225}{29398453}
- Expression does not always mean rearrangement. Neuroblastoma expresses the native receptor,{26687816} expression in rhabdomyosarcoma follows *ALK* copy number gain,{22184391} and angiomatoid fibrous histiocytoma can stain without a fusion. Confirm a fusion by FISH or sequencing when it would change treatment.
- The staining pattern suggests the partner but does not prove it. Granular cytoplasmic staining is typical of *CLTC*, nuclear membrane staining of *RANBP2*, and nuclear with cytoplasmic staining of *NPM1*.{9028963}{21164297}
- ALK-positive large B-cell lymphoma lacks CD20 and CD3, is EMA positive and may express keratin. A panel of CD45, CD20, CD3 and keratin alone can suggest carcinoma; add ALK and CD138.
- In the small cell pattern of ALK-positive ALCL, nuclear-only staining in small cells can be overlooked. Look for the larger perivascular cells.
- An ALK-positive, CD30-positive lymphoma in the skin is usually cutaneous spread of systemic ALCL. Primary cutaneous ALCL is usually ALK negative, so staging is needed.
- Neural tissue and ganglion cells stain with all clones and should not be read as tumour.

## Synonyms
[[x-names]]
`,
  sources: {
    "9028963": article({
      pmid: "9028963",
      title:
        "Detection of anaplastic lymphoma kinase (ALK) and nucleolar protein nucleophosmin (NPM)-ALK proteins in normal and neoplastic cells with the monoclonal antibody ALK1",
      journal: "Blood",
      year: 1997,
      doi: null,
    }),
    "10216106": article({
      pmid: "10216106",
      title: "A new fusion gene TPM3-ALK in anaplastic large cell lymphoma created by a (1;2)(q25;p23) translocation",
      journal: "Blood",
      year: 1999,
      doi: null,
    }),
    "12763927": article({
      pmid: "12763927",
      title: "ALK-positive diffuse large B-cell lymphoma is associated with Clathrin-ALK rearrangements: report of 6 cases",
      journal: "Blood",
      year: 2003,
      doi: "10.1182/blood-2003-03-0786",
    }),
    "34727172": article({
      pmid: "34727172",
      title:
        "ALK-positive histiocytosis: a new clinicopathologic spectrum highlighting neurologic involvement and responses to ALK inhibition",
      journal: "Blood",
      year: 2022,
      doi: "10.1182/blood.2021013338",
    }),
    "21164297": article({
      pmid: "21164297",
      title:
        "Epithelioid inflammatory myofibroblastic sarcoma: An aggressive intra-abdominal variant of inflammatory myofibroblastic tumor with nuclear membrane or perinuclear ALK",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e318200cfd5",
    }),
    "20179225": article({
      pmid: "20179225",
      title:
        "A novel, highly sensitive antibody allows for the routine detection of ALK-rearranged lung adenocarcinomas by standard immunohistochemistry",
      journal: "Clin Cancer Res",
      year: 2010,
      doi: "10.1158/1078-0432.CCR-09-2845",
    }),
    "29398453": article({
      pmid: "29398453",
      title:
        "Updated Molecular Testing Guideline for the Selection of Lung Cancer Patients for Treatment With Targeted Tyrosine Kinase Inhibitors: Guideline From the College of American Pathologists, the International Association for the Study of Lung Cancer, and the Association for Molecular Pathology",
      journal: "J Mol Diagn",
      year: 2018,
      doi: "10.1016/j.jmoldx.2017.11.004",
    }),
    "26687816": article({
      pmid: "26687816",
      title: "Mutation-Independent Activation of the Anaplastic Lymphoma Kinase in Neuroblastoma",
      journal: "Am J Pathol",
      year: 2016,
      doi: "10.1016/j.ajpath.2015.10.016",
    }),
    "25857825": article({
      pmid: "25857825",
      title: "ALK rearrangement and overexpression in epithelioid fibrous histiocytoma",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2015.49",
    }),
    "22184391": article({
      pmid: "22184391",
      title: "Anaplastic lymphoma kinase aberrations in rhabdomyosarcoma: clinical and prognostic implications",
      journal: "J Clin Oncol",
      year: 2012,
      doi: "10.1200/JCO.2011.37.8588",
    }),
  },
};
