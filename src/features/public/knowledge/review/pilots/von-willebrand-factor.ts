import type { Pilot } from "./types";
import { article } from "./sources";

/** von Willebrand factor (/m/von-willebrand-factor): a drafted marker review, not yet reviewed. */
export const VWF: Pilot = {
  slug: "von-willebrand-factor",
  gene: "VWF",
  markdown: `## Overview
Von Willebrand factor (VWF) is a large multimeric glycoprotein encoded by *VWF* on 12p13. It is synthesised only by endothelial cells and megakaryocytes. Endothelial cells store it in Weibel-Palade bodies, from which it is secreted into the blood as multimers that unfold and capture platelets at the start of primary haemostasis.{23398618} In plasma it also carries coagulation factor VIII, which explains the older name factor VIII-related antigen (FVIIIRA). Most diagnostic antibodies are polyclonal and give granular cytoplasmic staining. VWF was one of the first endothelial markers used on paraffin sections. For vascular tumours it has largely been replaced by CD31, ERG and CD34, and for megakaryocytes by CD61 and CD42b, but it remains in some panels as a specific, less sensitive partner.

## Normal tissue
Granular cytoplasmic staining of the endothelium of arteries, veins and medium and small blood vessels. Expression varies by vascular bed. In a survey of normal organs, the fenestrated endothelium of glomeruli was only focally positive or negative, alveolar capillaries were usually negative, and staining in the lung became stronger as vessel calibre increased, whereas CD31 and CD34 stained these capillaries strongly.{16234507} The endothelium of small cutaneous blood vessels stains most strongly, while lymphatic channels in lymphangioma stain patchily or weakly.{6781328} In two lymphangiomas the lymphatic endothelium was negative while the surrounding blood vessels were positive.{3918926} One comparative study found normal blood and lymphatic endothelium labelled about equally,{7512718} so the degree of lymphatic staining depends on the antibody and method. Megakaryocytes and platelets are positive, and plasma within vessel lumina stains strongly.{6781328}

> Endothelium of medium-sized blood vessels and megakaryocytes in a marrow section are the internal positive controls. Glomerular and alveolar capillaries are unreliable controls because they are often negative in normal tissue.{16234507}

## Diagnostic use
### Angiosarcoma
- In 98 autopsy-proven angiosarcomas, FVIIIRA stained the tumour cells of vasoformative areas in 84% of cases and CD31 in 80%. In non-vasoformative or poorly vasoformative areas FVIIIRA was positive in only 29%, against 62% for CD31, and in cardiac tumours the rate fell to 9%.{7773935}
- In a series of 27 angiosarcomas, VWF was positive in 18, CD31 in 21 and CD34 in 25.{7512718}
- In 8 angiosarcomas FVIIIRA did not stain the solid, poorly differentiated areas, and none of 20 nonvascular tumours expressed it.{8764929}
- VWF is therefore specific but insensitive in high-grade and epithelioid angiosarcoma. ERG and CD31 are the first-line markers (see ERG and CD31); a negative VWF stain does not argue against angiosarcoma.

### Other vascular tumours
- Benign vascular tumours stain fairly uniformly for VWF, and epithelioid haemangioendothelioma showed consistent VWF labelling in one comparative study.{7512718} The WHO 5th edition lists factor VIII-related antigen among the endothelial markers expressed by epithelioid haemangioendothelioma, alongside CD31, CD34 and ERG; CAMTA1 or TFE3 is the more specific test.
- Angiosarcomas arising in chronically oedematous limbs, including after mastectomy, were FVIIIRA positive in 19 of 20 and 4 of 4 cases, supporting a blood vascular rather than lymphatic phenotype.{3918926}
- Lymphatic tumours stain weakly or not at all.{3918926}{6781328} D2-40 (podoplanin) is the lymphatic marker (see D2-40).

### Kaposi sarcoma
In cutaneous Kaposi sarcoma, the well-formed blood vessels within the lesion were strongly positive for FVIIIRA, but the proliferating spindle cells forming slit-like spaces were uniformly negative.{6781328} VWF has no diagnostic role here. The spindle cells express CD31, CD34, ERG and D2-40, and nuclear HHV8 latency-associated nuclear antigen 1 is the confirmatory stain (see HHV8).

### Megakaryocytes on trephine sections
- VWF is present in megakaryocytes and platelets and was the standard megakaryocyte stain on trephines before CD61 and CD42b. In trephines from patients with megakaryoblastic transformation of chronic myeloid leukaemia, acute megakaryoblastic leukaemia and evolving myelodysplasia, anti-factor VIII staining identified immature and atypical megakaryocytes and gave significantly higher megakaryocyte counts than PAS.{2892311}
- Antigen preservation is sensitive to processing. In one evaluation of fixation and decalcification protocols, FVIIIRA in megakaryocytes was best shown on trypsin-digested sections of formalin-fixed biopsies decalcified in acetic acid.{2414361}
- CD61 and CD42b give stronger and more consistent staining and are now preferred for counting megakaryocytes and assessing their size, clustering and nuclear form (see CD61 and CD42b).

### Acute megakaryoblastic leukaemia
The WHO 5th edition classifies acute megakaryoblastic leukaemia among AML defined by differentiation and notes VWF positivity in biopsy sections. In 32 paediatric cases, VWF stained the blasts in 62.5%, against 90.6% for CD42b and 78.1% for CD61, and it was never positive when both glycoproteins were negative. The authors found no role for routine VWF when CD42b and CD61 are available.{30052718} The CD42b and CD61 pages cover the diagnostic workup.

## Negative or weak staining
| Diagnosis | VWF | Other markers |
|---|---|---|
| **Vascular tumours** | | |
| Angiosarcoma, poorly vasoformative areas | Positive in 29% of 98{7773935} | CD31, ERG, CD34 |
| Cardiac angiosarcoma, poorly vasoformative areas | Positive in 9%{7773935} | CD31, ERG |
| Kaposi sarcoma, spindle cells | Negative{6781328} | HHV8 LANA-1, CD34, ERG |
| Lymphangioma | Negative or patchy{3918926}{6781328} | D2-40, PROX1 |
| **Normal vessels** | | |
| Glomerular and alveolar capillaries | Focal or negative{16234507} | CD31, CD34 |
| **Haematolymphoid** | | |
| Acute megakaryoblastic leukaemia | Positive in 62.5% of 32{30052718} | CD42b, CD61 |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Plasma is strongly VWF positive.{6781328} Antibodies to VWF often give stromal background staining, which made some sections uninterpretable in one comparative study.{7512718} Oedema fluid, extravasated plasma in haemorrhagic lesions and serum lakes can imitate positive tumour cells.
- Platelet aggregates, thrombi and megakaryocytes stain. Thrombus in a lumen or megakaryocytes in extramedullary haematopoiesis should not be read as tumour.
- Solid and epithelioid areas of angiosarcoma are often negative.{7773935}{8764929} Do not exclude a vascular tumour on a negative VWF.
- Lymphatic endothelium and capillaries of some organs stain weakly or not at all.{16234507}{3918926} A negative stain does not exclude a lymphatic lesion or a capillary-rich vascular tumour.
- Megakaryocyte staining depends on fixation, decalcification and enzyme pretreatment.{2414361} Check megakaryocytes or vessels in the same section before calling blasts negative.

## Synonyms
[[x-names]]
`,
  sources: {
    "23398618": article({
      pmid: "23398618",
      title: "Weibel-Palade bodies: a window to von Willebrand disease",
      journal: "J Thromb Haemost",
      year: 2013,
      doi: "10.1111/jth.12160",
    }),
    "16234507": article({
      pmid: "16234507",
      title: "Immunohistochemical expression of endothelial markers CD31, CD34, von Willebrand factor, and Fli-1 in normal human tissues",
      journal: "J Histochem Cytochem",
      year: 2006,
      doi: "10.1369/jhc.4A6514.2005",
    }),
    "6781328": article({
      pmid: "6781328",
      title: "Immunohistochemical identification of factor VIII-related antigen in endothelial cells of cutaneous lesions of alleged vascular nature",
      journal: "Am J Clin Pathol",
      year: 1981,
      doi: "10.1093/ajcp/75.2.167",
    }),
    "3918926": article({
      pmid: "3918926",
      title: "Angiosarcomas arising in edematous extremities: immunostaining for factor VIII-related antigen and ultrastructural features",
      journal: "Hum Pathol",
      year: 1985,
      doi: "10.1016/s0046-8177(85)80063-0",
    }),
    "7512718": article({
      pmid: "7512718",
      title:
        "Endothelial cell markers CD31, CD34, and BNH9 antibody to H- and Y-antigens: evaluation of their specificity and sensitivity in the diagnosis of vascular tumors and comparison with von Willebrand factor",
      journal: "Mod Pathol",
      year: 1994,
      doi: null,
    }),
    "7773935": article({
      pmid: "7773935",
      title: "Use of immunohistochemical procedures in diagnosing angiosarcoma. Evaluation of 98 cases",
      journal: "Cancer",
      year: 1995,
      doi: "10.1002/1097-0142(19950615)75:12<2867::aid-cncr2820751212>3.0.co;2-8",
    }),
    "8764929": article({
      pmid: "8764929",
      title: "Different immunoreactivity of endothelial markers in well and poorly differentiated areas of angiosarcomas",
      journal: "Virchows Arch",
      year: 1996,
      doi: "10.1007/BF00196693",
    }),
    "2892311": article({
      pmid: "2892311",
      title:
        "The use of the anti-factor VIII method on trephine biopsies of the bone marrow for the identification of immature and atypical megakaryocytes in myeloproliferative diseases and allied disorders. A morphometric study",
      journal: "Virchows Arch B Cell Pathol Incl Mol Pathol",
      year: 1987,
      doi: "10.1007/BF02899200",
    }),
    "2414361": article({
      pmid: "2414361",
      title: "Influence of fixation and decalcification on the immunohistochemical staining of cell-specific markers in paraffin-embedded human bone biopsies",
      journal: "J Histochem Cytochem",
      year: 1985,
      doi: "10.1177/33.11.2414361",
    }),
    "30052718": article({
      pmid: "30052718",
      title: "The Comparative Sensitivity of Immunohistochemical Markers of Megakaryocytic Differentiation in Acute Megakaryoblastic Leukemia",
      journal: "Am J Clin Pathol",
      year: 2018,
      doi: "10.1093/ajcp/aqy074",
    }),
  },
};
