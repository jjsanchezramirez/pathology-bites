import type { Pilot } from "./types";
import { article } from "./sources";

/** CD42b (/m/cd42b): a drafted marker review, not yet reviewed. */
export const CD42b: Pilot = {
  slug: "cd42b",
  gene: "GP1BA",
  markdown: `## Overview
CD42b is glycoprotein Ib alpha (GPIbα), encoded by *GP1BA* on 17p13. It is the ligand-binding subunit of the GPIb-IX-V complex, in which it is disulfide-linked to GPIbβ (CD42c) and associated with GPIX (CD42a) and GPV (CD42d). GPIbα binds von Willebrand factor, thrombospondin, P-selectin, integrin αMβ2 and several coagulation factors, and it anchors the complex to filamin A in the cytoskeleton.{23929303} Expression is restricted to megakaryocytes and platelets. CD42b appears later in megakaryocytic maturation than CD41 and CD61 (see CD61), so the earliest precursors can lack it. On core biopsy sections it marks megakaryocytes for counting and morphology and identifies megakaryoblasts in acute megakaryoblastic leukaemia.

## Normal tissue
Maturing and mature megakaryocytes show cytoplasmic and membranous staining, and nuclei are negative. Platelets stain in sinusoids, vessels and clot. In cultures of cord blood CD34-positive cells, GPIIb (CD41) was already present on immature CD34-positive cells, whereas GPIb-IX appeared on day 3 and only after megakaryocytic cytokines were added. GPV followed a day later and at first lay mainly in the cytoplasm.{11110688} Erythroid and granulocytic precursors, lymphocytes, plasma cells, mast cells and macrophages are negative. CD42b is not part of the αvβ3 integrin that osteoclasts carry,{8344953} so osteoclasts, which stain for CD61, are not expected to stain for CD42b.

> Megakaryocytes and platelets in the same section are the internal positive control. A section without platelet staining should not be reported as negative.

## Diagnostic use
### Megakaryocytes on trephine sections
- CD42b is used in the same settings as CD61: counting megakaryocytes, showing clusters and paratrabecular or intrasinusoidal location in myeloproliferative neoplasms, and finding micromegakaryocytes in myelodysplastic neoplasms. The morphological criteria for these settings are given under CD61.
- In 25 trephines with chronic myelomonocytic leukaemia, CD42b made the small dwarf megakaryocytes of this disease easier to detect. It did not separate them reliably from the small megakaryocytes of chronic myeloid leukaemia.{17041567}
- Because GPIb appears after GPIIb/IIIa,{11110688} the earliest megakaryocytic precursors can be weaker with CD42b than with CD61. In a marrow with many very small megakaryocytic cells, both stains are used.

### Acute megakaryoblastic leukaemia
- In 32 paediatric acute megakaryoblastic leukaemias (AMKL), CD42b was positive in 90.6% of core biopsies, CD61 in 78.1% and von Willebrand factor in 62.5%. CD42b and CD61 together detected 93.6%, and von Willebrand factor never stained a case negative for both. The authors recommended CD42b as the first-line marker, with CD61 for cases negative for CD42b.{30052718}
- Megakaryoblasts are MPO negative, CD34 is positive in about half, and CD45 is weak or negative. Marrow fibrosis often limits the aspirate, so staining of the core decides lineage in many cases. The WHO 5th edition classification and the ICC 2022 placement of AMKL are summarised under CD61.
- In a national series of 53 cases, 23 adults and 30 children, adult AMKL often carried cytogenetic changes typical of secondary leukaemia and had a very poor outcome. Children with t(1;22) had a lower marrow blast percentage, sometimes with no megakaryoblastic marrow involvement, but always showed dysmegakaryopoiesis with micromegakaryocytes.{12691142} This translocation produces *RBM15*::*MRTFA*, which the WHO 5th edition lists as a defining genetic abnormality of AML in which blasts may be below 20%.

### Myeloid proliferations associated with Down syndrome
- In 62 children studied by flow cytometry, blasts of transient abnormal myelopoiesis and of AMKL in Down syndrome shared a profile: CD33, CD38, CD117, CD7, CD36, CD71 and CD42b positive, CD4 dim, and CD13, CD34 and CD56 variable. Non-Down syndrome cases of myelodysplastic syndrome, juvenile myelomonocytic leukaemia, erythroid leukaemia and AMKL did not show this profile.{15858703}
- CD34 was positive in 93% of transient abnormal myelopoiesis and 50% of Down syndrome AMKL.{15858703}
- The WHO 5th names are transient abnormal myelopoiesis and myeloid leukaemia associated with Down syndrome; the ICC 2022 uses equivalent terms (not checked).

### Flow cytometry
- CD42b is part of most AML panels together with CD41 and CD61.
- Platelets that adhere to blasts give false positivity for platelet glycoproteins. In a study of CD41a, adherent platelets explained the flow signal in 85% of 37 positive AMLs.{1349244}
- Adherent platelets carry CD42b as well, so a CD42b signal on blasts is confirmed by cytoplasmic staining, by morphology or on the biopsy.

### Bernard-Soulier syndrome
Bernard-Soulier syndrome is a rare inherited bleeding disorder with a low count of abnormally large platelets and absent or defective surface GPIb-IX-V. The genetic causes are multiple and the clinical phenotype varies.{23929303} Flow cytometry shows reduced CD42b and CD42a on platelets with preserved CD41 and CD61, and platelets do not agglutinate with ristocetin. The genes involved are *GP1BA*, *GP1BB* and *GP9*.

## Negative or weak staining
| Diagnosis | CD42b | Other markers |
|---|---|---|
| **Megakaryocytic lineage** | | |
| Acute megakaryoblastic leukaemia, CD42b-negative cases | Negative in 9.4% of 32 paediatric cases{30052718} | CD61{30052718} |
| Earliest megakaryocytic precursors | Weak or absent{11110688} | CD61, CD41 |
| **Other acute leukaemias** | | |
| AML without megakaryocytic differentiation | Negative in blasts; false surface signal from adherent platelets by flow{1349244} | CD34, CD117, MPO |
| Acute erythroid leukaemia | Negative | E-cadherin, CD71 |
| **Inherited platelet disorders** | | |
| Bernard-Soulier syndrome | Absent or reduced on platelets by flow{23929303} | CD41, CD61 preserved |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- A negative CD42b does not exclude AMKL, because early megakaryoblasts can lack GPIb. Add CD61.{30052718}{11110688}
- Platelets adhering to blasts give false positivity for platelet glycoproteins by flow cytometry, as shown for CD41a,{1349244} and the same applies to CD42b. In sections, platelets lying over other cells can imitate membranous staining.
- Dwarf megakaryocytes highlighted by CD42b are not specific to one disease; they occur in chronic myelomonocytic leukaemia, chronic myeloid leukaemia and myelodysplastic neoplasms.{17041567}
- Micromegakaryocytes can be CD34 positive (see CD34) and resemble blasts on a CD34 stain. A serial CD42b or CD61 section identifies them.
- Multinucleated osteoclasts on bone surfaces are CD61 positive{8344953} and should be distinguished from megakaryocytes; CD42b is the more lineage-restricted of the two.

## Synonyms
[[x-names]]
`,
  sources: {
    "23929303": article({
      pmid: "23929303",
      title: "Bernard-Soulier syndrome: an update",
      journal: "Semin Thromb Hemost",
      year: 2013,
      doi: "10.1055/s-0033-1353390",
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
    "17041567": article({
      pmid: "17041567",
      title: "Chronic myelomonocytic leukemia: The role of bone marrow biopsy immunohistology",
      journal: "Mod Pathol",
      year: 2006,
      doi: "10.1038/modpathol.3800707",
    }),
    "30052718": article({
      pmid: "30052718",
      title: "The Comparative Sensitivity of Immunohistochemical Markers of Megakaryocytic Differentiation in Acute Megakaryoblastic Leukemia",
      journal: "Am J Clin Pathol",
      year: 2018,
      doi: "10.1093/ajcp/aqy074",
    }),
    "12691142": article({
      pmid: "12691142",
      title:
        "Acute megakaryoblastic leukaemia: a national clinical and biological study of 53 adult and childhood cases by the Groupe Français d'Hématologie Cellulaire (GFHC)",
      journal: "Leuk Lymphoma",
      year: 2003,
      doi: "10.1080/1042819021000040279",
    }),
    "15858703": article({
      pmid: "15858703",
      title:
        "Immunophenotype of Down syndrome acute myeloid leukemia and transient myeloproliferative disease differs significantly from other diseases with morphologically identical or similar blasts",
      journal: "Klin Padiatr",
      year: 2005,
      doi: "10.1055/s-2005-836510",
    }),
    "1349244": article({
      pmid: "1349244",
      title: "False-positive flow cytometric platelet glycoprotein IIb/IIIa expression in myeloid leukemias secondary to platelet adherence to blasts",
      journal: "Blood",
      year: 1992,
      doi: null,
    }),
  },
};
