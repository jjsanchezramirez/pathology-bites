import type { Pilot } from "./types";
import { article } from "./sources";

/** Tyrosine hydroxylase (/m/tyrosine-hydroxylase): a drafted marker review, not yet reviewed. */
export const TYROSINEHYDROXYLASE: Pilot = {
  slug: "tyrosine-hydroxylase",
  gene: "TH",
  markdown: `## Overview
Tyrosine hydroxylase (TH) is the rate-limiting enzyme of catecholamine synthesis. It hydroxylates L-tyrosine to L-DOPA, which is then converted to dopamine, noradrenaline and adrenaline. It is encoded by *TH* on 11p15.5 and requires iron and tetrahydrobiopterin. Staining is cytoplasmic and granular. In surgical pathology TH marks cells of the sympathoadrenal lineage: neuroblastic tumours, phaeochromocytoma and sympathetic paraganglioma. It is read with PHOX2B, a nuclear transcription factor of the same lineage, and with GATA3 and keratin when paraganglioma is separated from an epithelial neuroendocrine tumour. *TH* mRNA in marrow and blood is also a molecular marker of minimal disease in neuroblastoma.

## Normal tissue
Chromaffin cells of the adrenal medulla, neurons of the sympathetic chain and prevertebral ganglia, and the noradrenergic nerve fibres that run with blood vessels in most organs. In the brain, dopaminergic neurons of the substantia nigra and ventral tegmental area and noradrenergic neurons of the locus coeruleus are positive. Adrenal cortex, epithelium, glia, Schwann cells and lymphoid cells are negative.

> Adrenal medulla and perivascular sympathetic nerve twigs are the internal positive controls. Their staining should not be counted as tumour.

## Diagnostic use
### Neuroblastoma and other peripheral neuroblastic tumours
In 65 peripheral neuroblastic tumours, TH was diffuse in all poorly differentiated and differentiating neuroblastomas, ganglioneuroblastomas and ganglioneuromas, but 9 of 15 undifferentiated neuroblastomas and one nodule of a nodular ganglioneuroblastoma were negative (55 of 65 overall). PHOX2B was positive in all 65.{28986989} In another series, TH was positive in 80 of 85 neuroblastic tumours (94%), and PHOX2B in all of them.{30468801} TH sensitivity is therefore lowest in the tumours that most need immunohistochemistry. PHOX2B was expressed in 6 of 6 undifferentiated neuroblastomas and in no other paediatric small round blue cell tumour.{22790854} Use TH with PHOX2B and synaptophysin, not alone.

### Other small round blue cell tumours
Among 101 non-neuroblastic tumours (Ewing sarcomas, nephroblastomas, rhabdomyosarcomas, small cell lung carcinomas, pancreatic neuroendocrine tumours and phaeochromocytomas), the only TH-positive cases were 1 of 11 rhabdomyosarcomas and all 9 phaeochromocytomas.{30468801} A composite rhabdomyosarcoma and neuroblastoma expressed TH only in the neuroblastic cells.{28986989} Ewing sarcoma, desmoplastic small round cell tumour, lymphoblastic lymphoma and Wilms tumour are confirmed with their own markers (CD99 and NKX2.2, desmin and WT1, TdT, WT1).

### Phaeochromocytoma and sympathetic paraganglioma
TH was positive in 22 of 23 paediatric phaeochromocytomas and paragangliomas.{28986989} In a tissue microarray study, 50 of 51 phaeochromocytomas and all 19 thoracoabdominal paragangliomas were TH positive, and all were PHOX2B positive.{36029394} In a series of 262 paragangliomas, TH was expressed in more than 90% of adrenal, abdominal and thoracic tumours.{32668278} In one study, all phaeochromocytomas but only 67% of thoracoabdominal paragangliomas expressed TH.{34743284}

### Head and neck (parasympathetic) paraganglioma
Most head and neck paragangliomas do not synthesise catecholamines, and TH is often negative. TH was found in 23% of 34 tumours, against 100% for choline acetyltransferase.{34743284} Other series found TH in 6 of 19 (32%), with aromatic L-amino acid decarboxylase in all,{25677368} in 13 of 33,{36029394} and in 37%.{32668278} PHOX2B was positive in all 33 head and neck paragangliomas in one study.{36029394} A TH-negative nested tumour of the neck therefore remains compatible with paraganglioma; synaptophysin, GATA3, PHOX2B, S100 or SOX10 sustentacular cells and absent keratin support it.

### Paraganglioma and epithelial neuroendocrine tumours
Focal, or occasionally extensive, TH was seen in 10% of 286 epithelial neuroendocrine tumours. GATA3 was present in more than 90% of paragangliomas and 2% of neuroendocrine tumours, and diffuse keratin in less than 1% of paragangliomas.{32668278} In another study 12 of 152 epithelial neuroendocrine neoplasms were TH positive, none were PHOX2B positive, and all olfactory neuroblastomas were negative for both.{36029394} TH positivity alone does not establish paraganglioma.

### Composite gangliocytoma/neuroma and neuroendocrine tumour and cauda equina neuroendocrine tumour
Nine duodenal tumours of the type previously called gangliocytic paraganglioma (now composite gangliocytoma/neuroma and neuroendocrine tumour) and 3 cauda equina tumours (now cauda equina neuroendocrine tumour) expressed keratin, lacked GATA3 and showed no or minimal TH. Their ganglion-like cells were keratin positive and TH negative.{32668278} These tumours align with epithelial neuroendocrine tumours rather than with paraganglioma.

### Composite phaeochromocytoma
Both the chromaffin component and a neuroblastic component of a composite phaeochromocytoma or paraganglioma belong to the sympathoadrenal lineage, so TH does not separate them. Neurofilament marks ganglion cells and is negative in chromaffin cells (see neurofilament), and S100 marks Schwannian stroma (see S100).

### Minimal disease in neuroblastoma
The International Neuroblastoma Risk Group has standardised detection of minimal disease in bone marrow, blood and stem cell harvests by quantitative RT-PCR for *TH* mRNA and by GD2 immunocytology. Sampling is recommended at diagnosis, before and after myeloablative therapy and at the end of treatment.{19401690} In trephine sections, nuclear PHOX2B identified individual tumour cells in treated and metastatic neuroblastoma and was negative in uninvolved marrow.{25822764} TH staining in trephines can be weakened by decalcification, so PHOX2B is preferred for counting tumour cells.

## Negative or weak staining
| Diagnosis | TH | Other markers |
|---|---|---|
| **Neuroblastic tumours** | | |
| Undifferentiated neuroblastoma | Negative in 9 of 15{28986989} | PHOX2B{22790854}, synaptophysin |
| **Paragangliomas** | | |
| Head and neck paraganglioma | Positive in 23% to 39%{34743284}{25677368}{36029394}{32668278} | PHOX2B{36029394}, GATA3, choline acetyltransferase{34743284} |
| **Mimics** | | |
| Epithelial neuroendocrine tumours | Positive in 8% to 10%, often focal{36029394}{32668278} | Keratin, INSM1; PHOX2B negative{36029394} |
| Composite gangliocytoma/neuroma and neuroendocrine tumour | None or minimal{32668278} | Keratin, synaptophysin; GATA3 negative |
| Cauda equina neuroendocrine tumour | None or minimal{32668278} | Keratin; GATA3 negative |
| Olfactory neuroblastoma | Negative{36029394} | Synaptophysin, S100 sustentacular cells; PHOX2B negative |
| Rhabdomyosarcoma | Positive in 1 of 11{30468801} | Desmin, myogenin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Undifferentiated neuroblastoma is often TH negative. A negative result does not exclude neuroblastoma; add PHOX2B.{28986989}{22790854}
- Most head and neck paragangliomas are TH negative or only partly positive, reflecting their parasympathetic, mostly non-secreting nature.{34743284}{36029394}
- About one in ten epithelial neuroendocrine tumours shows some TH staining. Check keratin, GATA3 and PHOX2B before calling a TH-positive nested tumour a paraganglioma.{32668278}{36029394}
- Sympathetic nerve fibres, residual adrenal medulla and ganglion cells within or around a tumour stain strongly and can be mistaken for tumour staining.
- Decalcification of marrow trephines can reduce TH staining of metastatic neuroblastoma. Nuclear PHOX2B picks out single tumour cells in marrow and is the better stain for small deposits.{25822764}
- *TH* RT-PCR results depend on the assay and threshold. Follow the standardised procedures when results are compared between laboratories or trials.{19401690}

## Synonyms
[[x-names]]
`,
  sources: {
    "28986989": article({
      pmid: "28986989",
      title: "Utility of Phox2b immunohistochemical stain in neural crest tumours and non-neural crest tumours in paediatric patients",
      journal: "Histopathology",
      year: 2018,
      doi: "10.1111/his.13412",
    }),
    "30468801": article({
      pmid: "30468801",
      title:
        "HuC/D expression in small round cell tumors and neuroendocrine tumors: a useful tool for distinguishing neuroblastoma from childhood small round cell tumors",
      journal: "Hum Pathol",
      year: 2019,
      doi: "10.1016/j.humpath.2018.11.004",
    }),
    "22790854": article({
      pmid: "22790854",
      title: "PHOX2B immunolabeling: a novel tool for the diagnosis of undifferentiated neuroblastomas among childhood small round blue-cell tumors",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31825a6895",
    }),
    "36029394": article({
      pmid: "36029394",
      title: "PHOX2B is a Sensitive and Specific Marker for the Histopathological Diagnosis of Pheochromocytoma and Paraganglioma",
      journal: "Endocr Pathol",
      year: 2022,
      doi: "10.1007/s12022-022-09730-4",
    }),
    "32668278": article({
      pmid: "32668278",
      title:
        "Immunohistochemical distinction of paragangliomas from epithelial neuroendocrine tumors: gangliocytic duodenal and cauda equina paragangliomas align with epithelial neuroendocrine tumors",
      journal: "Hum Pathol",
      year: 2020,
      doi: "10.1016/j.humpath.2020.07.010",
    }),
    "34743284": article({
      pmid: "34743284",
      title:
        "Immunohistochemical Expression of Choline Acetyltransferase and Catecholamine-Synthesizing Enzymes in Head-and-Neck and Thoracoabdominal Paragangliomas and Pheochromocytomas",
      journal: "Endocr Pathol",
      year: 2021,
      doi: "10.1007/s12022-021-09694-x",
    }),
    "25677368": article({
      pmid: "25677368",
      title: "Catecholamine-Synthesizing Enzymes Are Expressed in Parasympathetic Head and Neck Paraganglioma Tissue",
      journal: "Neuroendocrinology",
      year: 2015,
      doi: "10.1159/000377703",
    }),
    "19401690": article({
      pmid: "19401690",
      title:
        "Consensus criteria for sensitive detection of minimal neuroblastoma cells in bone marrow, blood and stem cell preparations by immunocytology and QRT-PCR: recommendations by the International Neuroblastoma Risk Group Task Force",
      journal: "Br J Cancer",
      year: 2009,
      doi: "10.1038/sj.bjc.6605029",
    }),
    "25822764": article({
      pmid: "25822764",
      title: "Diagnostic utility of PHOX2B in primary and treated neuroblastoma and in neuroblastoma metastatic to the bone marrow",
      journal: "Arch Pathol Lab Med",
      year: 2015,
      doi: "10.5858/arpa.2014-0255-OA",
    }),
  },
};
