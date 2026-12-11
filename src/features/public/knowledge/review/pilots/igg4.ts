import type { Pilot } from "./types";
import { article } from "./sources";

/** IgG4 (/m/igg4): a drafted marker review, not yet reviewed. */
export const IGG4: Pilot = {
  slug: "igg4",
  gene: "IGHG4",
  markdown: `## Overview
IgG4 is the least abundant subclass of immunoglobulin G, normally about 5% of serum IgG. Its heavy chain constant region is encoded by *IGHG4* in the immunoglobulin heavy chain locus on 14q32.33. IgG4 binds complement poorly and its molecules exchange half-antibodies, so it acts as a weak, largely anti-inflammatory antibody. The antibody stains the cytoplasm of IgG4-producing plasma cells. It is used almost only in suspected IgG4-related disease (IgG4-RD), always together with a stain for total IgG on the same block so that an IgG4/IgG ratio can be calculated. Increased IgG4-positive plasma cells support IgG4-RD only when the morphology and clinical setting fit, because many inflammatory and neoplastic conditions contain them.

## Normal tissue
Scattered IgG4-positive plasma cells are present in reactive lymph nodes, tonsils, salivary glands and gastrointestinal mucosa, but most plasma cells there produce IgA or other IgG subclasses. In 54 reactive lymph nodes of varied type, IgG4-positive cells made up a mean of 9.9% of IgG-positive plasma cells.{18344866} Germinal centres can contain small clusters of IgG4-positive cells.

> Tonsil or a known case of IgG4-RD serves as the external control. Stain IgG4 and IgG on serial sections so that the same fields are counted for both.

## Diagnostic use
### IgG4-related disease: histological diagnosis
- The 2012 consensus statement bases the diagnosis on characteristic histology together with increased IgG4-positive plasma cells. The three cardinal features are a dense lymphoplasmacytic infiltrate, storiform fibrosis and obliterative phlebitis. Counts and ratios are secondary to the morphology.{22596100}
- The statement proposes three categories: histologically highly suggestive of IgG4-RD, probable histological features, and insufficient histopathological evidence. The highly suggestive category usually needs two of the three cardinal features and the required IgG4 count and ratio. The probable category needs additional clinical, serological or radiological evidence.{22596100}
- An IgG4/IgG ratio above 40% is required at every site, together with a site-specific count of IgG4-positive plasma cells per high-power field (HPF).{22596100}
- Eosinophils and non-obliterative phlebitis are common. Necrosis, abscess formation, a neutrophil-rich infiltrate, necrotising vasculitis and well-formed granulomas point to another diagnosis.
- The WHO 5th edition uses the name IgG4-related disease and treats Küttner tumour, IgG4-related sclerosing disease and similar older names as not recommended. The haematolymphoid volume places it among tumour-like lesions with B-cell predominance.

| Site and specimen | IgG4-positive plasma cells per HPF |
|---|---|
| Meninges | More than 10{22596100} |
| Lacrimal gland, salivary gland, lymph node | More than 100{22596100} |
| Lung, biopsy or resection | More than 20 or more than 50{22596100} |
| Pancreas, bile duct or liver, biopsy or resection | More than 10 or more than 50{22596100} |
| Kidney, biopsy or resection | More than 10 or more than 30{22596100} |
| Retroperitoneum | More than 30{22596100} |
| Aorta, pleura | More than 50{22596100} |
| Skin | More than 200{22596100} |

### Counting method
Counts are made in the areas with the most IgG4-positive cells (hotspots), usually as the mean of three HPFs, and the IgG4/IgG ratio is calculated from IgG counted in the same fields. HPF size varies between microscopes, so some laboratories record counts per square millimetre. Only plasma cells with crisp cytoplasmic staining are counted.

### 2019 ACR/EULAR classification criteria
The ACR/EULAR criteria use three steps: involvement of at least one of 11 typical organs, absence of 32 clinical, serological, radiological and pathological exclusion criteria, and a weighted score across eight inclusion domains that include histology and IgG4 immunostaining. A score of 20 or more had a specificity of 99.2% and a sensitivity of 85.5% in the first validation cohort.{31793250} The criteria classify patients for research and allow classification without a biopsy, but tissue remains the main way to exclude lymphoma, carcinoma and the mimics below.

### Type 1 autoimmune pancreatitis and IgG4-related cholangitis
Type 1 autoimmune pancreatitis (lymphoplasmacytic sclerosing pancreatitis) is the pancreatic form of IgG4-RD, with periductal lymphoplasmacytic inflammation, storiform fibrosis, obliterative phlebitis and numerous IgG4-positive plasma cells. Type 2 autoimmune pancreatitis (idiopathic duct-centric pancreatitis) shows granulocytic epithelial lesions, few IgG4-positive cells and no link to IgG4-RD. IgG4-related sclerosing cholangitis must be separated from primary sclerosing cholangitis (PSC). In 98 liver explants from patients with PSC, 23% had 10 or more periductal IgG4-positive plasma cells per HPF, but none showed storiform fibrosis or obliterative phlebitis. Tissue IgG4 positivity in PSC was linked to a shorter time to transplantation and a higher rate of recurrence.{20035148}

### Lymph nodes
- IgG4-related lymphadenopathy shows several patterns: multicentric Castleman disease-like, follicular hyperplasia, interfollicular expansion, progressive transformation of germinal centres-like and inflammatory pseudotumour-like. In the first series, nodes from patients with IgG4-RD had a mean IgG4/IgG ratio of 62%, against 9.9% in reactive controls.{18344866}
- Counts alone separate poorly. More than 100 IgG4-positive cells per HPF with a ratio above 40% was found in 51% of nodes from patients with IgG4-RD and in 20% of control nodes. IgG4-rich plasma cells in areas of nodal fibrosis (specificity 98.3%) or in marked interfollicular expansion (specificity 100%) favoured IgG4-RD, whereas an isolated increase inside follicles was more frequent in controls.{32889888}
- Lymphadenopathy is diagnosed as IgG4-related only in a patient with IgG4-RD at other sites. Kappa and lambda in situ hybridisation shows that the plasma cells are polytypic (see kappa and lambda).

### Conditions with increased IgG4-positive plasma cells
| Condition | IgG4 findings | Features that help |
|---|---|---|
| Granulomatosis with polyangiitis | More than 30 per HPF and ratio above 40% in 8 of 43 biopsies, all sinonasal or orbital{23993777} | ANCA, necrosis, vasculitis, granulomas |
| Idiopathic multicentric Castleman disease | Counts similar to IgG4-RD, ratio lower{29467920} | Sheet-like plasmacytosis, younger age, splenomegaly{29467920} |
| Rosai-Dorfman disease | Counts and ratios similar to reactive nodes{23955459} | S100 and OCT2 positive histiocytes with emperipolesis |
| Inflammatory myofibroblastic tumour | Mean 6.4 per HPF, ratio 3%, against 178 per HPF and 67.5% in IgG4-RD{19718789} | ALK in 15 of 22, phlebitis in 1 of 22{19718789} |
| Rheumatoid synovitis, oral inflammation, peritumoral inflammation | Mean 55, 79 and 24 per HPF; mean ratios 0 to 40%{21233087} | Clinical setting, ratio |
| Primary sclerosing cholangitis | 10 or more per HPF in 23% of explants{20035148} | No storiform fibrosis or obliterative phlebitis{20035148} |
| Marginal zone lymphoma and plasma cell neoplasms | Can be IgG4-rich | Light chain restriction, clonality studies |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- IgG4-positive plasma cells are not specific. High counts occur in many chronic inflammatory lesions and next to carcinomas, so the count and ratio are interpreted only with the morphology.{21233087}{22596100}
- Small biopsies often lack storiform fibrosis and obliterative phlebitis, and the consensus counts for biopsies are lower than for resections. A biopsy that falls short is reported as probable or insufficient rather than negative for IgG4-RD.{22596100}
- Late, fibrotic lesions contain fewer plasma cells and may not reach the count threshold.
- The IgG stain often shows heavy extracellular background from serum immunoglobulin, which makes plasma cells hard to count. Undercounting IgG inflates the ratio. Count both stains in matched fields and reject a run with poor IgG staining.
- Serum IgG4 is normal in a proportion of patients with IgG4-RD and is often raised in idiopathic multicentric Castleman disease, so it does not separate the two.{29467920}
- Carcinoma of the pancreas or bile ducts and lymphoma can be surrounded by IgG4-rich inflammation. Look for the tumour before diagnosing IgG4-RD, and use kappa and lambda to exclude an IgG4-expressing lymphoma or plasma cell neoplasm.
- Granulomas, necrosis and vasculitis in a sinonasal or orbital biopsy with many IgG4-positive cells suggest granulomatosis with polyangiitis.{23993777}

## Synonyms
[[x-names]]
`,
  sources: {
    "22596100": article({
      pmid: "22596100",
      title: "Consensus statement on the pathology of IgG4-related disease",
      journal: "Mod Pathol",
      year: 2012,
      doi: "10.1038/modpathol.2012.72",
    }),
    "31793250": article({
      pmid: "31793250",
      title: "The 2019 American College of Rheumatology/European League Against Rheumatism Classification Criteria for IgG4-Related Disease",
      journal: "Arthritis Rheumatol",
      year: 2020,
      doi: "10.1002/art.41120",
    }),
    "20035148": article({
      pmid: "20035148",
      title: "IgG4+ plasma cell infiltrates in liver explants with primary sclerosing cholangitis",
      journal: "Am J Surg Pathol",
      year: 2010,
      doi: "10.1097/PAS.0b013e3181c6c09a",
    }),
    "18344866": article({
      pmid: "18344866",
      title: "Lymphadenopathy of IgG4-related sclerosing disease",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e318157c068",
    }),
    "32889888": article({
      pmid: "32889888",
      title: "IgG4-related Lymphadenopathy: A Comparative Study of 41 Cases Reveals Distinctive Histopathologic Features",
      journal: "Am J Surg Pathol",
      year: 2021,
      doi: "10.1097/PAS.0000000000001579",
    }),
    "23993777": article({
      pmid: "23993777",
      title:
        "IgG4-positive plasma cells in granulomatosis with polyangiitis (Wegener's): a clinicopathologic and immunohistochemical study on 43 granulomatosis with polyangiitis and 20 control cases",
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2013.05.023",
    }),
    "29467920": article({
      pmid: "29467920",
      title: "Idiopathic multicentric Castleman's disease: a clinicopathologic study in comparison with IgG4-related disease",
      journal: "Oncotarget",
      year: 2018,
      doi: "10.18632/oncotarget.24068",
    }),
    "23955459": article({
      pmid: "23955459",
      title: "Relationship between Rosai-Dorfman disease and IgG4-related disease: study of 32 cases",
      journal: "Am J Clin Pathol",
      year: 2013,
      doi: "10.1309/AJCPFH0SJ6YILXJU",
    }),
    "19718789": article({
      pmid: "19718789",
      title: "Inflammatory myofibroblastic tumor versus IgG4-related sclerosing disease and inflammatory pseudotumor: a comparative clinicopathologic study",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/pas.0b013e3181a5a207",
    }),
    "21233087": article({
      pmid: "21233087",
      title:
        "Numerous IgG4-positive plasma cells are ubiquitous in diverse localised non-specific chronic inflammatory conditions and need to be distinguished from IgG4-related systemic disorders",
      journal: "J Clin Pathol",
      year: 2011,
      doi: "10.1136/jcp.2010.085613",
    }),
  },
};
