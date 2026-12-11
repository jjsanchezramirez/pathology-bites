import type { Pilot } from "./types";
import { article } from "./sources";

/** PIT1 (/m/pit1): a drafted marker review, not yet reviewed. */
export const PIT1: Pilot = {
  slug: "pit1",
  gene: "POU1F1",
  markdown: `## Overview
PIT1 (pituitary-specific positive transcription factor 1) is a POU-domain homeobox transcription factor encoded by *POU1F1* on 3p11. It activates the growth hormone (GH), prolactin and TSH beta genes and is required for the development and maintenance of somatotrophs, lactotrophs and thyrotrophs. Only nuclear staining is counted. In the WHO classification of endocrine and neuroendocrine tumours (2022), PIT1 defines one of three lineages of pituitary neuroendocrine tumour (PitNET), with TPIT for corticotroph tumours and SF1 for gonadotroph tumours; GATA3 and ER alpha are supporting markers.{35291028} Hormone stains and the keratin pattern then assign a PIT1-positive tumour to its type and subtype. See SF-1 for the gonadotroph lineage and prolactin for lactotroph tumours.

## Normal tissue
Nuclear staining of somatotrophs, lactotrophs, mammosomatotrophs and thyrotrophs of the anterior pituitary. Corticotrophs and gonadotrophs are negative. In the non-tumorous human adenohypophysis, PIT1 protein was found only in cells containing GH, prolactin or TSH beta.{8077321} Because somatotrophs and lactotrophs make up most of the gland, a large share of normal nuclei are positive. The posterior pituitary is negative.

> Entrapped non-tumorous adenohypophysis, with its mixture of PIT1-positive and PIT1-negative cells, is the internal control. A tumour reported as PIT1 negative should have positive nuclei in adjacent normal gland or in an external control.

## Diagnostic use
### Lineage assignment
- PIT1 mRNA and nuclear protein were present in somatotroph, mammosomatotroph and lactotroph adenomas and absent from corticotroph, gonadotroph, null cell and oncocytic adenomas.{8077321}
- In 1,055 resected adenohypophysial tumours classified with transcription factors, 29.9% were PIT1 lineage. Of these, 53% were GH predominant (somatotroph, mammosomatotroph or mixed), 28% prolactin predominant (lactotroph or acidophil stem cell), 2% thyrotroph, 14% plurihormonal and 3% not otherwise specified.{29434339}
- A screening panel of SF-1, PIT1 and ACTH, followed by GH, prolactin, TSH and CAM5.2 only when the screening result and clinical history were not clearly gonadotroph, corticotroph or null cell, classified 136 adenomas with excellent agreement against a reference diagnosis and used about one third fewer stains than a full hormone panel.{27227698}
- Adding transcription factors to hormone stains changed the subtype diagnosis in 20 of 171 (12%) pituitary tumours.{33852418}

### Somatotroph tumours and the keratin pattern
- Densely granulated somatotroph tumours are acidophilic, stain strongly for GH and show perinuclear keratin with CAM5.2. Sparsely granulated tumours are chromophobic, stain weakly for GH and contain fibrous bodies, paranuclear globules of keratin filaments seen as dots with CAM5.2 (see CAM5.2).{18629656}
- In 104 GH-producing adenomas, sparsely granulated tumours (31) occurred in younger patients (mean 44 against 50 years) and were more often macroadenomas (86% against 58%) and invasive (65% against 38%) than densely granulated tumours (47). Tumours with a mixed keratin pattern (26) behaved like the densely granulated group.{18629656}
- The subtype predicts drug response. Among 40 patients treated with octreotide, 80% of complete responders had densely granulated tumours against 43.8% of non-responders, and dense granulation was the strongest independent predictor of response.{16118335}

### Lactotroph, mammosomatotroph and mixed tumours
Lactotroph tumours are PIT1 and ER positive with extensive prolactin and no other hormone (see prolactin). Mammosomatotroph tumours are monomorphous acidophilic tumours with GH and prolactin in the same cells, usually with ER and alpha subunit. Mixed somatotroph and lactotroph tumours contain two separate cell populations, and ER marks only the lactotroph component. The 2022 classification treats mammosomatotroph and acidophil stem cell tumours as distinct PIT1-lineage types.{35291028}

### Thyrotroph tumours
Thyrotroph tumours show diffuse PIT1 with extensive TSH beta and usually GATA3 and alpha subunit. They are often fibrous, invasive macrotumours and may present with central hyperthyroidism. A tumour with TSH beta but marked nuclear atypia and patchy staining for several PIT1 hormones belongs with the immature PIT1-lineage tumours.

### Immature and mature plurihormonal PIT1-lineage tumours
- All 31 tumours formerly called silent subtype 3 adenoma were diffusely PIT1 positive. Three expressed PIT1 alone; the others showed variable GH, prolactin, TSH, alpha subunit and ER. Most had perinuclear CAM5.2 keratin, and 5 (16%) had scattered fibrous bodies. Hormone excess was present in 29% (hyperthyroidism 17%, acromegaly 8%), and disease progressed in 53% of patients with residual tumour.{26743473}
- The 2022 classification renames these immature PIT1-lineage tumours and separates them from mature plurihormonal PIT1-lineage tumours, which are acidophilic and well differentiated, with extensive GH and variable TSH, prolactin and alpha subunit.{35291028}
- Acidophil stem cell tumours show diffuse PIT1, predominant prolactin with focal or absent GH, oncocytic cells with cytoplasmic vacuoles from giant mitochondria and scattered fibrous bodies.

### Null cell tumours
A null cell tumour lacks every lineage transcription factor and every hormone and is a diagnosis of exclusion.{35291028} Of 119 hormone-negative clinically non-functioning adenomas, 113 (95%) expressed a lineage factor: SF-1 in 79, TPIT in 32 and PIT1 in only 2.{26481628} Null cell tumours made up 4.5% of 1,055 resected tumours once transcription factors were applied.{29434339}

## Negative or weak staining
| Diagnosis | PIT1 | Other markers |
|---|---|---|
| **Pituitary** | | |
| Corticotroph PitNET | Negative{8077321} | TPIT, ACTH, keratin |
| Gonadotroph PitNET | Negative{8077321} | SF-1, GATA3, FSH beta, LH beta |
| Hormone-negative non-functioning PitNET | Positive in only 2 of 119{26481628} | SF-1 (79 of 119), TPIT (32 of 119){26481628} |
| Null cell PitNET | Negative by definition{35291028} | No lineage factor or hormone |
| **Other sellar tumours** | | |
| Pituicytoma and its oncocytic and granular cell forms | Negative | TTF-1, S100 |
| Craniopharyngioma | Negative | Beta-catenin (nuclear, adamantinomatous), BRAF V600E (papillary) |
| Metastatic carcinoma | Negative | Keratin pattern, site-specific markers |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Staining intensity varies with fixation, antigen retrieval and clone, and immature tumours can stain less strongly than mature ones. Do not call a tumour null cell on a weak or absent PIT1 result without a positive internal or external control and a full hormone panel.
- Entrapped normal adenohypophysis gives scattered PIT1-positive nuclei in a corticotroph or gonadotroph tumour. Count only diffuse staining of tumour cells; a reticulin stain helps separate normal acini from tumour.
- PIT1 assigns the lineage but not the type. GH, prolactin, TSH beta, alpha subunit, ER and the CAM5.2 pattern are needed to separate somatotroph, lactotroph, mammosomatotroph, mixed, thyrotroph and plurihormonal tumours, and the somatotroph subtype predicts response to somatostatin analogues.{16118335}
- A tumour can be PIT1 positive and hormone negative; 3 of 31 immature PIT1-lineage tumours expressed PIT1 alone.{26743473} These are not null cell tumours.
- Rare plurihormonal tumours show more than one lineage, and synchronous PitNETs of different lineages occur in one gland.{35291028} Stain each distinct nodule separately.
- A dot-like keratin pattern in a minority of cells is not enough for a sparsely granulated somatotroph tumour; tumours with mixed patterns behaved like densely granulated tumours.{18629656}
- PIT1 positivity does not mean hormone excess. Most immature PIT1-lineage tumours are clinically non-functioning.{26743473}
- Proliferation is assessed separately with mitotic count and Ki-67 (see Ki-67).

## Synonyms
[[x-names]]
`,
  sources: {
    "35291028": article({
      pmid: "35291028",
      title: "Overview of the 2022 WHO Classification of Pituitary Tumors",
      journal: "Endocr Pathol",
      year: 2022,
      doi: "10.1007/s12022-022-09703-7",
    }),
    "8077321": article({
      pmid: "8077321",
      title: "Cell type-specific expression of the pituitary transcription activator pit-1 in the human pituitary and pituitary adenomas",
      journal: "J Clin Endocrinol Metab",
      year: 1993,
      doi: "10.1210/jcem.77.5.8077321",
    }),
    "29434339": article({
      pmid: "29434339",
      title: "Epidemiology and biomarker profile of pituitary adenohypophysial tumors",
      journal: "Mod Pathol",
      year: 2018,
      doi: "10.1038/s41379-018-0016-8",
    }),
    "27227698": article({
      pmid: "27227698",
      title:
        "Steroidogenic Factor 1, Pit-1, and Adrenocorticotropic Hormone: A Rational Starting Place for the Immunohistochemical Characterization of Pituitary Adenoma",
      journal: "Arch Pathol Lab Med",
      year: 2017,
      doi: "10.5858/arpa.2016-0082-OA",
    }),
    "33852418": article({
      pmid: "33852418",
      title: "Transcription factor immunohistochemistry in the diagnosis of pituitary tumours",
      journal: "Eur J Endocrinol",
      year: 2021,
      doi: "10.1530/EJE-20-1273",
    }),
    "18629656": article({
      pmid: "18629656",
      title:
        "Clinicopathological features of growth hormone-producing pituitary adenomas: difference among various types defined by cytokeratin distribution pattern including a transitional form",
      journal: "Endocr Pathol",
      year: 2008,
      doi: "10.1007/s12022-008-9029-z",
    }),
    "16118335": article({
      pmid: "16118335",
      title: "The implication of somatotroph adenoma phenotype to somatostatin analog responsiveness in acromegaly",
      journal: "J Clin Endocrinol Metab",
      year: 2005,
      doi: "10.1210/jc.2005-0998",
    }),
    "26743473": article({
      pmid: "26743473",
      title: "Silent subtype 3 pituitary adenomas are not always silent and represent poorly differentiated monomorphous plurihormonal Pit-1 lineage adenomas",
      journal: "Mod Pathol",
      year: 2016,
      doi: "10.1038/modpathol.2015.151",
    }),
    "26481628": article({
      pmid: "26481628",
      title: "The Complementary Role of Transcription Factors in the Accurate Diagnosis of Clinically Nonfunctioning Pituitary Adenomas",
      journal: "Endocr Pathol",
      year: 2015,
      doi: "10.1007/s12022-015-9398-z",
    }),
  },
};
