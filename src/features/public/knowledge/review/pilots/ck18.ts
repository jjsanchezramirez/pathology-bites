import type { Pilot } from "./types";
import { article } from "./sources";

/** CK18 (/m/ck18): a drafted marker review, not yet reviewed. */
export const CK18: Pilot = {
  slug: "ck18",
  gene: "KRT18",
  markdown: `## Overview
Cytokeratin 18 (CK18) is a type I (acidic) keratin of about 45 kDa encoded by *KRT18* on 12q13, next to *KRT8*. Its main type II partner is keratin 8, and the pair forms the basic keratin filaments of simple (single-layered) epithelia; keratin 7 can take the place of keratin 8 in some ductal epithelia. In the liver, keratins 8 and 18 are the only keratins of hepatocytes, while bile duct cells also express keratin 19.{17969036} CK18 is used to show simple epithelial differentiation in tumours that broad-spectrum cocktails stain poorly, to highlight Mallory-Denk bodies and ballooned hepatocytes, and, as cleaved fragments in blood, as a marker of epithelial cell death. Reagents sold as CK8/18 are often CAM5.2, which reacts mainly with keratin 8 and keratin 7 (see CAM5.2 and CK8); antibodies specific for keratin 18, such as DC10, are separate reagents. Staining is cytoplasmic.

## Normal tissue
Hepatocytes, bile ducts, renal tubules, pancreatic acini and ducts, gastrointestinal glandular epithelium, luminal cells of breast and prostate, endometrium, endocervix, respiratory and alveolar epithelium, thyroid follicles, urothelium, secretory cells of salivary and sweat glands, and mesothelium are positive. Stratified squamous surface epithelium of the skin, oesophagus, ectocervix and vagina lacks CK18, as do basal and myoepithelial cells of most glands. Merkel cells of the epidermis are positive. Lymphocytes, endothelium and most stromal cells are negative; smooth muscle can stain focally.

> Hepatocytes, bile ducts and renal tubules are reliable internal positive controls. Overlying squamous epithelium is an internal negative control.

## Diagnostic use
### Hepatocellular carcinoma and liver
- Hepatocellular carcinoma keeps the keratin 8 and 18 profile of hepatocytes and is usually CK7 and CK19 negative (see CK19). In surgically resected extrahepatic metastases of hepatocellular carcinoma, keratin 8 was positive in all 6 cases tested and keratin 18 in all 7, and HepPar1 in all 12 examined.{23638212} CK18 confirms an epithelial tumour but does not separate hepatocellular carcinoma from metastatic adenocarcinoma; HepPar1, arginase-1 and glypican-3 are used for that.
- Mallory-Denk bodies are hepatocyte inclusions made mainly of keratins 8 and 18, ubiquitin and p62. Their formation depends on an excess of keratin 8 over keratin 18, transamidation of keratin 8 and overloaded protein degradation.{17531973} Keratin 8/18 and ubiquitin or p62 stains show them as dense cytoplasmic aggregates.
- Ballooned hepatocytes lose their normal cytoplasmic keratin network. Keratin 8/18 staining was greatly reduced or absent in ballooned cells in alcoholic and non-alcoholic steatohepatitis, chronic cholestasis and ischaemia reperfusion injury, but not in the enlarged hepatocytes of acute, autoimmune, chronic hepatitis B or giant cell hepatitis. The authors proposed loss of keratin 8/18 staining as an objective marker of this type of ballooning.{18329127}
- Germline variants of *KRT8* and *KRT18* are associated with about a threefold higher risk of end-stage liver disease of several causes (see CK8).{17969036}

### Lobular carcinoma of the breast
Keratin 8/18 shows the cytoplasmic architecture of breast carcinoma cells. With a keratin 8 antibody, ductal carcinomas stained mostly at the cell periphery, with adjacent cells moulded to each other, whereas lobular carcinomas showed a ring-like perinuclear pattern that gave a "bag of marbles" appearance. The pattern held in solid and pleomorphic lobular carcinomas and in ductal carcinomas with single-file or targetoid growth. All 33 ductal carcinomas expressed E-cadherin and all 15 lobular carcinomas were negative.{10941333} The keratin pattern is read with E-cadherin and p120 (see E-cadherin), and keratin stains also find isolated lobular carcinoma cells in sentinel nodes (see pankeratin).

### Keratin-poor and low-grade carcinomas
CK8/18 reagents stain carcinomas whose filaments are mostly keratins 8 and 18, such as hepatocellular, renal cell and some neuroendocrine carcinomas, when AE1/AE3 is weak or negative (see AE1/AE3 and CAM5.2). Adrenocortical carcinoma remains weak or negative with most keratin antibodies.

### Neuroendocrine carcinomas
Merkel cell carcinoma, small cell carcinoma and some neuroendocrine tumours collect keratin 8/18 filaments in a single paranuclear globule. In 25 Merkel cell carcinomas, all stained with CAM5.2, 20 in a paranuclear globular or mixed pattern, while AE1/AE3 stained 17. CAM5.2 stained 60% of pulmonary and 86% of oesophageal small cell carcinomas.{1698390} Merkel cell carcinoma shows the same dots with CK20, while small cell carcinoma of the lung is CK20 negative and usually TTF-1 positive (see CK20 and TTF-1).

### Mesenchymal tumours
Epithelioid sarcoma, synovial sarcoma and chordoma express simple epithelial keratins (see CK8 for epithelioid sarcoma). Adamantinoma of long bones differs: its epithelial cells expressed keratins 14 and 19 in all 34 specimens, keratin 5 in 74%, and lacked keratins 8 and 18.{7694513}

### Serum fragments
During apoptosis, caspases cleave CK18. The M30 antibody recognises a neo-epitope at residues 387 to 396 exposed by this cleavage; it stains apoptotic epithelial cells but not viable or necrotic cells, and works in formalin-fixed tissue.{10398123} Serum assays measure caspase-cleaved fragments (M30) and total CK18 (M65). In 44 patients with fatty liver disease, plasma caspase-cleaved CK18 was higher in steatohepatitis (median 765.7 U/L) than in simple steatosis (202.4 U/L), and a cut-off of 395 U/L gave a sensitivity of 85.7% and a specificity of 99.9% for steatohepatitis.{16799979} These are blood tests and do not replace biopsy assessment.

## Negative or weak staining
| Diagnosis | CK18 | Other markers |
|---|---|---|
| **Epithelial tumours** | | |
| Keratinising squamous cell carcinoma | Negative or weak, sometimes focal | CK5/6, p40, AE1/AE3 |
| Adrenocortical carcinoma | Often negative or weak | SF-1, inhibin, melan-A |
| Ballooned hepatocytes in steatohepatitis | Reduced or lost{18329127} | Ubiquitin, p62 |
| **Mesenchymal and other tumours** | | |
| Adamantinoma of long bones | Negative{7694513} | Keratins 14 and 19{7694513} |
| Melanoma, lymphoma | Usually negative | SOX10, S100; CD45 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Smooth muscle can express keratins of simple epithelial type. Anomalous keratin was found in all myometrial specimens studied, in fetal intestinal muscularis and heart, and in 8 of 19 leiomyosarcomas.{2456700} Leiomyosarcoma and myofibroblastic lesions can therefore be CK8/18 positive; use desmin, h-caldesmon and SMA before diagnosing sarcomatoid carcinoma.
- Fibroblastic reticular cells in lymph nodes contain keratins 8 and 18 and can mimic isolated tumour cells (see pankeratin and CAM5.2).
- Plasma cell neoplasms, particularly anaplastic myeloma, occasionally express keratin and can be taken for carcinoma; CD138 does not help, since carcinomas express it too. Add MUM1, CD38 and light chains (see AE1/AE3).
- Melanoma rarely expresses keratin 8/18, more often in metastases and in tumours that have lost melanocytic markers (see pankeratin). Keratin positivity does not exclude melanoma when SOX10 or S100 is positive.
- Results labelled CK8/18 depend on the reagent. CAM5.2 detects mainly keratins 8 and 7, so a CAM5.2 result is not evidence of keratin 18 expression (see CAM5.2).
- Mesothelial cells, entrapped bile ductules and benign glands are positive and should not be counted as tumour.

## Synonyms
[[x-names]]
`,
  sources: {
    "17969036": article({
      pmid: "17969036",
      title: "Keratins let liver live: Mutations predispose to liver disease and crosslinking generates Mallory-Denk bodies",
      journal: "Hepatology",
      year: 2007,
      doi: "10.1002/hep.21976",
    }),
    "23638212": article({
      pmid: "23638212",
      title: "Unusual extrahepatic metastatic sites from hepatocellular carcinoma",
      journal: "Int J Clin Exp Pathol",
      year: 2013,
      doi: null,
    }),
    "17531973": article({
      pmid: "17531973",
      title: "From Mallory to Mallory-Denk bodies: what, how and why?",
      journal: "Exp Cell Res",
      year: 2007,
      doi: "10.1016/j.yexcr.2007.04.024",
    }),
    "18329127": article({
      pmid: "18329127",
      title: "Ballooned hepatocytes in steatohepatitis: the value of keratin immunohistochemistry for diagnosis",
      journal: "J Hepatol",
      year: 2008,
      doi: "10.1016/j.jhep.2008.01.026",
    }),
    "10941333": article({
      pmid: "10941333",
      title: "Cytokeratin 8 immunostaining pattern and E-cadherin expression distinguish lobular from ductal breast carcinoma",
      journal: "Am J Clin Pathol",
      year: 2000,
      doi: "10.1309/CPUX-KWEH-7B26-YE19",
    }),
    "1698390": article({
      pmid: "1698390",
      title:
        "Immunohistochemical examination of 25 cases of Merkel cell carcinoma: a comparison with small cell carcinoma of the lung and oesophagus, and a review of the literature",
      journal: "APMIS",
      year: 1990,
      doi: "10.1111/j.1699-0463.1990.tb04995.x",
    }),
    "7694513": article({
      pmid: "7694513",
      title: "Adamantinoma of the long bones: keratin subclass immunoreactivity pattern with reference to its histogenesis",
      journal: "Am J Surg Pathol",
      year: 1993,
      doi: "10.1097/00000478-199312000-00003",
    }),
    "10398123": article({
      pmid: "10398123",
      title: "Immunocytochemical detection and mapping of a cytokeratin 18 neo-epitope exposed during early apoptosis",
      journal: "J Pathol",
      year: 1999,
      doi: "10.1002/(SICI)1096-9896(199904)187:5<567::AID-PATH288>3.0.CO;2-J",
    }),
    "16799979": article({
      pmid: "16799979",
      title: "In vivo assessment of liver cell apoptosis as a novel biomarker of disease severity in nonalcoholic fatty liver disease",
      journal: "Hepatology",
      year: 2006,
      doi: "10.1002/hep.21223",
    }),
    "2456700": article({
      pmid: "2456700",
      title: 'Smooth muscle cells can express cytokeratins of "simple" epithelium. Immunocytochemical and biochemical studies in vitro and in vivo',
      journal: "Am J Pathol",
      year: 1988,
      doi: null,
    }),
  },
};
