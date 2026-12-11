import type { Pilot } from "./types";
import { article } from "./sources";

/** Vimentin (/m/vimentin): a drafted marker review, not yet reviewed. */
export const VIMENTIN: Pilot = {
  slug: "vimentin",
  gene: "VIM",
  markdown: `## Overview
Vimentin is a type III intermediate filament protein encoded by *VIM* on 10p13. It forms the main cytoplasmic filament network of mesenchymal cells and is also present in a range of epithelia and their tumours.{30248895} Its specificity is low, so a positive result does not establish mesenchymal lineage. It is used in a few defined differentials, and as a check on antigen preservation in the block.

## Normal tissue
Cytoplasmic filamentous staining of fibroblasts, endothelium, vascular smooth muscle, lymphocytes, macrophages, melanocytes, Schwann cells and glia. Endometrial glands and stroma, mesothelium, renal tubules, thyroid follicular cells and myoepithelial cells are also positive. Most squamous epithelium, intestinal epithelium and hepatocytes are negative.

> Vessels and stromal cells serve as internal positive controls in almost every section.

## Diagnostic use
### Fixation and antigen preservation
The vimentin epitope detected by routine antibodies is partly sensitive to formaldehyde fixation, and damage to it parallels damage to many diagnostic antigens.{1719801} Uniform staining of vessels and stroma indicates adequate preservation. Weak or absent stromal staining marks areas where a negative result for another antigen cannot be relied on; choose fields with good vimentin staining for interpretation.{1719801}

### Endometrial or endocervical adenocarcinoma
In one series, vimentin was positive in 29 of 30 endometrioid endometrial adenocarcinomas and in 2 of 26 endocervical adenocarcinomas.{11781517} Endometrioid carcinoma is typically vimentin and oestrogen receptor positive with little CEA in the glandular component; endocervical adenocarcinoma shows the reverse pattern.{11781517} In a tissue microarray study of uterine and cervical adenocarcinomas, a panel of vimentin, ER or PR, and an HPV marker (p16 or HPV in situ hybridisation) performed best for the usual endometrioid and mucinous types, but not for serous, clear cell and other special variants.{20534993}

### Renal cell carcinoma
Clear cell renal cell carcinoma is usually vimentin positive. In a comparison of 45 clear cell carcinomas, 22 chromophobe carcinomas and 17 oncocytomas, vimentin was expressed only by clear cell carcinoma.{17683191} Vimentin positivity in an eosinophilic renal tumour therefore argues against chromophobe carcinoma and oncocytoma; PAX8, CA9, CK7 and CD117 complete the panel.

### Spindle cell carcinoma
Sarcomatoid carcinomas express vimentin in the spindle cell component, so vimentin does not separate them from sarcoma. Laryngeal spindle cell carcinoma is often mistaken for a reactive or mesenchymal lesion; a squamous carcinoma component was identified in 84% of 187 cases.{11812937} Keratin may be focal or absent in the spindle cells. In breast metaplastic carcinomas with a sarcomatoid component, p63 was positive in 14 of 24 cases, while pure sarcomas were negative.{16484002}

### Melanoma
All primary and most metastatic melanomas were vimentin positive in a series of 31 lesions, in which significant keratin staining was found in 3 metastases and EMA only focally in 2 lesions.{7524376} A vimentin-positive, keratin-negative undifferentiated malignancy should be stained with S100, SOX10 and other melanocytic markers.

## Negative or weak staining
| Diagnosis | Vimentin | Other markers |
|---|---|---|
| **Gynaecological** | | |
| Endocervical adenocarcinoma, usual type | Usually negative; 2 of 26 positive{11781517} | p16 (block), HPV in situ hybridisation, CEA |
| **Renal** | | |
| Chromophobe renal cell carcinoma | Negative{17683191} | CK7 (diffuse), CD117 |
| Renal oncocytoma | Negative{17683191} | CD117, CK7 (scattered cells) |
| **Gastrointestinal** | | |
| Colorectal adenocarcinoma | Usually negative | CK20, CDX2, SATB2 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Vimentin positivity in a tumour does not indicate a sarcoma. Endometrioid, renal, thyroid and sarcomatoid carcinomas, mesothelioma and melanoma all express it.
- Absent staining of vessels and stroma indicates poor antigen preservation rather than a negative tumour. Treat negative results for other antigens in such areas with caution.{1719801}
- The endometrial versus endocervical panel is reliable only in usual-type tumours. Serous, clear cell and other special variants do not follow the expected pattern.{20534993}
- Metastatic melanoma occasionally expresses keratin.{7524376} Keratin staining in a vimentin-positive tumour does not exclude melanoma.
- A keratin-negative spindle cell tumour at a mucosal site may still be a spindle cell carcinoma. Look for a surface squamous component and add p63 or p40.{11812937}{16484002}

## Synonyms
[[x-names]]
`,
  sources: {
    "30248895": article({
      pmid: "30248895",
      title: "Vimentin Diversity in Health and Disease",
      journal: "Cells",
      year: 2018,
      doi: "10.3390/cells7100147",
    }),
    "1719801": article({
      pmid: "1719801",
      title: "Assessment of antigen damage in immunohistochemistry. The vimentin internal control",
      journal: "Am J Clin Pathol",
      year: 1991,
      doi: "10.1093/ajcp/96.5.669",
    }),
    "11781517": article({
      pmid: "11781517",
      title:
        "A panel of immunohistochemical stains, including carcinoembryonic antigen, vimentin, and estrogen receptor, aids the distinction between primary endometrial and endocervical adenocarcinomas",
      journal: "Int J Gynecol Pathol",
      year: 2002,
      doi: "10.1097/00004347-200201000-00003",
    }),
    "20534993": article({
      pmid: "20534993",
      title: "A panel of 3 markers including p16, ProExC, or HPV ISH is optimal for distinguishing between primary endometrial and endocervical adenocarcinomas",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181e3291e",
    }),
    "17683191": article({
      pmid: "17683191",
      title:
        "Immunohistochemical analysis of chromophobe renal cell carcinoma, renal oncocytoma, and clear cell carcinoma: an optimal and practical panel for differential diagnosis",
      journal: "Arch Pathol Lab Med",
      year: 2007,
      doi: "10.5858/2007-131-1290-IAOCRC",
    }),
    "11812937": article({
      pmid: "11812937",
      title: "Spindle cell (sarcomatoid) carcinomas of the larynx: a clinicopathologic study of 187 cases",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200202000-00002",
    }),
    "16484002": article({
      pmid: "16484002",
      title: "p63 is useful in the diagnosis of mammary metaplastic carcinomas",
      journal: "Pathology",
      year: 2006,
      doi: "10.1080/00313020500444625",
    }),
    "7524376": article({
      pmid: "7524376",
      title: "Epithelial markers in malignant melanoma. A study of primary lesions and their metastases",
      journal: "Am J Dermatopathol",
      year: 1994,
      doi: "10.1097/00000372-199406000-00003",
    }),
  },
};
