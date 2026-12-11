import type { Pilot } from "./types";
import { article } from "./sources";

/** Melan-A (/m/melan-a): a drafted marker review, not yet reviewed. */
export const MELANA: Pilot = {
  slug: "melan-a",
  gene: "MLANA",
  markdown: `## Overview
Melan-A, also called MART-1 (melanoma antigen recognised by T cells 1), is a small transmembrane protein of melanosomes encoded by *MLANA* on 9p24. It was first described as a melanoma antigen presented to cytotoxic T cells. Two antibodies are in diagnostic use: A103 (sold as Melan-A) and M2-7C10 (sold as MART-1). Both stain melanocytic tumours and PEComas, and A103 also cross-reacts with steroid-producing cells.{10197235} Staining is cytoplasmic. Melan-A is more specific than S100 for melanocytic lineage but often negative in spindle cell and desmoplastic melanoma (see S100).

## Normal tissue
Cytoplasmic staining of basal epidermal melanocytes, including their dendrites, and of hair bulb melanocytes. With clone A103, many steroid hormone producing cells also stain, including the adrenal cortex and Leydig cells.{10197235} Keratinocytes, fibroblasts, Schwann cells and lymphocytes are negative.

> Basal melanocytes of the epidermis are the internal positive control. Their density varies with sun exposure: in normal skin of the face and neck, MART-1 counted a mean of 15.6 melanocytes per high-power field (range 6 to 29), with 3 to 6 adjacent melanocytes in 34% of specimens, but no nests or pagetoid spread.{16847203}

## Diagnostic use
### Melanocytic lesions
- With clone A103, all non-neurotised naevi and all non-desmoplastic primary melanomas were positive, in both the intraepidermal and the dermal component. Peripheral nerve sheath tumours, fibrohistiocytic tumours and leiomyosarcomas were negative.{9706977}
- Because the dermal part of ordinary naevi stains, Melan-A does not separate naevus from melanoma. It is used to show the distribution of melanocytes: junctional confluence, pagetoid spread, dermal nests and margins.
- In metastatic melanoma, A103 and M2-7C10 are more sensitive than HMB-45.{10197235}
- In sentinel lymph nodes, Melan-A highlights single melanoma cells and small deposits. Capsular and trabecular naevus cells also stain, and are separated from melanoma by location and cytology (see S100).

### Spindle cell and desmoplastic melanoma
- Only 4 of 13 spindle cell and desmoplastic melanomas stained with A103, two focally and two diffusely, while all were S100 positive.{9706977}
- In a larger series, the spindle cell component of desmoplastic melanoma was Melan-A positive in 3 of 43 cases. Focal staining of epithelioid cells in the junctional or superficial dermal component was seen in 14 of 43. All 13 sclerotic, desmoplastic and hypopigmented blue naevi were strongly positive.{15618925} Diffuse strong staining of a sclerotic dermal spindle cell proliferation therefore favours a naevus.
- SOX10 stained 15 of 15 desmoplastic melanomas diffusely and was negative in spindle cell carcinoma, atypical fibroxanthoma and dermal sarcomas.{23291581} SOX10 and S100 are the preferred markers in this setting.

### Steroid-producing tumours
Clone A103 stained 5 adrenocortical adenomas, 16 primary and 13 metastatic adrenocortical carcinomas, 4 Leydig cell tumours of the testis and 3 Sertoli-Leydig cell tumours of the ovary. All 111 carcinomas, 40 germ cell tumours and 33 other epithelioid tumours tested were negative.{9422316} Once melanoma has been excluded, A103 staining supports adrenocortical or sex cord-stromal origin, together with SF-1, inhibin and calretinin. The cross-reaction belongs to A103; M2-7C10 is not used for this purpose.{10197235} Granulosa cell tumours, thecomas and steroid cell tumours of the ovary can also stain.

### PEComa family
Angiomyolipoma, lymphangioleiomyomatosis and clear cell (sugar) tumour express both A103 and M2-7C10.{10197235} In 26 PEComas of soft tissue and the gynaecological tract, Melan-A was positive in 13 of 18, compared with HMB-45 in 22 of 24, SMA in 20 of 25 and desmin in 8 of 22.{16327428} HMB-45 is the more sensitive melanocytic marker in this group (see HMB-45).

### Clear cell sarcoma
In 33 clear cell sarcomas of soft tissue, Melan-A was positive in 23 of 32, alongside S100 in 33 of 33, HMB-45 in 32 of 33 and MITF in 26 of 32. An *EWSR1::ATF1* fusion was found in 31 cases and *EWSR1::CREB1* in 2.{18300804} The immunophenotype overlaps with melanoma, and fusion testing separates the two.

## Negative or weak staining
| Diagnosis | Melan-A | Other markers |
|---|---|---|
| **Melanocytic** | | |
| Desmoplastic melanoma, spindle cell component | Positive in 3 of 43{15618925} | SOX10 (diffuse){23291581}, S100 |
| Neurotised naevus | Can be negative{9706977} | S100, SOX10 |
| **Non-melanocytic** | | |
| Carcinomas other than adrenocortical | Negative with A103{9422316} | Lineage-specific markers |
| Germ cell tumours | Negative with A103{9422316} | SALL4, OCT4 |
| Peripheral nerve sheath tumours | Negative{9706977} | S100, SOX10 |
| PEComa, minority | Negative in 5 of 18{16327428} | HMB-45, SMA, cathepsin K |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Lichenoid dermatitis on sun-damaged skin can produce Melan-A-positive single cells and small junctional aggregates (pseudomelanocytic nests). Three such cases, from a phototoxic reaction, lichen planus pigmentosus and a pigmented lichenoid keratosis, were indistinguishable from melanoma in situ on Melan-A alone.{19384076} In two cases of fixed drug eruption, MITF showed a normal density of junctional melanocytes and did not label the nests uniformly.{20559116} Add a nuclear melanocytic marker (MITF or SOX10) when lichenoid inflammation is present.
- Nonspecific Melan-A-positive cells were found in the dermis in half of normal sun-exposed skin samples.{16847203} Melanophages and other dermal cells with cytoplasmic staining should not be read as invasive melanoma.
- Chronically sun-damaged skin has a raised density of junctional melanocytes with frequent confluence. Areas of focal crowding averaged 20.3 melanocytes per high-power field.{16847203} Cytoplasmic and dendritic staining makes melanocytes look more crowded than they are. A nuclear marker gives a more accurate count, and the diagnosis of melanoma in situ should rest on comparison with the surrounding skin.
- An A103-positive adrenal or retroperitoneal tumour may be adrenocortical rather than melanocytic.{9422316} Adrenocortical tumours are negative for S100 and SOX10.
- Melan-A does not separate melanoma from clear cell sarcoma or melanotic PEComa.{18300804}{16327428}
- Clone matters. A103 and M2-7C10 differ in steroid cell cross-reactivity, so the clone should be known before a positive result in an adrenal, testicular or ovarian tumour is interpreted.{10197235}

## Synonyms
[[x-names]]
`,
  sources: {
    "10197235": article({
      pmid: "10197235",
      title: "Melan-A, a new melanocytic differentiation marker",
      journal: "Adv Anat Pathol",
      year: 1999,
      doi: "10.1097/00125480-199901000-00002",
    }),
    "16847203": article({
      pmid: "16847203",
      title: "Melanocytes in long-standing sun-exposed skin: quantitative analysis using the MART-1 immunostain",
      journal: "Arch Dermatol",
      year: 2006,
      doi: "10.1001/archderm.142.7.871",
    }),
    "9706977": article({
      pmid: "9706977",
      title: "Expression of melan-A (MART1) in benign melanocytic nevi and primary cutaneous malignant melanoma",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199808000-00007",
    }),
    "15618925": article({
      pmid: "15618925",
      title: "Expression of Melan-A and Ki-67 in desmoplastic melanoma and desmoplastic nevi",
      journal: "Am J Dermatopathol",
      year: 2004,
      doi: "10.1097/00000372-200412000-00002",
    }),
    "23291581": article({
      pmid: "23291581",
      title: "SOX10 expression distinguishes desmoplastic melanoma from its histologic mimics",
      journal: "Am J Dermatopathol",
      year: 2013,
      doi: "10.1097/DAD.0b013e31827a0b98",
    }),
    "9422316": article({
      pmid: "9422316",
      title: "Immunoreactivity for A103, an antibody to melan-A (Mart-1), in adrenocortical and other steroid tumors",
      journal: "Am J Surg Pathol",
      year: 1998,
      doi: "10.1097/00000478-199801000-00007",
    }),
    "16327428": article({
      pmid: "16327428",
      title:
        "Perivascular epithelioid cell neoplasms of soft tissue and gynecologic origin: a clinicopathologic study of 26 cases and review of the literature",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000173232.22117.37",
    }),
    "18300804": article({
      pmid: "18300804",
      title: "Clear cell sarcoma of soft tissue: a clinicopathologic, immunohistochemical, and molecular analysis of 33 cases",
      journal: "Am J Surg Pathol",
      year: 2008,
      doi: "10.1097/PAS.0b013e31814b18fb",
    }),
    "19384076": article({
      pmid: "19384076",
      title:
        'Melan-a-positive "pseudomelanocytic nests": a pitfall in the histopathologic and immunohistochemical diagnosis of pigmented lesions on sun-damaged skin',
      journal: "Am J Dermatopathol",
      year: 2009,
      doi: "10.1097/DAD.0b013e31819d3769",
    }),
    "20559116": article({
      pmid: "20559116",
      title: "An immunohistochemical analysis of pseudomelanocytic nests mimicking melanoma in situ: report of 2 cases",
      journal: "Am J Dermatopathol",
      year: 2010,
      doi: "10.1097/DAD.0b013e3181d1537b",
    }),
  },
};
