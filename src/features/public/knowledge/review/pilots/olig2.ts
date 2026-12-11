import type { Pilot } from "./types";
import { article } from "./sources";

/** OLIG2 (/m/protein-olig2): a drafted marker review, not yet reviewed. */
export const OLIG2: Pilot = {
  slug: "protein-olig2",
  gene: "OLIG2",
  markdown: `## Overview
OLIG2 (oligodendrocyte transcription factor 2) is a basic helix-loop-helix transcription factor encoded by *OLIG2* on 21q22.11. During development it specifies oligodendrocytes and motor neurons, and in the adult brain the protein is confined to oligodendrocytes and their progenitors.{15198128} Staining is nuclear. Despite its name, OLIG2 is expressed by almost all diffuse gliomas, astrocytic and oligodendroglial alike, and does not identify oligodendroglioma.{15198128} It is used to support a glial tumour against metastasis and lymphoma, to separate ependymoma (few positive nuclei) from astrocytic tumours, and to separate oligodendroglioma and dysembryoplastic neuroepithelial tumour from other clear cell tumours. WHO CNS5 diagnosis of a diffuse glioma rests on IDH, 1p/19q and other molecular findings, not on OLIG2 (see IDH1 R132H).

## Normal tissue
Nuclei of interfascicular, perivascular and perineuronal oligodendrocytes are positive.{15111318} Oligodendrocyte progenitor cells scattered through grey and white matter also stain. Neurons, mature astrocytes, ependyma, choroid plexus and meninges are negative.{15198128} Non-neural tissues are negative.

> Oligodendrocytes in white matter and perineuronal satellite cells in cortex are the internal positive control. They are numerous in normal white matter, so a population of positive nuclei in a small biopsy is not by itself evidence of tumour.

## Diagnostic use
### Diffuse gliomas
- In 180 primary, metastatic and non-neural tumours, OLIG2 was highly expressed in all diffuse gliomas and absent in non-neuroectodermal tumours. Anaplastic oligodendrogliomas had higher levels than glioblastomas, which were heterogeneous, and the range among astrocytomas meant that an individual glioma could not be classified by OLIG2 alone.{15198128}
- With a second antibody, oligodendroglial tumours stained most strongly, astrocytic tumours less, and astrocytic cells within tumours were weak or negative. OLIG2 and GFAP were expressed in a mutually exclusive manner, and OLIG2 expression was related to the cell cycle.{15111318}
- In 146 tumours, OLIG2 was higher in oligodendrogliomas than astrocytomas and in grade 3 than grade 2 tumours, but absent or weak in glioblastoma.{15634232} A negative stain therefore does not exclude glioblastoma, IDH-wildtype; GFAP and molecular testing are used (see GFAP).
- Diffuse midline glioma, H3 K27-altered, is usually OLIG2 positive. The EGFR-mutant subtype may lack OLIG2 and SOX10 while staining for GFAP. H3 K27M and loss of H3K27me3 identify the tumour (see H3K27me3).

### Ependymoma and astrocytic tumours
- In 90 non-oligodendroglial paediatric gliomas, OLIG2 ranged from very low in cellular and tanycytic ependymomas to high in pilocytic astrocytoma and diffuse astrocytic tumours. All grade 2 ependymomas showed at most minimal staining, whatever their site.{21193945}
- In 59 brain tumours, OLIG2-positive nuclei were sparse in 16 ependymomas and numerous in 32 astrocytomas and 11 oligodendrogliomas. Glioblastomas and pilocytic astrocytomas that mimicked ependymoma had many positive nuclei. The authors judged OLIG2 potentially more reliable than EMA, whose dot-like pattern was sometimes sparse.{18552083} OLIG2 is read with dot-like EMA and GFAP (see EMA and GFAP).

### Clear cell tumours
All 60 oligodendroglial tumours and all 9 dysembryoplastic neuroepithelial tumours showed widespread OLIG2. Eight of 10 central neurocytomas, 8 of 10 clear cell ependymomas and both clear cell meningiomas were negative, and the remaining neurocytomas and ependymomas were only focally positive. Single cells in central neurocytoma expressed NeuN and OLIG2 together.{17257132} Widespread nuclear OLIG2 in a clear cell tumour favours oligodendroglioma or dysembryoplastic neuroepithelial tumour; synaptophysin and NeuN identify neurocytoma (see synaptophysin and NeuN).

### Dysembryoplastic neuroepithelial tumour
In 7 dysembryoplastic neuroepithelial tumours, most oligodendroglia-like cells of the specific glioneuronal element were OLIG2 positive and NeuN negative. NeuN-positive cells were the floating neurons and entrapped cortical neurons.{23530928} OLIG2 therefore does not separate this tumour from oligodendroglioma. Architecture, IDH1 R132H negativity, intact 1p/19q and *FGFR1* alterations are used instead.

### Glioblastoma with small cell pattern and oligodendroglioma
Both tumours are OLIG2 positive, and OLIG2 has no role in separating them. Absent IDH1 R132H with *EGFR* amplification, *TERT* promoter mutation or chromosome 7 gain and 10 loss supports glioblastoma, IDH-wildtype; IDH mutation with 1p/19q codeletion defines oligodendroglioma.

### Metastases, lymphoma and other non-glial tumours
Metastatic carcinoma and other non-neuroectodermal tumours were negative.{15198128} Primary diffuse large B-cell lymphoma of the CNS is negative, although native oligodendrocytes remain between the tumour cells. Schwannomas were negative.{15111318} Outside glia, OLIG2 was found in 27 of 28 (96.4%) fusion-positive rhabdomyosarcomas and in only 3 of 45 fusion-negative tumours, in which no more than 5% of cells stained.{31299267} OLIG2 in a primary intracranial alveolar rhabdomyosarcoma should not be taken as a glial component; myogenin and desmin identify it (see myogenin and desmin).

### T-lymphoblastic leukaemia/lymphoma
The translocation t(14;21)(q11;q22) moves TRA/TRD enhancer elements next to *OLIG1* and *OLIG2* and activates both genes. It has been reported in a few paediatric T-lymphoblastic leukaemias and lymphomas, in which the lymphoblasts produced OLIG1 and OLIG2 protein.{31882550} OLIG2 is not a routine haematopathology marker, but a positive stain in a small round cell tumour does not by itself indicate a glioma; TdT and CD3 identify T lymphoblasts (see TdT and CD3).

## Negative or weak staining
| Diagnosis | OLIG2 | Other markers |
|---|---|---|
| **Central nervous system** | | |
| Ependymoma | Minimal or sparse{21193945}{18552083} | EMA (dot-like), GFAP |
| Clear cell ependymoma | Negative in 8 of 10, focal in 2{17257132} | EMA, GFAP |
| Central neurocytoma | Negative in 8 of 10, focal in 2{17257132} | Synaptophysin, NeuN |
| Clear cell meningioma | Negative (2 of 2){17257132} | EMA |
| Schwannoma | Negative{15111318} | S100, SOX10 |
| Glioblastoma, IDH-wildtype | Heterogeneous; absent or weak in some{15198128}{15634232} | GFAP, EGFR |
| Diffuse midline glioma, EGFR-mutant subtype | May be negative | GFAP, H3K27me3 loss |
| **Outside the central nervous system** | | |
| Metastatic carcinoma | Negative{15198128} | Keratins, site-specific markers |
| Fusion-negative rhabdomyosarcoma | Negative or up to 5% of cells{31299267} | Myogenin, desmin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Native oligodendrocytes and oligodendrocyte progenitor cells are OLIG2 positive, including perineuronal satellites in cortex. OLIG2 does not distinguish single infiltrating glioma cells from them; IDH1 R132H or H3 K27M staining can when the tumour carries those mutations (see IDH1 R132H and H3K27me3).
- Progenitor cells increase around injury and demyelination, so an OLIG2-rich cellular lesion is not necessarily a glioma. CD68-positive macrophages and preserved axons favour demyelination (see CD68 and neurofilament).
- OLIG2 does not separate astrocytoma from oligodendroglioma{15198128} or oligodendroglioma from dysembryoplastic neuroepithelial tumour.{17257132}{23530928}
- Ependymomas are not entirely negative. Judge the proportion of positive tumour nuclei and discount entrapped oligodendrocytes at the edge.{21193945}{18552083}
- OLIG2 is not restricted to glia outside the CNS: fusion-positive rhabdomyosarcoma{31299267} and T-lymphoblastic neoplasms with t(14;21){31882550} can express it.

## Synonyms
[[x-names]]
`,
  sources: {
    "15198128": article({
      pmid: "15198128",
      title: "The oligodendroglial lineage marker OLIG2 is universally expressed in diffuse gliomas",
      journal: "J Neuropathol Exp Neurol",
      year: 2004,
      doi: "10.1093/jnen/63.5.499",
    }),
    "15111318": article({
      pmid: "15111318",
      title: "Anti-human Olig2 antibody as a useful immunohistochemical marker of normal oligodendrocytes and gliomas",
      journal: "Am J Pathol",
      year: 2004,
      doi: "10.1016/S0002-9440(10)63730-3",
    }),
    "15634232": article({
      pmid: "15634232",
      title: "Olig2 expression, GFAP, p53 and 1p loss analysis contribute to glioma subclassification",
      journal: "Neuropathol Appl Neurobiol",
      year: 2005,
      doi: "10.1111/j.1365-2990.2004.00612.x",
    }),
    "21193945": article({
      pmid: "21193945",
      title: "OLIG2 is differentially expressed in pediatric astrocytic and in ependymal neoplasms",
      journal: "J Neurooncol",
      year: 2011,
      doi: "10.1007/s11060-010-0509-x",
    }),
    "18552083": article({
      pmid: "18552083",
      title: "Olig2 and CD99 are useful negative markers for the diagnosis of brain tumors",
      journal: "Clin Neuropathol",
      year: 2008,
      doi: "10.5414/npp27118",
    }),
    "17257132": article({
      pmid: "17257132",
      title: "OLIG2 is a useful immunohistochemical marker in differential diagnosis of clear cell primary CNS neoplasms",
      journal: "Histopathology",
      year: 2007,
      doi: "10.1111/j.1365-2559.2007.02614.x",
    }),
    "23530928": article({
      pmid: "23530928",
      title: "Dysembryoplastic neuroepithelial tumor, a pure glial tumor? Immunohistochemical and morphometric studies",
      journal: "Neuropathology",
      year: 2013,
      doi: "10.1111/neup.12033",
    }),
    "31299267": article({
      pmid: "31299267",
      title: "OLIG2 is a marker of the fusion protein-driven neurodevelopmental transcriptional signature in alveolar rhabdomyosarcoma",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2019.07.003",
    }),
    "31882550": article({
      pmid: "31882550",
      title:
        "Chromosome Translocation t(14;21)(q11;q22) Activates Both OLIG1 and OLIG2 in Pediatric T-cell Lymphoblastic Malignancies and May Signify Adverse Prognosis",
      journal: "Cancer Genomics Proteomics",
      year: 2020,
      doi: "10.21873/cgp.20166",
    }),
  },
};
