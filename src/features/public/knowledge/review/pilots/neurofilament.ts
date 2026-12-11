import type { Pilot } from "./types";
import { article } from "./sources";

/** Neurofilament (/m/neurofilament): a drafted marker review, not yet reviewed. */
export const NEUROFILAMENT: Pilot = {
  slug: "neurofilament",
  gene: "NEFL",
  markdown: `## Overview
Neurofilaments are the type IV intermediate filaments of neurons. The classic triplet is made of a light chain (NF-L, *NEFL* on 8p21), a medium chain (NF-M, *NEFM* on 8p21) and a heavy chain (NF-H, *NEFH* on 22q12); alpha-internexin and peripherin assemble with them in the central and peripheral nervous systems. Diagnostic antibodies recognise one or more subunits, often the phosphorylated forms concentrated in axons, so the staining pattern depends on the clone. In surgical pathology the stain shows axons and neuronal cell bodies, marks the neural type of neuroendocrine tumour, and supports a cutaneous origin for small cell neuroendocrine carcinoma. Neurofilament light chain in blood and cerebrospinal fluid is a biomarker of axonal injury. Staining is cytoplasmic and fibrillary, and in Merkel cell carcinoma often paranuclear and dot-like.

## Normal tissue
Axons of the central and peripheral nervous system, neuronal cell bodies and dendrites (variable with clone and phosphorylation state), ganglion cells of the autonomic and enteric plexuses, and chromaffin cells of the adrenal medulla. Glia, Schwann cells, perineurial cells, epithelium and mesenchymal cells are negative.

> Nerve twigs in the specimen are the internal positive control. In brain samples, white matter axons and cortical neurons serve the same purpose.

## Diagnostic use
### Infiltrative and circumscribed gliomas
Tumour cells of diffuse gliomas are negative, but axons running between them stain, so a neurofilament stain shows whether a glioma grows through brain or pushes it aside. In 15 brainstem gliomas, entrapped neurons were the commonest sign of infiltrative growth and correlated with neurofilament staining.{22752621} Pilocytic astrocytoma, pleomorphic xanthoastrocytoma and ganglioglioma contain few axons except at their edges, whereas diffuse astrocytoma and oligodendroglioma contain many. Read the stain with the imaging and the molecular findings; a small biopsy from the edge of a circumscribed tumour can contain entrapped axons.

### Neuronal and glioneuronal tumours
Neurofilament highlights ganglion cells in ganglioglioma and gangliocytoma, together with synaptophysin, chromogranin and MAP2. It does not separate neoplastic from entrapped native neurons; CD34-positive ramified cells, reduced NeuN, eosinophilic granular bodies and *BRAF* p.V600E support ganglioglioma over a diffuse glioma with entrapped neurons.

### Merkel cell carcinoma
In 55 Merkel cell carcinomas, neurofilament was positive in 76.4%, including 7 of 9 CK20-negative tumours. Its specificity for Merkel cell carcinoma against 61 small cell carcinomas from other sites was 96.7%, compared with 59.0% for CK20.{30239030} Another series found neurofilament in 12 of 13 Merkel cell carcinomas and none of 13 small cell lung carcinomas.{16625069} In a third, 25 of 40 Merkel cell carcinomas, including 7 of 11 of the small cell variant, were positive, against none of 22 small cell lung carcinomas.{9700371} Neurofilament is therefore useful in CK20-negative tumours and in sentinel node staging, where it detected 87.5% of the metastases found with a keratin and CK20 panel.{30239030} Use it with CK20, TTF-1 and Merkel cell polyomavirus large T antigen.

### Peripheral nerve sheath tumours
Neurofibromas usually contain scattered axons among the tumour cells, and schwannomas were long thought to contain axons only under the capsule. In 80 sporadic schwannomas, neurofilament-positive intratumoral axons were found in 55% of conventional, 75% of cellular, 35% of ancient, 10% of gastric and 30% of plexiform schwannomas.{17721192} Axons therefore do not separate a neurofibroma from a schwannoma on their own. Traumatic neuroma and palisaded encapsulated neuroma contain many axons. See S100 for the Schwann cell component.

### Neuroblastic tumours, phaeochromocytoma and paraganglioma
Neuroblastoma, ganglioneuroblastoma, ganglioneuroma, phaeochromocytoma and paraganglioma coexpress synaptophysin and neurofilament, whereas neuroendocrine tumours of epithelial type coexpress synaptophysin and keratin.{3103452} Staining of poorly differentiated neuroblastoma varies between studies: tumour cells were negative in 3 cases in one,{6127832} and positive in 3 of 3 in another.{3107209} Maturing ganglion cells and neuritic processes stain more consistently than primitive neuroblasts. Phaeochromocytoma and ganglioneuroblastoma were neurofilament positive and negative for other intermediate filaments.{6127832}

### Medulloblastoma
Neurofilament is a poor marker of medulloblastoma. None of 53 tumours stained, while synaptophysin was positive in 94% and NSE in 100%.{2109316} In another series 1 of 6 medulloblastomas expressed neurofilament and the others expressed vimentin.{3107209} Staining, when present, marks cells with neuronal differentiation, such as the nodules of desmoplastic and extensively nodular tumours or ganglion cells. Synaptophysin is the preferred neuronal marker.

### Serum neurofilament light chain
Neurofilament light chain is released when axons are damaged, and levels rise in cerebrospinal fluid and blood. Single molecule array assays measure it reliably in blood, and it is used as a marker of disease activity in multiple sclerosis and of neuroaxonal injury in dementia, stroke, traumatic brain injury and amyotrophic lateral sclerosis. Levels rise with age.{30171200} The test reflects injury, not cause.

## Negative or weak staining
| Diagnosis | Neurofilament | Other markers |
|---|---|---|
| **Small cell neuroendocrine carcinomas** | | |
| Small cell lung carcinoma | Negative (0 of 22; 0 of 13){9700371}{16625069} | TTF-1, INSM1; CK20 negative |
| Extracutaneous small cell carcinoma, all sites | Positive in 3.3%{30239030} | TTF-1, site markers |
| Merkel cell carcinoma, subset | Negative in about a quarter{30239030} | CK20, INSM1, polyomavirus large T antigen |
| **Central nervous system** | | |
| Medulloblastoma | Negative (0 of 53){2109316} | Synaptophysin, YAP1, GAB1, β-catenin |
| Tumour cells of diffuse glioma | Negative; entrapped axons positive{22752621} | OLIG2, IDH1 R132H, ATRX |
| **Peripheral nerve** | | |
| Gastric schwannoma | Intratumoral axons in 10%{17721192} | S100, SOX10 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped axons and native neurons stain strongly. Do not read them as tumour staining, and do not mistake entrapped neurons for the neoplastic ganglion cells of a glioneuronal tumour.
- Axons at the edge of a circumscribed glioma can mimic infiltrative growth in a small biopsy.{22752621}
- Intratumoral axons are common in schwannomas and do not prove a neurofibroma.{17721192}
- About a quarter of Merkel cell carcinomas are negative, and staining can be subtle and dot-like.{30239030} A negative result does not exclude Merkel cell carcinoma.
- Antibodies differ in which subunits and phosphorylation states they detect. Cell bodies may stain weakly with axon-directed clones.
- Serum neurofilament light chain is raised by any cause of axonal damage and rises with age; it does not identify a specific disease.{30171200}

## Synonyms
[[x-names]]
`,
  sources: {
    "22752621": article({
      pmid: "22752621",
      title: "Brain stem gliomas: a clinicopathological study from a single cancer center",
      journal: "Brain Tumor Pathol",
      year: 2013,
      doi: "10.1007/s10014-012-0110-4",
    }),
    "30239030": article({
      pmid: "30239030",
      title: "Neurofilament is superior to cytokeratin 20 in supporting cutaneous origin for neuroendocrine carcinoma",
      journal: "Histopathology",
      year: 2019,
      doi: "10.1111/his.13758",
    }),
    "16625069": article({
      pmid: "16625069",
      title: "Immunohistochemical distinction between merkel cell carcinoma and small cell carcinoma of the lung",
      journal: "Am J Dermatopathol",
      year: 2006,
      doi: "10.1097/01.dad.0000183701.67366.c7",
    }),
    "9700371": article({
      pmid: "9700371",
      title: "Cytokeratin and neurofilament protein staining in Merkel cell carcinoma of the small cell type and small cell carcinoma of the lung",
      journal: "Am J Dermatopathol",
      year: 1998,
      doi: "10.1097/00000372-199808000-00004",
    }),
    "17721192": article({
      pmid: "17721192",
      title:
        "The controversial nosology of benign nerve sheath tumors: neurofilament protein staining demonstrates intratumoral axons in many sporadic schwannomas",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e318031bc0c",
    }),
    "3103452": article({
      pmid: "3103452",
      title: "Synaptophysin expression in neuroendocrine neoplasms as determined by immunocytochemistry",
      journal: "Am J Pathol",
      year: 1987,
      doi: null,
    }),
    "6127832": article({
      pmid: "6127832",
      title:
        "Various sympathetic derived human tumors differ in neurofilament expression. Use in diagnosis of neuroblastoma, ganglioneuroblastoma and pheochromocytoma",
      journal: "Virchows Arch B Cell Pathol Incl Mol Pathol",
      year: 1982,
      doi: "10.1007/BF02932859",
    }),
    "3107209": article({
      pmid: "3107209",
      title: "Synaptophysin: a reliable marker for medulloblastomas",
      journal: "Virchows Arch A Pathol Anat Histopathol",
      year: 1987,
      doi: "10.1007/BF00734514",
    }),
    "2109316": article({
      pmid: "2109316",
      title: "A clinicopathologic and immunohistochemical analysis of 53 cases of medulloblastoma with emphasis on synaptophysin expression",
      journal: "Mod Pathol",
      year: 1990,
      doi: null,
    }),
    "30171200": article({
      pmid: "30171200",
      title: "Neurofilaments as biomarkers in neurological disorders",
      journal: "Nat Rev Neurol",
      year: 2018,
      doi: "10.1038/s41582-018-0058-z",
    }),
  },
};
