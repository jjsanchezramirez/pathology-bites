import type { Pilot } from "./types";
import { article } from "./sources";

/** GLUT1 (/m/glut1): a drafted marker review, not yet reviewed. */
export const GLUT1: Pilot = {
  slug: "glut1",
  gene: "SLC2A1",
  markdown: `## Overview
GLUT1 is the erythrocyte-type facilitative glucose transporter, a membrane protein encoded by *SLC2A1* on 1p34. It carries glucose across the plasma membrane of red cells and of endothelium at blood-tissue barriers. Its transcription rises under hypoxia through the HIF-1 pathway, and many malignant tumours express it. The stain is membranous, often with weaker cytoplasmic staining. Its main diagnostic uses are to identify infantile haemangioma, to support perineurial differentiation and to favour malignancy in a mesothelial proliferation.

## Normal tissue
Strong membranous staining of red cells. High endothelial expression in normal tissue is limited to microvessels with a blood-tissue barrier function,{10665907} such as the capillaries of the brain, retina and endoneurium. Perineurial cells around nerve fascicles stain together with EMA.{12692193} Placental microvessels are positive, and infantile haemangioma shares their immunophenotype.{11735711} Placental trophoblast also stains and is a common external control. Most normal epithelia and benign epithelial tumours show no detectable staining.{8640778}

> Red cells inside vessels are positive in almost every section and show that the reaction has worked. Perineurium of small nerves is a second internal control. Neither shows that lesional cells are positive.

## Diagnostic use
### Infantile haemangioma
- Intense endothelial GLUT1 in more than 50% of lesional microvessels was found in 139 of 143 (97%) infantile haemangiomas from patients aged 1 month to 11 years. No endothelial staining was seen in 66 vascular malformations (arteriovenous, venous, lymphatic and capillary), 20 pyogenic granulomas or 7 granulation tissue specimens.{10665907}
- Staining persists through all phases. GLUT1 was positive in 17 proliferative and 4 involuting infantile haemangiomas in a paediatric series, while 8 rapidly involuting congenital haemangiomas (RICH), 5 noninvoluting congenital haemangiomas (NICH), 5 pyogenic granulomas, 3 tufted angiomas, 1 kaposiform haemangioendothelioma and all vascular malformations were negative.{27033389}
- In infants younger than 4 months, congenital nonprogressive haemangiomas were negative for GLUT1 and LeY, unlike postnatally proliferating haemangiomas. They also differed in morphology, with capillary lobules in fibrotic stroma, haemosiderin and focal lobular thrombosis.{11735711}
- Because involuted haemangioma loses its distinctive histology, GLUT1 is most useful in late or fibrofatty lesions that resemble a malformation.{10665907}

### Other vascular tumours
Focal GLUT1 was found in 3 of 12 angiosarcomas and in none of 5 epithelioid or kaposiform haemangioendotheliomas.{10665907} GLUT1 is not a general endothelial marker; see CD31 and D2-40 for vessel lineage.

### Perineurioma and perineurial differentiation
Normal perineurium, and the tumour cells of benign and malignant perineurial tumours, are GLUT1 and EMA positive and S100 negative. Neurofibromas and conventional malignant peripheral nerve sheath tumours contain a mixed population of S100-positive, EMA/GLUT1-positive and CD34-positive cells.{12692193} All five sclerosing perineuriomas of the hand in one series were GLUT1 positive, with EMA, collagen IV and CD10.{12836021} GLUT1 is used with EMA and claudin-1 because the EMA stain in perineurioma is often faint (see EMA).

### Mesothelioma versus reactive mesothelium
- GLUT1 stained all 40 malignant pleural mesotheliomas reported in one series, with linear membranous staining, and none of 40 cases of reactive mesothelium.{17192790}
- A second series of pleural biopsies found GLUT1 in 13.8% of 58 reactive mesothelial hyperplasias and 81.1% of 53 epithelioid mesotheliomas. Desmin showed the opposite pattern, and GLUT1 positive with desmin negative was seen in 1.7% of reactive cases and 77.4% of mesotheliomas.{24246863}
- GLUT1 does not separate mesothelioma from carcinoma: 56 of 58 lung carcinomas{17192790} and 77.4% of 31 metastatic adenocarcinomas{24246863} were positive. Mesothelial lineage is first shown with calretinin, WT1 and D2-40 (see calretinin). BAP1 and MTAP loss or *CDKN2A* deletion are more specific evidence of malignancy.

### Carcinomas and hypoxic tumours
GLUT1 is expressed in a large proportion of carcinomas of many sites.{8640778} In advanced carcinoma of the cervix, the GLUT1 score correlated weakly with tumour oxygen tension, and absence of GLUT1 was associated with better metastasis-free survival in 121 patients.{11309343} GLUT1 is therefore read as a marker of glycolytic and hypoxic tumour cells, not of a site of origin. CAIX is another HIF-1 target with a similar distribution around necrosis (see CAIX).

### Cutaneous squamous lesions
In one series, all cases of squamous cell carcinoma in situ, 14 of 15 invasive squamous cell carcinomas and 13 of 15 actinic keratoses showed intense membranous GLUT1, while basal cell carcinomas, melanomas and seborrhoeic keratoses were negative.{9344196}

## Negative or weak staining
| Diagnosis | GLUT1 | Other markers |
|---|---|---|
| **Vascular lesions** | | |
| Vascular malformations (venous, arteriovenous, lymphatic, capillary) | Negative{10665907} | CD31; D2-40 in lymphatic malformation |
| Pyogenic granuloma, granulation tissue | Negative{10665907} | CD31, ERG |
| Congenital haemangioma (RICH, NICH) | Negative{11735711}{27033389} | CD31 |
| Tufted angioma, kaposiform haemangioendothelioma | Negative{27033389} | D2-40 (focal) |
| **Mesothelium** | | |
| Reactive mesothelial hyperplasia | Negative or focal{17192790}{24246863} | Calretinin, desmin |
| **Skin** | | |
| Basal cell carcinoma | Negative{9344196} | Ber-EP4 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Red cells stain strongly. In a vascular lesion, read only the endothelial lining, since packed red cells in capillary lumina can mimic endothelial positivity.
- Hypoxia induces GLUT1. Tumour cells next to necrosis are often strongly positive, and this perinecrotic pattern does not indicate a different tumour type or lineage.{11309343}
- Reactive cells can stain. GLUT1 was found in 13.8% of reactive mesothelial hyperplasias{24246863} and in the epidermis of 8 of 15 scars with regenerative hyperplasia.{9344196} Interpret focal staining in a small biopsy with caution.
- Angiosarcoma can be focally positive,{10665907} so GLUT1 alone does not establish a benign infantile haemangioma in an adult.
- Normal perineurium and the perineurial cells scattered through neurofibromas are GLUT1 positive.{12692193} Entrapped nerves and the capsule of a schwannoma can therefore stain, and this alone does not indicate perineurioma or a hybrid tumour.

## Synonyms
[[x-names]]
`,
  sources: {
    "10665907": article({
      pmid: "10665907",
      title: "GLUT1: a newly discovered immunohistochemical marker for juvenile hemangiomas",
      journal: "Hum Pathol",
      year: 2000,
      doi: "10.1016/s0046-8177(00)80192-6",
    }),
    "11735711": article({
      pmid: "11735711",
      title: "Congenital nonprogressive hemangioma: a distinct clinicopathologic entity unlike infantile hemangioma",
      journal: "Arch Dermatol",
      year: 2001,
      doi: "10.1001/archderm.137.12.1607",
    }),
    "27033389": article({
      pmid: "27033389",
      title: "Clinicopathologic study of pediatric vascular anomalies: a report of 117 cases",
      journal: "Zhonghua Bing Li Xue Za Zhi",
      year: 2016,
      doi: "10.3760/cma.j.issn.0529-5807.2016.04.008",
    }),
    "12692193": article({
      pmid: "12692193",
      title:
        "Immunohistochemical demonstration of EMA/Glut1-positive perineurial cells and CD34-positive fibroblastic cells in peripheral nerve sheath tumors",
      journal: "Mod Pathol",
      year: 2003,
      doi: "10.1097/01.MP.0000062654.83617.B7",
    }),
    "12836021": article({
      pmid: "12836021",
      title: "Sclerosing perineurioma: a clinicopathological study of five cases and diagnostic utility of immunohistochemical staining for GLUT1",
      journal: "Virchows Arch",
      year: 2003,
      doi: "10.1007/s00428-003-0849-4",
    }),
    "17192790": article({
      pmid: "17192790",
      title: "Immunohistochemical detection of GLUT-1 can discriminate between reactive mesothelium and malignant mesothelioma",
      journal: "Mod Pathol",
      year: 2007,
      doi: "10.1038/modpathol.3800732",
    }),
    "24246863": article({
      pmid: "24246863",
      title: "Expression of glucose transporter protein 1 and desmin in reactive mesothelial hyperplasia and epithelioid malignant mesothelioma",
      journal: "Zhonghua Bing Li Xue Za Zhi",
      year: 2013,
      doi: "10.3760/cma.j.issn.0529-5807.2013.07.005",
    }),
    "8640778": article({
      pmid: "8640778",
      title: "Wide expression of the human erythrocyte glucose transporter Glut1 in human cancers",
      journal: "Cancer Res",
      year: 1996,
      doi: null,
    }),
    "11309343": article({
      pmid: "11309343",
      title: "Glucose transporter glut-1 expression correlates with tumor hypoxia and predicts metastasis-free survival in advanced carcinoma of the cervix",
      journal: "Clin Cancer Res",
      year: 2001,
      doi: null,
    }),
    "9344196": article({
      pmid: "9344196",
      title: "Expression of the human erythrocyte glucose transporter Glut1 in cutaneous neoplasia",
      journal: "J Am Acad Dermatol",
      year: 1997,
      doi: "10.1016/s0190-9622(97)70174-9",
    }),
  },
};
