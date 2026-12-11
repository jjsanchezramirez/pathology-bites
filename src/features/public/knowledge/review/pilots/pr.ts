import type { Pilot } from "./types";
import { article } from "./sources";

/** PR (/m/pr): a drafted marker review, not yet reviewed. */
export const PR: Pilot = {
  slug: "pr",
  gene: "PGR",
  markdown: `## Overview
Progesterone receptor (PR) is a nuclear steroid hormone receptor and ligand-activated transcription factor encoded by *PGR* on 11q22. One gene gives rise to two isoforms, PR-A and PR-B, and diagnostic antibodies detect both. *PGR* transcription is induced by oestrogen acting through ER, so PR expression in a tumour indicates an intact oestrogen signalling pathway. In breast carcinoma PR is tested with ER and serves mainly as a prognostic marker. In other organs it supports a Müllerian, endometrial stromal or meningothelial origin, and it is a characteristic marker of solid pseudopapillary neoplasm of the pancreas.

## Normal tissue
Nuclear staining of a subset of luminal epithelial cells in breast ducts and lobules, endometrial glands and stroma, endocervical glands, fallopian tube epithelium, ovarian stroma, myometrium and arachnoid (meningothelial) cells. Endometrial stroma keeps strong PR in the secretory phase, when glandular staining falls. Myoepithelial cells are negative. Only nuclear staining is counted.

> Normal breast lobules next to the tumour, or endometrial stroma in uterine samples, serve as internal positive controls.

## Diagnostic use
### Breast carcinoma: testing and reporting
- PR is tested with ER on invasive breast carcinoma by validated immunohistochemistry and is read on the same principles: the percentage of positive tumour nuclei is reported, and less than 1% is negative.{31928404}
- PR is used mainly for prognosis in ER-positive cancer. Testing ductal carcinoma in situ for PR is optional, unlike ER.{31928404}
- An ER-negative, PR-positive result is uncommon and should prompt review of the ER stain and its controls before it is reported. Preanalytic factors affect PR as they affect ER (see ER).

### PR in ER-positive, HER2-negative carcinoma
Luminal A tumours, defined by gene expression, had higher PR protein and mRNA levels than luminal B tumours. Among tumours that were hormone receptor positive, HER2 negative and had Ki-67 below 14%, PR in more than 20% of tumour cells identified a group with better survival, independent of endocrine therapy. The proposed immunohistochemical definition of luminal A therefore adds PR above 20% to the Ki-67 criterion.{23233704} Low or absent PR in an ER-positive tumour favours a luminal B-like cancer.

### Endometrial carcinoma
In 293 endometrial carcinomas, ER and PR were negative (below 10%) in 19% and 28% of cases. Loss of either receptor was associated with advanced stage, high grade, non-endometrioid histology and lymphovascular space invasion. On multivariate analysis, PR loss, stage and lymphovascular invasion predicted shorter disease-free survival, and in stage I endometrioid carcinoma PR loss was the only marker associated with recurrence.{29324536}

### Ovarian carcinoma
In 2,933 invasive ovarian carcinomas, PR expression was associated with longer disease-specific survival in endometrioid and high-grade serous carcinoma. Strong PR (50% or more of nuclei) remained an independent favourable factor in high-grade serous carcinoma (hazard ratio 0.71), while weak PR did not. No association was found in mucinous, clear cell or low-grade serous carcinoma.{23845225}

### Endometrial stromal sarcoma
Low-grade endometrial stromal sarcoma (ESS) expressed ER in 14 of 15 cases and PR in 12 of 15, whereas half of high-grade ESS were negative for ER, PR and androgen receptor.{28114189} High-grade ESS with *YWHAE* or *BCOR* rearrangement is usually PR negative in its high-grade component. PR does not separate low-grade ESS from cellular leiomyoma, since both are positive; CD10, desmin and h-caldesmon are used instead.

### Meningioma
In 70 meningiomas, PR was detected in 83% while ER was present in only 8.6%, and then in less than 1% of nuclei. PR staining fell with grade: 96% of benign and 40% of malignant meningiomas contained PR-positive nuclei, and absence of PR was associated with a higher mitotic index and a shorter disease-free interval.{8988089} In a separate series of grade 1 meningiomas, 62% were PR positive and 2.1% ER positive.{32903787} PR supports the diagnosis together with EMA and SSTR2A.

### Solid pseudopapillary neoplasm
In 22 solid pseudopapillary neoplasms, every tumour was positive for PR, nuclear β-catenin, CD10, CD56, cyclin D1 and vimentin, and every tumour was negative for chromogranin; synaptophysin stained 46% and pancytokeratin 9%.{35204541} In 76 resected tumours and a pooled series of 214 patients, PR-negative tumours had shorter disease-free and disease-specific survival, and PR negativity remained an independent adverse factor.{30547767}

### Mesenchymal tumours
Leiomyoma and many uterine smooth muscle tumours are PR positive, and expression tends to be lower in leiomyosarcoma. Mammary-type myofibroblastoma, angiomyofibroblastoma, cellular angiofibroma and aggressive angiomyxoma are usually ER and PR positive. Smooth muscle tumours of the retroperitoneum and pelvis in women that express ER and PR are thought to be of Müllerian type.

## Negative or weak staining
| Diagnosis | PR | Other markers |
|---|---|---|
| **Breast** | | |
| Luminal B-like carcinoma | Lower than in luminal A tumours{23233704} | Ki-67, ER, HER2 |
| Triple-negative carcinoma | Less than 1%{31928404} | GATA3, SOX10, TRPS1 |
| **Gynaecological** | | |
| Endometrial carcinoma, high grade or non-endometrioid | Negative (below 10%) in 28% of an unselected series{29324536} | p53, ER, L1CAM |
| High-grade endometrial stromal sarcoma | ER, PR and AR all negative in half{28114189} | Cyclin D1, BCOR, CD10 |
| Clear cell and mucinous carcinoma of the ovary | Usually negative | Napsin A, HNF1B; CK7, CK20 |
| **Central nervous system** | | |
| Malignant (grade 3) meningioma | PR-positive nuclei in 40%{8988089} | SSTR2A, EMA, Ki-67 |
| **Pancreas** | | |
| Solid pseudopapillary neoplasm, PR-negative subset | Loss linked to recurrence{30547767} | Nuclear β-catenin, CD10, loss of E-cadherin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- PR is not specific for breast or gynaecological origin. Meningioma, solid pseudopapillary neoplasm and several mesenchymal tumours express it, and a subset of pancreatic neuroendocrine tumours does as well.
- Meningeal solitary fibrous tumour was PR positive in all tested cases in one series, as was fibrous meningioma.{8712177} PR does not distinguish the two; STAT6 does.
- Positive endometrial stroma entrapped in a sample can be mistaken for tumour staining. Score only the lesional cells.
- A negative PR result in a meningioma or solid pseudopapillary neoplasm does not exclude the diagnosis, and in both tumours PR loss is associated with more aggressive behaviour.{8988089}{30547767}

## Synonyms
[[x-names]]
`,
  sources: {
    "31928404": article({
      pmid: "31928404",
      title: "Estrogen and Progesterone Receptor Testing in Breast Cancer: ASCO/CAP Guideline Update",
      journal: "J Clin Oncol",
      year: 2020,
      doi: "10.1200/JCO.19.02309",
    }),
    "23233704": article({
      pmid: "23233704",
      title: "Prognostic significance of progesterone receptor-positive tumor cells within immunohistochemically defined luminal A breast cancer",
      journal: "J Clin Oncol",
      year: 2013,
      doi: "10.1200/JCO.2012.43.4134",
    }),
    "29324536": article({
      pmid: "29324536",
      title:
        "Added Value of Estrogen Receptor, Progesterone Receptor, and L1 Cell Adhesion Molecule Expression to Histology-Based Endometrial Carcinoma Recurrence Prediction Models: An ENITEC Collaboration Study",
      journal: "Int J Gynecol Cancer",
      year: 2018,
      doi: "10.1097/IGC.0000000000001187",
    }),
    "23845225": article({
      pmid: "23845225",
      title: "Hormone-receptor expression and ovarian cancer survival: an Ovarian Tumor Tissue Analysis consortium study",
      journal: "Lancet Oncol",
      year: 2013,
      doi: "10.1016/S1470-2045(13)70253-5",
    }),
    "28114189": article({
      pmid: "28114189",
      title: "Androgen Receptor Expression in Endometrial Stromal Sarcoma: Correlation With Clinicopathologic Features",
      journal: "Int J Gynecol Pathol",
      year: 2017,
      doi: "10.1097/PGP.0000000000000353",
    }),
    "8988089": article({
      pmid: "8988089",
      title: "Progesterone and estrogen receptors in meningiomas: prognostic considerations",
      journal: "J Neurosurg",
      year: 1997,
      doi: "10.3171/jns.1997.86.1.0113",
    }),
    "32903787": article({
      pmid: "32903787",
      title: "Recurrence/Regrowth in Grade I Meningioma: How to Predict?",
      journal: "Front Oncol",
      year: 2020,
      doi: "10.3389/fonc.2020.01144",
    }),
    "35204541": article({
      pmid: "35204541",
      title: "Cytological Diagnosis of Pancreatic Solid-Pseudopapillary Neoplasm: A Single-Institution Community Practice Experience",
      journal: "Diagnostics (Basel)",
      year: 2022,
      doi: "10.3390/diagnostics12020449",
    }),
    "30547767": article({
      pmid: "30547767",
      title: "Prognostic value of progesterone receptor in solid pseudopapillary neoplasm of the pancreas: evaluation of a pooled case series",
      journal: "BMC Gastroenterol",
      year: 2018,
      doi: "10.1186/s12876-018-0914-8",
    }),
    "8712177": article({
      pmid: "8712177",
      title:
        "Solitary fibrous tumor of the meninges: a lesion distinct from fibrous meningioma. A clinicopathologic and immunohistochemical study",
      journal: "Am J Clin Pathol",
      year: 1996,
      doi: "10.1093/ajcp/106.2.217",
    }),
  },
};
