import type { Pilot } from "./types";
import { article } from "./sources";

/** CD61 (/m/cd61): a drafted marker review, not yet reviewed. */
export const CD61: Pilot = {
  slug: "cd61",
  gene: "ITGB3",
  markdown: `## Overview
CD61 is integrin beta 3, also called platelet glycoprotein IIIa (GPIIIa), encoded by *ITGB3* on 17q21. It pairs with integrin alpha IIb (CD41, encoded by *ITGA2B*) to form the platelet fibrinogen receptor GPIIb/IIIa (αIIbβ3), and with integrin alpha v (CD51) to form the vitronectin receptor (αvβ3), which is present outside the megakaryocytic lineage.{21917754} In haematopathology CD61 marks the megakaryocytic lineage from early precursors to platelets. On trephine sections it is used to count megakaryocytes, to show their size, nuclear shape and distribution, and to identify megakaryoblasts. The αvβ3 form accounts for staining of osteoclasts. CD42b (see CD42b) marks a later stage of the same lineage.

## Normal tissue
Megakaryocytes at all stages of maturation show cytoplasmic and membranous staining, and nuclei are negative. Platelets stain in sinusoids, vessels and clot. In cultures of cord blood CD34-positive cells, GPIIb (CD41) was already present on immature CD34-positive cells before megakaryocytic cytokines were added, while the GPIb-IX-V complex appeared only after induction.{11110688} The GPIIb/IIIa complex is therefore an earlier lineage marker than CD42b. Osteoclasts carry αvβ3 and stain for CD61, but GPIIb was undetectable on purified osteoclast membranes.{8344953} Erythroid and granulocytic precursors, lymphocytes, plasma cells and mast cells are negative. In normal marrow megakaryocytes lie singly, often next to sinusoids and away from bone trabeculae.

> Megakaryocytes and platelets in the same section are the internal positive control. A section that shows no platelet staining in sinusoids or clot should not be reported as negative.

## Diagnostic use
### Megakaryocytes in myelodysplastic neoplasms
- CD61 shows small and hypolobated megakaryocytes that are easily missed on H&E, and separates micromegakaryocytes from blasts and erythroid precursors of similar size.
- In trephines from 40 patients with myelodysplastic syndromes, megakaryocytes were increased in 31, mostly as micromegakaryocytes. A formalin-resistant CD61 antibody (Y2/51) identified more immature megakaryocytic cells than PAS, and the precursor pool was expanded in 32 patients. Micromegakaryocytes in MDS were more pleomorphic, with a more abnormal nuclear to cytoplasmic ratio, than the small megakaryocytes of CML.{2030148}
- Dysplasia is still judged on morphology. CD61 makes the population easier to find and count but does not separate dysplastic from reactive forms by itself.

### Megakaryocytes in myeloproliferative neoplasms
- Essential thrombocythaemia (ET) shows large to giant megakaryocytes with hyperlobulated (staghorn) nuclei, lying loosely or in loose groups, without a significant increase in reticulin. Prefibrotic and fibrotic primary myelofibrosis (PMF) show dense clusters of atypical megakaryocytes with abnormal nuclear to cytoplasmic ratio, hyperchromatic bulbous (cloud-like) nuclei, naked nuclei and paratrabecular or intrasinusoidal location. Polycythaemia vera shows megakaryocytes of mixed sizes in loose clusters within a panmyelosis.
- In 272 patients with thrombocythaemia, a discriminant analysis of bone marrow features separated true ET from prefibrotic and early fibrotic PMF with more than 96% correct classification. The decisive variables were fibre content, the number of megakaryocytes, bulbous nuclei, the degree of lobulation and giant forms.{12507288}
- Megakaryocytic activation, defined as emperipolesis with clustering and collagen fibres around megakaryocytes, was absent in ET and predicted fibrotic progression in polycythaemia vera and in early or prefibrotic PMF among 286 patients.{33543865}
- CD61 or CD42b shows clusters (three or more megakaryocytes in contact) and abnormal topography more clearly than H&E. Fibrosis is graded on the reticulin stain.

### Acute megakaryoblastic leukaemia
- The WHO 5th edition places acute megakaryoblastic leukaemia (AMKL) among AML defined by differentiation, with at least 20% blasts showing megakaryocytic differentiation. The diagnosis applies only after AML with defining genetic abnormalities (such as *RBM15*::*MRTFA*, *KMT2A*, *NUP98* or *MECOM* rearrangement, which can have megakaryoblastic morphology), AML myelodysplasia-related, myeloid leukaemia associated with Down syndrome and myeloid neoplasm post cytotoxic therapy are excluded. The ICC 2022 classifies such cases as AML, not otherwise specified (ICC placement not checked against the ICC text).
- Marrow fibrosis often prevents a representative aspirate, so immunohistochemistry on the core biopsy is central. Megakaryoblasts are MPO negative (see MPO), CD34 is positive in about half and CD45 is weak or negative.
- In 32 paediatric AMKL biopsies, CD42b was positive in 90.6%, CD61 in 78.1% and von Willebrand factor in 62.5%. The two glycoproteins together detected 93.6%, and von Willebrand factor was never positive when both were negative.{30052718} CD61 is used with CD42b, not alone.

### Myeloid proliferations associated with Down syndrome
Transient abnormal myelopoiesis and myeloid leukaemia associated with Down syndrome carry *GATA1* exon 2 or 3 mutations, and the blasts often show megakaryocytic differentiation; in myeloid leukaemia associated with Down syndrome the blast count may be below 20%. These are the WHO 5th names; the ICC uses equivalent terms (not checked). In 45 children with AMKL, blasts were more immature by morphology and immunophenotype in Down syndrome than in other children, and 10-year overall survival was similar, at 79% and 76%.{18275433} CD61 and CD42b on the trephine are read with CD117 and CD34 (see CD42b for the flow cytometry profile).

### Flow cytometry
Platelets adhere to blasts and produce false surface positivity for platelet glycoproteins. Among more than 1,000 AMLs, 38% were CD41a positive by flow cytometry. In 37 of them studied in parallel on cytospins, the signal came from adherent platelets in 85%, and only 15% showed true diffuse membrane and cytoplasmic staining.{1349244} Cytoplasmic CD61 can precede surface expression: in one AML with agranular MPO-negative blasts, CD61 was found on fixed smears and after permeabilisation.{10550559} Cytoplasmic CD41 or CD61 is therefore read together with surface staining.

### Glanzmann thrombasthenia
Glanzmann thrombasthenia is an autosomal recessive bleeding disorder caused by a quantitative or qualitative defect of αIIbβ3 from *ITGA2B* or *ITGB3* variants, in which platelets fail to aggregate with physiological agonists. *ITGB3* defects can also affect αvβ3 in other tissues.{21917754} Platelet count and size are normal, and flow cytometry shows absent or reduced CD41 and CD61 on platelets in the quantitative types.

## Negative or weak staining
| Diagnosis | CD61 | Other markers |
|---|---|---|
| **Megakaryocytic lineage** | | |
| Acute megakaryoblastic leukaemia, CD61-negative cases | Negative in 21.9% of 32 paediatric cases{30052718} | CD42b{30052718} |
| **Other acute leukaemias** | | |
| AML without megakaryocytic differentiation | Negative in blasts; false surface signal from adherent platelets by flow{1349244} | CD34, CD117, MPO |
| Acute erythroid leukaemia | Negative | E-cadherin, CD71 |
| B- and T-lymphoblastic leukaemia | Negative | TdT, CD19, PAX5, CD3 |
| **Inherited platelet disorders** | | |
| Glanzmann thrombasthenia | Absent or reduced on platelets by flow{21917754} | CD42b preserved |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Osteoclasts stain for CD61 through αvβ3 and lack GPIIb.{8344953} Multinucleated cells on bone surfaces are osteoclasts, not megakaryocytes; CD42b separates the two.
- Platelets adhering to blasts give false GPIIb/IIIa (CD41a) positivity by flow cytometry.{1349244} Platelets lying over cells in a section can imitate membranous staining.
- Micromegakaryocytes can be CD34 positive in myelodysplastic and myeloproliferative neoplasms (see CD34) and then resemble blasts on a CD34 stain. A serial CD61 section identifies them.
- A negative CD61 does not exclude AMKL. Add CD42b, which was the more sensitive marker in one series.{30052718}
- Megakaryocytes increase and cluster in reactive states such as immune thrombocytopenia and regeneration after chemotherapy. Clustering and atypia on CD61 are interpreted with the blood count, reticulin and driver mutation status.

## Synonyms
[[x-names]]
`,
  sources: {
    "21917754": article({
      pmid: "21917754",
      title: "Glanzmann thrombasthenia: a review of ITGA2B and ITGB3 defects with emphasis on variants, phenotypic variability, and mouse models",
      journal: "Blood",
      year: 2011,
      doi: "10.1182/blood-2011-07-365635",
    }),
    "11110688": article({
      pmid: "11110688",
      title: "The alpha(IIb)beta(3) integrin and GPIb-V-IX complex identify distinct stages in the maturation of CD34(+) cord blood cells to megakaryocytes",
      journal: "Blood",
      year: 2000,
      doi: null,
    }),
    "8344953": article({
      pmid: "8344953",
      title: "Biochemical characterization of human osteoclast integrins. Osteoclasts express alpha v beta 3, alpha 2 beta 1, and alpha v beta 1 integrins",
      journal: "J Biol Chem",
      year: 1993,
      doi: null,
    }),
    "2030148": article({
      pmid: "2030148",
      title: "Dysmegakaryopoiesis in myelodysplastic syndromes (MDS): an immunomorphometric study of bone marrow trephine biopsy specimens",
      journal: "J Clin Pathol",
      year: 1991,
      doi: "10.1136/jcp.44.4.300",
    }),
    "12507288": article({
      pmid: "12507288",
      title:
        "Diagnostic differentiation of essential thrombocythaemia from thrombocythaemias associated with chronic idiopathic myelofibrosis by discriminate analysis of bone marrow features: a clinicopathological study on 272 patients",
      journal: "Histol Histopathol",
      year: 2003,
      doi: "10.14670/HH-18.93",
    }),
    "33543865": article({
      pmid: "33543865",
      title: "Bone marrow megakaryocytic activation predicts fibrotic evolution of Philadelphia-negative myeloproliferative neoplasms",
      journal: "Haematologica",
      year: 2021,
      doi: "10.3324/haematol.2020.264143",
    }),
    "30052718": article({
      pmid: "30052718",
      title: "The Comparative Sensitivity of Immunohistochemical Markers of Megakaryocytic Differentiation in Acute Megakaryoblastic Leukemia",
      journal: "Am J Clin Pathol",
      year: 2018,
      doi: "10.1093/ajcp/aqy074",
    }),
    "18275433": article({
      pmid: "18275433",
      title: "Acute megakaryoblastic leukaemia (AMKL) in children: a comparison of AMKL with and without Down syndrome",
      journal: "Br J Haematol",
      year: 2008,
      doi: "10.1111/j.1365-2141.2007.06971.x",
    }),
    "1349244": article({
      pmid: "1349244",
      title: "False-positive flow cytometric platelet glycoprotein IIb/IIIa expression in myeloid leukemias secondary to platelet adherence to blasts",
      journal: "Blood",
      year: 1992,
      doi: null,
    }),
    "10550559": article({
      pmid: "10550559",
      title: "Intracellular expression of CD61 precedes surface expression",
      journal: "Ann Hematol",
      year: 1999,
      doi: "10.1007/s002770050601",
    }),
  },
};
