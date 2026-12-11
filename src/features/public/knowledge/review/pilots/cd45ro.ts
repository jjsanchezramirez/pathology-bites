import type { Pilot } from "./types";
import { article } from "./sources";

/** CD45RO (/m/cd45ro): a drafted marker review, not yet reviewed. */
export const CD45RO: Pilot = {
  slug: "cd45ro",
  gene: "PTPRC",
  markdown: `## Overview
CD45RO is the smallest isoform of CD45 (leukocyte common antigen), the transmembrane tyrosine phosphatase encoded by *PTPRC* on 1q31. It arises when all three alternatively spliced extracellular exons are skipped, giving a protein of about 180 kDa. The monoclonal antibody UCHL1 was raised against a 180 to 185 kDa antigen on thymocytes, a subset of resting CD4 and CD8 T cells, activated T cells and myeloid cells, and does not stain normal B cells or NK cells.{2423439} The UCHL1 antigen was later shown to be part of CD45.{2953677} UCHL1 works in formalin-fixed, paraffin-embedded tissue and was a standard paraffin T-cell marker in the late 1980s and 1990s. It has since been replaced by CD3 (see CD3). See CD45 for the pan-isoform antibody and for CD45RA.

## Normal tissue
Membranous staining of most thymocytes and of the antigen-experienced (memory) fraction of peripheral T cells. Naive T cells express the high molecular weight isoforms instead. When naive CD45R-positive, UCHL1-negative T cells were activated in culture, more than 90% became UCHL1 positive and CD45R negative within 7 days. The change went in one direction only, and the UCHL1-positive cells gave almost all the secondary proliferative response to a recall alloantigen.{2965180} In lymph node and tonsil, T cells of the paracortex, interfollicular zones and germinal centres stain. Myeloid cells are positive.{2423439} With clone A6, which gives a similar pattern to UCHL1, most T cells, macrophages and Langerhans cells were positive.{1825147} B cells, plasma cells, NK cells and non-haematopoietic tissues are negative.{2423439}

> Paracortical T cells are the internal positive control. Germinal centre B cells and mantle cells are the internal negative control, with scattered positive T cells among them.

## Diagnostic use
### Paraffin T-cell marker in older practice
- In 24 T-cell lymphomas previously typed on frozen sections, UCHL1 and MT1 were comparable and reliable markers of the neoplastic cells in paraffin sections.{3546052}
- In 81 non-Hodgkin lymphomas characterised on frozen sections, all 33 T-cell lymphomas reacted with MT1, UCHL1 or both. None of the B-cell or T-cell associated antibodies tested was entirely lineage specific.{3052023}
- In 174 B5-fixed lymphoid and haematopoietic proliferations, UCHL1 stained the T-cell areas of reactive nodes, 78% of T-cell lymphomas and 2% of B-cell neoplasms.{2403743}

### Peripheral T-cell lymphomas
In 77 peripheral T-cell lymphomas, UCHL1 stained 69%, the CD43 antibody L60 stained 90% and one or both stained 95%. L60 labelled more tumour cells than UCHL1 in 37% of cases, mainly because it stained the large neoplastic cells better, while UCHL1 was the better marker in 10%.{1827236} A peripheral T-cell lymphoma that is UCHL1 negative is therefore common, particularly with large cell cytology. Clone A6 stained 31 of 34 peripheral T-cell lymphomas and 12 of 18 CD30-positive (Ki-1) lymphomas.{1825147} By flow cytometry, most mature T-cell neoplasms have a memory phenotype, with CD45RO and without CD45RA.

### B-cell lymphomas and Hodgkin lymphoma
- UCHL1 stained 3 of 39 (8%) B-cell lymphomas, all of large cell type, in one series{1827236} and 2% of B-cell neoplasms in another.{2403743} Clone A6 labelled 3 of 47 B-cell lymphomas and leukaemias; hairy cell leukaemia and myeloma were negative.{1825147}
- Reed-Sternberg cells were UCHL1 negative in 75% of cases of Hodgkin lymphoma and occasionally positive in the rest.{2403743} In another series, L60 and UCHL1 stained Reed-Sternberg cells in 3 cases of nodular sclerosis.{1827236}
- In T-cell/histiocyte-rich large B-cell lymphoma, UCHL1 shows the dense background of reactive T cells around the scattered large B cells.

### Myeloid and histiocytic neoplasms
CD45RO is expressed by myeloid cells,{2423439} and its use in the old paraffin T-cell panel led to errors with myeloid tumours. One of 15 acute myeloid leukaemias was UCHL1 positive in a B5-fixed series.{2403743} In specific cutaneous infiltrates from 26 patients with myeloid leukaemia, aberrant expression of T-cell markers such as CD45RO was a diagnostic pitfall, and the combination of lysozyme, myeloperoxidase, CD45, CD43 and CD74 favoured the diagnosis.{10365929} With clone A6, all Langerhans cell and non-Langerhans cell histiocytoses tested and monocytic leukaemias with a mature phenotype were positive.{1825147} A CD45RO-positive, CD3-negative infiltrate should therefore be stained for myeloperoxidase, lysozyme, CD68, CD163, CD117 and CD34 (see myeloperoxidase, lysozyme, CD43).

### Why CD3 replaced CD45RO
CD45RO marks a state of activation rather than a lineage. Naive T cells and some peripheral T-cell lymphomas lack it, and acute lymphoblastic leukaemias were negative in one series.{2403743} Myeloid cells, histiocytes and some B-cell lymphomas express it. In 111 diffuse aggressive non-Hodgkin lymphomas, L26 (CD20) and polyclonal CD3 were the most sensitive (more than 95%) and most specific (100%) antibodies among eight paraffin B-cell and T-cell markers that included UCHL1, and assigned lineage correctly in 95% of cases. Adding the other antibodies did not increase the number of correctly assigned cases.{8085550} CD3, supplemented by CD2, CD5, CD7, CD4 and CD8, is now the standard T-cell panel, and CD45RO is used mainly in flow cytometry and research on T-cell subsets.

## Negative or weak staining
| Diagnosis | CD45RO (UCHL1) | Other markers |
|---|---|---|
| **T-cell lymphomas** | | |
| Peripheral T-cell lymphoma | Negative in 31% of 77{1827236} | CD3, CD2, CD5, CD43{1827236} |
| T-cell lymphomas, B5-fixed | Negative in 22%{2403743} | CD3, CD43 |
| **B-cell and Hodgkin lymphomas** | | |
| B-cell lymphoma | Positive in 2%{2403743} to 8%, large cell types only{1827236} | CD20, PAX5, CD79a |
| Hairy cell leukaemia and plasma cell myeloma | Negative with clone A6{1825147} | CD20, annexin A1; CD138, light chains |
| Hodgkin and Reed-Sternberg cells | Negative in 75% of cases{2403743} | CD30, CD15, PAX5 (weak) |
| **Myeloid neoplasms** | | |
| Acute myeloid leukaemia | Positive in 1 of 15{2403743} | Myeloperoxidase, CD117, CD34 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- CD45RO is not T-cell specific. Myeloid cells, histiocytes and Langerhans cells stain,{2423439}{1825147} and myeloid leukaemia infiltrates in skin can be mistaken for T-cell lymphoma on the strength of CD45RO.{10365929}
- Granulocytes and monocytes in blood, marrow and inflamed tissue stain. In a marrow or a necrotic or inflamed specimen, positive myeloid cells can be mistaken for a T-cell infiltrate.{2423439}
- A negative result does not exclude T-cell lymphoma. About a third of peripheral T-cell lymphomas lack UCHL1 staining, especially large cell types.{1827236}
- Acute leukaemias, lymphoblastic ones included, were UCHL1 negative in one series.{2403743} CD45RO does not help with T-lymphoblastic leukaemia/lymphoma; TdT, CD1a, CD99 and cytoplasmic CD3 are used.
- Large B-cell lymphomas occasionally stain.{1827236} Confirm lineage with CD20, PAX5 and CD3.
- In tumours rich in reactive T cells, such as T-cell/histiocyte-rich large B-cell lymphoma and classic Hodgkin lymphoma, most CD45RO-positive cells are background T cells. Score only the atypical cells.

## Synonyms
[[x-names]]
`,
  sources: {
    "2423439": article({
      pmid: "2423439",
      title: "Functional subsets of human helper-inducer cells defined by a new monoclonal antibody, UCHL1",
      journal: "Immunology",
      year: 1986,
      doi: null,
    }),
    "2953677": article({
      pmid: "2953677",
      title: "Human T cell subsets",
      journal: "Immunol Lett",
      year: 1987,
      doi: "10.1016/0165-2478(87)90001-0",
    }),
    "2965180": article({
      pmid: "2965180",
      title: "Loss of CD45R and gain of UCHL1 reactivity is a feature of primed T cells",
      journal: "J Immunol",
      year: 1988,
      doi: null,
    }),
    "1825147": article({
      pmid: "1825147",
      title: "A6, a new 45RO monoclonal antibody for immunostaining of paraffin-embedded tissues",
      journal: "Am J Clin Pathol",
      year: 1991,
      doi: "10.1093/ajcp/95.2.188",
    }),
    "3546052": article({
      pmid: "3546052",
      title: "An immunocytochemical study of T-cell lymphomas using monoclonal and polyclonal antibodies effective in routinely fixed wax embedded tissues",
      journal: "Histopathology",
      year: 1986,
      doi: "10.1111/j.1365-2559.1986.tb02568.x",
    }),
    "3052023": article({
      pmid: "3052023",
      title: "Paraffin section immunophenotyping of non-Hodgkin's lymphoma, using a panel of monoclonal antibodies",
      journal: "Am J Clin Pathol",
      year: 1988,
      doi: "10.1093/ajcp/90.5.564",
    }),
    "2403743": article({
      pmid: "2403743",
      title: "Detection of B- and T-cells in paraffin-embedded tissue sections. Diagnostic utility of commercially obtained 4KB5 and UCHL-1",
      journal: "Am J Clin Pathol",
      year: 1990,
      doi: "10.1093/ajcp/93.1.58",
    }),
    "1827236": article({
      pmid: "1827236",
      title: "Leu-22 (L60). A more sensitive marker than UCHL1 for peripheral T-cell lymphomas, particularly large-cell types",
      journal: "Am J Clin Pathol",
      year: 1991,
      doi: "10.1093/ajcp/95.5.696",
    }),
    "10365929": article({
      pmid: "10365929",
      title:
        "Specific cutaneous infiltrates in patients with myelogenous leukemia: a clinicopathologic study of 26 patients with assessment of diagnostic criteria",
      journal: "J Am Acad Dermatol",
      year: 1999,
      doi: "10.1016/s0190-9622(99)70086-1",
    }),
    "8085550": article({
      pmid: "8085550",
      title:
        "Paraffin-resistant antigens detectable by antibodies L26 and polyclonal CD3 predict the B- or T-cell lineage of 95% of diffuse aggressive non-Hodgkin's lymphomas",
      journal: "Am J Clin Pathol",
      year: 1994,
      doi: "10.1093/ajcp/102.3.284",
    }),
  },
};
