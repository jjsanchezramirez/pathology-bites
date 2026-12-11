import type { Pilot } from "./types";
import { article } from "./sources";

/** CAM5.2 (/m/cam5-2): a drafted marker review, not yet reviewed. */
export const CAM52: Pilot = {
  slug: "cam5-2",
  markdown: `## Overview
CAM5.2 is a mouse monoclonal antibody raised against the colon carcinoma cell line HT29. It recognises low molecular weight keratins of secretory and simple epithelia and stains formalin-fixed, paraffin-embedded tissue reliably.{6206100} It is often described as a keratin 8/18 antibody, but its main target is keratin 8 and it also reacts with keratin 7; it does not correspond to antibodies specific for keratin 18.{25925290} It is used alongside a broad-spectrum cocktail (see AE1/AE3 and pankeratin) to show keratin in tumours made of simple epithelium, especially those that AE1/AE3 stains poorly.

## Normal tissue
Cytoplasmic staining of simple and glandular epithelia: hepatocytes, bile ducts, renal tubules, pancreatic acini and ducts, gastrointestinal mucosa, breast and salivary ducts, endocervical glands, lung, thyroid and mesothelium. Mature stratified squamous epithelium stains weakly or not at all except in its basal layer. Merkel cells and many neuroendocrine cells stain in a paranuclear dot pattern.

> Hepatocytes, bile ducts and renal tubules are reliable internal controls. Lymphocytes and endothelium are negative.

## Diagnostic use
### Tumours that AE1/AE3 stains poorly
- Hepatocellular carcinoma is usually CAM5.2 positive, while AE1/AE3 is often weak or negative. CAM5.2 confirms an epithelial tumour but does not distinguish hepatocellular carcinoma from cholangiocarcinoma or metastatic adenocarcinoma; HepPar1, arginase-1 and CK7/CK19 are used for that.
- Renal cell carcinoma, including clear cell types, is usually CAM5.2 positive. In t(6;11) translocation renal cell carcinoma, which is often negative for broad-spectrum keratins and EMA, CAM5.2 stained 8 of 13 tumours at least focally and, with PAX8, supported classification as a carcinoma.{24618616}
- Adrenocortical carcinoma contains very little keratin; CAM5.2 is sometimes weakly and focally positive but a negative result is common and does not exclude it. SF1, inhibin and Melan-A are more useful.
- Sarcomatoid mesothelioma: CAM5.2 was positive in 23 of 24 pleural tumours, compared with 18 of 24 for AE1/AE3.{21969119}

### Neuroendocrine carcinomas
Merkel cell carcinoma, small cell carcinoma and some well differentiated neuroendocrine tumours show a dot-like paranuclear pattern, in which keratin intermediate filaments collect in a single globule beside the nucleus. In 11 Merkel cell carcinomas, CAM5.2 showed this pattern in every case, as did neurofilament, and CK20 in 89%.{16164706} Dot-like keratin in a small round blue cell tumour supports carcinoma over lymphoma, Ewing sarcoma or melanoma. CK20 and TTF-1 then separate Merkel cell carcinoma from small cell carcinoma of the lung (see CK20 and TTF-1).

### Paget disease
Paget cells express simple epithelial keratins and are CAM5.2 positive, which separates them from melanoma in situ and from pagetoid squamous cell carcinoma in situ. In 41 extramammary cases, CAM5.2 stained Paget cells in 71%, less often than CEA (93%) or colloidal iron (96%).{1384380} In nipple skin, Toker cells are CK7 and CAM5.2 positive with the same profile as Paget cells, while Paget carcinoma cells additionally express HER2 and EMA.{12189500}

### Other uses
- Epithelioid sarcoma: keratin 8 was expressed in 94% of 88 classical tumours, more often than keratin 19 (72%) or high molecular weight keratin (48%).{10452506} CAM5.2 is a sensitive keratin stain for this tumour.
- Squamous cell carcinoma is often weak or focal with CAM5.2, particularly when well differentiated and keratinising. Use AE1/AE3, CK5/6 or p40 instead.
- Low molecular weight keratin highlights single infiltrating cells of lobular and diffuse gastric carcinoma.

## Negative or weak staining
| Diagnosis | CAM5.2 | Other markers |
|---|---|---|
| **Epithelial tumours** | | |
| Keratinising squamous cell carcinoma | Weak, focal or negative | AE1/AE3, CK5/6, p40 |
| Adrenocortical carcinoma | Often negative, sometimes weak and focal | SF1, inhibin, Melan-A |
| Extramammary Paget disease | Negative in 29% of 41{1384380} | CK7, CEA, GATA3 |
| **Non-epithelial tumours** | | |
| Melanoma, most lymphomas | Negative | SOX10, S100; CD45 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Smooth muscle cross reactivity: CAM5.2 strongly stained 12 of 13 leiomyosarcomas and all 5 leiomyomas in formalin-fixed tissue, although no keratin was found in cytoskeletal extracts of the same tumours by immunoblot.{2440791} Leiomyosarcoma, myofibroblastic lesions and some other sarcomas can therefore be CAM5.2 positive. Use desmin, h-caldesmon and SMA before calling a spindle cell tumour a sarcomatoid carcinoma.
- Fibroblastic reticular cells of lymph nodes contain keratins 8 and 18 but not 19, co-express vimentin and often smooth muscle actin, and have dendritic processes.{7535166} They are stained by CAM5.2 and can mimic isolated tumour cells in a sentinel node.
- Plasma cells and plasma cell neoplasms can be keratin positive; add CD138, MUM1 and light chains when an infiltrate of plasmacytoid cells stains.
- Because CAM5.2 also detects keratin 7,{25925290} results labelled as keratin 8/18 are not interchangeable with antibodies specific for keratin 18, and CAM5.2 staining should not be read as evidence that a tumour expresses keratin 18.
- Toker cells of the nipple are CAM5.2 and CK7 positive and should not be taken for Paget disease.{12189500}

## Synonyms
[[x-names]]
`,
  sources: {
    "6206100": article({
      pmid: "6206100",
      title: "Monoclonal antibody to cytokeratin for use in routine histopathology",
      journal: "J Clin Pathol",
      year: 1984,
      doi: "10.1136/jcp.37.9.975",
    }),
    "25925290": article({
      pmid: "25925290",
      title: "Endocrine mucin-producing sweat gland carcinoma: a study of three cases and CK8, CK18 and CD5/6 immunoexpression",
      journal: "J Cutan Pathol",
      year: 2015,
      doi: "10.1111/cup.12512",
    }),
    "24618616": article({
      pmid: "24618616",
      title: "t(6;11) renal cell carcinoma (RCC): expanded immunohistochemical profile emphasizing novel RCC markers and report of 10 new genetically confirmed cases",
      journal: "Am J Surg Pathol",
      year: 2014,
      doi: "10.1097/PAS.0000000000000203",
    }),
    "21969119": article({
      pmid: "21969119",
      title: "The immunohistochemical characterization of sarcomatoid malignant mesothelioma of the pleura",
      journal: "Am J Cancer Res",
      year: 2011,
      doi: null,
    }),
    "16164706": article({
      pmid: "16164706",
      title: "Merkel cell carcinoma: a clinicopathological study of 11 cases",
      journal: "J Eur Acad Dermatol Venereol",
      year: 2005,
      doi: "10.1111/j.1468-3083.2005.01224.x",
    }),
    "1384380": article({
      pmid: "1384380",
      title: "Immunohistochemical stains in extramammary Paget's disease",
      journal: "Am J Dermatopathol",
      year: 1992,
      doi: "10.1097/00000372-199210000-00005",
    }),
    "12189500": article({
      pmid: "12189500",
      title: "Toker cells are probably precursors of Paget cell carcinoma: a morphological and ultrastructural description",
      journal: "Virchows Arch",
      year: 2002,
      doi: "10.1007/s00428-001-0581-x",
    }),
    "10452506": article({
      pmid: "10452506",
      title: "Epithelioid sarcoma: an immunohistochemical analysis of 112 classical and variant cases and a discussion of the differential diagnosis",
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90247-2",
    }),
    "2440791": article({
      pmid: "2440791",
      title:
        "Cytokeratin-specific monoclonal antibodies are reactive with tumours of smooth muscle derivation. An immunocytochemical and biochemical study using antibodies to intermediate filament cytoskeletal proteins",
      journal: "Histopathology",
      year: 1987,
      doi: "10.1111/j.1365-2559.1987.tb02657.x",
    }),
    "7535166": article({
      pmid: "7535166",
      title:
        "Increased numbers of cytokeratin-positive interstitial reticulum cells (CIRC) in reactive, inflammatory and neoplastic lymphadenopathies: hyperplasia or induced expression?",
      journal: "Virchows Arch",
      year: 1995,
      doi: "10.1007/BF00199352",
    }),
  },
};
