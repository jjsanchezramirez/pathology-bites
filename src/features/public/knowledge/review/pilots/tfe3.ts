import type { Pilot } from "./types";
import { article } from "./sources";

/** TFE3 (/m/protein-tfe3): a drafted marker review, not yet reviewed. */
export const TFE3: Pilot = {
  slug: "protein-tfe3",
  gene: "TFE3",
  markdown: `## Overview
TFE3 is a basic helix-loop-helix leucine zipper transcription factor of the MiT family, which also includes MITF, TFEB and TFEC. It is encoded by *TFE3* on Xp11.23. The native protein is expressed at low levels in most cells. In tumours with *TFE3* fusions, the 5' partner gene replaces the N-terminal part of TFE3 while the C-terminal DNA-binding domain is retained, and the chimeric protein accumulates in the nucleus. Antibodies against the C-terminus therefore detect both native and fusion protein, and only strong nuclear staining is read as positive. Fusion proteins switch on MITF target genes, which explains the cathepsin K and melanocytic marker expression of these tumours (see cathepsin K, HMB-45 and Melan-A). The main uses are *TFE3*-rearranged renal cell carcinoma, alveolar soft part sarcoma and a subset of PEComas.

## Normal tissue
Nuclear staining of normal tissues is very rare with a validated protocol.{12766578} Faint cytoplasmic or weak nuclear staining of non-neoplastic cells can appear with sensitive automated protocols and is not counted.

> There is no dependable internal control. Run an external control (alveolar soft part sarcoma or a known *TFE3*-rearranged carcinoma) with every case, and check that the surrounding kidney or stroma is negative: a positive result is strong nuclear staining of tumour cells against a clean background.

## Diagnostic use
### TFE3-rearranged renal cell carcinoma
- In the WHO classification this is a molecularly defined renal carcinoma. The diagnosis requires strong nuclear TFE3 in a clean background, a *TFE3* rearrangement by break-apart FISH, or a *TFE3* fusion by RNA sequencing. Common partners include *PRCC*, *ASPSCR1*, *SFPQ*, *NONO* and *RBM10*.
- With a polyclonal C-terminal antibody and overnight incubation, 20 of 21 renal carcinomas with confirmed fusions (*PRCC*, *ASPSCR1* and *SFPQ*) and all 19 alveolar soft part sarcomas showed moderate or strong nuclear staining. Only 6 of 1,476 other tumours of 64 types stained, for a sensitivity of 97.5% and a specificity of 99.6%.{12766578}
- The tumour is not limited to children. In 28 adults, women outnumbered men 22 to 6, half presented at stage 4, and lymph node metastases were found in 11 of 13 patients whose nodes were resected. Spindle cells, giant cells and a biphasic pattern mimicking *TFEB*-rearranged carcinoma were among the variant appearances.{17667536}
- Typical morphology is papillary or nested growth of clear and eosinophilic cells with psammoma bodies, but the range is wide. Supporting stains are PAX8 (see PAX8), cathepsin K, which depends on the fusion partner (see cathepsin K), and melanocytic markers. CAIX is often negative or focal (see CAIX), and AMACR can be diffusely positive (see AMACR).{23715164}

### Alveolar soft part sarcoma
The tumour carries an unbalanced der(17)t(X;17)(p11;q25) that fuses *ASPSCR1* (formerly *ASPL*) on 17q25 to *TFE3*. The *ASPSCR1::TFE3* transcript was found in all 12 cases tested, whereas the reciprocal transcript was found in only one.{11244503} All 19 tumours in the original immunohistochemical series showed nuclear TFE3.{12766578} Renal carcinomas with the same fusion are also TFE3 positive, so TFE3 does not separate a metastatic renal carcinoma from alveolar soft part sarcoma; PAX8 and keratins favour the carcinoma.

### TFE3-rearranged PEComa
Among 29 PEComas studied by break-apart FISH, 4 of 16 non-renal tumours had *TFE3* rearrangements and none of 13 renal angiomyolipomas did. Patients with rearranged tumours were younger (mean age 24 against 54 years), and their tumours had alveolar architecture, epithelioid cells, little muscle marker expression and strong (3+) TFE3. All expressed cathepsin K.{20871214} These tumours are not associated with tuberous sclerosis.{20871214} *SFPQ::TFE3* is a common fusion in this group and in melanotic *TFE3*-rearranged renal tumours.

### Epithelioid haemangioendothelioma with YAP1::TFE3
Among epithelioid haemangioendotheliomas negative for *WWTR1::CAMTA1*, 10 had *TFE3* rearrangements, with *YAP1* identified as the partner in 8. Patients had a mean age of 30 years. The tumours formed well-developed vascular channels at least focally, had variably solid areas, and showed strong nuclear TFE3 with endothelial markers. No *TFE3* abnormality was found in 18 epithelioid haemangiomas, 9 pseudomyogenic haemangioendotheliomas or 3 epithelioid angiosarcomas.{23737213} TFE3 immunohistochemistry is not specific within this group: nuclear staining was seen in 21 of 24 epithelioid haemangioendotheliomas regardless of fusion type, although only 2 of 35 carried *YAP1::TFE3*.{24986479} Use CAMTA1 immunohistochemistry or molecular testing to assign the subtype (see CD31 and ERG for the vascular phenotype).

### Ossifying fibromyxoid tumour with PHF1::TFE3
Five ossifying fibromyxoid tumours with *PHF1::TFE3* fusions all showed strong nuclear TFE3. None had a peripheral shell of lamellar bone, S100 was focal in only one, and desmin was positive in three. Three tumours were classified as malignant, and all three metastasised.{30920708} A TFE3-positive fibromyxoid tumour with uniform ovoid cells should prompt testing for *PHF1* as well as *TFE3*.

### Granular cell tumour
Granular cell tumour expresses TFE3 without a gene rearrangement. In a comparison with alveolar soft part sarcoma, TFE3 was positive in 10 of 11 granular cell tumours (91%) and in all 13 sarcomas. S100, inhibin, SOX10 and nestin each separated the two tumours with 100% sensitivity and specificity, and PAS with diastase showed coarse granules in granular cell tumour and crystals in alveolar soft part sarcoma.{24746209}

### Confirmation by FISH or sequencing
- In 95 consecutive renal tumour consultations, 31 tumours had a *TFE3* rearrangement by break-apart FISH. Immunohistochemistry was unequivocally positive in 26 of these, equivocal in 4 and negative in 1. Of the 64 FISH-negative tumours, 50 were negative and 14 equivocal by immunohistochemistry. FISH resolved most equivocal stains, and the authors regarded it as the preferred confirmatory test for most laboratories.{23715164}
- Break-apart FISH can miss fusions created by small inversions within Xp. Three *RBM10::TFE3* carcinomas with strong, diffuse nuclear TFE3 in a clean background were negative by standard break-apart FISH and were confirmed with custom probes.{28296677} When immunohistochemistry is convincingly positive and FISH is negative, RNA sequencing is the next step.

## Negative or weak staining
| Diagnosis | TFE3 | Other markers |
|---|---|---|
| **Kidney** | | |
| Clear cell and papillary renal cell carcinoma | Negative or equivocal; 14 of 64 FISH-negative consultation tumours were equivocal{23715164} | CAIX, AMACR, CK7 |
| *TFEB*-altered renal cell carcinoma | Negative | TFEB, cathepsin K, melan-A |
| Angiomyolipoma | No rearrangement in 13 of 13{20871214} | HMB-45, cathepsin K, SMA |
| **Soft tissue** | | |
| PEComa without *TFE3* rearrangement | Moderate (2+) in 4 of 24{20871214} | HMB-45, cathepsin K, desmin |
| Epithelioid haemangioendothelioma with *WWTR1::CAMTA1* | Often positive without rearrangement{24986479} | CAMTA1, ERG, CD31 |
| Granular cell tumour | Positive in 91% without rearrangement{24746209} | S100, SOX10, inhibin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- TFE3 immunohistochemistry is sensitive to fixation and protocol. Variable fixation in archival and consultation material gives equivocal, false-negative or false-positive results.{23715164}{28296677} Two PEComas without rearrangement that scored 2+ with the original overnight protocol scored 3+ on an automated stainer.{20871214} Count only strong, diffuse nuclear staining in a clean background, and confirm equivocal results by FISH.
- Nuclear TFE3 is not proof of a rearrangement. Granular cell tumour, conventional epithelioid haemangioendothelioma and some PEComas are positive without one.{24746209}{24986479}{20871214}
- A negative break-apart FISH does not exclude a *TFE3* fusion when the partner gene lies close to *TFE3* on Xp, as with *RBM10*.{28296677} Use RNA sequencing when morphology and immunohistochemistry point to a MiT family tumour.
- TFE3 does not separate alveolar soft part sarcoma from a metastatic *ASPSCR1::TFE3* renal carcinoma.{12766578}{11244503} Use PAX8, keratins and the clinical setting.
- A biphasic renal tumour with small cells around hyaline nodules that is TFE3 negative should be tested for *TFEB*, not dismissed as unclassified.

## Synonyms
[[x-names]]
`,
  sources: {
    "12766578": article({
      pmid: "12766578",
      title:
        "Aberrant nuclear immunoreactivity for TFE3 in neoplasms with TFE3 gene fusions: a sensitive and specific immunohistochemical assay",
      journal: "Am J Surg Pathol",
      year: 2003,
      doi: "10.1097/00000478-200306000-00005",
    }),
    "17667536": article({
      pmid: "17667536",
      title: "Xp11 translocation renal cell carcinoma in adults: expanded clinical, pathologic, and genetic spectrum",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e318031ffff",
    }),
    "23715164": article({
      pmid: "23715164",
      title: "Utilization of a TFE3 break-apart FISH assay in a renal tumor consultation service",
      journal: "Am J Surg Pathol",
      year: 2013,
      doi: "10.1097/PAS.0b013e31828a69ae",
    }),
    "11244503": article({
      pmid: "11244503",
      title:
        "The der(17)t(X;17)(p11;q25) of human alveolar soft part sarcoma fuses the TFE3 transcription factor gene to ASPL, a novel gene at 17q25",
      journal: "Oncogene",
      year: 2001,
      doi: "10.1038/sj.onc.1204074",
    }),
    "20871214": article({
      pmid: "20871214",
      title: "A distinctive subset of PEComas harbors TFE3 gene fusions",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181f17ac0",
    }),
    "23737213": article({
      pmid: "23737213",
      title: "Novel YAP1-TFE3 fusion defines a distinct subset of epithelioid hemangioendothelioma",
      journal: "Genes Chromosomes Cancer",
      year: 2013,
      doi: "10.1002/gcc.22073",
    }),
    "24986479": article({
      pmid: "24986479",
      title: "Epithelioid Hemangioendothelioma: clinicopathologic, immunhistochemical, and molecular genetic analysis of 39 cases",
      journal: "Diagn Pathol",
      year: 2014,
      doi: "10.1186/1746-1596-9-131",
    }),
    "30920708": article({
      pmid: "30920708",
      title: "Novel recurrent PHF1-TFE3 fusions in ossifying fibromyxoid tumors",
      journal: "Genes Chromosomes Cancer",
      year: 2019,
      doi: "10.1002/gcc.22755",
    }),
    "24746209": article({
      pmid: "24746209",
      title: "Alveolar soft part sarcoma and granular cell tumor: an immunohistochemical comparison study",
      journal: "Hum Pathol",
      year: 2014,
      doi: "10.1016/j.humpath.2013.12.021",
    }),
    "28296677": article({
      pmid: "28296677",
      title:
        "RBM10-TFE3 Renal Cell Carcinoma: A Potential Diagnostic Pitfall Due to Cryptic Intrachromosomal Xp11.2 Inversion Resulting in False-negative TFE3 FISH",
      journal: "Am J Surg Pathol",
      year: 2017,
      doi: "10.1097/PAS.0000000000000835",
    }),
  },
};
