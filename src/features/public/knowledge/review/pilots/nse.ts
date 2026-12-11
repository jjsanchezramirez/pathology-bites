import type { Pilot } from "./types";
import { article } from "./sources";

/** NSE (/m/nse): a drafted marker review, not yet reviewed. */
export const NSE: Pilot = {
  slug: "nse",
  gene: "ENO2",
  markdown: `## Overview
Neuron-specific enolase (NSE) is gamma enolase, a glycolytic enzyme encoded by *ENO2* on 12p13. Enolase is a dimer built from three subunits: alpha (*ENO1*, present in most cells), beta (*ENO3*, muscle) and gamma (*ENO2*). The gamma-gamma and alpha-gamma forms make up NSE. It was first described as a marker of central and peripheral neurons and neuroendocrine cells.{31568} Later work showed gamma enolase in many cells outside the nervous and neuroendocrine systems.{3974199} Because of this low specificity, NSE is no longer used to establish neuroendocrine differentiation in tissue and has been replaced by synaptophysin, chromogranin and INSM1. Serum NSE remains in use as a tumour marker for small cell carcinoma and neuroblastoma. Staining is cytoplasmic.

## Normal tissue
Neurons, their processes and neuroendocrine cells (pancreatic islets, adrenal medulla, enteroendocrine cells, thyroid C cells and the anterior pituitary) stain strongly. Gamma enolase is also found in smooth muscle of the aortic media, prostatic stroma and myometrium, myoepithelial cells, the conducting system of the heart, the loop of Henle and macula densa, spermatogonia, lymphocytes, plasma cells, platelets and megakaryocytes. Bronchial epithelium, type II pneumocytes and the secretory cells of the fallopian tube stain more weakly.{3974199} Erythrocytes and platelets contain NSE.{38853575} Astrocytes contain mainly the alpha isoform, known as non-neuronal enolase.

> Nerve twigs and ganglion cells are the usual internal positive control. Staining of smooth muscle, myoepithelium and lymphoid cells in the same section shows how little a positive result means on its own.{3974199}

## Diagnostic use
### Neuroendocrine differentiation
NSE was once part of the standard neuroendocrine panel, but positivity in a tumour does not establish neuroendocrine differentiation. A monoclonal antibody confirmed to be specific for the gamma isoenzyme stained all small cell lung carcinomas tested, but also many non-small cell lung carcinoma cell lines and biopsy specimens, and staining varied within tumours with proliferation state and hypoxia. The authors concluded that NSE immunoreactivity is an unreliable marker of the small cell phenotype.{3011053} Synaptophysin, chromogranin and INSM1 have taken its place. INSM1 alone stained 94.9% of small cell and 91.3% of large cell neuroendocrine carcinomas of the thorax, against 74.4% and 78.3% for the combined panel of synaptophysin, chromogranin and CD56, and only 3.3% of adenocarcinomas and 4.2% of squamous cell carcinomas.{28719469} See synaptophysin, chromogranin and CD56.

### Small round cell tumours
In 71 childhood round cell tumours, all 29 neuroblastomas were NSE positive, with diffuse staining regardless of differentiation. Six of 17 Ewing sarcomas, single maturing cells in 3 of 12 rhabdomyosarcomas and tubules in 2 of 4 Wilms tumours were also positive; lymphomas were negative.{2163356} A positive result supports neuroblastoma only with morphology, PHOX2B, synaptophysin and the clinical setting, and does not exclude the other round cell tumours.

### Central nervous system tumours
All of 53 medulloblastomas were NSE positive, compared with 94% for synaptophysin and none for neurofilament.{2109316} NSE adds nothing to synaptophysin for recognising neuronal differentiation in embryonal tumours, and it does not separate neuronal from glial or other tumours.

### Serum NSE in small cell carcinoma
Serum NSE was raised in 69% of 94 untreated patients with small cell lung carcinoma: 39% with limited disease and 87% with extensive disease. Mean levels were higher with extensive disease, and every patient with metastases at three or more sites had a raised level. Serial levels followed clinical response to chemotherapy.{6121182} Serum NSE is used to support staging and monitor treatment, not to make a tissue diagnosis.

### Serum NSE in neuroblastoma
Serum NSE was more than three standard deviations above the age-matched mean in 96% of 122 children with stage IV neuroblastoma. Levels above 100 ng/ml at diagnosis were associated with poor outcome, most clearly in infants: all 7 infants with levels below 100 ng/ml were alive at up to 36 months, while 7 of 8 with higher levels died within 12 months.{6135871} Catecholamine metabolites in urine and MIBG imaging remain the main biochemical and imaging tests.

### Other serum uses
Serum NSE is also measured to estimate prognosis in comatose survivors of cardiac arrest, as a marker of neuronal injury.{38853575} The same haemolysis artefact applies.

### Other tumours
Seminoma stained for gamma enolase in 6 of 8 cases, and serum levels were raised in 9 of 12 patients and fell after treatment.{2204171} Small cell mesothelioma was NSE positive in 11 of 13 cases, all negative for chromogranin.{1310669}

## Negative or weak staining
| Diagnosis | NSE | Other markers |
|---|---|---|
| **Lymphoid** | | |
| Lymphoma (childhood round cell series) | Negative (0 of 7){2163356} | CD45, CD3, CD20, TdT |
| **Embryonal tumours** | | |
| Undifferentiated renal blastema of Wilms tumour | Negative{2163356} | WT1, CD56 |
| Primitive rhabdomyoblasts | Negative{2163356} | Desmin, myogenin, MyoD1 |
| Ewing sarcoma | Negative in 11 of 17; weak to moderate when positive{2163356} | CD99, NKX2.2; *EWSR1* rearrangement |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- NSE staining does not establish neuroendocrine differentiation. Non-small cell lung carcinomas, seminoma and small cell mesothelioma can all be positive.{3011053}{2204171}{1310669} Use synaptophysin, chromogranin and INSM1.{28719469}
- Smooth muscle, myoepithelial cells, lymphocytes, plasma cells and platelets contain gamma enolase.{3974199} Entrapped normal cells and blood can make a negative tumour look positive.
- Polyclonal antisera to NSE are prone to background and cross-reaction with other enolase isoforms. Results from older series depend on the reagent used.
- Haemolysis releases NSE from erythrocytes and platelets and falsely raises serum levels.{38853575} Check the haemolysis index before interpreting a high serum NSE.
- Read older studies that use NSE as evidence of neuroendocrine or neural differentiation with caution. Small cell mesothelioma, for example, was NSE positive in most cases and chromogranin negative in all.{1310669}
- Diffuse NSE in a small round cell tumour does not prove neuroblastoma. Ewing sarcoma and some rhabdomyosarcomas and Wilms tumours stain.{2163356}
- Serum NSE is not specific for small cell carcinoma or neuroblastoma, and a normal level does not exclude either. Low-stage disease often has normal values.{6121182}

## Synonyms
[[x-names]]
`,
  sources: {
    "31568": article({
      pmid: "31568",
      title: "Neurone-specific enolase is a molecular marker for peripheral and central neuroendocrine cells",
      journal: "Nature",
      year: 1978,
      doi: "10.1038/276834a0",
    }),
    "3974199": article({
      pmid: "3974199",
      title: "Immunohistochemical localization of gamma-enolase in normal human tissues other than nervous and neuroendocrine tissues",
      journal: "Lab Invest",
      year: 1985,
      doi: null,
    }),
    "3011053": article({
      pmid: "3011053",
      title: "Neuron specific enolase expression in carcinoma of the lung",
      journal: "Br J Cancer",
      year: 1986,
      doi: "10.1038/bjc.1986.82",
    }),
    "28719469": article({
      pmid: "28719469",
      title:
        "INSM1 Demonstrates Superior Performance to the Individual and Combined Use of Synaptophysin, Chromogranin and CD56 for Diagnosing Neuroendocrine Tumors of the Thoracic Cavity",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000916",
    }),
    "2163356": article({
      pmid: "2163356",
      title:
        "A comparative study of immunohistochemical staining for neuron-specific enolase, protein gene product 9.5 and S-100 protein in neuroblastoma, Ewing's sarcoma and other round cell tumours in children",
      journal: "Histopathology",
      year: 1990,
      doi: "10.1111/j.1365-2559.1990.tb01545.x",
    }),
    "2109316": article({
      pmid: "2109316",
      title: "A clinicopathologic and immunohistochemical analysis of 53 cases of medulloblastoma with emphasis on synaptophysin expression",
      journal: "Mod Pathol",
      year: 1990,
      doi: null,
    }),
    "6121182": article({
      pmid: "6121182",
      title: "Serum neuron-specific enolase: a marker for disease extent and response to therapy of small-cell lung cancer",
      journal: "Lancet",
      year: 1982,
      doi: "10.1016/s0140-6736(82)91748-2",
    }),
    "6135871": article({
      pmid: "6135871",
      title:
        "Raised neuron-specific enolase in serum of children with metastatic neuroblastoma. A report from the Children's Cancer Study Group",
      journal: "Lancet",
      year: 1983,
      doi: "10.1016/s0140-6736(83)90342-2",
    }),
    "2204171": article({
      pmid: "2204171",
      title: "Enolase isozymes in seminoma",
      journal: "Urol Res",
      year: 1990,
      doi: "10.1007/BF00295843",
    }),
    "1310669": article({
      pmid: "1310669",
      title: "The histology and immunohistochemistry of small cell mesothelioma",
      journal: "Histopathology",
      year: 1992,
      doi: "10.1111/j.1365-2559.1992.tb00915.x",
    }),
    "38853575": article({
      pmid: "38853575",
      title: "Managing hemolysis in serum neuron-specific enolase measurements: an automated algorithm for routine practice",
      journal: "Scand J Clin Lab Invest",
      year: 2024,
      doi: "10.1080/00365513.2024.2359091",
    }),
  },
};
