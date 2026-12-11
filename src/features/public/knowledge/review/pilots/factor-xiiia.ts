import type { Pilot } from "./types";
import { article } from "./sources";

/** Factor XIIIa (/m/factor-xiiia): a drafted marker review, not yet reviewed. */
export const FACTORXIIIA: Pilot = {
  slug: "factor-xiiia",
  gene: "F13A1",
  markdown: `## Overview
Factor XIIIa is the catalytic A subunit of coagulation factor XIII, a transglutaminase that cross-links fibrin at the end of the clotting cascade. It is encoded by *F13A1* on 6p25. Plasma factor XIII is a tetramer of two A and two B subunits, and the A subunit is made by cells of haematopoietic origin. In tissue sections the antibody marks dermal dendrocytes and a subset of macrophages with cytoplasmic and dendritic staining. Its main uses are in fibrohistiocytic skin tumours, in the xanthogranuloma family of histiocytoses and, with one clone, in sebaceous tumours.

## Normal tissue
In the skin, factor XIIIa labels spindle-shaped and dendritic cells of the papillary and upper reticular dermis, most of them around vessels. These dermal dendrocytes are bone marrow derived, express HLA-DR and other monocyte and macrophage antigens, and do not express the Langerhans cell marker CD1a.{2576222} Platelets, megakaryocytes and monocytes and macrophages contain the A subunit.{22434605} Placental Hofbauer cells and scattered macrophages in many organs stain. Fibroblasts, endothelium and epithelium are negative with the usual cytoplasmic clones.

> Dermal dendrocytes in the normal papillary dermis next to a lesion are the internal positive control in skin biopsies. In marrow, megakaryocytes serve the same purpose.

## Diagnostic use
### Dermatofibroma versus dermatofibrosarcoma protuberans
- In 30 dermatofibromas, factor XIIIa labelled lesional cells intensely at the periphery of the tumour and more weakly in the centre. Sixteen dermatofibrosarcomas protuberans (DFSP), three keloids and several other fibroproliferative lesions were negative.{2564281}
- In 40 dermatofibromas and 13 DFSPs, a substantial population of factor XIIIa-positive dendritic and spindle cells was present in 90% of dermatofibromas. Most DFSPs had few or no positive cells, and these lay at the infiltrating edges or formed a very small fraction of the tumour. CD34 stained 50% to 100% of cells in every DFSP and only focally (20% or fewer cells) in 5 dermatofibromas.{7694515}
- In 30 dermatofibromas and 24 DFSPs, factor XIIIa stained 97% of dermatofibromas and CD34 92% of DFSPs. Factor XIIIa was also seen in 75% of DFSPs, but at a low score, and the positive cells were judged to be entrapped dermal dendrocytes. CD34 stained 40% of dermatofibromas, also at a low score.{9129699}
- In 20 cases of each, strong factor XIIIa was found in 95% of dermatofibromas and 3 of 15 DFSPs, and strong CD34 in 80% of DFSPs and 25% of dermatofibromas. Tenascin at the dermal-epidermal junction over the lesion was present in all dermatofibromas and absent in all DFSPs.{11172295}
- The pair is read as a pattern: diffuse CD34 with scattered factor XIIIa cells favours DFSP, and diffuse factor XIIIa with focal CD34 favours dermatofibroma. *COL1A1::PDGFB* testing is used when the two overlap.

### Juvenile xanthogranuloma
In 148 biopsies from 129 patients with juvenile xanthogranuloma, the histiocytes, including Touton giant cells, were positive for a macrophage marker in all cases and for factor XIIIa in 99%. CD1a and S100 were generally negative.{15613853} The lesional cells also express CD163, CD68 and CD14. Factor XIIIa with CD163 and absent CD1a and langerin separates xanthogranuloma from Langerhans cell histiocytosis (see langerin).

### Erdheim-Chester disease
Erdheim-Chester disease is a histiocytic neoplasm driven by activating MAPK pathway mutations, most often *BRAF* V600E. Its histology is frequently a nonspecific inflammatory and fibrotic infiltrate, which delays diagnosis.{32187362} The foamy histiocytes and Touton giant cells share the xanthogranuloma phenotype: CD163, CD68 and CD14 positive, factor XIIIa often positive, S100 variable and usually weak, and CD1a and langerin negative. VE1 staining or mutation testing supports the diagnosis. ALK-positive histiocytosis has a similar macrophage phenotype (see ALK1).

### Rosai-Dorfman disease and other histiocytoses
The large histiocytes of Rosai-Dorfman disease are defined by S100 positivity with emperipolesis, together with OCT2 and cyclin D1 (see S100 and langerin). Factor XIIIa is variable and has no diagnostic value in this setting. Langerhans cell histiocytosis is usually factor XIIIa negative, apart from admixed reactive macrophages.

### Sebaceous tumours
With clone AC-1A1, strong nuclear factor XIIIa staining was present in all 27 sebaceous proliferations tested (hyperplasia, adenoma, sebaceoma and carcinoma), and 96% stained strongly. Among 67 cutaneous tumours with clear cell change, including basal cell carcinoma, squamous cell carcinoma, hidradenoma, trichilemmoma and balloon cell naevus, 95.5% were negative or only weakly positive.{27153339} Nuclear factor XIIIa is used with adipophilin and EMA, and its main application is poorly differentiated sebaceous carcinoma against squamous or basal cell carcinoma.

### Other skin lesions
Factor XIIIa-positive dendrocytes increase in the upper dermis in inflammatory dermatoses such as atopic eczema and psoriasis.{2576222} They are also numerous in scars, the stroma of many benign and malignant skin tumours and reactive fibrohistiocytic proliferations, so their presence alone does not identify a lesion as a dermatofibroma.

### Megakaryocytes and leukaemia
Megakaryocytes are factor XIIIa positive in marrow sections, but CD61 and CD42b are the usual markers for counting them and for recognising small or dysplastic forms. By flow cytometry, cytoplasmic factor XIII-A was found in leukaemic promyelocytes in 10 of 14 cases of acute promyelocytic leukaemia, an aberrant expression outside the normal megakaryocyte and monocyte lineages.{22434605}

## Negative or weak staining
| Diagnosis | Factor XIIIa | Other markers |
|---|---|---|
| **Skin and soft tissue** | | |
| Dermatofibrosarcoma protuberans | Negative or scattered entrapped dendrocytes{7694515}{9129699} | CD34 (diffuse) |
| Keloid | Negative{2564281} | |
| Basal cell and squamous cell carcinoma | Negative or weak (nuclear, AC-1A1){27153339} | Ber-EP4; p40 |
| **Histiocytoses** | | |
| Langerhans cell histiocytosis | Usually negative | CD1a, langerin, S100 |
| Rosai-Dorfman disease | Variable | S100, OCT2, cyclin D1 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Entrapped dermal dendrocytes in DFSP are factor XIIIa positive. In one series, 75% of DFSPs contained positive cells, mostly at a low level and interpreted as entrapped normal cells.{9129699} Judge the tumour cells, not the dendritic cells between them, and use CD34 in the same block.
- Dermatofibromas can be CD34 positive, usually focally and at the periphery.{7694515}{9129699} Weak central staining is common in dermatofibroma,{2564281} and sclerotic lesions can stain poorly.
- Nuclear staining in sebaceous cells depends on the clone. The sebaceous results above were obtained with clone AC-1A1,{27153339} and other clones may not stain sebocyte nuclei. A tissue microarray study of 27 sebaceous carcinomas found factor XIIIa negative in every case.{26485238} Confirm the clone before reading a negative result.
- Factor XIIIa-positive macrophages and dendrocytes are present in many reactive and neoplastic infiltrates.{2576222} Positive cells in a histiocytic lesion must be the lesional cells, read with CD163, CD1a and S100.

## Synonyms
[[x-names]]
`,
  sources: {
    "2576222": article({
      pmid: "2576222",
      title: "Characterization of factor XIIIa positive dermal dendritic cells in normal and inflamed skin",
      journal: "Br J Dermatol",
      year: 1989,
      doi: "10.1111/j.1365-2133.1989.tb15509.x",
    }),
    "22434605": article({
      pmid: "22434605",
      title: "Expression of coagulation factor XIII subunit A in acute promyelocytic leukemia",
      journal: "Cytometry B Clin Cytom",
      year: 2012,
      doi: "10.1002/cyto.b.21019",
    }),
    "2564281": article({
      pmid: "2564281",
      title: "Histiocytoma cutis: a tumour of dermal dendrocytes (dermal dendrocytoma)",
      journal: "Br J Dermatol",
      year: 1989,
      doi: "10.1111/j.1365-2133.1989.tb07783.x",
    }),
    "7694515": article({
      pmid: "7694515",
      title: "CD34 and factor XIIIa in the differential diagnosis of dermatofibroma and dermatofibrosarcoma protuberans",
      journal: "Am J Dermatopathol",
      year: 1993,
      doi: "10.1097/00000372-199310000-00003",
    }),
    "9129699": article({
      pmid: "9129699",
      title: "CD34 and factor-XIIIa immunoreactivity in dermatofibrosarcoma protuberans and dermatofibroma",
      journal: "Am J Dermatopathol",
      year: 1997,
      doi: "10.1097/00000372-199704000-00008",
    }),
    "11172295": article({
      pmid: "11172295",
      title: "Tenascin differentiates dermatofibroma from dermatofibrosarcoma protuberans: comparison with CD34 and factor XIIIa",
      journal: "Hum Pathol",
      year: 2001,
      doi: "10.1053/hupa.2001.21137",
    }),
    "15613853": article({
      pmid: "15613853",
      title:
        "Juvenile xanthogranuloma in childhood and adolescence: a clinicopathologic study of 129 patients from the kiel pediatric tumor registry",
      journal: "Am J Surg Pathol",
      year: 2005,
      doi: "10.1097/01.pas.0000147395.01229.06",
    }),
    "32187362": article({
      pmid: "32187362",
      title: "Erdheim-Chester disease: consensus recommendations for evaluation, diagnosis, and treatment in the molecular era",
      journal: "Blood",
      year: 2020,
      doi: "10.1182/blood.2019003507",
    }),
    "27153339": article({
      pmid: "27153339",
      title:
        "Nuclear factor XIIIa staining (clone AC-1A1 mouse monoclonal) is a sensitive and specific marker to discriminate sebaceous proliferations from other cutaneous clear cell neoplasms",
      journal: "J Cutan Pathol",
      year: 2016,
      doi: "10.1111/cup.12726",
    }),
    "26485238": article({
      pmid: "26485238",
      title: "Role of immunohistochemistry in the diagnosis of sebaceous carcinoma: a clinicopathologic and immunohistochemical study",
      journal: "Am J Dermatopathol",
      year: 2015,
      doi: "10.1097/DAD.0000000000000255",
    }),
  },
};
