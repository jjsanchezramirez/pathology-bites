import type { Pilot } from "./types";
import { article } from "./sources";

/** ATRX (/m/protein-atrx): a drafted marker review, not yet reviewed. */
export const ATRX: Pilot = {
  slug: "protein-atrx",
  gene: "ATRX",
  markdown: `## Overview
ATRX (alpha-thalassaemia/mental retardation syndrome X-linked) is a SWI/SNF-family chromatin remodelling protein encoded by *ATRX* on Xq21.1. Together with DAXX it deposits the histone variant H3.3 at telomeres and pericentric heterochromatin. Germline mutations cause the ATR-X syndrome. Somatic inactivating mutations, deletions and rearrangements abolish the nuclear protein, and tumours that lose ATRX or DAXX usually maintain their telomeres by alternative lengthening of telomeres (ALT), a telomerase-independent mechanism.{21719641} The antibody is read as retained or lost nuclear staining, and loss in tumour cells is used as a surrogate for *ATRX* inactivation.

## Normal tissue
Nuclear staining in virtually all non-neoplastic cells, including endothelial cells, neurons, non-neoplastic glia, lymphocytes, fibroblasts and epithelium. Cytoplasmic staining is not interpreted.

> Endothelial cells, entrapped neurons and inflammatory cells are the internal positive control. ATRX degrades quickly in tissue with hypoxic or ischaemic damage, so loss is called only in areas where these cells stain.

## Diagnostic use
### Adult-type diffuse gliomas
- In 405 adult diffuse gliomas, loss of ATRX was close to mutually exclusive with 1p/19q codeletion: only 2 of 167 ATRX-negative tumours were codeleted. All but 4 of 141 patients with ATRX loss had an *IDH1* or *IDH2* mutation, and most IDH-wildtype glioblastomas with ATRX loss carried an *H3F3A* mutation. A stepwise algorithm starting with ATRX and IDH1 R132H immunohistochemistry, followed by 1p/19q testing and IDH sequencing, reduced the number of molecular tests needed.{25427834}
- In the NOA-04 trial cohort of 133 anaplastic gliomas, ATRX was lost in 45% of anaplastic astrocytomas, 27% of anaplastic oligoastrocytomas and 10% of anaplastic oligodendrogliomas. Loss was largely restricted to IDH-mutant tumours, correlated with the ALT phenotype, and identified IDH-mutant astrocytic tumours with a longer median time to treatment failure (55.6 against 31.8 months).{23904111}
- In WHO CNS5, an IDH mutation with loss of nuclear ATRX in a diffuse glioma is sufficient for astrocytoma, IDH-mutant, and 1p/19q testing is then not required. When ATRX is retained in an IDH-mutant glioma, 1p/19q codeletion must be tested; IDH1 R132H positivity with retained ATRX does not establish oligodendroglioma, IDH-mutant and 1p/19q-codeleted, even with classic histology.
- ATRX is read with IDH1 R132H and p53 as the first-line panel for adult diffuse gliomas. Astrocytoma, IDH-mutant, usually shows ATRX loss with a mutant p53 pattern (see IDH1 R132H and p53). Lineage markers such as OLIG2, GFAP and SOX9 stain both astrocytoma and oligodendroglioma and give no information on this distinction (see SOX9).
- Primary infratentorial IDH-mutant astrocytomas lose ATRX significantly less often than supratentorial tumours, and about 80% carry non-R132H IDH mutations, so many are missed by the ATRX and R132H panel.{32776277} WHO CNS5 gives a loss rate of more than 90% for supratentorial and about 50% for infratentorial IDH-mutant astrocytomas.

### Paediatric-type diffuse high-grade gliomas
- In 48 paediatric glioblastomas, *ATRX* or *DAXX* mutations were found in 31% of tumours overall and in all tumours with an H3.3 G34R or G34V mutation. *TP53* was mutated in 86% of tumours with *H3F3A* or *ATRX* mutations, and these alterations were associated with ALT.{22286061}
- Diffuse hemispheric glioma, H3 G34-mutant, typically shows loss of ATRX, nuclear p53 accumulation and absent OLIG2, with FOXG1 and MAP2 expression and variable GFAP (see OLIG2 and GFAP). ATRX loss with an IDH1 R132H-negative stain in a hemispheric glioma of an adolescent or young adult supports testing for *H3-3A* G34 mutation.
- A subset of diffuse midline gliomas, H3 K27-altered, also lose ATRX; the diagnosis rests on H3 K27M and loss of H3K27me3 (see H3K27me3).

### Pancreatic neuroendocrine tumours
- ALT was present in 61% of pancreatic neuroendocrine tumours (PanNETs), and every ALT-positive tumour had an *ATRX* or *DAXX* mutation or loss of the nuclear protein.{21719641}
- In a multi-institutional cohort of 321 resected PanNETs, ALT was found in 31% and DAXX/ATRX loss in 26%, both associated with larger size, higher WHO grade and nodal and distant metastasis. The 5-year disease-free survival of ALT-positive, DAXX/ATRX-negative tumours was 40% against 96% for wild-type tumours, and 10-year disease-specific survival was 50% against 89%. Both were independent adverse factors for disease-free survival. DAXX/ATRX loss was found in 52% of 191 distant metastases, and only when the primary tumour also showed loss.{27407094}
- *DAXX* and *ATRX* alterations are mutually exclusive, so both proteins are stained. Loss of either in a metastatic well-differentiated neuroendocrine tumour of unknown primary favours a pancreatic origin, because it is uncommon in ileal and other gastrointestinal neuroendocrine tumours.

### Sarcomas
- Of 92 leiomyosarcomas, 33% lost ATRX and 59% of 86 tested were ALT positive; all but 2 ATRX-deficient tumours were ALT positive. Both features were associated with epithelioid or pleomorphic morphology, necrosis and poor differentiation, and ALT was an independent adverse prognostic factor. DAXX was retained in every case.{25229770}
- ATRX was lost in 21% of 77 primary angiosarcomas and in 1 of 11 epithelioid haemangioendotheliomas. Hepatic angiosarcomas were frequently ATRX deficient (8 of 13), while secondary angiosarcomas never were.{26190196}
- Among 384 sarcomas with complex karyotypes, 22% were ATRX deficient. Undifferentiated pleomorphic sarcomas were often ALT positive (65%), with ATRX loss in about half of these, and loss was also common in pleomorphic and dedifferentiated liposarcoma. None of 71 fusion-associated sarcomas lost ATRX or were ALT positive.{26428317} ATRX loss therefore points to a complex-karyotype sarcoma; it does not indicate a line of differentiation.

### Phaeochromocytoma and paraganglioma
Somatic *ATRX* mutations were found in 12.6% of 103 phaeochromocytomas and paragangliomas and, in the discovery set, in tumours associated with *SDHB*. Mutated tumours were ALT positive and clinically aggressive.{25608029} Immunohistochemical loss is not part of the WHO risk assessment for these tumours.

## Negative or weak staining
| Diagnosis | Nuclear ATRX | Other markers or tests |
|---|---|---|
| **Central nervous system** | | |
| Oligodendroglioma, IDH-mutant and 1p/19q-codeleted | Retained (only 2 of 167 ATRX-negative gliomas were codeleted){25427834} | IDH1 R132H, 1p/19q codeletion, *TERT* promoter mutation |
| Infratentorial astrocytoma, IDH-mutant | Often retained{32776277} | *IDH1* and *IDH2* sequencing |
| Glioblastoma, IDH-wildtype | Usually retained{25427834} | *EGFR* amplification, *TERT* promoter mutation, chromosome 7 gain and 10 loss |
| **Soft tissue** | | |
| Fusion-associated sarcomas | Retained in 71 of 71{26428317} | Fusion testing |
| Myxofibrosarcoma | Retained in 24 of 25{26428317} | |
| Secondary (radiation or lymphoedema-associated) angiosarcoma | Retained{26190196} | MYC amplification |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Report loss only when endothelial cells, neurons or inflammatory cells in the same field are positive. Poor fixation, delayed fixation and hypoxic damage reduce staining and can mimic loss.
- Entrapped non-neoplastic neurons, glia, microglia and vessels retain ATRX. At an infiltrating edge or in a sparsely cellular biopsy they can be mistaken for retained tumour staining, so assess dense tumour.
- Loss can be heterogeneous or subclonal in gliomas and sarcomas. Read the whole section and avoid calling retention on a small fragment.
- Loss of ATRX is not a surrogate for IDH status. It occurs in H3 G34-mutant and H3 K27-altered gliomas and occasionally in IDH-wildtype gliomas.{25427834}{22286061}
- Retained ATRX does not mean oligodendroglioma. Some IDH-mutant astrocytomas, particularly infratentorial tumours, keep the protein,{32776277} and missense *ATRX* mutations may leave the protein detectable. Test 1p/19q in every IDH-mutant glioma with retained ATRX.
- Rare dual-genotype IDH-mutant gliomas contain both an ATRX-deficient astrocytic component and a 1p/19q-codeleted component.
- In PanNETs, test DAXX as well, since loss of either protein has the same meaning.{27407094}

## Synonyms
[[x-names]]
`,
  sources: {
    "21719641": article({
      pmid: "21719641",
      title: "Altered telomeres in tumors with ATRX and DAXX mutations",
      journal: "Science",
      year: 2011,
      doi: "10.1126/science.1207313",
    }),
    "25427834": article({
      pmid: "25427834",
      title:
        'ATRX and IDH1-R132H immunohistochemistry with subsequent copy number analysis and IDH sequencing as a basis for an "integrated" diagnostic approach for adult astrocytoma, oligodendroglioma and glioblastoma',
      journal: "Acta Neuropathol",
      year: 2015,
      doi: "10.1007/s00401-014-1370-3",
    }),
    "23904111": article({
      pmid: "23904111",
      title: "ATRX loss refines the classification of anaplastic gliomas and identifies a subgroup of IDH mutant astrocytic tumors with better prognosis",
      journal: "Acta Neuropathol",
      year: 2013,
      doi: "10.1007/s00401-013-1156-z",
    }),
    "32776277": article({
      pmid: "32776277",
      title: "Infratentorial IDH-mutant astrocytoma is a distinct subtype",
      journal: "Acta Neuropathol",
      year: 2020,
      doi: "10.1007/s00401-020-02194-y",
    }),
    "22286061": article({
      pmid: "22286061",
      title: "Driver mutations in histone H3.3 and chromatin remodelling genes in paediatric glioblastoma",
      journal: "Nature",
      year: 2012,
      doi: "10.1038/nature10833",
    }),
    "27407094": article({
      pmid: "27407094",
      title:
        "Alternative Lengthening of Telomeres and Loss of DAXX/ATRX Expression Predicts Metastatic Disease and Poor Survival in Patients with Pancreatic Neuroendocrine Tumors",
      journal: "Clin Cancer Res",
      year: 2017,
      doi: "10.1158/1078-0432.CCR-16-1113",
    }),
    "25229770": article({
      pmid: "25229770",
      title:
        "Leiomyosarcoma with alternative lengthening of telomeres is associated with aggressive histologic features, loss of ATRX expression, and poor clinical outcome",
      journal: "Am J Surg Pathol",
      year: 2015,
      doi: "10.1097/PAS.0000000000000324",
    }),
    "26190196": article({
      pmid: "26190196",
      title:
        "Alternative lengthening of telomeres phenotype in malignant vascular tumors is highly associated with loss of ATRX expression and is frequently observed in hepatic angiosarcomas",
      journal: "Hum Pathol",
      year: 2015,
      doi: "10.1016/j.humpath.2015.05.019",
    }),
    "26428317": article({
      pmid: "26428317",
      title: "Comprehensive screening of alternative lengthening of telomeres phenotype and loss of ATRX expression in sarcomas",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2015.114",
    }),
    "25608029": article({
      pmid: "25608029",
      title: "Whole-exome sequencing identifies somatic ATRX mutations in pheochromocytomas and paragangliomas",
      journal: "Nat Commun",
      year: 2015,
      doi: "10.1038/ncomms7140",
    }),
  },
};
