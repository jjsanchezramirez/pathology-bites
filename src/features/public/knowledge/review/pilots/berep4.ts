import type { Pilot } from "./types";
import { article } from "./sources";

/** BerEP4 (/m/berep4): a drafted marker review, not yet reviewed. */
export const BEREP4: Pilot = {
  slug: "berep4",
  gene: "EPCAM",
  markdown: `## Overview
BerEP4 is a mouse monoclonal antibody against epithelial cell adhesion molecule (EpCAM), a transmembrane glycoprotein encoded by *EPCAM* on 2p21. It was first described as recognising a partly formalin-resistant epitope on two glycopolypeptides of 34 and 39 kDa that are present on epithelial cells and absent from mesothelial and other non-epithelial cells.{1692040} BerEP4 and the antibody VU-1D9 (epithelial specific antigen) both detect EpCAM.{24179394} MOC31 is directed against the same protein. Staining is membranous. The antibody is used as a negative marker in the separation of mesothelioma from adenocarcinoma, to separate basal cell carcinoma from squamous cell carcinoma and sebaceous tumours, and to separate cholangiocarcinoma and metastatic adenocarcinoma from hepatocellular carcinoma.

## Normal tissue
Membranous staining of nearly all simple, glandular and ductal epithelia, including the gastrointestinal tract, bile ducts, pancreas, breast, kidney tubules, respiratory epithelium and thyroid. Hepatocytes, gastric parietal cells and the upper layers of squamous epithelium are negative, as are mesothelium and all non-epithelial cells.{1692040} In the skin, the surface epidermis is negative, while the secretory coils of sweat glands and parts of the hair follicle stain.

> Bile ductules next to negative hepatocytes, and bronchial or alveolar epithelium next to negative mesothelium, serve as internal controls. Sweat gland secretory coils are the usual positive control in skin.

## Diagnostic use
### Epithelioid mesothelioma versus adenocarcinoma in tissue
- In one series, BerEP4 stained 18 of 70 (26%) epithelioid pleural mesotheliomas, always focally and in a limited number of cells. It stained all 20 pulmonary adenocarcinomas diffusely, 55 of 59 (93%) nonpulmonary adenocarcinomas and 26 of 31 (84%) adenocarcinomas of unknown origin metastatic to the pleura, although staining in nonpulmonary tumours was sometimes focal or absent. The antibody was more useful against lung adenocarcinoma than against metastases from other sites.{9426522}
- BerEP4 is one of the negative carcinoma markers, with claudin-4 and MOC31, that are paired with positive mesothelial markers such as calretinin, WT1, D2-40 and CK5/6 (see calretinin and D2-40 for the panel).
- Claudin-4 was negative in normal and reactive mesothelium and in all 82 mesotheliomas, and positive in 57 of 58 carcinomas metastatic to serosal surfaces.{17609977} It is often used in place of BerEP4 or together with it.

### Effusion cytology
- In cell blocks of effusions and aspirates, 2 of 44 (4%) mesotheliomas and none of 8 reactive mesothelial proliferations were positive. Pulmonary adenocarcinomas were positive in 57% of 23, other pulmonary carcinomas in 60% of 43 and metastatic adenocarcinomas from the breast, gastrointestinal tract, ovary, endometrium and kidney in 80% of 40. A positive result had a predictive value of 96% for carcinoma, and a negative result a predictive value of 70% for mesothelioma.{8187591}
- In effusions, reactive and neoplastic mesothelial cells were regularly claudin-4 negative, and metastatic carcinoma cells were positive in 60 of 62 cases.{17609977}

### Basal cell carcinoma versus squamous cell carcinoma
- All 39 basal cell carcinomas were BerEP4 positive and all 23 cutaneous squamous cell carcinomas were negative. All 13 basosquamous carcinomas had at least some positive areas. EMA showed the reverse pattern, staining 22 of 23 squamous carcinomas and no basal cell carcinoma.{10971697}
- Staining in basal cell carcinoma is diffuse and moderate to strong. In 51 nodular basal cell carcinomas, BerEP4 never stained fewer than 20% of tumour cells.{17593083}
- Basaloid squamous cell carcinoma is usually negative, which helps in the differential with basal cell carcinoma at mucosal and genital sites.

### Sebaceous tumours
- Sebaceoma was BerEP4 negative in 24 of 25 cases; one showed focal weak staining in fewer than 10% of cells, mostly mature sebocytes. EMA highlighted the vacuoles of mature sebocytes and was negative in the germinative cells.{17593083}
- Results for sebaceous carcinoma vary between studies. In one series of ocular carcinomas, BerEP4 stained all basal cell carcinomas, 80% of sebaceous carcinomas and no squamous carcinoma, while EMA stained all squamous carcinomas, 80% of sebaceous carcinomas and no basal cell carcinoma. An EMA-positive, BerEP4-positive profile was proposed for sebaceous carcinoma.{18201230} Other series report most sebaceous carcinomas as negative, so androgen receptor and adipophilin are added.

### Follicular tumours and Merkel cell carcinoma
All trichoepitheliomas and all Merkel cell carcinomas in one comparison showed diffuse staining, the same as basal cell carcinoma.{24179394} BerEP4 does not separate these tumours from basal cell carcinoma. Merkel cell carcinoma is identified with CK20 in a paranuclear dot pattern and neuroendocrine markers (see CK20 and synaptophysin). Trichoepithelioma is separated by morphology, retained CK20-positive Merkel cells and stromal features.

### Hepatocellular carcinoma versus cholangiocarcinoma and metastatic adenocarcinoma
- BerEP4 stained 1 of 13 hepatocellular carcinomas, all 14 cholangiocarcinomas, 2 of 3 combined tumours and 26 of 27 metastatic adenocarcinomas. MOC31 gave similar results without staining any hepatocellular carcinoma.{10912937}
- In an earlier series, BerEP4 stained 36% of 56 hepatocellular carcinomas and 83% of 24 metastatic adenocarcinomas, and cholangiocarcinomas had the same profile as metastases.{7684185}
- A positive result favours an adenocarcinoma but does not exclude hepatocellular carcinoma. Arginase-1, HepPar-1 and glypican-3 are used as positive hepatocellular markers (see glypican-3).

## Negative or weak staining
| Diagnosis | BerEP4 | Other markers |
|---|---|---|
| **Serosal** | | |
| Epithelioid mesothelioma | Focal in 26% of 70{9426522}; 2 of 44 in effusions{8187591} | Calretinin, WT1, D2-40, CK5/6 |
| Reactive mesothelium | Negative{8187591} | Calretinin, desmin |
| **Skin** | | |
| Cutaneous squamous cell carcinoma | Negative in 23 of 23{10971697}; focal in some{24179394} | EMA, p40 |
| Sebaceoma | Negative in 24 of 25{17593083} | EMA, androgen receptor, adipophilin |
| **Liver** | | |
| Hepatocellular carcinoma | 1 of 13{10912937}; 36% of 56{7684185} | Arginase-1, HepPar-1, glypican-3 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A minority of epithelioid mesotheliomas stain. The staining is focal and limited to a few cells, in contrast with the diffuse staining of lung adenocarcinoma.{9426522} Judge the extent of staining, and do not diagnose carcinoma on a few positive cells.
- The rule that squamous carcinoma is negative applies to the skin. Squamous cell carcinomas of the lung were positive in 4 of 4 cases, and urothelial carcinomas in 4 of 6.{9426522} Use p40, CK5/6 and calretinin when a pleural tumour may be squamous carcinoma.
- Reactive mesothelial cells are negative{8187591}, but entrapped bronchiolar, alveolar or Müllerian epithelium in a serosal biopsy is positive and should not be read as carcinoma.
- In effusion cell blocks, sensitivity for metastatic carcinoma is modest, with 57% of pulmonary adenocarcinomas positive in one series.{8187591} A negative result does not exclude carcinoma.
- Some hepatocellular carcinomas are positive.{7684185} Add positive hepatocellular markers before diagnosing metastatic adenocarcinoma in the liver.
- Trichoepithelioma and Merkel cell carcinoma are positive{24179394}, so a positive stain does not confirm basal cell carcinoma.
- The clone matters. VU-1D9 produced focal staining in squamous cell carcinomas and benign sebaceous tumours more often than BerEP4.{24179394}

## Synonyms
[[x-names]]
`,
  sources: {
    "1692040": article({
      pmid: "1692040",
      title: "Ber-EP4: new monoclonal antibody which distinguishes epithelia from mesothelial",
      journal: "J Clin Pathol",
      year: 1990,
      doi: "10.1136/jcp.43.3.213",
    }),
    "24179394": article({
      pmid: "24179394",
      title: "Use of Ber-EP4 and Epithelial Specific Antigen to Differentiate Clinical Simulators of Basal Cell Carcinoma",
      journal: "Biomark Cancer",
      year: 2013,
      doi: "10.4137/BIC.S11856",
    }),
    "9426522": article({
      pmid: "9426522",
      title:
        "Value of the Ber-EP4 antibody in differentiating epithelial pleural mesothelioma from adenocarcinoma. The M.D. Anderson experience and a critical review of the literature",
      journal: "Am J Clin Pathol",
      year: 1998,
      doi: "10.1093/ajcp/109.1.85",
    }),
    "8187591": article({
      pmid: "8187591",
      title:
        "Monoclonal antibody Ber-EP4: its use in the differential diagnosis of malignant mesothelioma and carcinoma in cell blocks of malignant effusions and FNA specimens",
      journal: "Diagn Cytopathol",
      year: 1994,
      doi: "10.1002/dc.2840100207",
    }),
    "17609977": article({
      pmid: "17609977",
      title:
        "Claudin 4 identifies a wide spectrum of epithelial neoplasms and represents a very useful marker for carcinoma versus mesothelioma diagnosis in pleural and peritoneal biopsies and effusions",
      journal: "Virchows Arch",
      year: 2007,
      doi: "10.1007/s00428-007-0448-x",
    }),
    "10971697": article({
      pmid: "10971697",
      title: "Ber EP4 and epithelial membrane antigen aid distinction of basal cell, squamous cell and basosquamous carcinomas of the skin",
      journal: "Histopathology",
      year: 2000,
      doi: "10.1046/j.1365-2559.2000.00999.x",
    }),
    "17593083": article({
      pmid: "17593083",
      title: "Characteristic Ber-EP4 and EMA expression in sebaceoma is immunohistochemically distinct from basal cell carcinoma",
      journal: "Histopathology",
      year: 2007,
      doi: "10.1111/j.1365-2559.2007.02722.x",
    }),
    "18201230": article({
      pmid: "18201230",
      title: "Immunohistochemistry in ocular carcinomas",
      journal: "J Cutan Pathol",
      year: 2008,
      doi: "10.1111/j.1600-0560.2007.00871.x",
    }),
    "10912937": article({
      pmid: "10912937",
      title: "Immunohistochemical analysis of hepatocellular and adenocarcinoma in the liver: MOC31 compares favorably with other putative markers",
      journal: "Mod Pathol",
      year: 2000,
      doi: "10.1038/modpathol.3880134",
    }),
    "7684185": article({
      pmid: "7684185",
      title: "Comparative immunohistochemical study of primary and metastatic carcinomas of the liver",
      journal: "Am J Clin Pathol",
      year: 1993,
      doi: "10.1093/ajcp/99.5.551",
    }),
  },
};
