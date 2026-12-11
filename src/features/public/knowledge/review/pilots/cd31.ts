import type { Pilot } from "./types";
import { article } from "./sources";

/** CD31 (/m/cd31): a drafted marker review, not yet reviewed. */
export const CD31: Pilot = {
  slug: "cd31",
  gene: "PECAM1",
  markdown: `## Overview
CD31, or platelet endothelial cell adhesion molecule 1 (PECAM-1), is a transmembrane glycoprotein of the immunoglobulin superfamily encoded by *PECAM1* on 17q23. It sits at the junctions between endothelial cells and on the surface of platelets and many leucocytes, where it mediates cell adhesion and leucocyte migration across vessel walls. In surgical pathology it is a membranous marker of endothelial differentiation and is used with ERG and CD34 to identify vascular tumours. It does not separate blood vessels from lymphatics, and it also stains macrophages, megakaryocytes and some plasma cells.

## Normal tissue
Membranous staining of the endothelium of arteries, veins, capillaries and lymphatics. In an autopsy and biopsy survey of the major organs, glomerular capillaries, alveolar capillaries and the sinusoids of the liver and spleen all stained for CD31, whereas splenic sinusoids were negative for CD34 and hepatic sinusoids expressed CD34 only near the portal tracts.{16234507} Platelets and megakaryocytes are positive.{7512718} Macrophages, monocytes and neutrophils show weaker granular membranous staining. Reactive plasma cells outside the marrow showed intense membrane staining in all 20 biopsies in one study, while reactive plasma cells in the marrow stained only focally.{9378815}

> Capillaries and small vessels within the tumour or the adjacent stroma are the internal positive control. Background staining of macrophages and platelet aggregates is expected and is not evidence of a vascular lesion.

## Diagnostic use
### Angiosarcoma
- CD31 is one of the more specific endothelial markers. In a study of 60 vascular and 300 nonvascular tumours, CD31 was positive in 21 of 27 angiosarcomas and CD34 in 25 of 27; CD31 was not found in sarcomas other than angiosarcoma but weakly stained occasional carcinomas and mesotheliomas.{7512718}
- Sensitivity falls in poorly formed areas. In 98 angiosarcomas, CD31 stained vasoformative areas in 80% of cases but non-vasoformative or poorly vasoformative areas in 62%, and in tumours of the extremities only 17% of such areas were positive. At least one of three endothelial markers stained the poorly formed areas in 86% of cases.{7773935}
- ERG is the more sensitive nuclear partner. It was extensively expressed in 96 of 100 angiosarcomas, 42 of 43 epithelioid haemangioendotheliomas and all 26 Kaposi sarcomas, and among nonvascular tumours it stained myeloid sarcoma, rare Ewing sarcomas and about half of prostatic adenocarcinomas.{21317715} CD31, ERG and CD34 are used together, because each can be focal or lost in high-grade tumours.

### Epithelioid angiosarcoma and keratin
Epithelioid angiosarcoma grows in solid sheets with little vascular differentiation and is easily mistaken for carcinoma. All 8 deep soft tissue cases in the original series coexpressed keratin and endothelial markers.{1718176} In the 98-case series above, cytokeratin was positive in 14 tumours in their poorly vasoformative areas, together with an endothelial marker.{7773935} A keratin-positive epithelioid tumour with haemorrhage or intracytoplasmic lumina should be stained for CD31 and ERG before it is called carcinoma (see pankeratin).

### Epithelioid haemangioendothelioma and epithelioid sarcoma
Epithelioid haemangioendothelioma expresses CD31, ERG and usually CD34, and a subset is keratin positive. Epithelioid sarcoma shares keratin and CD34 expression and can stain for ERG with N-terminus antibodies and for FLI1 and D2-40, but CD31 was negative in all 30 cases tested.{24072183} CD31 and loss of SMARCB1 (INI1) separate the two.

### Kaposi sarcoma
The spindle cells and the slit-like vessels of Kaposi sarcoma are positive for CD31 and CD34.{7512718} Neither marker separates it from other spindle cell vascular lesions. Nuclear HHV8 latent nuclear antigen 1 was present in all 50 Kaposi sarcomas and in none of 53 mimics, including angiosarcoma, kaposiform haemangioendothelioma, spindle cell haemangioma, pyogenic granuloma and dermatofibroma.{15023037}

### Blood vessels and lymphatics
CD31 stains blood and lymphatic endothelium to a similar degree, whereas CD34 staining of lymphatics is inconsistent.{7512718} D2-40 (podoplanin) labels lymphatic endothelium and not blood vessels.{16234507} CD31 with D2-40 is used to identify lymphovascular invasion and to separate lymphatic from blood vessel tumours. Tumour emboli in a CD31-positive, D2-40-negative space are in a blood vessel.

### Microvessel counting
CD31 and CD34 are the antibodies most often used to count microvessels in tumour angiogenesis research, usually in hot spots at high power. CD31 also highlights small lymphatics and macrophages, which must be excluded from the count. Microvessel density is not part of routine diagnostic reporting.

### Splenic vascular lesions
Normal splenic littoral cells are CD31 positive and CD34 negative.{16234507} In a series of 22 splenic vascular tumours, all expressed CD31, but CD34 marked the lining cells of every haemangioma and none of the 6 littoral cell angiomas. Littoral cell angioma had a CD34 negative, CD68 positive, CD21 positive and CD8 negative phenotype.{9236839}

## Negative or weak staining
| Diagnosis | CD31 | Other markers |
|---|---|---|
| **Mesenchymal tumours** | | |
| Epithelioid sarcoma | Negative in 30 of 30{24072183} | Keratin, CD34, loss of SMARCB1 (INI1) |
| Sarcomas other than angiosarcoma | Negative{7512718} | Depends on type |
| Angiosarcoma, poorly vasoformative areas | Positive in 62%{7773935} | ERG{21317715}, CD34 |
| **Epithelial tumours** | | |
| Carcinoma and mesothelioma | Usually negative, occasionally weak{7512718} | Keratin, calretinin, WT1 |
| **Haematolymphoid** | | |
| Plasma cell myeloma | Negative in 20 of 20{9378815} | CD138, MUM1, light chains |
| Extramedullary plasmacytoma | Positive in 5 of 10{9378815} | CD138, light chains |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Macrophages are CD31 positive. Among 59 soft tissue consultation cases stained for CD31, positive macrophages were present in 34 of 39 nonvascular tumours, and in 4 of 14 referred cases a vascular tumour had been diagnosed partly on the basis of these cells. The macrophages were CD68 positive and CD34 negative and showed a granular membranous pattern.{11688576}
- Histiocytic and histiocyte-rich lesions such as Langerhans cell histiocytosis and atypical fibroxanthoma can show CD31 staining. Confirm vascular differentiation with ERG and CD34 before diagnosing angiosarcoma in this setting.
- Splenic littoral cells and littoral cell angioma are CD31 positive but CD34 negative and express histiocytic markers. CD34 negativity does not exclude a vascular lesion in the spleen.{9236839}
- Reactive plasma cells stain strongly outside the marrow. Do not read a plasma cell-rich infiltrate as a vascular proliferation.{9378815}
- Platelets and megakaryocytes stain.{7512718} Platelet-rich thrombus in a lumen and megakaryocytes in extramedullary haematopoiesis should not be read as tumour cells.
- CD31 can be focal or absent in solid, poorly formed areas of angiosarcoma. A negative stain on a small biopsy does not exclude the diagnosis; add ERG.{7773935}{21317715}

## Synonyms
[[x-names]]
`,
  sources: {
    "16234507": article({
      pmid: "16234507",
      title: "Immunohistochemical expression of endothelial markers CD31, CD34, von Willebrand factor, and Fli-1 in normal human tissues",
      journal: "J Histochem Cytochem",
      year: 2006,
      doi: "10.1369/jhc.4A6514.2005",
    }),
    "7512718": article({
      pmid: "7512718",
      title:
        "Endothelial cell markers CD31, CD34, and BNH9 antibody to H- and Y-antigens: evaluation of their specificity and sensitivity in the diagnosis of vascular tumors and comparison with von Willebrand factor",
      journal: "Mod Pathol",
      year: 1994,
      doi: null,
    }),
    "9378815": article({
      pmid: "9378815",
      title: "CD31 (JC70) expression in plasma cells: an immunohistochemical analysis of reactive and neoplastic plasma cells",
      journal: "J Clin Pathol",
      year: 1997,
      doi: "10.1136/jcp.50.6.490",
    }),
    "7773935": article({
      pmid: "7773935",
      title: "Use of immunohistochemical procedures in diagnosing angiosarcoma. Evaluation of 98 cases",
      journal: "Cancer",
      year: 1995,
      doi: "10.1002/1097-0142(19950615)75:12<2867::aid-cncr2820751212>3.0.co;2-8",
    }),
    "21317715": article({
      pmid: "21317715",
      title: "ERG transcription factor as an immunohistochemical marker for vascular endothelial tumors and prostatic carcinoma",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e318206b67b",
    }),
    "1718176": article({
      pmid: "1718176",
      title: "Epithelioid angiosarcoma of deep soft tissue: a distinctive tumor readily mistaken for an epithelial neoplasm",
      journal: "Am J Surg Pathol",
      year: 1991,
      doi: "10.1097/00000478-199110000-00001",
    }),
    "24072183": article({
      pmid: "24072183",
      title: "ERG and FLI1 protein expression in epithelioid sarcoma",
      journal: "Mod Pathol",
      year: 2014,
      doi: "10.1038/modpathol.2013.161",
    }),
    "15023037": article({
      pmid: "15023037",
      title: "Immunostaining for human herpesvirus 8 latent nuclear antigen-1 helps distinguish Kaposi sarcoma from its mimickers",
      journal: "Am J Clin Pathol",
      year: 2004,
      doi: "10.1309/B8TC-0LBV-H8XY-5MFV",
    }),
    "9236839": article({
      pmid: "9236839",
      title: "Splenic vascular tumors: a histologic, immunophenotypic, and virologic study",
      journal: "Am J Surg Pathol",
      year: 1997,
      doi: "10.1097/00000478-199707000-00011",
    }),
    "11688576": article({
      pmid: "11688576",
      title: "CD31 expression in intratumoral macrophages: a potential diagnostic pitfall",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200109000-00007",
    }),
  },
};
