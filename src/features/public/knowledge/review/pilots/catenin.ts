import type { Pilot } from "./types";
import { article } from "./sources";

/** β-catenin (/m/catenin): a drafted marker review, not yet reviewed. */
export const BETACATENIN: Pilot = {
  slug: "catenin",
  gene: "CTNNB1",
  markdown: `## Overview
β-catenin is encoded by *CTNNB1* on 3p22.1 and has two jobs. At the cell membrane it links E-cadherin to the actin cytoskeleton in adherens junctions. In the cytoplasm it is the effector of canonical WNT signalling: a destruction complex of APC, AXIN and GSK3β phosphorylates residues encoded by exon 3 and marks the protein for degradation. Activating *CTNNB1* exon 3 mutations, or loss of *APC* or *AXIN1*, stabilise β-catenin, which then enters the nucleus and drives transcription with TCF and LEF factors. The immunostain is read for nuclear accumulation, which serves as a surrogate for WNT pathway activation.

## Normal tissue
Membranous staining of almost all epithelia, including squamous, glandular and urothelial epithelium, hepatocytes and the epithelium of the breast and pancreas. Endothelium and many mesenchymal cells show weaker membranous or cytoplasmic staining. Nuclear staining is absent or rare in normal adult tissue.

> Membranous staining of normal epithelium in the section is the internal positive control. A tumour can be called nuclear negative only when this control stains.

## Diagnostic use
### Desmoid fibromatosis
- Nuclear β-catenin was found in 24 of 30 sporadic desmoid fibromatoses (80%) and in 8 of 12 desmoids in patients with familial adenomatous polyposis (67%). Nodular fasciitis (0 of 19), inflammatory myofibroblastic tumour (0 of 12), leiomyosarcoma (0 of 16) and nerve sheath tumours (0 of 51) were negative.{17711447}
- In the mesentery, 9 of 10 fibromatoses showed nuclear β-catenin, against none of 11 gastrointestinal stromal tumours and none of 5 cases of sclerosing mesenteritis. Six of the 10 fibromatoses also stained for CD117, usually more weakly than GIST.{12360044}
- Staining is often patchy, with positive nuclei scattered among negative ones, so a small biopsy can be falsely negative. Sporadic tumours carry *CTNNB1* exon 3 mutations, and tumours in familial adenomatous polyposis carry germline *APC* mutations.
- Nuclear staining supports the diagnosis but is not specific, and a negative stain does not exclude it.{17711447}

### Pancreatic tumours
- Solid pseudopapillary neoplasm showed nuclear β-catenin in 19 of 20 cases, and 18 of 20 had activating *CTNNB1* mutations. Pancreatic ductal adenocarcinoma essentially never carries *CTNNB1* or *APC* mutations.{11943721} Nuclear β-catenin with loss of membranous E-cadherin and CD10 supports the diagnosis.
- In 7 pancreatoblastomas, nuclear and cytoplasmic β-catenin was concentrated in the squamoid nests, while areas of acinar and ductal differentiation kept mostly membranous staining.{12533831} A subset of acinar cell carcinomas also carries WNT pathway alterations.{11943721}

### Sellar region
- Nuclear β-catenin was found in 94% of adamantinomatous craniopharyngiomas, with exon 3 mutations in 77%. Pituitary adenomas, Rathke cleft cysts, xanthogranulomas and arachnoid cysts never showed an aberrant pattern.{15891929}
- In a second series, all 10 adamantinomatous craniopharyngiomas had *CTNNB1* mutations and nuclear staining, while all 6 papillary craniopharyngiomas had wild-type *CTNNB1* and purely membranous staining.{12466115} Nuclear staining is often clustered in the whorls of epithelium near wet keratin.

### Colorectal and other gastrointestinal neoplasms
Most colorectal adenomas and carcinomas have *APC* loss, and many show nuclear β-catenin, often heterogeneous and strongest at the invasive front. Nuclear staining in a metastasis of unknown origin is compatible with a colorectal primary but is not specific. Hepatoblastoma frequently carries *CTNNB1* mutations or deletions and shows nuclear staining, and β-catenin activated hepatocellular adenoma and a subset of hepatocellular carcinomas also show it, often only focally.

### Endometrial and ovarian endometrioid carcinoma
In 79 endometrioid endometrial carcinomas tested against sequencing, nuclear β-catenin detected exon 3 *CTNNB1* mutation with a sensitivity of 91% and a specificity of 89%. Among stage IA tumours, recurrence occurred in 30% of *CTNNB1*-mutated cases and in none of the wild-type cases.{30702464} Squamous morules in endometrioid lesions also show nuclear β-catenin.

### Head and neck, thyroid and skin
- All 13 sinonasal glomangiopericytomas showed strong nuclear β-catenin, and 12 had *CTNNB1* exon 3 mutations, with nuclear cyclin D1 in every case.{25431235}
- In 5 patients with cribriform morular thyroid carcinoma, the tumour cells showed cytoplasmic and nuclear β-catenin, and every tumour had a somatic *CTNNB1* exon 3 mutation. Two patients had familial adenomatous polyposis.{12474227} Most other thyroid carcinomas keep membranous staining.
- At least 75% of pilomatricomas carry *CTNNB1* mutations affecting the degradation box, and their basaloid matrix cells show nuclear LEF1.{10192393} The basaloid cells show nuclear β-catenin, while shadow cells do not.

### Lobular carcinoma of the breast
Loss of E-cadherin in lobular carcinoma is accompanied by loss of membranous β-catenin. E-cadherin and p120 catenin are the stains used in this setting; β-catenin adds little.

## Negative or weak staining
| Diagnosis | Nuclear β-catenin | Other markers |
|---|---|---|
| **Soft tissue** | | |
| Nodular fasciitis | 0 of 19{17711447} | SMA; *USP6* rearrangement |
| Inflammatory myofibroblastic tumour | 0 of 12{17711447} | ALK, ROS1 |
| Gastrointestinal stromal tumour | 0 of 11 and 1 of 21{12360044}{17711447} | CD117, DOG1 |
| Sclerosing mesenteritis | 0 of 5{12360044} | SMA (focal) |
| Leiomyosarcoma | 0 of 16{17711447} | Desmin, h-caldesmon |
| **Sellar region** | | |
| Papillary craniopharyngioma | Membranous only{12466115} | BRAF V600E |
| Pituitary adenoma, Rathke cleft cyst | No aberrant staining{15891929} | Pituitary transcription factors (adenoma) |
| **Pancreas** | | |
| Ductal adenocarcinoma | Membranous{11943721} | CK7, SMAD4 loss in a subset |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Only nuclear staining indicates WNT activation. Cytoplasmic staining without nuclear accumulation is not counted as positive.
- Reactive fibroblasts, granulation tissue and scars can show scattered nuclear staining. A prior operation site can therefore mimic recurrent desmoid fibromatosis, and morphology should lead.
- Nuclear β-catenin is not restricted to fibromatosis among spindle cell lesions: superficial fibromatosis (14 of 25), low-grade myofibroblastic sarcoma (3 of 10) and solitary fibrous tumour (5 of 23) can be positive.{17711447} In the breast, spindle cell carcinoma and phyllodes tumour can also show nuclear staining.
- Results depend on the antibody, retrieval and the threshold used. Patchy weak nuclear staining in a few cells is hard to interpret, and studies use different cutoffs. Mutation testing helps when staining is equivocal.
- CD117 can stain mesenteric fibromatosis; do not diagnose GIST without checking β-catenin and DOG1 in a mesenteric spindle cell lesion.{12360044}

## Synonyms
[[x-names]]
`,
  sources: {
    "17711447": article({
      pmid: "17711447",
      title: "Immunohistochemistry for beta-catenin in the differential diagnosis of spindle cell lesions: analysis of a series and review of the literature",
      journal: "Histopathology",
      year: 2007,
      doi: "10.1111/j.1365-2559.2007.02794.x",
    }),
    "12360044": article({
      pmid: "12360044",
      title: "Beta-catenin immunohistochemistry separates mesenteric fibromatosis from gastrointestinal stromal tumor and sclerosing mesenteritis",
      journal: "Am J Surg Pathol",
      year: 2002,
      doi: "10.1097/00000478-200210000-00006",
    }),
    "11943721": article({
      pmid: "11943721",
      title:
        "Solid-pseudopapillary tumors of the pancreas are genetically distinct from pancreatic ductal adenocarcinomas and almost always harbor beta-catenin mutations",
      journal: "Am J Pathol",
      year: 2002,
      doi: "10.1016/s0002-9440(10)62563-1",
    }),
    "12533831": article({
      pmid: "12533831",
      title: "Significance of aberrant (cytoplasmic/nuclear) expression of beta-catenin in pancreatoblastoma",
      journal: "J Pathol",
      year: 2003,
      doi: "10.1002/path.1262",
    }),
    "15891929": article({
      pmid: "15891929",
      title: "Common mutations of beta-catenin in adamantinomatous craniopharyngiomas but not in other tumours originating from the sellar region",
      journal: "Acta Neuropathol",
      year: 2005,
      doi: "10.1007/s00401-005-1004-x",
    }),
    "12466115": article({
      pmid: "12466115",
      title: "Craniopharyngiomas of adamantinomatous type harbor beta-catenin gene mutations",
      journal: "Am J Pathol",
      year: 2002,
      doi: "10.1016/s0002-9440(10)64477-x",
    }),
    "30702464": article({
      pmid: "30702464",
      title: "Clinicopathologic and Immunohistochemical Correlates of CTNNB1 Mutated Endometrial Endometrioid Carcinoma",
      journal: "Int J Gynecol Pathol",
      year: 2020,
      doi: "10.1097/PGP.0000000000000583",
    }),
    "25431235": article({
      pmid: "25431235",
      title:
        "Nuclear expression and gain-of-function β-catenin mutation in glomangiopericytoma (sinonasal-type hemangiopericytoma): insight into pathogenesis and a diagnostic marker",
      journal: "Mod Pathol",
      year: 2015,
      doi: "10.1038/modpathol.2014.161",
    }),
    "12474227": article({
      pmid: "12474227",
      title:
        "Cribriform-morular variant of papillary thyroid carcinoma: a pathological and molecular genetic study with evidence of frequent somatic mutations in exon 3 of the beta-catenin gene",
      journal: "J Pathol",
      year: 2003,
      doi: "10.1002/path.1225",
    }),
    "10192393": article({
      pmid: "10192393",
      title: "A common human skin tumour is caused by activating mutations in beta-catenin",
      journal: "Nat Genet",
      year: 1999,
      doi: "10.1038/7747",
    }),
  },
};
