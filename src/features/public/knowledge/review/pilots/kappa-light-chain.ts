import type { Pilot } from "./types";
import { article } from "./sources";

/** Kappa light chain (/m/kappa-light-chain): a drafted marker review, not yet reviewed. */
export const KAPPA: Pilot = {
  slug: "kappa-light-chain",
  gene: "IGK",
  markdown: `## Overview
Kappa is one of the two immunoglobulin light chain isotypes. It is encoded by the *IGK* locus on 2p11.2, which a B cell rearranges (V to J) before it attempts the lambda locus on 22q11.2 (see lambda light chain). Each B cell and plasma cell makes either kappa or lambda, with very rare exceptions, a property called isotypic exclusion. A reactive population therefore contains a mixture of kappa and lambda cells, whereas a clone expresses one isotype. Light chain restriction is the most widely used surrogate for B-cell and plasma cell clonality. Kappa is detected as protein by immunohistochemistry and flow cytometry, and as mRNA by in situ hybridisation (ISH). This page covers the general method; the lambda light chain page covers features specific to lambda.

## Normal tissue
Plasma cells contain abundant cytoplasmic immunoglobulin and stain strongly by immunohistochemistry and ISH. Kappa-positive plasma cells outnumber lambda-positive ones by about 2:1 in lymph node, mucosa and marrow. Mature B cells carry much less immunoglobulin, mostly on the surface; it is detectable by flow cytometry but usually not by paraffin immunohistochemistry, and only partly by conventional ISH. Interstitial serum immunoglobulin colours plasma, vessel walls and connective tissue on protein stains. Follicular dendritic cells hold immune complexes, and macrophages and damaged cells can take up immunoglobulin.

> Scattered polytypic plasma cells, read side by side on the kappa and lambda slides, are the internal control. Without visible plasma cells on both slides a ratio cannot be interpreted.

## Diagnostic use
### Methods
- Flow cytometry measures surface light chain on B cells and, after permeabilisation, cytoplasmic light chain on plasma cells. It is the most sensitive method for small B-cell clones and for gating on aberrant subsets (see CD19 and CD38).
- Immunohistochemistry works for plasma cells and for B cells with plasmacytic differentiation. Background from interstitial immunoglobulin often makes it uninterpretable for B cells without plasmacytic features.
- Ultrasensitive bright-field ISH for kappa and lambda mRNA detects the low levels in B cells. In 110 cases evaluated for lymphoma, light chain restriction by this method matched flow cytometry in 108 of 109 evaluable cases.{24124155} ISH has no serum background, which makes it the preferred slide method in marrow trephines (see CD138).

### Thresholds for plasma cells
No single validated ratio exists, and laboratories set their own. Counts on paired slides are expressed as a kappa:lambda ratio, and ratios above 4:1 to 8:1 are commonly treated as kappa restriction in plasma cells. Image analysis of kappa and lambda immunohistochemistry on CD138-positive marrow plasma cells separated 50 myelomas from 50 controls with cut-offs of 0.35 and 5.5 (sensitivity 100%, specificity 98%).{22506669} Modest skewing, just above the reference range, also occurs in reactive plasmacytosis; in that range the plasma cell phenotype (see CD56, CD19 and cyclin D1), serum studies and the clinical setting decide.

### Plasma cell neoplasms
Plasma cell myeloma (WHO 5th edition; multiple myeloma in ICC 2022) and monoclonal gammopathy of undetermined significance (non-IgM MGUS in the WHO 5th edition) are diagnosed with cytoplasmic light chain restriction on CD138-positive cells. Plasmacytoma also requires light chain restriction. Pairing light chains with heavy chain stains (IgG, IgA, IgM, IgD) identifies the isotype of the clone.

### Light chain only and non-secretory myeloma
In 1,027 Mayo Clinic patients with newly diagnosed myeloma, 20% had light chain myeloma and 3% non-secretory myeloma.{12528874} In light chain myeloma the plasma cells show cytoplasmic kappa or lambda without a heavy chain. Many non-secretory myelomas still contain cytoplasmic light chain, so restriction on the trephine can establish clonality when serum and urine studies are negative.

### Lymphomas with plasmacytic differentiation
- Lymphoplasmacytic lymphoma and marginal zone lymphomas (extranodal marginal zone lymphoma of mucosa-associated lymphoid tissue, nodal and splenic marginal zone lymphoma; same names in WHO 5th edition and ICC 2022) often contain monotypic plasma cells that share the light chain of the B-cell component. Restricted plasma cells around reactive follicles are frequently the easiest evidence of clonality in a small biopsy.
- In 27 skin biopsies, two-colour mRNA ISH showed light chain restriction in all 15 evaluable clonal B-cell lesions and in 1 of 11 non-clonal proliferations. In 4 of 5 marginal zone lymphomas the restricted cells were a strongly staining subset consistent with plasmacytic differentiation.{25363373} Primary cutaneous marginal zone lymphoma is named primary cutaneous marginal zone lymphoproliferative disorder in ICC 2022.
- Plasmablastic lymphoma usually shows light chain restriction by immunohistochemistry or flow cytometry, because the cells contain cytoplasmic immunoglobulin (see CD138 and CD79a).

### AL amyloidosis
Kappa and lambda immunohistochemistry on amyloid deposits is unreliable for typing. In 24 endomyocardial biopsies with amyloid, only 7 of 15 cases with a plasma cell dyscrasia stained strongly for the corresponding light chain, and 8 of the 15 stained strongly for transthyretin; mass spectrometry showed light chain amyloid in all 5 of these tested.{21945954} Laser microdissection with mass spectrometry typed amyloid with 100% sensitivity and specificity in a training set of 50 cases and 98% in a validation set of 41 cardiac cases.{19797517} Light chain stains are more useful on the plasma cells than on the deposits.

### Kappa deleting element
The kappa deleting element (KDE) lies downstream of the kappa constant region. Its rearrangement deletes the kappa constant region or the whole J to C kappa region, can remove nonfunctional kappa alleles, and precedes lambda rearrangement.{3126251} KDE rearrangements occur in virtually all lambda-expressing and about a third of kappa-expressing B-cell neoplasms. Monoclonal KDE rearrangements were found in 45% of 96 untreated myelomas and add a PCR target for clonality and measurable residual disease testing that is not affected by somatic hypermutation.{22805350}

## Negative or weak staining
| Diagnosis | Light chain | Other markers |
|---|---|---|
| **B-cell lymphomas** | | |
| Lymphomas without surface light chain by flow cytometry | Light chain negative B cells; all 36 such cases were lymphoma, most often DLBCL{12162683} | CD19, CD20, IGH clonality |
| Small B-cell lymphoma without plasmacytic differentiation | Usually not visible by immunohistochemistry | mRNA ISH, flow cytometry{24124155} |
| Classic Hodgkin lymphoma | Absent in HRS cells | CD30, CD15, PAX5 (weak) |
| **Precursor and reactive B cells** | | |
| B-lymphoblastic leukaemia/lymphoma, haematogones | Surface light chain usually absent | TdT, CD10, CD34 |
| Follicular hyperplasia, subset | Light chain negative B cells in 3 of 101 cases{15923170} | Polyclonal IGH |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Serum immunoglobulin in plasma, oedema and necrotic tissue causes background on protein stains. Count only cells with crisp cytoplasmic staining, or use ISH.
- A polytypic plasma cell population does not exclude a lymphoma or myeloma. A small clone can be hidden among numerous reactive plasma cells, especially in mucosa and in marrow with inflammation.
- A skewed ratio below the threshold in a small biopsy can reflect sampling. Count enough cells on both slides, and compare the same area.
- Absence of surface light chain on B cells by flow cytometry supports lymphoma, since such cases were all lymphoma in one series,{12162683} but light chain negative B cells also expanded in 3 of 101 follicular hyperplasias, 2 of them in patients with HIV infection.{15923170}
- A kappa clone that coexists with polytypic B cells can give a normal overall ratio on flow cytometry. Gate on the aberrant population (for example CD5 or CD10 positive B cells).
- Therapeutic IgG kappa monoclonal antibodies such as daratumumab can appear on serum immunofixation and be mistaken for persistent paraprotein (see CD38).
- Typing amyloid by kappa and lambda immunohistochemistry alone can misclassify the deposit.{21945954}

## Synonyms
[[x-names]]
`,
  sources: {
    "24124155": article({
      pmid: "24124155",
      title:
        "Ultrasensitive RNA in situ hybridization for detection of restricted clonal expression of low-abundance immunoglobulin light chain mRNA in B-cell lymphoproliferative disorders",
      journal: "Am J Clin Pathol",
      year: 2013,
      doi: "10.1309/AJCPJTWK07FSABRJ",
    }),
    "22506669": article({
      pmid: "22506669",
      title: "Immunohistological diagnosis of plasma cell myeloma based on cytoplasmic kappa/lambda ratio of CD138-positive plasma cells",
      journal: "Leuk Lymphoma",
      year: 2012,
      doi: "10.3109/10428194.2012.685734",
    }),
    "12528874": article({
      pmid: "12528874",
      title: "Review of 1027 patients with newly diagnosed multiple myeloma",
      journal: "Mayo Clin Proc",
      year: 2003,
      doi: "10.4065/78.1.21",
    }),
    "25363373": article({
      pmid: "25363373",
      title: "Detection of immunoglobulin light-chain restriction in cutaneous B-cell lymphomas by ultrasensitive bright-field mRNA in situ hybridization",
      journal: "J Cutan Pathol",
      year: 2015,
      doi: "10.1111/cup.12415",
    }),
    "21945954": article({
      pmid: "21945954",
      title: "Strong transthyretin immunostaining: potential pitfall in cardiac amyloid typing",
      journal: "Am J Surg Pathol",
      year: 2011,
      doi: "10.1097/PAS.0b013e3182263d74",
    }),
    "19797517": article({
      pmid: "19797517",
      title: "Classification of amyloidosis by laser microdissection and mass spectrometry-based proteomic analysis in clinical biopsy specimens",
      journal: "Blood",
      year: 2009,
      doi: "10.1182/blood-2009-07-230722",
    }),
    "3126251": article({
      pmid: "3126251",
      title: "The kappa-deleting element. Germline and rearranged, duplicated and dispersed forms",
      journal: "J Exp Med",
      year: 1988,
      doi: "10.1084/jem.167.2.488",
    }),
    "22805350": article({
      pmid: "22805350",
      title:
        "Kappa deleting element as an alternative molecular target for minimal residual disease assessment by real-time quantitative PCR in patients with multiple myeloma",
      journal: "Eur J Haematol",
      year: 2012,
      doi: "10.1111/ejh.12000",
    }),
    "12162683": article({
      pmid: "12162683",
      title: "Lack of surface immunoglobulin light chain expression by flow cytometric immunophenotyping can help diagnose peripheral B-cell lymphoma",
      journal: "Am J Clin Pathol",
      year: 2002,
      doi: "10.1309/57G0-1BNF-KB9R-L4HN",
    }),
    "15923170": article({
      pmid: "15923170",
      title:
        "Expanded populations of surface membrane immunoglobulin light chain-negative B cells in lymph nodes are not always indicative of B-cell lymphoma",
      journal: "Am J Clin Pathol",
      year: 2005,
      doi: "10.1309/5R76B01VCATQLBK6",
    }),
  },
};
