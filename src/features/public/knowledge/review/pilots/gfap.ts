import type { Pilot } from "./types";
import { article } from "./sources";

/** GFAP (/m/protein-gfap): a drafted marker review, not yet reviewed. */
export const GFAP: Pilot = {
  slug: "protein-gfap",
  gene: "GFAP",
  markdown: `## Overview
Glial fibrillary acidic protein (GFAP) is a type III intermediate filament protein encoded by *GFAP* on 17q21. It is the main intermediate filament of mature astrocytes and rises sharply when astrocytes react to injury. Staining is cytoplasmic and fibrillary and extends into the cell processes, so GFAP outlines the fibrillary matrix of glial tumours. In the central nervous system (CNS) it is used to show glial differentiation, chiefly to separate a primary glioma from metastatic carcinoma, lymphoma and meningioma. It does not separate neoplastic from reactive astrocytes and does not assign a glioma to a WHO CNS5 type; that depends on IDH, ATRX, 1p/19q and other molecular findings (see IDH1 R132H and OLIG2). Outside the CNS it marks myoepithelial cells and some nerve sheath and cartilaginous tumours.

## Normal tissue
Fibrous astrocytes of the white matter and the subpial and perivascular glial end feet stain strongly, and protoplasmic astrocytes of the grey matter more weakly. Bergmann glia of the cerebellum, retinal Müller cells, pituicytes and tanycytes are positive, and ependymal cells stain variably. Normal choroid plexus epithelium is negative.{8416224} Neurons, oligodendrocytes, microglia, meninges and vessel walls are negative. Outside the CNS, non-myelinating Schwann cells, enteric glia and chondrocytes can stain, and normal salivary gland myoepithelial cells express GFAP together with keratin and S100.{2447009}

> Native astrocytes in entrapped brain are the internal positive control. The same cells are present in almost every CNS biopsy, so a GFAP-positive cell is not necessarily a tumour cell.

## Diagnostic use
### Glioma, metastatic carcinoma, lymphoma and meningioma
- In one series all 35 glial tumours and none of 10 metastatic carcinomas stained for GFAP. Focal pankeratin staining was found in 7 of 32 astrocytic tumours, so keratin positivity alone does not exclude a glioma.{17883112} Read GFAP with a keratin panel (see pankeratin and CAM5.2).
- Primary diffuse large B-cell lymphoma of the CNS is GFAP negative, but reactive astrocytes are scattered between the lymphoma cells. CD20 and PAX5 identify the tumour (see CD20 and PAX5).
- Meningioma is GFAP negative and expresses EMA, SSTR2A and progesterone receptor (see EMA and PR). Chordoid glioma is GFAP positive, which separates it from chordoid meningioma and chordoma (see brachyury).
- Glioblastoma with epithelioid or adenoid areas usually keeps GFAP in the gland-like structures, while true epithelial metaplasia expresses keratin and may lose it.

### Astrocytic and oligodendroglial tumours
Astrocytoma, IDH-mutant, glioblastoma, IDH-wildtype, pilocytic astrocytoma, pleomorphic xanthoastrocytoma and subependymal giant cell astrocytoma are GFAP positive to a variable extent. In diffuse midline glioma, H3 K27-altered, staining is variable; the EGFR-mutant subtype is usually positive. In glioblastoma the intensity differs between regions, and small cell and poorly differentiated areas can be weak. In oligodendroglioma, IDH-mutant and 1p/19q-codeleted, the classic cells with perinuclear haloes are mostly negative, and reactive astrocytes between them are positive. Minigemistocytes and gliofibrillary oligodendrocytes in oligodendroglioma express GFAP and OLIG2 together.{17257132} GFAP therefore does not separate astrocytoma from oligodendroglioma.

### Ependymal tumours
GFAP highlights the fibrillary processes that radiate to vessels in perivascular pseudorosettes. In a study of papillary CNS tumours, all 6 ependymomas (4 papillary, 2 myxopapillary) and both astroblastomas expressed GFAP and vimentin, which were absent or focal in choroid plexus tumours; the choroid plexus tumours stained for keratin while the ependymomas did not.{2187587} Dot-like EMA and low OLIG2 support ependymoma (see EMA and OLIG2).

### Gliosarcoma
Gliosarcoma is a subtype of glioblastoma, IDH-wildtype. In 7 gliosarcomas the glial component stained strongly for GFAP while the sarcomatous areas were negative for GFAP and S100, producing a two-tone marbled pattern. Spindled glioblastomas without a true sarcomatous component stained diffusely.{2155418} GFAP-positive glial islands lie in reticulin-poor areas and the GFAP-negative sarcoma in reticulin-rich areas, so the two stains are read side by side.

### Choroid plexus tumours
Choroid plexus papillomas, unlike normal choroid plexus, were often GFAP positive.{8416224} Staining is focal, and keratin and transthyretin are the main markers of choroid plexus differentiation.{2187587}

### Peripheral nerve sheath tumours
GFAP was expressed in 33% of 27 schwannomas, 40% of 5 neurofibromas and 7% of 27 malignant peripheral nerve sheath tumours, while S100 stained all benign tumours.{2478442} Gastrointestinal schwannomas are usually GFAP positive. S100 and SOX10 are more sensitive (see S100 and SOX10).

### Myoepithelial and cartilaginous tumours
In 34 pleomorphic adenomas, GFAP stained the periductal and stromal myoepithelial cells strongly, while luminal cells expressed epithelial markers.{2447009} In a study of 387 tumours, GFAP stained all 7 pleomorphic adenomas, 5 of 6 soft tissue myoepitheliomas, 21 of 76 chondrosarcomas and all 8 osteosarcomas. The authors noted that chordomas are also positive in a minority of reports.{19668151} GFAP in a soft tissue or bone tumour therefore indicates myoepithelial or cartilaginous differentiation as often as glial; brachyury identifies chordoma (see brachyury).

### Alexander disease
Alexander disease is a leukodystrophy with abundant Rosenthal fibres, astrocytic inclusions that contain GFAP and small heat-shock proteins. Most cases carry non-conservative mutations in the coding region of *GFAP*.{11138011} Rosenthal fibres in this disease concentrate in subpial, perivascular and subependymal astrocytes. They also occur in pilocytic astrocytoma and long-standing gliosis, so their presence alone does not indicate the disease.

## Negative or weak staining
| Diagnosis | GFAP | Other markers |
|---|---|---|
| **Central nervous system** | | |
| Metastatic carcinoma | Negative (0 of 10){17883112} | Keratins, site-specific markers |
| Primary diffuse large B-cell lymphoma of the CNS | Negative; entrapped astrocytes positive | CD20, PAX5 |
| Meningioma | Negative | EMA, SSTR2A, PR |
| Oligodendroglioma, IDH-mutant and 1p/19q-codeleted | Classic cells negative; minigemistocytes positive{17257132} | OLIG2, IDH1 R132H |
| Choroid plexus tumours | Absent or focal{2187587} | Keratins, transthyretin |
| Gliosarcoma, sarcomatous component | Negative{2155418} | Reticulin, vimentin |
| **Peripheral nerve sheath** | | |
| Malignant peripheral nerve sheath tumour | 7%{2478442} | SOX10, H3K27me3 loss |
| Schwannoma | 33%{2478442} | S100, SOX10 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped reactive astrocytes stain strongly in metastases, lymphoma, abscess, infarct and demyelinating disease. Decide whether the GFAP-positive cells are the lesional cells before calling a glial tumour.
- GFAP does not separate infiltrating glioma from reactive gliosis. In 21 grade 2 diffuse astrocytomas and 20 reactive conditions, p53 and IDH1 R132H staining together identified 71.4% of astrocytomas, and adding FISH for chromosome 7 gain raised sensitivity to 95%.{21343879} See IDH1 R132H and p53.
- Reactive and neoplastic gemistocytes are both strongly positive. Even spacing, stellate processes and the absence of atypia and clustering favour reactive astrocytes; reactive astrocytes in demyelination can be atypical and mitotically active.
- AE1/AE3 stains some gliomas, which is attributed to cross-reaction with GFAP (see pankeratin). A keratin-positive brain tumour is not automatically a carcinoma.
- Staining is uneven in glioblastoma, and small cell or poorly differentiated areas can be weak. A negative small biopsy does not exclude glioma; OLIG2 often stains more of the tumour cells.
- Outside the CNS, GFAP is expressed by myoepithelial, cartilaginous and nerve sheath tumours.{19668151}{2478442} It is not evidence of a glial tumour in soft tissue.

## Synonyms
[[x-names]]
`,
  sources: {
    "8416224": article({
      pmid: "8416224",
      title: "Colloid cyst of the third ventricle. A comparative immunohistochemical study of neuraxis cysts and choroid plexus epithelium",
      journal: "J Neurosurg",
      year: 1993,
      doi: "10.3171/jns.1993.78.1.0101",
    }),
    "2447009": article({
      pmid: "2447009",
      title:
        "An immunohistochemical study of pleomorphic adenomas of the salivary gland: glial fibrillary acidic protein-like immunoreactivity identifies a major myoepithelial component",
      journal: "Hum Pathol",
      year: 1988,
      doi: "10.1016/s0046-8177(88)80313-7",
    }),
    "17883112": article({
      pmid: "17883112",
      title: "Expression of cytokeratins in gliomas",
      journal: "Indian J Pathol Microbiol",
      year: 2007,
      doi: null,
    }),
    "17257132": article({
      pmid: "17257132",
      title: "OLIG2 is a useful immunohistochemical marker in differential diagnosis of clear cell primary CNS neoplasms",
      journal: "Histopathology",
      year: 2007,
      doi: "10.1111/j.1365-2559.2007.02614.x",
    }),
    "2187587": article({
      pmid: "2187587",
      title: "An immunohistochemical study of papillary tumors in the central nervous system",
      journal: "Cancer",
      year: 1990,
      doi: "10.1002/1097-0142(19900615)65:12<2712::aid-cncr2820651219>3.0.co;2-h",
    }),
    "2155418": article({
      pmid: "2155418",
      title: "Gliosarcoma: a histologic and immunohistochemical reaffirmation",
      journal: "Mod Pathol",
      year: 1990,
      doi: null,
    }),
    "2478442": article({
      pmid: "2478442",
      title: "Glial fibrillary acidic protein and keratin expression by benign and malignant nerve sheath tumors",
      journal: "Hum Pathol",
      year: 1989,
      doi: "10.1016/0046-8177(89)90228-1",
    }),
    "19668151": article({
      pmid: "19668151",
      title: "Glial fibrillary acidic protein in tumor types with cartilaginous differentiation",
      journal: "Mod Pathol",
      year: 2009,
      doi: "10.1038/modpathol.2009.99",
    }),
    "11138011": article({
      pmid: "11138011",
      title: "Mutations in GFAP, encoding glial fibrillary acidic protein, are associated with Alexander disease",
      journal: "Nat Genet",
      year: 2001,
      doi: "10.1038/83679",
    }),
    "21343879": article({
      pmid: "21343879",
      title:
        "A sensitive and specific diagnostic panel to distinguish diffuse astrocytoma from astrocytosis: chromosome 7 gain with mutant isocitrate dehydrogenase 1 and p53",
      journal: "J Neuropathol Exp Neurol",
      year: 2011,
      doi: "10.1097/NEN.0b013e31820565f9",
    }),
  },
};
