import type { Pilot } from "./types";
import { article } from "./sources";

/** CD117 (/m/cd117): a drafted marker review, not yet reviewed. */
export const CD117: Pilot = {
  slug: "cd117",
  gene: "KIT",
  markdown: `## Overview
CD117 is the KIT protein, a type III receptor tyrosine kinase encoded by *KIT* on 4q12. Its ligand is stem cell factor, and signalling through KIT supports the survival and growth of mast cells, haematopoietic progenitors, melanocytes, germ cells and the interstitial cells of Cajal. Gain-of-function *KIT* mutations drive most gastrointestinal stromal tumours (GISTs) and systemic mastocytosis, and some seminomas and melanomas. The antibody is used in soft tissue, haematopathology, testicular, salivary and renal differentials. Staining shows expression and does not indicate whether *KIT* is mutated.

## Normal tissue
Strong membranous staining of mast cells. Subsets of haematopoietic stem cells, melanocytes and the interstitial cells of Cajal around the myenteric plexus are also positive.{9720500} Undifferentiated spermatogonia at the base of seminiferous tubules, the intercalated ducts of salivary glands and scattered epithelial cells in the breast and skin adnexa can stain. Smooth muscle, Schwann cells and fibroblasts are negative.

> Mast cells are present in almost every tissue and are the usual internal positive control. Interstitial cells of Cajal serve the same purpose in gastrointestinal wall samples.

## Diagnostic use
### Gastrointestinal stromal tumour
- CD117 was expressed in 85% of 85 GISTs of spindle and epithelioid type at all sites, including some that were CD34 negative. Leiomyomas and gastrointestinal and peripheral schwannomas were negative in every case, as were solitary fibrous tumours and Kaposi sarcomas.{9720500}
- Staining is usually diffuse and strong, membranous and cytoplasmic, and in some tumours concentrated in a paranuclear dot.
- DOG1 was positive in 136 of 139 scorable GISTs and in only 4 of 438 other soft tissue tumours. All 7 GISTs with a *PDGFRA* mutation were DOG1 positive, while most of them did not stain for KIT.{15215166} CD117 and DOG1 are used together.
- About 4% of tumours with the features of GIST lack KIT staining. Of 25 such tumours, 18 had a *PDGFRA* mutation (15 in exon 18, 11 at codon 842), 4 had a *KIT* mutation and 3 had neither. They were more often epithelioid and arose in the stomach, omentum or peritoneum.{15223958}
- Some KIT-negative GISTs carry imatinib-sensitive mutations, so a negative stain does not exclude treatment; mutation testing guides therapy.{15223958}

### Mast cell neoplasms
CD117 and tryptase identify mast cells but do not separate neoplastic from reactive ones. CD25 was expressed by mast cells in 72 of 73 patients with systemic mastocytosis and in none of 75 controls with reactive marrow or other myeloid neoplasms; all CD25-positive cases had a *KIT* mutation.{15371947} CD30 was expressed in neoplastic mast cells in 11 of 13 patients with advanced systemic mastocytosis and in 12 of 45 with indolent disease.{21186345} Expression of CD25, CD2 or CD30 by mast cells is a minor criterion for systemic mastocytosis, together with *KIT* D816V. CD117 and tryptase show the dense multifocal aggregates of 15 or more mast cells that form the major criterion.

### Germ cell tumours
Seminoma and germ cell neoplasia in situ show membranous CD117 in most cells. In a comparison with embryonal carcinoma, 27 of 35 seminomas were CD117 positive and CD30 negative, and 11 of 14 embryonal carcinomas were CD30 positive and CD117 negative; no seminoma had the reverse profile.{11799147} Dysgerminoma and germinoma share the seminoma profile. OCT4 and SALL4 are positive in both seminoma and embryonal carcinoma, so CD117 with CD30 and SOX17 or SOX2 is used to separate them.

### Acute myeloid leukaemia and myeloid blasts
Myeloblasts and mast cell precursors express CD117, and most acute myeloid leukaemias are positive by flow cytometry. In a study of marrow sections from myelodysplastic and acute myeloid neoplasms, CD117 immunostaining gave a lower blast count than the other counting methods in 48% of cases, against 38% for CD34. CD34 was the more reliable of the two, and the pair together was the most reliable.{17525626} CD117 also helps identify myeloid sarcoma. B and T lymphoblasts are usually negative.

### Adenoid cystic carcinoma
In 66 adenoid cystic carcinomas, 94% stained with at least one of two KIT antibodies. Sensitivity was 82% to 89% and specificity 87% to 88% against other head and neck tumours. Pleomorphic adenoma, basal cell adenoma, polymorphous adenocarcinoma and basal cell carcinoma stained less, but basal cell adenocarcinoma and basaloid squamous cell carcinoma could not be separated.{14681323} Staining is strongest in the inner luminal cells. *MYB* fusion or MYB staining is more specific.

### Chromophobe renal cell carcinoma and oncocytoma
Membranous KIT was found in 95% to 96% of chromophobe renal cell carcinomas and 88% to 100% of oncocytomas, compared with 3% of clear cell and 5% of papillary renal cell carcinomas.{15791570} CD117 therefore groups chromophobe carcinoma with oncocytoma and does not separate the two. Diffuse CK7 favours chromophobe carcinoma, and scattered CK7-positive cells favour oncocytoma.

### Melanoma and other tumours
Metastatic melanoma was positive in 9 of 25 cases and clear cell sarcoma in 7 of 15.{9720500} *KIT* mutations occur in a subset of acral and mucosal melanomas, but staining intensity does not predict mutation status. Thymic carcinoma (with CD5), some small cell carcinomas and some sarcomas can also express CD117.

## Negative or weak staining
| Diagnosis | CD117 | Other markers |
|---|---|---|
| **Gastrointestinal mesenchymal tumours** | | |
| GIST with *PDGFRA* mutation | Often negative or weak{15215166}{15223958} | DOG1{15215166}; *PDGFRA* testing |
| Leiomyoma | Negative{9720500} | Desmin, SMA, h-caldesmon |
| Schwannoma | Negative{9720500} | S100, SOX10 |
| Solitary fibrous tumour | Negative{9720500} | STAT6, CD34 |
| **Germ cell tumours** | | |
| Embryonal carcinoma | Usually negative{11799147} | CD30, SOX2, OCT4 |
| **Renal tumours** | | |
| Clear cell renal cell carcinoma | Positive in 3%{15791570} | PAX8, CA9, CD10 |
| Papillary renal cell carcinoma | Positive in 5%{15791570} | PAX8, AMACR, CK7 |
| **Salivary gland tumours** | | |
| Pleomorphic adenoma, polymorphous adenocarcinoma | Weaker than adenoid cystic carcinoma{14681323} | PLAG1 (pleomorphic adenoma), S100 (polymorphous adenocarcinoma) |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Mast cells stain strongly in almost every tissue. Count only tumour cells, and do not mistake a heavy mast cell infiltrate for a CD117-positive neoplasm.
- CD117 alone does not show that mast cells are neoplastic. Add CD25, CD30 and *KIT* D816V testing.{15371947}{21186345}
- A KIT-negative tumour with GIST morphology, especially an epithelioid gastric tumour, is still likely to be a GIST. Stain for DOG1 and test for *PDGFRA* and *KIT* mutations.{15215166}{15223958}
- Membranous or membranous and cytoplasmic staining is expected in GIST, seminoma, chromophobe carcinoma and oncocytoma. Weak cytoplasmic staining without a membrane pattern is less specific.
- Expression in salivary tumours is not restricted to adenoid cystic carcinoma: another series found KIT in 16 of 17 polymorphous adenocarcinomas and 16 of 17 monomorphic adenomas.{12738950}
- Positive staining does not predict response to tyrosine kinase inhibitors outside GIST. Treatment decisions rest on mutation testing.

## Synonyms
[[x-names]]
`,
  sources: {
    "9720500": article({
      pmid: "9720500",
      title: "CD117: a sensitive marker for gastrointestinal stromal tumors that is more specific than CD34",
      journal: "Mod Pathol",
      year: 1998,
      doi: null,
    }),
    "15215166": article({
      pmid: "15215166",
      title: "The novel marker, DOG1, is expressed ubiquitously in gastrointestinal stromal tumors irrespective of KIT or PDGFRA mutation status",
      journal: "Am J Pathol",
      year: 2004,
      doi: "10.1016/S0002-9440(10)63279-8",
    }),
    "15223958": article({
      pmid: "15223958",
      title: "KIT-negative gastrointestinal stromal tumors: proof of concept and therapeutic implications",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/00000478-200407000-00007",
    }),
    "15371947": article({
      pmid: "15371947",
      title:
        "CD25 indicates the neoplastic phenotype of mast cells: a novel immunohistochemical marker for the diagnosis of systemic mastocytosis (SM) in routinely processed bone marrow biopsy specimens",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000138181.89743.7b",
    }),
    "21186345": article({
      pmid: "21186345",
      title: "Aberrant expression of CD30 in neoplastic mast cells in high-grade mastocytosis",
      journal: "Mod Pathol",
      year: 2011,
      doi: "10.1038/modpathol.2010.224",
    }),
    "11799147": article({
      pmid: "11799147",
      title: "CD30 and CD117 (c-kit) used in combination are useful for distinguishing embryonal carcinoma from seminoma",
      journal: "J Histochem Cytochem",
      year: 2002,
      doi: "10.1177/002215540205000216",
    }),
    "17525626": article({
      pmid: "17525626",
      title: "Analysis of immunohistochemical markers in bone marrow sections to evaluate for myelodysplastic syndromes and acute myeloid leukemias",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2007,
      doi: "10.1097/PAI.0b013e318030dec7",
    }),
    "14681323": article({
      pmid: "14681323",
      title: "Expression of KIT (CD117) in neoplasms of the head and neck: an ancillary marker for adenoid cystic carcinoma",
      journal: "Mod Pathol",
      year: 2003,
      doi: "10.1097/01.MP.0000096046.42833.C7",
    }),
    "15791570": article({
      pmid: "15791570",
      title: "C-kit expression in renal oncocytomas and chromophobe renal cell carcinomas",
      journal: "Hum Pathol",
      year: 2005,
      doi: "10.1016/j.humpath.2005.01.011",
    }),
    "12738950": article({
      pmid: "12738950",
      title:
        "C-kit expression in the salivary gland neoplasms adenoid cystic carcinoma, polymorphous low-grade adenocarcinoma, and monomorphic adenoma",
      journal: "Oral Surg Oral Med Oral Pathol Oral Radiol Endod",
      year: 2003,
      doi: "10.1067/moe.2003.31",
    }),
  },
};
