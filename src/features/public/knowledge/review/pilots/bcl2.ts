import type { Pilot } from "./types";
import { article, whoChapter } from "./sources";

/** BCL2 (/m/protein-bcl2): a drafted marker review, not yet reviewed. */
export const BCL2: Pilot = {
  slug: "protein-bcl2",
  gene: "BCL2",
  markdown: `## Overview
BCL2 is an anti-apoptotic protein of the outer mitochondrial membrane, nuclear envelope and endoplasmic reticulum, encoded by *BCL2* on 18q21.33. Staining is cytoplasmic and perinuclear. Germinal centre B cells switch BCL2 off, so its main diagnostic use is the separation of follicular lymphoma, in which the translocation t(14;18)(q32;q21) keeps the protein on, from reactive follicles. In large B-cell lymphoma it is scored with MYC as a prognostic marker. It is also the target of venetoclax and is expressed by several spindle cell tumours. BCL2 protein expression is not the same as *BCL2* rearrangement, which only FISH or a molecular method detects. For the germinal centre transcription factor see BCL6.

## Normal tissue
Strong staining of mantle zone and marginal zone B cells, most T cells (including the T cells inside germinal centres), plasma cells and immature B cells. Germinal centre B cells, centroblasts and centrocytes alike, are negative. Outside the lymphoid system the basal layers of some epithelia and a range of mesenchymal cells are positive.

> Mantle zone B cells and interfollicular T cells are the internal positive control. In a reactive follicle the germinal centre is negative apart from scattered T cells, which gives a negative control within the same section.

## Diagnostic use
### Follicular lymphoma and reactive follicular hyperplasia
- Neoplastic follicles of classic follicular lymphoma usually express BCL2 because of t(14;18), whereas reactive germinal centres do not. Diagnosis rests on the B cells inside the follicle, read against CD3 and with CD10, BCL6 and Ki-67 (see CD10, Ki-67).
- With a standard antibody, 22 of 240 grade 1 to 2 follicular lymphomas (9.2%) were BCL2 negative.{23642737} An earlier series put the figure at about 10% of all follicular lymphomas.{15682435}
- BCL2 is more often negative in higher-grade follicular lymphoma and in follicular large B-cell lymphoma (WHO 5th edition; follicular lymphoma grade 3B in ICC 2022, ICC name not checked), which frequently lacks t(14;18).

### BCL2-negative follicle centre lymphomas
| Lymphoma | BCL2 protein | *BCL2* rearrangement |
|---|---|---|
| Paediatric-type follicular lymphoma | Negative, or weak and partial | Absent by definition; Ki-67 above 30%{22855608} |
| Primary follicular lymphoma of testis and epididymis | Negative in 5 of 5 adults{17592272} | Absent{17592272} |
| Primary cutaneous follicle centre lymphoma | Positive in 2 of 24{14674895} | Usually absent |
| Classic follicular lymphoma, a subset | Negative with every clone in some cases{23642737} | Absent in most of these{15682435} |

Paediatric-type follicular lymphoma behaves indolently. All 21 cases in patients under 40 that lacked a *BCL2* abnormality and had a Ki-67 fraction above 30% were stage I and did not recur, and similar cases occurred in adults.{22855608} The testicular cases were CD10 and BCL6 positive, lacked *BCL2* and *BCL6* rearrangements and arose mainly in young men; the same picture is described in children.{17592272} WHO 5th edition places testicular follicular lymphoma within follicular lymphoma, while ICC 2022 lists testicular follicular lymphoma as its own entity (ICC not checked). Duodenal-type follicular lymphoma is not part of this group: it usually carries t(14;18), and 17 duodenal follicular lymphomas in one series were CD10, BCL2 and BCL6 positive.{22899287}

### Clones and false-negative staining
Standard antibodies bind an epitope in the N-terminal part of BCL2 (residues 41 to 54 for the antibody used in the Nijmegen series). Somatic mutations in a translocated *BCL2* gene can change this epitope. Of 18 BCL2-negative follicular lymphomas, 5 stained with alternative antibodies and all 5 carried t(14;18); three had mutations in the epitope region. Twelve of the 13 cases that stayed negative lacked the translocation.{15682435} In the Tübingen series, 12 of the 22 cases negative with clone 100/D5 had a *BCL2* break, and all but one of these stained with clones E17 and SP66; the 10 cases without a break stayed negative with every antibody, and 6 of them were CD10 negative or CD23 positive.{23642737} A BCL2-negative follicular lymphoma with a standard clone should be stained with E17 or SP66, or tested by FISH, before it is called BCL2 negative.

### Diffuse large B-cell lymphoma: MYC and BCL2 dual expression
- Most studies call BCL2 positive at 50% or more of tumour cells and MYC positive at 40% or more of tumour nuclei.{WHO-DLBCL} Dual expressors are a prognostic group within DLBCL, NOS in both classifications, not an entity, and the term does not imply rearrangement (see MYC).
- In 167 patients treated with R-CHOP, MYC and BCL2 proteins were found in 29% and 44%, and both together in 21%. MYC protein predicted shorter overall and progression-free survival only when BCL2 was also expressed, and the effect held in a validation cohort of 140 patients and after adjustment for the International Prognostic Index and cell of origin.{22851565}

### Lymphoma with MYC and BCL2 rearrangements
The WHO 5th edition entity is diffuse large B-cell lymphoma / high-grade B-cell lymphoma with *MYC* and *BCL2* rearrangements; ICC 2022 calls it high-grade B-cell lymphoma with *MYC* and *BCL2* rearrangements (ICC name not checked). It is defined by FISH, not by protein. Most cases have a germinal centre phenotype and express BCL2, so a CD10-positive large B-cell lymphoma with strong BCL2 should be tested (see MYC).

### Chronic lymphocytic leukaemia and venetoclax
CLL cells strongly express BCL2, as do most small B-cell lymphomas, so BCL2 does not separate CLL, mantle cell and marginal zone lymphoma. Venetoclax, a selective BCL2 inhibitor, produced responses in 92 of 116 patients (79%) with relapsed or refractory CLL or small lymphocytic lymphoma, including those with 17p deletion.{26639348} BCL2 immunohistochemistry is not used to select patients for the drug.

### Soft tissue and gastrointestinal tumours
In 380 spindle cell tumours, BCL2 was strongly positive in all solitary fibrous tumours, gastrointestinal stromal tumours, Kaposi sarcomas and spindle cell lipomas and in the spindle cell component of synovial sarcoma. Nodular fasciitis, fibromatosis, dermatofibroma and smooth muscle tumours were negative, and about one third of nerve sheath tumours were focally positive.{9669348} BCL2 is not specific in this setting; STAT6, CD34, CD117, DOG1, HHV8 and *SS18* testing carry the diagnosis (see CD117, DOG1, HHV8).

## Negative or weak staining
| Diagnosis | BCL2 | Other markers |
|---|---|---|
| **Lymphoid** | | |
| Reactive germinal centres | B cells negative | CD10, BCL6, Ki-67 (high, polarised) |
| Paediatric-type follicular lymphoma | Negative or weak{22855608} | CD10, BCL6, Ki-67 above 30% |
| Testicular follicular lymphoma | Negative{17592272} | CD10, BCL6 |
| Primary cutaneous follicle centre lymphoma | Negative or faint in most{14674895} | BCL6; CD10 in follicular cases |
| Burkitt lymphoma | Negative or weak | CD10, BCL6, MYC, Ki-67 near 100% |
| **Mesenchymal** | | |
| Nodular fasciitis, fibromatosis, dermatofibroma | Negative{9669348} | SMA, nuclear beta-catenin (fibromatosis) |
| Leiomyoma and leiomyosarcoma | Negative{9669348} | Desmin, caldesmon |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- T cells inside neoplastic or reactive follicles are BCL2 positive and can be dense enough to imitate positive follicle centre cells. Compare with CD3 on a serial section.
- Primary cutaneous marginal zone lymphoma was BCL2 positive in all 14 cases, and its colonised follicles can resemble follicular lymphoma; secondary cutaneous follicular lymphoma expressed BCL2, BCL6 and CD10 in all 3 cases.{14674895}
- A negative result with a standard clone does not exclude t(14;18), because epitope mutations cause false negatives.{15682435}{23642737}
- Strong BCL2 confined to germinal centre cells in an otherwise reactive node suggests in situ follicular B-cell neoplasm (WHO 5th edition; in situ follicular neoplasia in ICC 2022, ICC name not checked).
- BCL2 protein does not equal *BCL2* rearrangement; FISH is required for the rearranged entities.
- Faint staining weaker than admixed T cells, as in many primary cutaneous follicle centre lymphomas, should be recorded as weak rather than positive.

## Synonyms
[[x-names]]
`,
  sources: {
    "23642737": article({
      pmid: "23642737",
      title:
        'The BCL2 E17 and SP66 antibodies discriminate 2 immunophenotypically and genetically distinct subgroups of conventionally BCL2-"negative" grade 1/2 follicular lymphomas',
      journal: "Hum Pathol",
      year: 2013,
      doi: "10.1016/j.humpath.2013.02.004",
    }),
    "15682435": article({
      pmid: "15682435",
      title: "Lack of Bcl-2 expression in follicular lymphoma may be caused by mutations in the BCL2 gene or by absence of the t(14;18) translocation",
      journal: "J Pathol",
      year: 2005,
      doi: "10.1002/path.1689",
    }),
    "22855608": article({
      pmid: "22855608",
      title:
        "Pediatric-type nodal follicular lymphoma: an indolent clonal proliferation in children and adults with high proliferation index and no BCL2 rearrangement",
      journal: "Blood",
      year: 2012,
      doi: "10.1182/blood-2012-05-429514",
    }),
    "17592272": article({
      pmid: "17592272",
      title: "Primary follicular lymphoma of the testis and epididymis in adults",
      journal: "Am J Surg Pathol",
      year: 2007,
      doi: "10.1097/PAS.0b013e31802ee4ab",
    }),
    "14674895": article({
      pmid: "14674895",
      title:
        "Bcl-2, Bcl-6 and CD10 expression in cutaneous B-cell lymphoma: further support for a follicle centre cell origin and differential diagnostic significance",
      journal: "Br J Dermatol",
      year: 2003,
      doi: "10.1111/j.1365-2133.2003.05649.x",
    }),
    "22899287": article({
      pmid: "22899287",
      title: "Duodenal follicular lymphoma lacks AID but expresses BACH2 and has memory B-cell characteristics",
      journal: "Mod Pathol",
      year: 2013,
      doi: "10.1038/modpathol.2012.127",
    }),
    "WHO-DLBCL": whoChapter(
      "WHO-DLBCL",
      "Diffuse large B-cell lymphoma NOS",
      "Haematolymphoid Tumours (5th ed.)",
      "https://tumourclassification.iarc.who.int/chaptercontent/63/157"
    ),
    "22851565": article({
      pmid: "22851565",
      title:
        "Concurrent expression of MYC and BCL2 in diffuse large B-cell lymphoma treated with rituximab plus cyclophosphamide, doxorubicin, vincristine, and prednisone",
      journal: "J Clin Oncol",
      year: 2012,
      doi: "10.1200/JCO.2011.41.0985",
    }),
    "26639348": article({
      pmid: "26639348",
      title: "Targeting BCL2 with Venetoclax in Relapsed Chronic Lymphocytic Leukemia",
      journal: "N Engl J Med",
      year: 2016,
      doi: "10.1056/NEJMoa1513257",
    }),
    "9669348": article({
      pmid: "9669348",
      title:
        "Expression of bcl-2 oncoprotein in benign and malignant spindle cell tumors of soft tissue, skin, serosal surfaces, and gastrointestinal tract",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199807000-00008",
    }),
  },
};
