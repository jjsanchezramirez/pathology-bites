import type { Pilot } from "./types";
import { article } from "./sources";

/** Lambda light chain (/m/lambda-light-chain): a drafted marker review, not yet reviewed. */
export const LAMBDA: Pilot = {
  slug: "lambda-light-chain",
  gene: "IGL",
  markdown: `## Overview
Lambda is the second immunoglobulin light chain isotype, encoded by the *IGL* locus on 22q11.2. B cells usually rearrange lambda only after their kappa rearrangements have failed or the kappa locus has been deleted, so lambda-expressing cells are the minority in normal tissue. Lambda is read together with kappa as a surrogate for clonality; the methods, the place of in situ hybridisation (ISH) and the general pitfalls are described on the kappa light chain page. This page covers lambda thresholds, the conditions in which lambda clones predominate, and lambda-specific pitfalls.

## Normal tissue
About one third of plasma cells and mature B cells express lambda, giving a kappa:lambda ratio of roughly 2:1. Lambda-positive plasma cells are scattered among kappa-positive ones in lymph node medullary cords, mucosa and marrow. Interstitial serum immunoglobulin gives the same background as on the kappa slide.

> Polytypic plasma cells on the paired kappa slide are the control. A lambda slide with no positive plasma cells and a kappa slide with many positive cells is a meaningful result only if the lambda stain works on an external control.

## Diagnostic use
### Lambda rearrangement and the kappa locus
Lambda expression is almost always accompanied by inactivation of the kappa locus. In a Southern blot study of B-lineage leukaemias, all 53 lambda-positive chronic B-cell leukaemias had kappa deletions, which were biallelic in 75%, and virtually all deletions were mediated by the kappa deleting element.{7808012} A lambda clone therefore usually carries a clonal kappa deletion, which is why *IGK* clonality assays that include the kappa deleting element detect lambda as well as kappa neoplasms (see kappa light chain).

### Thresholds
- Because lambda cells are normally the minority, any reversal of the ratio is abnormal. Laboratories commonly treat a lambda:kappa ratio above 2:1 to 4:1 (kappa:lambda below 1:2 to 1:4) as lambda restriction in plasma cells, and set their own cut-offs.
- In marrow plasma cells counted on CD38-positive cells by immunohistochemistry, cut-offs of 0.59 and 4.0 for the kappa:lambda ratio separated 19 myelomas from 19 controls with a sensitivity and specificity of 94.7%.{23168070}
- For B cells by flow cytometry, one study of 81 diffuse large B-cell lymphomas defined restriction as a kappa:lambda ratio below 0.5 or above 3 in the gated population; 22% did not meet it.{34707034}
- The same lambda-dominant ratio means more in a site with few plasma cells than in one with a dense reactive infiltrate, where a clone is diluted.

### ISH and immunohistochemistry
Two-colour chromogenic ISH for kappa and lambda mRNA was applied to 79 B-cell lymphomas and classified 39 as kappa, 29 as lambda and 9 as indeterminate. Of the 70 restricted cases, 69 agreed with flow cytometry or immunohistochemistry.{25047073}

ISH avoids serum background and detects the low mRNA levels of B cells without plasmacytic differentiation.

### AL amyloidosis
- Systemic AL amyloidosis (immunoglobulin light chain amyloidosis in the WHO 5th edition) is predominantly lambda. Of 39 AL clones sequenced in one series, 32 used lambda variable genes and 7 kappa.{10468868}
- Clones derived from the lambda VI germline gene (*IGLV6*) presented with dominant renal involvement, while clones from other lambda donors often presented with cardiac or other organ involvement.{10468868}
- Localised AL amyloidosis differs: in 18 nodular pulmonary amyloidomas typed by mass spectrometry, 12 were kappa, 4 lambda and 2 mixed, and 13 also contained heavy chain.{23282974}
- Light chain staining of the deposits is imperfect. In 170 renal amyloidoses typed by laser microdissection and mass spectrometry, kappa and lambda immunofluorescence identified immunoglobulin-derived amyloid with a sensitivity of 84.6% and a specificity of 92.4%, and called 5 AA amyloidoses light chain amyloid.{31447055}

### POEMS syndrome
- In 87 patients with POEMS syndrome (grouped with plasma cell neoplasms with associated paraneoplastic syndrome in the WHO 5th edition), monotypic plasma cells were found in 44 of 67 pretreatment marrows, and 91% of the clones were lambda.{21385854}
- The monotypic plasma cells lay in a background of increased polytypic plasma cells, and lymphoid aggregates were rimmed by plasma cells in almost all cases with aggregates.{21385854}
- A lambda population in a marrow with these features and a peripheral neuropathy suggests POEMS syndrome.

### B-cell lymphomas
- Mantle cell lymphoma (same name in WHO 5th edition and ICC 2022) expresses lambda more often than most B-cell lymphomas. In 12 mantle cell lymphomas, 10 were lambda positive, and 9 of these 10 had a monoclonal kappa deleting element rearrangement by PCR.{10613459}
- Lymphoplasmacytic lymphoma and marginal zone lymphomas can be kappa or lambda; the plasma cells and B cells of one lymphoma share the same light chain (see kappa light chain).
- In KSHV/HHV8-associated multicentric Castleman disease, the plasmablasts are IgM lambda but usually polyclonal (see HHV8).

### Flow cytometric gating
- Light chain ratios are calculated on a gate, so the result depends on what the gate contains.
- A small lambda clone among polytypic B cells can leave the total ratio normal; gating on an aberrant subset (CD5, CD10, bright or dim CD20, or a distinct scatter population) shows it.
- Plasma cells are assessed with cytoplasmic staining on a CD38 and CD138 gate, since their surface light chain is scant (see CD38 and CD138).
- Non-specific binding of light chain antibodies by Fc receptors on monocytes and activated cells, or immunoglobulin adsorbed from serum, can give apparent dual staining. Washing before staining and tight B-cell gating reduce it.

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A lambda-predominant ratio does not always mean a clone. KSHV/HHV8-associated plasmablasts are uniformly lambda yet usually polyclonal (see HHV8), and lambda restriction in that setting needs molecular confirmation.
- In POEMS syndrome the monotypic plasma cells sit among increased polytypic plasma cells,{21385854} and in AL amyloidosis the clone is often small, so the overall ratio can look normal. Count the plasma cells nearest to the amyloid or the lymphoid aggregates, or use flow cytometry.
- Lambda immunohistochemistry or immunofluorescence on amyloid deposits can be weak, equivocal or wrong; type the amyloid by mass spectrometry when available.{31447055}
- Localised amyloid, unlike systemic AL amyloidosis, is more often kappa and can contain mixed light and heavy chains.{23282974}
- A B-cell lymphoma can fail to show a restricted ratio by flow cytometry: 18 of 81 diffuse large B-cell lymphomas (22%) did so in one series.{34707034} Light chain negative B-cell populations are discussed on the kappa light chain page.
- A lambda stain that is negative in plasma cells while kappa is strongly positive is restriction only if the lambda stain works on a control.

## Synonyms
[[x-names]]
`,
  sources: {
    "7808012": article({
      pmid: "7808012",
      title: "Detection of immunoglobulin kappa light-chain gene rearrangement patterns by Southern blot analysis",
      journal: "Leukemia",
      year: 1994,
      doi: null,
    }),
    "23168070": article({
      pmid: "23168070",
      title: "Immunohistological analysis in diagnosis of plasma cell myeloma based on cytoplasmic kappa/lambda ratio of CD38-positive plasma cells",
      journal: "Hematology",
      year: 2012,
      doi: "10.1179/1024533212Z.000000000146",
    }),
    "34707034": article({
      pmid: "34707034",
      title: "Clinicopathological analysis of diffuse large B-cell lymphoma lacking surface immunoglobulin light chain restriction on flow cytometry",
      journal: "J Clin Exp Hematop",
      year: 2022,
      doi: "10.3960/jslrt.21017",
    }),
    "25047073": article({
      pmid: "25047073",
      title: "Kappa and lambda light chain mRNA in situ hybridization compared to flow cytometry and immunohistochemistry in B cell lymphomas",
      journal: "Diagn Pathol",
      year: 2014,
      doi: "10.1186/1746-1596-9-144",
    }),
    "10468868": article({
      pmid: "10468868",
      title:
        "Clonal immunoglobulin light chain variable region germline gene use in AL amyloidosis: association with dominant amyloid-related organ involvement and survival after stem cell transplantation",
      journal: "Br J Haematol",
      year: 1999,
      doi: "10.1046/j.1365-2141.1999.01591.x",
    }),
    "23282974": article({
      pmid: "23282974",
      title:
        "Nodular pulmonary amyloidosis is characterized by localized immunoglobulin deposition and is frequently associated with an indolent B-cell lymphoproliferative disorder",
      journal: "Am J Surg Pathol",
      year: 2013,
      doi: "10.1097/PAS.0b013e318272fe19",
    }),
    "31447055": article({
      pmid: "31447055",
      title:
        "The sensitivity and specificity of the routine kidney biopsy immunofluorescence panel are inferior to diagnosing renal immunoglobulin-derived amyloidosis by mass spectrometry",
      journal: "Kidney Int",
      year: 2019,
      doi: "10.1016/j.kint.2019.05.027",
    }),
    "21385854": article({
      pmid: "21385854",
      title:
        "Bone marrow histopathology in POEMS syndrome: a distinctive combination of plasma cell, lymphoid, and myeloid findings in 87 patients",
      journal: "Blood",
      year: 2011,
      doi: "10.1182/blood-2010-11-316935",
    }),
    "10613459": article({
      pmid: "10613459",
      title: "Immunoglobulin light chain kappa deletion rearrangement as a marker of clonality in mantle cell lymphoma",
      journal: "Leuk Lymphoma",
      year: 1999,
      doi: "10.3109/10428199909145958",
    }),
  },
};
