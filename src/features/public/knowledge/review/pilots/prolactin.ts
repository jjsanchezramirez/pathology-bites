import type { Pilot } from "./types";
import { article } from "./sources";

/** Prolactin (/m/prolactin): a drafted marker review, not yet reviewed. */
export const PROLACTIN: Pilot = {
  slug: "prolactin",
  gene: "PRL",
  markdown: `## Overview
Prolactin is a polypeptide hormone of about 23 kDa encoded by *PRL* on 6p22. It is made mainly by the lactotrophs of the anterior pituitary, whose secretion is held down by tonic dopamine release from the hypothalamus. The immunostain is cytoplasmic. Its main use is the classification of PIT1-lineage pituitary neuroendocrine tumours (PitNETs) under the WHO classification of endocrine and neuroendocrine tumours (2022), in which a lactotroph tumour is PIT1 positive with extensive prolactin and no other hormone.{35291028} The pathology term prolactinoma is no longer recommended. Prolactin is read with PIT1, ER alpha, GH and the CAM5.2 keratin pattern (see PIT1 and CAM5.2).

## Normal tissue
Cytoplasmic staining of lactotrophs scattered through the adenohypophysis, more numerous in its posterolateral parts. Sparsely granulated lactotrophs show a paranuclear globule of staining over the Golgi region. Lactotrophs increase in number during pregnancy and lactation. Corticotrophs, gonadotrophs and the posterior pituitary are negative. Decidualised endometrial stroma synthesises prolactin of pituitary type, and breast epithelium carries prolactin receptors, but prolactin immunostaining has no established diagnostic role in breast or uterine pathology.

> Normal lactotrophs in adjacent adenohypophysis are the internal positive control. Their presence does not show that the tumour itself makes prolactin.

## Diagnostic use
### Lactotroph PitNET
- The sparsely granulated subtype is chromophobic or slightly acidophilic and shows a paranuclear Golgi pattern of prolactin. Tumour cells are PIT1 and ER positive and lack alpha subunit. The densely granulated subtype is acidophilic with diffuse cytoplasmic prolactin and is rare.
- In 3,489 adenomas from the German pituitary tumour registry, sparsely granulated lactotroph adenomas made up 8.9% and densely granulated ones 0.3%.{17287410}
- Surgical series undercount lactotroph tumours because most are treated medically. Among 334 incidental adenomas found in 3,048 autopsy pituitaries, the sparsely granulated lactotroph type was the most frequent (132, 39.5%).{16645024} In 1,055 resected tumours, prolactin-predominant tumours formed 28% of the PIT1 lineage.{29434339}
- ER alpha expression relates to sex and behaviour. In 89 operated lactotroph tumours, the median ER score was 1 in men and 8 in women, surgical cure was 23% in men against 71% in women, 7 of 8 dopamine agonist resistant tumours were in men, and every resistant tumour had low ER.{25792376}

### Tumours with prolactin and growth hormone
- Mammosomatotroph tumours are monomorphous acidophilic tumours with GH and prolactin in the same cells, usually with ER and alpha subunit and perinuclear keratin. Patients usually present with acromegaly.
- Mixed somatotroph and lactotroph tumours contain two separate populations: GH cells, densely or sparsely granulated, and prolactin cells. ER stains the lactotroph cells and not the somatotroph cells.
- Acidophil stem cell tumours show diffuse PIT1, predominant prolactin with focal or absent GH, oncocytic cells with vacuoles and scattered fibrous bodies. Serum prolactin is lower than expected for the tumour size, and response to dopamine agonists is poor.
- The 2022 classification treats mammosomatotroph and acidophil stem cell tumours as distinct PIT1-lineage types.{35291028} In the German registry, mixed GH and prolactin adenomas were 5.2%, mammosomatotroph adenomas 1.1% and acidophil stem cell adenomas 0.2% of adenomas.{17287410}
- Immature PIT1-lineage tumours and mature plurihormonal PIT1-lineage tumours can show focal prolactin among other hormones (see PIT1).

### Dopamine agonist treated tumours
- Twenty-one tumours treated with bromocriptine for more than 3 months had significantly more perivascular fibrous tissue than 21 untreated tumours, which the authors attributed to rapid shrinkage of tumour cells.{6725514}
- In 19 treated against 10 untreated tumours, mitotic and MIB-1 indices and microvessel density were lower after treatment, while apoptosis did not rise significantly.{12114758}
- Treated tumours contain small cells with scant cytoplasm and dense nuclei in a fibrous stroma, and prolactin staining may be weak and confined to scattered cells. PIT1 and ER confirm the lineage when the hormone stain is faint.

### Serum context: stalk effect and lactotroph tumour
- Any sellar mass that compresses the pituitary stalk can raise serum prolactin by interrupting dopamine delivery. Among 226 histologically confirmed non-functioning macroadenomas, 38.5% had hyperprolactinaemia, but 98.7% had prolactin below 2,000 mU/L; two of the three exceptions were taking oestrogen.{16984247} A higher level with a macroadenoma favours a lactotroph tumour.{16984247}
- The tumour in stalk effect hyperprolactinaemia does not stain for prolactin. Scattered positive cells at its edge are normal or hyperplastic lactotrophs.
- Drugs, pregnancy, hypothyroidism, renal failure and macroprolactin also raise serum prolactin. A guideline from the Endocrine Society covers the assessment of hyperprolactinaemia, including drug-induced cases.{21296991}

## Negative or weak staining
| Diagnosis | Prolactin | Other markers |
|---|---|---|
| **Pituitary** | | |
| Somatotroph PitNET | Negative or scattered cells | GH, PIT1, CAM5.2 pattern |
| Thyrotroph PitNET | Negative | TSH beta, PIT1, GATA3 |
| Gonadotroph, corticotroph and null cell PitNET | Negative in tumour cells | SF-1, TPIT; no lineage factor in null cell |
| Non-functioning macroadenoma with stalk effect | Negative in tumour; serum prolactin raised in 38.5%{16984247} | Lineage transcription factor |
| Dopamine agonist treated lactotroph PitNET | Weak or patchy | PIT1, ER |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped normal adenohypophysis contains many lactotrophs, and stalk compression can make them hyperplastic. Count only staining in tumour cells; a reticulin stain separates preserved normal acini from tumour.
- Prolactin released by normal cells or by necrotic and haemorrhagic tumour, as in apoplexy, can be adsorbed onto nearby cells and give faint diffuse cytoplasmic or background staining. Accept only granular or Golgi-pattern staining in viable cells.
- After dopamine agonist treatment, prolactin staining and proliferation both fall,{12114758} so a low Ki-67 index in a treated tumour does not reflect its untreated growth rate (see Ki-67). Fibrosis from treatment can make the tumour firm and hard to resect.{6725514}
- The paranuclear Golgi pattern of prolactin can be mistaken for the fibrous bodies of a sparsely granulated somatotroph tumour. GH staining and the CAM5.2 pattern separate them.
- ER can be weak or absent with poor fixation or some antibodies, and low ER in a lactotroph tumour is linked to male sex and resistance to treatment.{25792376}
- Prolactin staining in a tumour does not by itself mean clinically significant secretion. Mammosomatotroph and mixed tumours usually present with acromegaly, and serum prolactin, drug history and tumour size are needed to interpret a raised level.{16984247}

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
    "17287410": article({
      pmid: "17287410",
      title: "Pathohistological classification of pituitary tumors: 10 years of experience with the German Pituitary Tumor Registry",
      journal: "Eur J Endocrinol",
      year: 2007,
      doi: "10.1530/eje.1.02326",
    }),
    "16645024": article({
      pmid: "16645024",
      title: "Subclinical adenomas in postmortem pituitaries: classification and correlations to clinical data",
      journal: "Eur J Endocrinol",
      year: 2006,
      doi: "10.1530/eje.1.02107",
    }),
    "29434339": article({
      pmid: "29434339",
      title: "Epidemiology and biomarker profile of pituitary adenohypophysial tumors",
      journal: "Mod Pathol",
      year: 2018,
      doi: "10.1038/s41379-018-0016-8",
    }),
    "25792376": article({
      pmid: "25792376",
      title: "Expression of estrogen receptor alpha is associated with prolactin pituitary tumor prognosis and supports the sex-related difference in tumor growth",
      journal: "Eur J Endocrinol",
      year: 2015,
      doi: "10.1530/EJE-14-0990",
    }),
    "6725514": article({
      pmid: "6725514",
      title: "Perivascular fibrosis in prolactinomas: is it increased by bromocriptine?",
      journal: "J Clin Endocrinol Metab",
      year: 1984,
      doi: "10.1210/jcem-58-6-1179",
    }),
    "12114758": article({
      pmid: "12114758",
      title: "Effect of Dopamine Agonists on Lactotroph Adenomas of the Human Pituitary",
      journal: "Endocr Pathol",
      year: 2000,
      doi: "10.1385/ep:11:4:341",
    }),
    "16984247": article({
      pmid: "16984247",
      title:
        "Do the limits of serum prolactin in disconnection hyperprolactinaemia need re-definition? A study of 226 patients with histologically verified non-functioning pituitary macroadenoma",
      journal: "Clin Endocrinol (Oxf)",
      year: 2006,
      doi: "10.1111/j.1365-2265.2006.02627.x",
    }),
    "21296991": article({
      pmid: "21296991",
      title: "Diagnosis and treatment of hyperprolactinemia: an Endocrine Society clinical practice guideline",
      journal: "J Clin Endocrinol Metab",
      year: 2011,
      doi: "10.1210/jc.2010-1692",
    }),
  },
};
