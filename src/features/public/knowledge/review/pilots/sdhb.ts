import type { Pilot } from "./types";
import { article } from "./sources";

/** SDHB (/m/protein-sdhb): a drafted marker review, not yet reviewed. */
export const SDHB: Pilot = {
  slug: "protein-sdhb",
  gene: "SDHB",
  markdown: `## Overview
SDHB is the iron-sulphur subunit of succinate dehydrogenase (SDH), mitochondrial complex II, and is encoded by *SDHB* on 1p36. The complex is built from SDHA, SDHB, SDHC and SDHD with the help of the assembly factor SDHAF2. It oxidises succinate to fumarate in the Krebs cycle and passes electrons to the respiratory chain. Biallelic inactivation of any of these genes destabilises the whole complex, and SDHB protein is lost. Loss of SDHB staining therefore marks an SDH-deficient tumour whichever subunit is mutated, and is used to triage genetic testing in phaeochromocytoma and paraganglioma, gastrointestinal stromal tumour (GIST) and renal carcinoma.{22544211} The stain is read for loss, not for presence.

## Normal tissue
Granular cytoplasmic staining in almost all cells, reflecting mitochondria. Staining is strongest in mitochondria-rich cells such as renal tubules, hepatocytes, gastric parietal cells, oncocytic epithelium and muscle. Nuclear or membranous staining is not part of the normal pattern.

> Endothelial cells, fibroblasts, smooth muscle and inflammatory cells keep granular staining inside SDH-deficient tumours and are the internal positive control. A tumour is called SDHB negative only when these cells stain in the same section.{20236688}

## Diagnostic use
### Reading the stain
| Pattern | Appearance | Interpretation |
|---|---|---|
| Positive | Coarse granular cytoplasmic staining similar to the internal control | SDH proficient{20236688} |
| Weak diffuse | Pale cytoplasmic blush without definite granules, next to a granular internal control | Treated as SDH deficient{20236688} |
| Negative | No tumour cell staining, with a granular internal control | SDH deficient{20236688} |

These categories were defined in 58 phaeochromocytomas and paragangliomas of known genotype. All 12 tumours with *SDHB*, *SDHC* or *SDHD* mutation were weak diffuse or negative. Complete absence was more common with *SDHB* mutation, and weak diffuse staining with *SDHD* mutation.{20236688}

### SDHA as a companion stain
SDHA staining is lost only when *SDHA* itself is inactivated. Of 316 phaeochromocytomas and paragangliomas, 6 were SDHA negative, and 5 of these carried a germline *SDHA* mutation.{21752896} Loss of both SDHA and SDHB points to *SDHA*, while SDHB loss with retained SDHA points to *SDHB*, *SDHC*, *SDHD* or *SDHAF2*.{25720320}

### Phaeochromocytoma and paraganglioma
- SDHB was absent in all 102 tumours with an *SDHB*, *SDHC* or *SDHD* germline mutation and present in all 65 tumours related to multiple endocrine neoplasia type 2, von Hippel-Lindau disease or neurofibromatosis type 1. In the prospective series, sensitivity for an SDH mutation was 100% and specificity 84%.{19576851}
- Germline testing of *SDHB*, *SDHC* and *SDHD* can be limited to patients with SDHB-negative tumours.{19576851} In 143 consecutive unselected tumours, 21 were weak diffuse or negative, and about 15% of all phaeochromocytomas and paragangliomas were estimated to carry a germline SDH mutation.{20236688}
- Seven endocrine pathologists scoring 351 tumours reached a kappa of 0.73 for SDHB with a two-tier scheme and full consensus in 89.7% of cases. About 90% of tumours with *SDHB*, *SDHC*, *SDHD* or *SDHAF2* mutation were SDHB negative and SDHA positive, and 93% of tumours without an SDH mutation retained both. SDHB negativity correlated with malignancy.{25720320}

### SDH-deficient gastrointestinal stromal tumour
- Of 756 gastric GISTs, 66 (7.5%) were SDHB negative. Nearly all gastric GISTs in patients under 20 years were SDH deficient, against only rare tumours in older adults, and women outnumbered men by more than 2 to 1.{21997692}
- These tumours were often multiple, with plexiform involvement of the muscularis propria and epithelioid, hypercellular morphology. They were consistently KIT and DOG1 positive and lacked *KIT*, *PDGFRA* and *BRAF* mutations. All 378 non-gastric GISTs retained SDHB.{21997692}
- GISTs from 4 patients with Carney-Stratakis syndrome and 6 with Carney triad were all SDHB negative, while 5 *KIT* or *PDGFRA* mutant GISTs were positive.{20890271}
- Size and mitotic rate do not predict behaviour as they do in conventional GIST, and metastases tend to progress slowly.{22544211} SDH-deficient GISTs generally respond poorly to imatinib, so the result affects treatment as well as genetic referral.

### SDH-deficient renal cell carcinoma
In 36 tumours from 27 patients, mean age at presentation was 37 years and 26% of patients had bilateral tumours. Most tumours showed solid or focally cystic growth of uniform cells with flocculent eosinophilic cytoplasm, cytoplasmic vacuoles or inclusions, and low-grade nuclei. All 17 patients tested had a germline mutation (16 *SDHB*, 1 *SDHC*). Metastasis occurred in 7 of 10 patients with high-grade nuclei and in all 4 with coagulative necrosis.{25025441} Loss of SDHB is required for the diagnosis. Oncocytoma and chromophobe renal cell carcinoma, the main morphological mimics, retain SDHB and usually express CD117 (see CD117).

### Pituitary tumours
Pituitary neuroendocrine tumours occur in SDH-deficient syndromes but are uncommon. Of 309 pituitary adenomas screened with SDHB and SDHA, one (0.3%) showed loss of both: a 30 mm prolactin-producing tumour with two somatic *SDHA* mutations and no germline variant.{24625421} Screening all pituitary tumours is low yield. Staining is reasonable when the patient or family has a paraganglioma or another SDH-deficient tumour.

### Germline implications
An SDHB-negative phaeochromocytoma, paraganglioma or renal carcinoma should be reported with a recommendation for genetic counselling and SDH gene testing, since the patient and relatives are at risk of other tumours in the spectrum.{22544211} SDH-deficient gastric GISTs are more often unexplained by a germline mutation: none of the cases examined in the largest series had one.{21997692} When sequencing finds no mutation in an SDHB-negative paraganglioma, *SDHC* promoter methylation and *VHL* or *NF1* testing are advised.{25720320}

## Negative or weak staining
| Diagnosis | SDHB | Other markers |
|---|---|---|
| **Paraganglionic tumours** | | |
| Paraganglioma with *SDHB*, *SDHC* or *SDHD* mutation | Negative or weak diffuse{19576851}{20236688} | SDHA retained{25720320} |
| Paraganglioma with *SDHA* mutation | Negative{21752896} | SDHA negative{21752896} |
| *VHL*-mutated paraganglioma | Negative in 6 of 37{25720320} | *VHL* testing |
| **Gastrointestinal** | | |
| SDH-deficient gastric GIST | Negative{21997692} | KIT and DOG1 positive{21997692} |
| **Kidney** | | |
| SDH-deficient renal cell carcinoma | Negative{25025441} | Germline *SDHB* most often{25025441} |
| **Pituitary** | | |
| SDHA-deficient pituitary tumour | Negative{24625421} | SDHA negative{24625421} |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Weak diffuse cytoplasmic staining without granules counts as loss when the internal control is strongly granular. Reading it as positive misses tumours, especially those with *SDHD* mutation.{20236688}
- Do not call a tumour negative unless endothelium, stroma or inflammatory cells show granular staining in the same field. Poor fixation lowers staining in tumour and stroma alike.
- Tumours with abundant clear cytoplasm, such as clear cell renal cell carcinoma, can show reduced SDHB that does not mean SDH deficiency.
- SDHB loss is not confined to SDH mutation: 6 of 37 *VHL*-mutated and 1 of 21 *NF1*-mutated paragangliomas were scored negative.{25720320}
- Retained SDHB does not exclude an SDH mutation. Two *SDHD*-mutated extra-adrenal paragangliomas were scored positive in the multicentre study.{25720320}
- Add SDHA when SDHB is lost, since SDHA loss changes the gene to test.{21752896}

## Synonyms
[[x-names]]
`,
  sources: {
    "22544211": article({
      pmid: "22544211",
      title: "Succinate dehydrogenase (SDH) and mitochondrial driven neoplasia",
      journal: "Pathology",
      year: 2012,
      doi: "10.1097/PAT.0b013e3283539932",
    }),
    "20236688": article({
      pmid: "20236688",
      title: "Immunohistochemistry for SDHB triages genetic testing of SDHB, SDHC, and SDHD in paraganglioma-pheochromocytoma syndromes",
      journal: "Hum Pathol",
      year: 2010,
      doi: "10.1016/j.humpath.2009.12.005",
    }),
    "21752896": article({
      pmid: "21752896",
      title: "SDHA immunohistochemistry detects germline SDHA gene mutations in apparently sporadic paragangliomas and pheochromocytomas",
      journal: "J Clin Endocrinol Metab",
      year: 2011,
      doi: "10.1210/jc.2011-1043",
    }),
    "25720320": article({
      pmid: "25720320",
      title:
        "SDHB/SDHA immunohistochemistry in pheochromocytomas and paragangliomas: a multicenter interobserver variation analysis using virtual microscopy: a Multinational Study of the European Network for the Study of Adrenal Tumors (ENS@T)",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2015.41",
    }),
    "19576851": article({
      pmid: "19576851",
      title:
        "An immunohistochemical procedure to detect patients with paraganglioma and phaeochromocytoma with germline SDHB, SDHC, or SDHD gene mutations: a retrospective and prospective analysis",
      journal: "Lancet Oncol",
      year: 2009,
      doi: "10.1016/S1470-2045(09)70164-0",
    }),
    "21997692": article({
      pmid: "21997692",
      title:
        "Succinate dehydrogenase-deficient GISTs: a clinicopathologic, immunohistochemical, and molecular genetic study of 66 gastric GISTs with predilection to young age",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182260752",
    }),
    "20890271": article({
      pmid: "20890271",
      title: "SDHB immunohistochemistry: a useful tool in the diagnosis of Carney-Stratakis and Carney triad gastrointestinal stromal tumors",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2010.185",
    }),
    "25025441": article({
      pmid: "25025441",
      title:
        "Succinate dehydrogenase (SDH)-deficient renal carcinoma: a morphologically distinct entity: a clinicopathologic series of 36 tumors from 27 patients",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000292",
    }),
    "24625421": article({
      pmid: "24625421",
      title: "Succinate dehydrogenase deficiency is rare in pituitary adenomas",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000149",
    }),
  },
};
