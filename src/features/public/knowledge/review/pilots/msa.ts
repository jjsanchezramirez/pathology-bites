import type { Pilot } from "./types";
import { article } from "./sources";

/** MSA (/m/msa): a drafted marker review, not yet reviewed. */
export const MSA: Pilot = {
  slug: "msa",
  markdown: `## Overview
Muscle-specific actin (MSA) is the name used for staining with clone HHF35, a mouse monoclonal antibody that recognises the alpha actins of skeletal, cardiac and smooth muscle and the gamma actin of smooth muscle. It does not react with the beta and gamma cytoplasmic actins of non-muscle cells.{3544852} These isoforms are encoded by *ACTA1*, *ACTC1*, *ACTA2* and *ACTG2*, so the stain is not the product of a single gene. Staining is cytoplasmic. HHF35 is a pan-muscle marker, like desmin, while SMA (clone 1A4) detects alpha-smooth muscle actin alone (see SMA). It is used to show muscle differentiation in spindle cell and small round cell tumours, and it also marks pericytes, myoepithelial cells and myofibroblasts.

## Normal tissue
Cytoplasmic staining of skeletal, cardiac and smooth muscle, pericytes and myoepithelial cells. Endothelial, epithelial, neural and connective tissue cells are negative.{3544852} The capsular cells of the liver, kidney and spleen and the splenic trabeculae are also positive.{3555106} In a comparison of 576 samples, all vascular smooth muscle stained diffusely for MSA, whereas desmin was focal in 100 of 196 samples. Myoepithelial cells, pericytes and decidual cells were always MSA positive and desmin negative.{1712542} The fibromuscular stroma of the prostate is positive. Prostatic basal cells, which are not myoepithelial cells, are negative.{1691595}

> Vessel walls and pericytes are present in nearly every section and serve as the internal positive control. Entrapped skeletal muscle and the myoepithelial layer of normal ducts serve the same purpose where present.

## Diagnostic use
### HHF35 compared with SMA and desmin
| Feature | MSA (HHF35) | SMA (1A4) | Desmin |
|---|---|---|---|
| Target | Alpha skeletal, cardiac and smooth actin; gamma smooth actin{3544852} | Alpha-smooth muscle actin | Muscle intermediate filament |
| Skeletal and cardiac muscle | Positive{3544852} | Negative when mature | Positive |
| Pericytes and myoepithelial cells | Positive{1712542} | Positive | Negative{1712542} |
| Myofibroblastic lesions | 54 of 76{1712542} | Usually positive | 14 of 76{1712542} |

On frozen sections, all leiomyomas and 5 of 7 leiomyosarcomas reacted with HHF35, 1A4 and a third smooth muscle actin antibody, while one leiomyosarcoma reacted with 1A4 alone. Among 22 malignant fibrous histiocytomas, actin expression varied between the three antibodies, and two cases stained with HHF35 only.{2174404} MSA and SMA therefore overlap heavily in smooth muscle and myofibroblastic lesions. The added value of HHF35 is the detection of skeletal muscle actin.

### Rhabdomyosarcoma
HHF35 stained 29 of 30 rhabdomyosarcomas, while creatine kinase M stained 12 and myoglobin 7. Neuroblastoma, retinoblastoma and Ewing sarcoma were negative when EDTA was added to the antibody diluent.{3354641} All 17 rhabdomyosarcomas in a second series and all 34 in a third were positive for both MSA and desmin.{3276210}{1712542} MSA does not distinguish skeletal from smooth muscle differentiation. Nuclear myogenin and MyoD1 confirm a rhabdomyosarcoma (see myogenin).

### Smooth muscle tumours
Muscle actin was found in 31 of 32 leiomyosarcomas and desmin in 29 of 32.{3276210} In another series, 7 of 22 leiomyosarcomas expressed one of the two markers and 7 expressed both. More tumour cells usually stained for MSA than for desmin, although the reverse occurred in some cases.{1712542} h-Caldesmon and smooth muscle myosin are more specific for smooth muscle (see caldesmon).

### Myofibroblastic lesions
HHF35 stains the myofibroblasts in tumour stroma, fibromatoses such as Dupuytren contracture, fibrotic lung and the intima of atherosclerotic lesions, and a population of reactive mesothelial and submesothelial cells.{3555106} All 6 fibromatoses and a mammary myofibroblastoma in one series were MSA positive and desmin negative.{1712542} Desmoplastic stroma in many carcinomas contained muscle actin but not desmin.{3276210}

### Myoepithelial cells
MSA stains myoepithelial cells of the breast and salivary glands.{3544852}{1712542} Because it also stains myofibroblasts in desmoplastic stroma{3276210} and vascular smooth muscle, a positive rim around a nest of carcinoma can be stromal. In 85 breast lesions, p63 never stained myofibroblasts or vascular smooth muscle, smooth muscle myosin heavy chain stained myofibroblasts in 8% of cases and calponin in 76%.{12502930} p63 with smooth muscle myosin heavy chain is the preferred pair for invasion; MSA is the least specific of these markers (see p63 and calponin). Neoplastic myoepithelial cells in pleomorphic adenoma and myoepithelioma are variably positive.

### Prostate
HHF35 stained the myoepithelial cells of salivary glands but not prostatic basal cells, which lack the microfilament bundles of true myoepithelium.{1691595} MSA is therefore not a basal cell marker in the assessment of prostatic carcinoma (see p63). In 22 sarcomas and related proliferations of the specialised prostatic stroma, HHF35 was positive in 2 of 8 tested and in none of the stromal sarcomas, while CD34 was positive in 8 of 8 and progesterone receptor in 6 of 7.{9500215}

## Negative or weak staining
| Diagnosis | MSA | Other markers |
|---|---|---|
| **Small round cell tumours** | | |
| Ewing sarcoma, neuroblastoma, retinoblastoma | Negative with EDTA diluent{3354641} | CD99, NKX2.2; PHOX2B |
| **Vascular and stromal tumours** | | |
| Endometrial stromal sarcoma, Kaposi sarcoma, haemangiopericytoma | Pericytes only{3276210} | CD10; HHV8; STAT6 |
| Prostatic stromal sarcoma | Negative{9500215} | CD34, PR |
| **Non-mesenchymal tumours** | | |
| Carcinoma, melanoma, lymphoma | Tumour cells negative{3276210} | Keratins; SOX10; CD45 |
| **Normal epithelium** | | |
| Prostatic basal cells | Negative{1691595} | p63, high molecular weight keratin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Myofibroblasts in scars, reactive stroma and desmoplastic stroma are positive.{3555106}{3276210} MSA alone does not establish a muscle tumour.
- Some tumours without muscle lineage express MSA: 9 of 35 pleomorphic undifferentiated sarcomas and 3 of 5 pleomorphic liposarcomas in one series,{3276210} and some glioblastomas, malignant peripheral nerve sheath tumours and a mesothelioma in another.{1712542}
- MSA is not lineage-specific within muscle. It stains rhabdomyosarcoma and leiomyosarcoma alike, and nuclear myogenin or MyoD1 is needed for skeletal muscle differentiation.{3354641}
- Pericytes around tumour vessels stain in non-muscle tumours such as endometrial stromal sarcoma and Kaposi sarcoma.{3276210} Score only tumour cells.
- Ascites-derived HHF35 stained 9 of 23 B-cell lymphomas in a granular pattern. The staining was abolished by EDTA in the diluent.{7887775} Unexpected staining of a non-myogenic tumour should prompt a check of the reagent and controls.
- Fixation affects the result: tissue fixed in Zenker solution showed reduced MSA staining, while desmin was unaffected.{1712542}

## Synonyms
[[x-names]]
`,
  sources: {
    "3544852": article({
      pmid: "3544852",
      title: "HHF35, a muscle-actin-specific monoclonal antibody. I. Immunocytochemical and biochemical characterization",
      journal: "Am J Pathol",
      year: 1987,
      doi: null,
    }),
    "3555106": article({
      pmid: "3555106",
      title: "HHF35, a muscle actin-specific monoclonal antibody. II. Reactivity in normal, reactive, and neoplastic human tissues",
      journal: "Am J Pathol",
      year: 1987,
      doi: null,
    }),
    "1712542": article({
      pmid: "1712542",
      title: "Comparative immunohistochemical staining for desmin and muscle-specific actin. A study of 576 cases",
      journal: "Am J Clin Pathol",
      year: 1991,
      doi: "10.1093/ajcp/96.1.32",
    }),
    "1691595": article({
      pmid: "1691595",
      title:
        "Basal epithelial cells of human prostate gland are not myoepithelial cells. A comparative immunohistochemical and ultrastructural study with the human salivary gland",
      journal: "Am J Pathol",
      year: 1990,
      doi: null,
    }),
    "2174404": article({
      pmid: "2174404",
      title: "Distribution of actin isoforms in sarcomas: an immunohistochemical study",
      journal: "Hum Pathol",
      year: 1990,
      doi: "10.1016/s0046-8177(06)80041-9",
    }),
    "3354641": article({
      pmid: "3354641",
      title: "Diagnosis of rhabdomyosarcomas with HHF35, a monoclonal antibody directed against muscle actins",
      journal: "Am J Pathol",
      year: 1988,
      doi: null,
    }),
    "3276210": article({
      pmid: "3276210",
      title: "Antibody specific to muscle actins in the diagnosis and classification of soft tissue tumors",
      journal: "Am J Pathol",
      year: 1988,
      doi: null,
    }),
    "12502930": article({
      pmid: "12502930",
      title: "Immunohistochemical distinction of invasive from noninvasive breast lesions: a comparative study of p63 versus calponin and smooth muscle myosin heavy chain",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200301000-00009",
    }),
    "9500215": article({
      pmid: "9500215",
      title: "Sarcomas and related proliferative lesions of specialized prostatic stroma: a clinicopathologic study of 22 cases",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199802000-00002",
    }),
    "7887775": article({
      pmid: "7887775",
      title: "False-positive immunoreactivity with muscle-specific actins in non-Hodgkin's lymphomas",
      journal: "Arch Pathol Lab Med",
      year: 1995,
      doi: null,
    }),
  },
};
