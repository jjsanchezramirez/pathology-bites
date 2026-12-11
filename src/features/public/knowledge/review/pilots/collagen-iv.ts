import type { Pilot } from "./types";
import { article } from "./sources";

/** Collagen IV (/m/collagen-iv): a drafted marker review, not yet reviewed. */
export const COLLAGEN_IV: Pilot = {
  slug: "collagen-iv",
  gene: "COL4A1",
  markdown: `## Overview
Collagen type IV is the main structural collagen of basement membranes. It is built from six genetically distinct alpha chains, encoded by *COL4A1* to *COL4A6*, which assemble into three networks: alpha1alpha1alpha2 in almost all basement membranes, alpha3alpha4alpha5 in the glomerular basement membrane and a few other sites, and alpha5alpha5alpha6 in the epidermal and smooth muscle basement membranes. The antibodies used in routine surgical pathology recognise the ubiquitous alpha1 and alpha2 chains and give linear extracellular staining. Collagen IV shows a basement membrane around single tumour cells (pericellular pattern), around groups of cells (nested pattern) or only around vessels. It is used to support nerve sheath, smooth muscle and perivascular myoid differentiation in soft tissue tumours and to assess the integrity of epithelial basement membranes. Chain-specific antibodies to alpha3, alpha4 and alpha5 (*COL4A3*, *COL4A4*, *COL4A5*) are separate reagents used for Alport syndrome. Laminin gives similar patterns and is often stained in parallel.

## Normal tissue
Linear staining of the basement membranes of surface and glandular epithelium, endothelium and pericytes, smooth muscle cells, adipocytes, Schwann cells in peripheral nerves, and the glomerular and tubular basement membranes of the kidney. In breast, a more or less continuous basement membrane lies at the epithelial stromal interface of normal ducts and lobules and of ductal carcinoma in situ, and blood vessel basement membranes stain for collagen IV and laminin.{2466404} In a survey of 103 soft tissue tumours, collagen IV outlined the vascular pattern in every tumour.{3521829}

> Capillaries, small nerves and smooth muscle of vessel walls are the internal positive control. Their staining shows that the antigen survived fixation; it does not show that tumour cells make basement membrane.

## Diagnostic use
### Patterns in soft tissue tumours
In the 103-tumour survey, staining was intense in schwannomas, neurofibromas, malignant peripheral nerve sheath tumours and vascular tumours, and weak to moderate in leiomyomas, angioleiomyomas and leiomyosarcomas. Synovial sarcomas and fibroblastic and fibrohistiocytic tumours, benign or malignant, were negative. Paragangliomas, granular cell tumours and alveolar soft part sarcomas showed staining around nests or clusters of tumour cells rather than around single cells.{3521829} A pericellular pattern therefore favours nerve sheath, smooth muscle or perivascular myoid differentiation, and a nested pattern points to a group of organoid tumours. Lineage is confirmed with specific markers such as S100 and SOX10 (see S100 and SOX10), desmin, SMA and caldesmon (see desmin, SMA and caldesmon).

### Schwannoma and other nerve sheath tumours
Schwann cells are surrounded by an external lamina, which collagen IV and laminin outline as a fine pericellular network. In 31 schwannomas, moderate to strong staining in more than half of the tumour cells was seen with either antibody in 70% of cellular schwannomas, 78% of the Antoni A areas of conventional schwannomas and 67% of melanotic tumours, and Antoni A areas stained more strongly than Antoni B areas.{15163020} The melanotic tumours, now called malignant melanotic nerve sheath tumour in the WHO 5th edition, showed a biphasic pattern around single cells and around nests.{15163020} Pericellular basement membrane is a feature of Schwann cell differentiation and is not expected around the cells of melanoma, which shares S100 and SOX10 expression.

### Glomus tumour and myopericytoma
- In 32 gastrointestinal glomus tumours, all were positive for SMA and calponin, nearly all showed net-like pericellular collagen IV and laminin, and all were negative for desmin, S100 and KIT.{11859201} The tumours lacked KIT and *KIT* mutations, which separates them from epithelioid gastrointestinal stromal tumour.{11859201}
- The WHO 5th edition lists SMA, h-caldesmon and pericellular collagen IV as desirable criteria for glomus tumour. For a round cell malignant glomus tumour with no benign precursor, SMA and pericellular collagen IV support the diagnosis.
- Myopericytoma, myofibroma and angioleiomyoma share perivascular myoid differentiation with glomus tumour and also show pericellular basement membrane. Collagen IV does not separate these tumours from one another; morphology, desmin (usually positive only in angioleiomyoma) and the clinical setting do.

### Smooth muscle tumours
Leiomyoma, angioleiomyoma and leiomyosarcoma show weaker pericellular staining than nerve sheath tumours.{3521829} A pericellular network in a spindle cell sarcoma supports smooth muscle or nerve sheath differentiation over a fibroblastic tumour, but desmin, SMA and caldesmon are the lineage markers.

### Basement membrane integrity and invasion
- In ovarian serous tumours, cystadenomas and borderline tumours without microinvasion had a continuous basement membrane. Microinvasive foci showed focal disruption and complete absence of collagen IV and laminin around single cells or small clusters, and invasive carcinomas and metastases had extensive areas without basement membrane.{1318001}
- In 84 urothelial carcinomas, basement membrane staining correlated with pT category, and superficial tumours with patchy or absent basement membrane progressed more often. Dysplastic urothelium had a thickened and reduplicated basement membrane.{3427340}
- The method has limits. In 103 invasive ductal carcinomas of the breast, 85% had no basement membrane or basal cells, but 13 tumours showed laminin, collagen IV or collagen VII around nests and single invasive cells.{2466404} Basement membrane around a nest does not prove that it is in situ, and loss of staining can follow tangential sectioning or inflammation. In the breast, myoepithelial markers such as p63 and calponin are the standard tests (see p63 and calponin).

### Alport syndrome and thin basement membrane nephropathy
Alport syndrome results from variants in *COL4A5* (X-linked) or in *COL4A3* or *COL4A4* (autosomal). Electron microscopy alone often cannot separate thin basement membrane nephropathy, carriers of X-linked disease, autosomal recessive disease and early X-linked disease. Immunostaining for the alpha3 and alpha5 chains together with electron microscopy resolves this differential on most renal biopsies, and about 40% of patients with thin basement membrane nephropathy are heterozygous carriers of autosomal recessive Alport syndrome.{19195966} In the classic X-linked form, males lack alpha3, alpha4 and alpha5 in the glomerular basement membrane and alpha5 in the epidermal basement membrane, and females show a mosaic pattern. In autosomal recessive disease, alpha5 is lost from the glomerular basement membrane but retained in Bowman capsule and the epidermal basement membrane.

### Skin
The alpha5 chain is part of the epidermal basement membrane, and skin biopsy can screen relatives in X-linked Alport syndrome. In 55 skin biopsies from suspected patients, abnormal alpha5 staining was segmental in women and absent in men. Normal skin showed physiological gaps and weaker alpha5 at the base of the dermal papillae, and comparing alpha5 with alpha2 on the same section reduced artefactual results.{17554254} Antibodies to the alpha1 and alpha2 chains mark the lamina densa in immunofluorescence antigen mapping of inherited epidermolysis bullosa. Mapping is the preferred method for classifying the disease by the level of the blister: epidermolytic (simplex), lucidolytic (junctional), dermolytic (dystrophic) and mixed (Kindler syndrome).{23075637} Collagen IV lies in the floor of the blister in simplex and junctional disease and in the roof in dystrophic disease.

## Negative or weak staining
| Diagnosis | Collagen IV | Other markers |
|---|---|---|
| **Soft tissue tumours** | | |
| Synovial sarcoma | Negative{3521829} | TLE1, keratin, EMA |
| Fibroblastic and fibrohistiocytic tumours | Negative{3521829} | Depends on type |
| Leiomyoma, angioleiomyoma, leiomyosarcoma | Weak to moderate pericellular{3521829} | Desmin, SMA, caldesmon |
| Paraganglioma, granular cell tumour, alveolar soft part sarcoma | Around nests, not single cells{3521829} | GATA3, S100, TFE3 |
| Schwannoma, Antoni B areas | Weaker than Antoni A{15163020} | S100, SOX10 |
| **Epithelial tumours** | | |
| Invasive ductal carcinoma of the breast | No basement membrane in 85% of 103{2466404} | p63, calponin (myoepithelial cells absent) |
| Microinvasive foci in ovarian serous borderline tumours | Absent around invasive cells{1318001} | Laminin |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Every tumour has vascular basement membranes.{3521829} Staining around capillaries in a tumour with a rich branching vasculature is not a pericellular pattern; the network must surround individual tumour cells away from vessels.
- Reactive epithelium, dysplasia and in situ lesions can show thickened or reduplicated basement membrane.{3427340} Scar, sclerotic stroma and granulation tissue can give diffuse background staining that obscures a linear pattern.
- Some invasive carcinomas deposit basement membrane material around nests and single cells.{2466404} Its presence does not exclude invasion, and a gap on one section does not prove it.
- The biphasic pericellular and nested pattern of malignant melanotic nerve sheath tumour is easily overlooked, and the tumour can be misdiagnosed as melanoma on a small biopsy.{15163020}
- Normal immunofluorescence for the alpha chains does not exclude Alport syndrome. The mutant chain was still present in the skin basement membrane in about 30% of patients,{17554254} and 12 patients with normal routine glomerular staining had reduced alpha3, alpha4 and alpha5 ratios on quantitative confocal analysis.{16574687}
- Routine collagen IV antibodies detect the alpha1 and alpha2 chains and cannot be used for Alport studies, which require chain-specific antibodies and a laboratory experienced in their interpretation.

## Synonyms
[[x-names]]
`,
  sources: {
    "2466404": article({
      pmid: "2466404",
      title: "Detection of basement membrane components and basal cell keratin 14 in noninvasive and invasive carcinomas of the breast",
      journal: "Am J Pathol",
      year: 1989,
      doi: null,
    }),
    "3521829": article({
      pmid: "3521829",
      title: "Distribution of collagen type IV in soft tissue tumors. An immunohistochemical study",
      journal: "Cancer",
      year: 1986,
      doi: "10.1002/1097-0142(19860715)58:2<269::aid-cncr2820580212>3.0.co;2-7",
    }),
    "15163020": article({
      pmid: "15163020",
      title: "Immunohistochemical and ultrastructural comparative study of external lamina structure in 31 cases of cellular, classical, and melanotic schwannomas",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2004,
      doi: "10.1097/00129039-200403000-00010",
    }),
    "11859201": article({
      pmid: "11859201",
      title: "Gastrointestinal glomus tumors: a clinicopathologic, immunohistochemical, and molecular genetic study of 32 cases",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200203000-00003",
    }),
    "1318001": article({
      pmid: "1318001",
      title: "Evaluation of basement membrane components and the 72 kDa type IV collagenase in serous tumors of the ovary",
      journal: "Am J Surg Pathol",
      year: 1992,
      doi: "10.1097/00000478-199205000-00009",
    }),
    "3427340": article({
      pmid: "3427340",
      title: "Basement membranes in urothelial carcinoma",
      journal: "Br J Urol",
      year: 1987,
      doi: "10.1111/j.1464-410x.1987.tb05038.x",
    }),
    "19195966": article({
      pmid: "19195966",
      title: "Alport syndrome and thin glomerular basement membrane nephropathy: a practical approach to diagnosis",
      journal: "Arch Pathol Lab Med",
      year: 2009,
      doi: "10.5858/133.2.224",
    }),
    "17554254": article({
      pmid: "17554254",
      title: "Collagen alpha5 and alpha2(IV) chain coexpression: analysis of skin biopsies of Alport patients",
      journal: "Kidney Int",
      year: 2007,
      doi: "10.1038/sj.ki.5002365",
    }),
    "16574687": article({
      pmid: "16574687",
      title: "Quantitative analysis of type IV collagen subchains in the glomerular basement membrane of patients with Alport syndrome with confocal microscopy",
      journal: "Nephrol Dial Transplant",
      year: 2006,
      doi: "10.1093/ndt/gfl090",
    }),
    "23075637": article({
      pmid: "23075637",
      title: "Immunofluorescence antigen mapping for hereditary epidermolysis bullosa",
      journal: "Indian J Dermatol Venereol Leprol",
      year: 2012,
      doi: "10.4103/0378-6323.102358",
    }),
  },
};
