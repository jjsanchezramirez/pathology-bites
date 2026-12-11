import type { Pilot } from "./types";
import { article } from "./sources";

/** MITF (/m/protein-mitf): a drafted marker review, not yet reviewed. */
export const MITF: Pilot = {
  slug: "protein-mitf",
  gene: "MITF",
  markdown: `## Overview
Microphthalmia-associated transcription factor (MITF) is a basic helix-loop-helix leucine zipper transcription factor encoded by *MITF* on 3p13. With TFE3, TFEB and TFEC it forms the MiT subfamily of transcription factors.{25758327} MITF controls melanocyte development and survival and switches on the genes for tyrosinase, PMEL (the HMB-45 antigen) and Melan-A. Isoforms transcribed from different promoters are also present in osteoclasts, mast cells and retinal pigment epithelium. The usual antibody (clone D5) gives nuclear staining. MITF is a sensitive nuclear marker for epithelioid melanoma and stains PEComa and clear cell sarcoma, but it is weak in desmoplastic melanoma and stains several non-melanocytic cells and tumours.

## Normal tissue
Nuclear staining of melanocytes in the basal epidermis and hair bulb, and of naevus cells. Mast cells are positive.{17381798} With clone D5, nuclear staining has also been found in macrophages, lymphocytes, fibroblasts, Schwann cells and smooth muscle cells at various sites.{11176068} Only nuclear staining is counted; cytoplasmic staining of non-melanocytic tumours is disregarded.{10487831}

> Junctional melanocytes of the overlying epidermis are the usual internal positive control. Dermal mast cells and macrophages are also positive and should not be counted as melanocytes.

## Diagnostic use
### Epithelioid and metastatic melanoma
- In 76 consecutive melanomas, all showed nuclear MITF, including tumours negative for HMB-45 or S100. None of 60 non-melanocytic tumours had nuclear staining. MITF did not separate benign from malignant melanocytic lesions.{10487831}
- In 266 conventional metastatic melanomas, 235 (88%) were positive, usually in more than 30% of tumour cells, although some tumours stained only in foci. Six of 12 S100-negative conventional melanomas were MITF positive.{11176069}
- MITF is often paired with a cytoplasmic marker such as Melan-A or HMB-45. SOX10 is the other nuclear melanocytic marker in common use (see Melan-A, HMB-45 and SOX10).

### Spindle cell and desmoplastic melanoma
- Only 1 of 30 desmoplastic melanomas had MITF-positive cells, and these were in epithelioid foci.{11176069}
- In another series of 20 desmoplastic melanomas, S100 was positive in all and MITF in 7.{11176068}
- Among 21 spindle cell and desmoplastic melanomas, MITF stained 6 and S100 20. MITF also stained 8 of 24 non-melanocytic spindle cell tumours, including 4 of 6 dermatofibromas, 1 of 6 schwannomas, 1 of 2 leiomyomas and 2 of 6 leiomyosarcomas.{11391097}
- MITF is therefore of little use in this group. S100 and SOX10 are the markers of choice (see S100 and SOX10).

### PEComa and angiomyolipoma
In 29 renal angiomyolipomas, MITF was positive in 22, HMB-45 in 24 and Melan-A in 25. MITF gave the most extensive staining, with more than half of tumour cells positive in 50% of cases. Among 23 renal cell carcinomas and sarcomas, MITF stained one renal cell carcinoma and one well-differentiated liposarcoma.{11145253} Other PEComas share the combined melanocytic and smooth muscle phenotype. For *TFE3*-rearranged PEComas, see TFE3.

### Clear cell sarcoma
Nuclear MITF was found in 8 of 12 clear cell sarcomas of soft tissue (strong in 3, moderate in 2, weak in 3). All 12 were S100 positive, 11 were HMB-45 positive and 3 of 7 were focally Melan-A positive.{11211309} The profile overlaps with melanoma; *EWSR1::ATF1* or *EWSR1::CREB1* fusion testing separates the two (see Melan-A).

### Mast cell lesions
Mast cell tryptase and MITF each stained all 17 cases of cutaneous mast cell disease and none of 20 cases of myeloid leukaemia cutis. CD117 stained all mast cell lesions but also 2 of 18 myeloid leukaemia cutis cases.{17381798} Tryptase and CD117 remain the standard mast cell markers (see CD117).

### Cellular neurothekeoma
MITF was strongly and diffusely positive in cellular neurothekeoma and negative in histiocytoid plexiform fibrohistiocytic tumour, which shared NKI/C3 and CD10 positivity.{22441367} Neurothekeoma is negative for S100 and SOX10, so MITF positivity here does not indicate a melanocytic tumour.

### MiT family translocation tumours
Renal cell carcinomas with *TFE3* fusions (Xp11 translocation carcinoma) and with the *MALAT1::TFEB* (Alpha::TFEB) fusion of t(6;11) are grouped as MiT family translocation renal cell carcinoma. Both underexpress keratin and EMA compared with other renal carcinomas, and often express cathepsin K, HMB-45 and Melan-A.{25758327} This profile reflects activation of MITF target genes by TFE3 fusion proteins or overexpressed TFEB (see cathepsin K). In these carcinomas the rearranged gene is *TFE3* or *TFEB*, not *MITF*, so MITF immunohistochemistry is not used to identify these tumours. Nuclear TFE3 or TFEB staining and FISH or sequencing are used instead (see TFE3 and cathepsin K). Alveolar soft part sarcoma and *TFE3*-rearranged PEComa are covered under TFE3.

## Negative or weak staining
| Diagnosis | MITF | Other markers |
|---|---|---|
| **Melanocytic tumours** | | |
| Desmoplastic melanoma | Positive in 1 of 30{11176069}; 7 of 20{11176068} | S100 (20 of 20){11176068}, SOX10 |
| Spindle cell and desmoplastic melanoma | Positive in 6 of 21{11391097} | S100 (20 of 21){11391097}, SOX10 |
| **Non-melanocytic tumours** | | |
| Myeloid leukaemia cutis | Negative in 20{17381798} | Myeloperoxidase, CD43, CD68 |
| Plexiform fibrohistiocytic tumour, histiocytoid | Negative{22441367} | CD68, SMA |
| Renal cell carcinoma | Positive in 1 of 15{11145253} | PAX8, keratin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Macrophages, lymphocytes, fibroblasts, Schwann cells and smooth muscle cells can show nuclear MITF. In re-excision scars and inflamed dermis these cells can be mistaken for residual melanoma.{11176068}
- Mast cells are MITF positive and are present in the dermis and in lymph nodes. Correlate scattered positive cells with their morphology or with tryptase or CD117.{17381798}
- Atypical fibroxanthoma can be MITF positive, as can non-neural granular cell tumour; MITF alone does not separate them from melanoma.{25238448} Dermatofibroma and smooth muscle tumours can also stain.{11391097}
- Cellular neurothekeoma is MITF positive but is not melanocytic.{22441367}
- Benign naevi are positive, so MITF does not help in the distinction between naevus and melanoma.{10487831}
- A negative result in a spindle cell or desmoplastic tumour does not exclude melanoma.{11176069}

## Synonyms
[[x-names]]
`,
  sources: {
    "10487831": article({
      pmid: "10487831",
      title: "Microphthalmia transcription factor. A sensitive and specific melanocyte marker for Melanoma Diagnosis",
      journal: "Am J Pathol",
      year: 1999,
      doi: "10.1016/S0002-9440(10)65172-3",
    }),
    "11176069": article({
      pmid: "11176069",
      title:
        "Microphthalmia transcription factor in the immunohistochemical diagnosis of metastatic melanoma: comparison with four other melanoma markers",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200102000-00008",
    }),
    "11176068": article({
      pmid: "11176068",
      title:
        "Analysis of microphthalmia transcription factor expression in normal tissues and tumors, and comparison of its expression with S-100 protein, gp100, and tyrosinase in desmoplastic malignant melanoma",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200102000-00007",
    }),
    "11391097": article({
      pmid: "11391097",
      title:
        "Microphthalmia transcription factor: not a sensitive or specific marker for the diagnosis of desmoplastic melanoma and spindle cell (non-desmoplastic) melanoma",
      journal: "Am J Dermatopathol",
      year: 2001,
      doi: "10.1097/00000372-200106000-00004",
    }),
    "11145253": article({
      pmid: "11145253",
      title:
        "Immunohistochemical study of microphthalmia transcription factor and tyrosinase in angiomyolipoma of the kidney, renal cell carcinoma, and renal and retroperitoneal sarcomas: comparative evaluation with traditional diagnostic markers",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200101000-00007",
    }),
    "11211309": article({
      pmid: "11211309",
      title: "Clear cell sarcoma shows immunoreactivity for microphthalmia transcription factor: further evidence for melanocytic differentiation",
      journal: "Mod Pathol",
      year: 2001,
      doi: "10.1038/modpathol.3880249",
    }),
    "17381798": article({
      pmid: "17381798",
      title: "Mast cell tryptase and microphthalmia transcription factor effectively discriminate cutaneous mast cell disease from myeloid leukemia cutis",
      journal: "J Cutan Pathol",
      year: 2007,
      doi: "10.1111/j.1600-0560.2006.00602.x",
    }),
    "25238448": article({
      pmid: "25238448",
      title: "MITF positivity in atypical fibroxanthoma: a diagnostic pitfall",
      journal: "Am J Dermatopathol",
      year: 2014,
      doi: "10.1097/DAD.0000000000000054",
    }),
    "22441367": article({
      pmid: "22441367",
      title:
        "Expression of MiTF may be helpful in differentiating cellular neurothekeoma from plexiform fibrohistiocytic tumor (histiocytoid predominant) in a partial biopsy specimen",
      journal: "Am J Dermatopathol",
      year: 2012,
      doi: "10.1097/DAD.0b013e3182286a03",
    }),
    "25758327": article({
      pmid: "25758327",
      title: "MiT family translocation renal cell carcinoma",
      journal: "Semin Diagn Pathol",
      year: 2015,
      doi: "10.1053/j.semdp.2015.02.003",
    }),
  },
};
