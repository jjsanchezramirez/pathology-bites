import type { Pilot } from "./types";
import { article } from "./sources";

/** NeuN (/m/neun): a drafted marker review, not yet reviewed. */
export const NEUN: Pilot = {
  slug: "neun",
  gene: "RBFOX3",
  markdown: `## Overview
NeuN (neuronal nuclei) is the antigen of monoclonal antibody A60. It is the product of *RBFOX3* (Fox-3), a member of the Fox-1 family of RNA-binding splicing regulators that recognise the UGCAUG element. Its expression is confined to neural tissue, and the anti-Fox-3 and anti-NeuN signals overlap completely in neuronal nuclei.{19713214} NeuN appears when neurons leave the cell cycle and begin terminal differentiation, so it marks mature, postmitotic neurons rather than neuroblasts. In surgical pathology it is a nuclear stain used to show neuronal differentiation in central nervous system tumours and to outline the native neurons a tumour grows through.

## Normal tissue
Strong nuclear staining of almost all neuronal populations in formalin-fixed, paraffin-embedded tissue after antigen retrieval, with weaker staining of the perikaryon and proximal processes. Distal axons and dendrites are negative. Cerebellar Purkinje cells, most neurons of the inner nuclear layer of the retina and sympathetic chain ganglion cells are negative.{8813082} Olfactory bulb mitral cells and retinal photoreceptors are also unstained. Glia, ependyma, meninges, vessels and all non-neural tissues are negative.{8813082}

> Cortical and deep grey matter neurons are the internal positive control. Purkinje cells are normally negative and should not be read as loss.

## Diagnostic use
### Infiltrating glioma and entrapped neurons
In cortex infiltrated by a diffuse glioma, NeuN outlines the native neurons with satellite tumour cells around them and shows how far the tumour has spread through grey matter. The tumour cells are usually negative, but NeuN is not restricted to neuronal tumours. In 616 primary brain tumours, focal or widespread NeuN expression was found in every major group, including astrocytomas, glioblastomas, ependymomas and oligodendroglial tumours, except pilocytic astrocytoma, which was negative in all 100 cases.{16487366} Scattered NeuN-positive cells in a glioma are therefore not enough to call a glioneuronal tumour.

### Ganglioglioma and gangliocytoma
In an early series, the neuronal component of 9 gangliogliomas, 1 ganglioneuroma and 1 dysplastic cerebellar gangliocytoma was NeuN positive.{8813082} Dysmorphic tumour neurons, however, often show weak or absent nuclear NeuN, in contrast to the uniform staining of native cortical neurons. Reduced NeuN in large atypical neurons, together with CD34-positive ramified cells, eosinophilic granular bodies and *BRAF* p.V600E, favours ganglioglioma over a diffuse glioma with entrapped neurons. Chromogranin, neurofilament and synaptophysin are read alongside it (see chromogranin, neurofilament and synaptophysin).

### Central and extraventricular neurocytoma
All 8 central neurocytomas in one series showed uniform strong nuclear NeuN, while 12 oligodendrogliomas and 3 ependymomas were negative.{14521262} In a second series of 10 tumours each, more than 90% of tumour cells were NeuN positive in central neurocytoma, which separated it from oligodendroglioma and clear cell ependymoma; vimentin and dot-like EMA were confined to the latter two.{15108012} Among clear cell tumours, widespread NeuN had a positive predictive value of 76.9% for central neurocytoma, and absent NeuN a positive predictive value of 87.3% for oligodendroglioma.{16487366} Extraventricular neurocytoma is diffusely synaptophysin positive, but NeuN is present in only some cases and may be focal. *FGFR1::TACC1* fusion and methylation profiling support the diagnosis.

### Dysembryoplastic neuroepithelial tumour
The floating neurons of the specific glioneuronal element are NeuN positive.{8813082} NeuN-positive oligodendroglia-like cells were present in 7 of 16 dysembryoplastic neuroepithelial tumours but in none of 25 oligodendrogliomas.{9386775} The oligodendroglia-like cells are OLIG2 positive. IDH1 R132H staining and 1p/19q status are more reliable than NeuN for excluding oligodendroglioma (see IDH1 R132H).

### Papillary glioneuronal tumour
In 16 papillary glioneuronal tumours, GFAP-positive cuboidal cells lined hyalinised pseudopapillae and the interpapillary neuronal cells were positive for synaptophysin, NeuN or both; IDH1 R132H was negative in all.{26899971} The neuronal cells range from neurocytes to ganglion cells.

### Medulloblastoma
NeuN appears where medulloblastoma cells mature. Focal staining was seen in 1 of 7 medulloblastomas with neuronal differentiation in the original series.{8813082} The pale islands of all 6 desmoplastic/nodular medulloblastomas studied were positive for NeuN, synaptophysin and MAP2.{11379821} The internodular primitive cells are largely negative, so NeuN is not used to diagnose medulloblastoma.

### Neuroendocrine carcinoma outside the central nervous system
NeuN is not limited to neurons. It was found in 19 of 34 epithelial neuroendocrine carcinomas (56%): 4 of 7 grade 1, 4 of 5 grade 2 and 11 of 22 grade 3 tumours. In 11 of the positive cases the signal was mainly cytoplasmic rather than nuclear.{16082253} NeuN therefore does not separate a metastatic neuroendocrine carcinoma from a primary neuronal tumour of the brain; keratin, INSM1 and site-specific markers are used instead.

## Negative or weak staining
| Diagnosis | NeuN | Other markers |
|---|---|---|
| **Glial tumours** | | |
| Pilocytic astrocytoma | Negative (0 of 100){16487366} | GFAP, OLIG2; *KIAA1549::BRAF* |
| Oligodendroglioma, IDH-mutant and 1p/19q-codeleted | Usually negative (0 of 25; 0 of 12){9386775}{14521262}; focal in some{16487366} | OLIG2, IDH1 R132H, ATRX retained |
| Ependymoma, clear cell pattern | Negative or focal{14521262}{15108012} | EMA (dot-like and ring-like), GFAP |
| **Neuronal and glioneuronal tumours** | | |
| Dysmorphic neurons of ganglioglioma | Often reduced or absent | Chromogranin, CD34, BRAF V600E |
| Extraventricular neurocytoma | Positive in some cases, often focal | Synaptophysin; *FGFR1* fusion |
| **Embryonal tumours** | | |
| Medulloblastoma | Focal in 1 of 7{8813082}; nodules of desmoplastic/nodular type positive{11379821} | Synaptophysin, YAP1, GAB1, β-catenin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped native neurons stain strongly and can be taken for the neuronal component of a glioneuronal tumour. Judge neoplastic neurons by their cytology, clustering and distribution, not by NeuN.
- Neoplastic ganglion cells may be NeuN negative, so a negative result does not exclude a ganglion cell tumour.
- Cytoplasmic staining occurs, particularly in neuroendocrine carcinomas, and should not be counted as the specific nuclear pattern.{16082253} The antibody also recognises synapsin I on immunoblots, at lower affinity, although this cross-reaction was not seen on tissue sections.{19713214}
- Hypoxic and injured neurons lose NeuN staining before they die. After cerebral ischaemia, nuclear NeuN fell sharply while the nuclei and NeuN protein levels were preserved, and staining partly returned after antigen retrieval.{15223381} Reduced NeuN near infarcts, tumour necrosis or in delayed fixation does not prove neuronal loss.
- Purkinje cells and sympathetic ganglion cells are normally negative.{8813082}
- Focal NeuN occurs in most glioma types and in ependymomas, and immunohistochemistry on small biopsies has limited value for separating clear cell tumours.{16487366}{15108012}

## Synonyms
[[x-names]]
`,
  sources: {
    "19713214": article({
      pmid: "19713214",
      title: "Identification of neuronal nuclei (NeuN) as Fox-3, a new member of the Fox-1 gene family of splicing factors",
      journal: "J Biol Chem",
      year: 2009,
      doi: "10.1074/jbc.M109.052969",
    }),
    "8813082": article({
      pmid: "8813082",
      title: "NeuN: a useful neuronal marker for diagnostic histopathology",
      journal: "J Histochem Cytochem",
      year: 1996,
      doi: "10.1177/44.10.8813082",
    }),
    "16487366": article({
      pmid: "16487366",
      title: "Comparative analysis of NeuN immunoreactivity in primary brain tumours: conclusions for rational use in diagnostic histopathology",
      journal: "Histopathology",
      year: 2006,
      doi: "10.1111/j.1365-2559.2006.02359.x",
    }),
    "14521262": article({
      pmid: "14521262",
      title: "Neuronal nuclear antigen (NeuN): a new tool in the diagnosis of central neurocytoma",
      journal: "Pathol Res Pract",
      year: 2003,
      doi: "10.1078/0344-0338-00446",
    }),
    "15108012": article({
      pmid: "15108012",
      title: "Value and limits of immunohistochemistry in differential diagnosis of clear cell primary brain tumors",
      journal: "Acta Neuropathol",
      year: 2004,
      doi: "10.1007/s00401-004-0856-9",
    }),
    "9386775": article({
      pmid: "9386775",
      title: "Neural antigens in oligodendrogliomas and dysembryoplastic neuroepithelial tumors",
      journal: "Acta Neuropathol",
      year: 1997,
      doi: "10.1007/s004010050730",
    }),
    "26899971": article({
      pmid: "26899971",
      title: "Clinicopathologic and neuroradiologic studies of papillary glioneuronal tumors",
      journal: "Acta Neurochir (Wien)",
      year: 2016,
      doi: "10.1007/s00701-016-2744-1",
    }),
    "11379821": article({
      pmid: "11379821",
      title: "Apoptosis, neuronal maturation, and neurotrophin expression within medulloblastoma nodules",
      journal: "J Neuropathol Exp Neurol",
      year: 2001,
      doi: "10.1093/jnen/60.5.462",
    }),
    "16082253": article({
      pmid: "16082253",
      title: "Expression of neuronal nuclear antigen (NeuN) in epithelial neuroendocrine carcinoma",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2005,
      doi: "10.1097/01.pai.0000137360.34201.21",
    }),
    "15223381": article({
      pmid: "15223381",
      title: "Loss of NeuN immunoreactivity after cerebral ischemia does not indicate neuronal cell loss: a cautionary note",
      journal: "Brain Res",
      year: 2004,
      doi: "10.1016/j.brainres.2004.04.032",
    }),
  },
};
