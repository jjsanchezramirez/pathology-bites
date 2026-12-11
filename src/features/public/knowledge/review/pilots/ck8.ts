import type { Pilot } from "./types";
import { article } from "./sources";

/** CK8 (/m/ck8): a drafted marker review, not yet reviewed. */
export const CK8: Pilot = {
  slug: "ck8",
  gene: "KRT8",
  markdown: `## Overview
Cytokeratin 8 (CK8) is a type II (basic) keratin of about 52 kDa encoded by *KRT8* in the type II keratin cluster on 12q13. It pairs with the type I keratins 18, 19 and 20 and is the most widespread keratin of simple epithelia. Its distribution and most diagnostic uses overlap with those of keratin 18, which are covered under CK18. This page deals with what is specific to keratin 8: the antibodies that detect it, germ cell and fetal tissues, epithelioid sarcoma, inherited *KRT8* variants in liver disease and reactivity in smooth muscle. Staining is cytoplasmic.

## Normal tissue
Hepatocytes, bile ducts, renal tubules, pancreas, gastrointestinal and endometrial glands, breast and prostate luminal cells, respiratory epithelium, urothelium and mesothelium are positive. Keratins 8 and 18 are the first keratins expressed in the embryo and persist in fetal simple epithelia. Mature stratified squamous epithelium is negative or stains only in scattered basal cells.

> Hepatocytes and bile ducts are internal positive controls; surface squamous epithelium is an internal negative control.

## Diagnostic use
### Antibodies and what they detect
- Clone 35βH11 was raised against intermediate filaments of a hepatocellular carcinoma cell line. It reacted with a single 54 kDa protein of those cells and, in tissue, only with epithelium, staining almost all nonsquamous epithelium.{6183272} In fixed normal tissues it stained all nonsquamous epithelium and did not recognise squamous epithelium, whereas 34βE12 stained squamous and ductal epithelium but not hepatocytes (see 34βE12).{6320650} The 54 kDa protein corresponds to keratin 8.
- CAM5.2 is often labelled as a keratin 8/18 antibody, but its reactivity is mainly with keratins 8 and 7 rather than keratin 18.{25925290} A CAM5.2 result is therefore closer to a keratin 8 result (see CAM5.2).
- In breast carcinoma, a keratin 8 antibody shows a perinuclear ring pattern in lobular carcinoma and a peripheral pattern in ductal carcinoma.{10941333} The pattern and its use with E-cadherin are described under CK18.

### Germ cell tumours
Embryonal carcinoma has a simple epithelial keratin profile. In 17 embryonal carcinomas, CAM5.2 stained 88%, AE1/AE3 94%, CK7 100% and CD30 100%. Among 64 seminomas, CAM5.2 stained 30%, AE1/AE3 36% and CD30 6%.{10761461} Strong, diffuse keratin with CD30 supports embryonal carcinoma, but keratin alone does not exclude seminoma; OCT3/4, SOX2, SOX17 and CD117 complete the panel (see OCT3/4 and CD117). Yolk sac tumour and the trophoblastic cells of choriocarcinoma are also keratin 8 positive.

### Epithelioid sarcoma
Keratin 8 is the most frequently detected keratin in epithelioid sarcoma. Of 88 classical tumours, 94% expressed keratin 8, 72% keratin 19, 48% high molecular weight keratin (34βE12) and 22% keratin 7, the last two usually in a minority of cells. CD34 was positive in 52%.{10452506} Loss of INI1 supports the diagnosis (see INI1).

### Keratin 8 in liver disease
- In 55 patients with cryptogenic liver disease, 3 carried the *KRT8* Gly61Cys variant and 2 the Tyr53His variant. Neither was found in 98 patients with liver disease of known cause or in 86 randomly selected patients.{11372009}
- In a larger study of 314 explanted livers and 349 blood donors, 11 patients with biliary atresia, viral hepatitis, alcohol-related disease, primary biliary cirrhosis or fulminant hepatitis carried keratin 8 or 18 variants, while Tyr53His and Gly61Cys were each found in only one donor.{12724528} These variants are research findings and are not part of routine liver biopsy work-up.
- Mallory-Denk bodies form when keratin 8 is produced in excess of keratin 18 and is crosslinked by transglutaminase; p62 is required for their formation.{18805482} Their staining in biopsies is described under CK18.

## Negative or weak staining
| Diagnosis | CK8 | Other markers |
|---|---|---|
| Keratinising squamous cell carcinoma | Negative or weak | CK5/6, p40 |
| Seminoma | Negative in 70% of 64 with CAM5.2{10761461} | OCT3/4, CD117, SALL4 |
| Adamantinoma of long bones | Negative (see CK18) | Keratins 14 and 19 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Smooth muscle can express simple epithelial keratins. Keratin was found in all myometrial specimens tested, and immunoblots showed keratin 19 and possibly keratin 8; 8 of 19 leiomyosarcomas were positive.{2456700} Keratin 8 staining in a spindle cell tumour needs desmin and h-caldesmon before sarcomatoid carcinoma is diagnosed.
- Seminoma is keratin positive in a minority of cases, so keratin 8 does not separate it from embryonal carcinoma without CD30 and morphology.{10761461}
- Reagents named CK8/18 differ. Report the clone, since CAM5.2 and antibodies specific for keratin 8 or keratin 18 are not interchangeable.{25925290}
- Fibroblastic reticular cells of lymph nodes, plasma cell neoplasms and rare melanomas can express keratins 8 and 18 (see CK18).

## Synonyms
[[x-names]]
`,
  sources: {
    "6183272": article({
      pmid: "6183272",
      title: "Monoclonal antibodies to intermediate filament proteins of human cells: unique and cross-reacting antibodies",
      journal: "J Cell Biol",
      year: 1982,
      doi: "10.1083/jcb.95.2.414",
    }),
    "6320650": article({
      pmid: "6320650",
      title: "Monoclonal antibodies to human intermediate filament proteins. II. Distribution of filament proteins in normal human tissues",
      journal: "Am J Pathol",
      year: 1984,
      doi: null,
    }),
    "25925290": article({
      pmid: "25925290",
      title: "Endocrine mucin-producing sweat gland carcinoma: a study of three cases and CK8, CK18 and CD5/6 immunoexpression",
      journal: "J Cutan Pathol",
      year: 2015,
      doi: "10.1111/cup.12512",
    }),
    "10941333": article({
      pmid: "10941333",
      title: "Cytokeratin 8 immunostaining pattern and E-cadherin expression distinguish lobular from ductal breast carcinoma",
      journal: "Am J Clin Pathol",
      year: 2000,
      doi: "10.1309/CPUX-KWEH-7B26-YE19",
    }),
    "10761461": article({
      pmid: "10761461",
      title: "Cytokeratin expression in seminoma of the human testis",
      journal: "Am J Clin Pathol",
      year: 2000,
      doi: "10.1309/5fu2-8yq9-q12r-y0ku",
    }),
    "10452506": article({
      pmid: "10452506",
      title: "Epithelioid sarcoma: an immunohistochemical analysis of 112 classical and variant cases and a discussion of the differential diagnosis",
      journal: "Hum Pathol",
      year: 1999,
      doi: "10.1016/s0046-8177(99)90247-2",
    }),
    "11372009": article({
      pmid: "11372009",
      title: "Keratin 8 mutations in patients with cryptogenic liver disease",
      journal: "N Engl J Med",
      year: 2001,
      doi: "10.1056/NEJM200105243442103",
    }),
    "12724528": article({
      pmid: "12724528",
      title: "Keratin 8 and 18 mutations are risk factors for developing liver disease of multiple etiologies",
      journal: "Proc Natl Acad Sci U S A",
      year: 2003,
      doi: "10.1073/pnas.0936165100",
    }),
    "18805482": article({
      pmid: "18805482",
      title: "Mallory-Denk-bodies: lessons from keratin-containing hepatic inclusion bodies",
      journal: "Biochim Biophys Acta",
      year: 2008,
      doi: "10.1016/j.bbadis.2008.08.008",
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
