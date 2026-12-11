import type { Pilot } from "./types";
import { article } from "./sources";

/** HHV8 (/m/hhv8): a drafted marker review, not yet reviewed. */
export const HHV8: Pilot = {
  slug: "hhv8",
  markdown: `## Overview
Human herpesvirus 8 (HHV8), also called Kaposi sarcoma-associated herpesvirus (KSHV), is a gammaherpesvirus. The diagnostic immunostain detects latency-associated nuclear antigen 1 (LANA-1), the product of viral open reading frame 73 (ORF73). LANA-1 tethers the viral episome to host chromosomes, so infected nuclei show fine stippled or granular dots rather than diffuse nuclear staining. Because LANA-1 is expressed in latent infection, it marks every latently infected cell regardless of whether lytic genes are active. The stain is used to diagnose Kaposi sarcoma and the HHV8-associated lymphoid proliferations, all of which are defined in part by the presence of the virus.

## Normal tissue
Normal tissues of uninfected people are negative. Endothelium, lymphocytes, plasma cells and stromal cells do not stain. Occasional LANA-positive lymphoid cells can be found in reactive lymph nodes of HHV8-infected patients without Castleman disease or lymphoma: 13 of 66 biopsies of HHV8-related lesions in one series were reactive lymphoid hyperplasia, and none of these progressed to lymphoma.{28084335}

> There is no internal positive control. Run a known Kaposi sarcoma or primary effusion lymphoma as the external control, and accept only granular nuclear dots as positive.

## Diagnostic use
### Kaposi sarcoma
- LANA-1 was positive in all 50 Kaposi sarcomas tested with clone 13B10, in patients with and without HIV infection, and stained the nuclei of spindle cells and of cells lining slit-like and thin-walled vessels.{15023037}
- The same study found no staining in any of 53 mimics: 15 angiosarcomas, 6 kaposiform haemangioendotheliomas, 3 spindle cell haemangiomas, 5 pyogenic granulomas, 8 dermatofibromas, 4 bacillary angiomatoses, 3 reactive angioendotheliomatoses, 2 cases of acroangiodermatitis and other benign vascular lesions, including 4 from HIV-positive patients.{15023037}
- All epidemiological forms (classic, endemic, iatrogenic and HIV-associated) are positive. The stain is most useful in patch-stage lesions that resemble granulation tissue, stasis change or a benign vascular proliferation, and in nodular lesions that resemble other spindle cell tumours.
- The proportion of LANA-positive spindle cells rises from patch and plaque lesions to nodular lesions, and 10% to 15% of CD34-positive spindle cells were LANA negative across stages.{15660651} A focal result in an early lesion is still meaningful if the dots are convincing.
- CD31 and CD34 confirm the endothelial phenotype but do not separate Kaposi sarcoma from its mimics; see CD31.

### Primary effusion lymphoma and its extracavitary form
Primary effusion lymphoma (PEL; same name in WHO 5th edition and ICC 2022) is a large B-cell lymphoma that is HHV8 positive by definition. In 29 effusion-based PELs and 8 HHV8-positive solid lymphomas in HIV-positive patients, the tumour cells were immunoblastic or anaplastic, CD45, CD30, EMA and CD138 positive, negative for T-cell antigens, CD10, CD15 and BCL6, and EBV positive in every case. B-cell antigens were found in fewer than 5% of PELs and 25% of solid tumours.{15489644} These solid tumours are classified as extracavitary PEL. In a series of 70 PELs, all were HHV8 positive and 27 presented with an extracavitary mass only. Compared with effusion-only cases, extracavitary cases were less often positive for CD45 (69.2% against 96.2%) and EMA (26.7% against 100%) and more often EBV positive (76.9% against 51.9%).{33669719} A LANA stain is therefore indicated in any anaplastic or plasmablastic tumour without B-cell antigens, particularly in an HIV-positive patient.

### KSHV/HHV8-associated multicentric Castleman disease
In KSHV/HHV8-associated multicentric Castleman disease (WHO 5th edition; ICC 2022 lists it with the HHV8-associated lymphoproliferative disorders), LANA-positive plasmablasts sit in the mantle zones of regressed follicles, singly or in small clusters, and express IgM lambda.{10666218} Despite the uniform lambda expression, the plasmablasts were polyclonal in all 13 patients studied, and in 6 of 8 microlymphomas (now called plasmablastic aggregates). Only 2 microlymphomas and 2 frank lymphomas were monoclonal. Viral interleukin 6 was expressed in 10% to 15% of LANA-positive cells.{11264181} The LANA stain separates this disease from idiopathic multicentric Castleman disease, which is HHV8 negative.

### KSHV/HHV8-positive diffuse large B-cell lymphoma
This lymphoma is called KSHV/HHV8-positive DLBCL in the WHO 5th edition and HHV8-positive DLBCL, NOS in ICC 2022. It is a monoclonal expansion of LANA-positive plasmablasts with cytoplasmic IgM, usually lambda, that typically arises from KSHV/HHV8-associated multicentric Castleman disease. CD20 is variable, CD138 and CD79a are often negative, and EBER is usually negative. In a prospective cohort of 60 HIV-positive patients with multicentric Castleman disease, 14 developed an HHV8-associated lymphoma: 6 plasmablastic lymphomas or leukaemias (all 3 tested HHV8 positive and EBV negative), 3 classic EBV-positive PELs and 5 EBV-negative visceral lymphomas with a PEL-like phenotype.{11895764} IgM expression and absence of EBV favour this lymphoma over extracavitary PEL.

### Germinotropic lymphoproliferative disorder
KSHV/HHV8-positive germinotropic lymphoproliferative disorder (WHO 5th edition; HHV8-positive germinotropic lymphoproliferative disorder in ICC 2022) presents as localised lymphadenopathy, usually in older immunocompetent patients. In the original 3 cases, plasmablasts positive for both HHV8 and EBV filled germinal centres. They were negative for CD20, CD79a, CD138, BCL6 and CD10 and showed light chain restriction on immunostains, yet immunoglobulin gene studies were polyclonal or oligoclonal.{12384445} EBV coinfection is typical but not universal: 1 of 6 cases in another series was EBV negative.{28084335} LANA staining separates this disorder from EBV-positive lymphomas that colonise germinal centres.

## Negative or weak staining
| Diagnosis | LANA-1 | Other markers |
|---|---|---|
| **Vascular and spindle cell lesions** | | |
| Angiosarcoma | Negative{15023037} | CD31, ERG; MYC in secondary tumours |
| Kaposiform haemangioendothelioma | Negative{15023037} | CD31, D2-40, GLUT1 negative |
| Spindle cell haemangioma | Negative{15023037} | CD31; SMA around vessels |
| Pyogenic granuloma | Negative{15023037} | CD31 in lobular capillaries |
| Granulation tissue | Negative | CD31, CD34 |
| **Lymphoid neoplasms** | | |
| Plasmablastic lymphoma | Negative by definition | EBER, CD138, MUM1, MYC |
| Fluid overload-associated large B-cell lymphoma (HHV8-negative effusion-based lymphoma) | Negative{23282971} | CD20 in 71.1%, pan-B-cell antigens in 86.7%{23282971} |
| Idiopathic multicentric Castleman disease | Negative | Polytypic plasma cells |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Count only discrete granular nuclear dots. Diffuse smooth nuclear or cytoplasmic blush, staining of necrotic cells and edge artefact are not positive results.
- A single or a few LANA-positive cells in a lymph node do not establish a lymphoproliferative disorder. HHV8-infected patients can have LANA-positive cells in reactive nodes.{28084335}
- Lambda restriction in multicentric Castleman disease does not prove a clonal lymphoma. Monotypic IgM lambda plasmablasts were polyclonal by gene rearrangement studies in most patients.{11264181}
- PEL lacks B-cell antigens and often lacks immunoglobulin, so it can be mistaken for anaplastic large cell lymphoma, plasmablastic lymphoma, myeloma or carcinoma. Stain for LANA before classifying a CD30-positive, CD138-positive tumour of uncertain lineage.{15489644}
- EBER positivity does not exclude an HHV8-associated lymphoma. PEL is often coinfected with EBV,{33669719} and germinotropic lymphoproliferative disorder usually is.{12384445}
- An HHV8-negative lymphoma in an effusion is not PEL. Such cases occur in older patients with fluid overload, express B-cell antigens and behave better.{23282971}
- In early Kaposi sarcoma, positive cells may be few. Stain deeper levels or a second block before calling a suspicious lesion negative.{15660651}

## Synonyms
[[x-names]]
`,
  sources: {
    "15023037": article({
      pmid: "15023037",
      title: "Immunostaining for human herpesvirus 8 latent nuclear antigen-1 helps distinguish Kaposi sarcoma from its mimickers",
      journal: "Am J Clin Pathol",
      year: 2004,
      doi: "10.1309/B8TC-0LBV-H8XY-5MFV",
    }),
    "15660651": article({
      pmid: "15660651",
      title: "HHV-8/KSHV during the development of Kaposi's sarcoma: evaluation by polymerase chain reaction and immunohistochemistry",
      journal: "J Cutan Pathol",
      year: 2005,
      doi: "10.1111/j.0303-6987.2005.00256.x",
    }),
    "15489644": article({
      pmid: "15489644",
      title: "KSHV-positive solid lymphomas represent an extra-cavitary variant of primary effusion lymphoma",
      journal: "Am J Surg Pathol",
      year: 2004,
      doi: "10.1097/01.pas.0000138177.10829.5c",
    }),
    "33669719": article({
      pmid: "33669719",
      title: "Primary Effusion Lymphoma: A Clinicopathological Study of 70 Cases",
      journal: "Cancers (Basel)",
      year: 2021,
      doi: "10.3390/cancers13040878",
    }),
    "10666218": article({
      pmid: "10666218",
      title: "HHV-8 is associated with a plasmablastic variant of Castleman disease that is linked to HHV-8-positive plasmablastic lymphoma",
      journal: "Blood",
      year: 2000,
      doi: null,
    }),
    "11264181": article({
      pmid: "11264181",
      title: "Kaposi sarcoma-associated herpesvirus infects monotypic (IgM lambda) but polyclonal naive B cells in Castleman disease and associated lymphoproliferative disorders",
      journal: "Blood",
      year: 2001,
      doi: "10.1182/blood.v97.7.2130",
    }),
    "11895764": article({
      pmid: "11895764",
      title: "High incidence of Kaposi sarcoma-associated herpesvirus-related non-Hodgkin lymphoma in patients with HIV infection and multicentric Castleman disease",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood.v99.7.2331",
    }),
    "12384445": article({
      pmid: "12384445",
      title: "KSHV- and EBV-associated germinotropic lymphoproliferative disorder",
      journal: "Blood",
      year: 2002,
      doi: "10.1182/blood-2002-02-0487",
    }),
    "28084335": article({
      pmid: "28084335",
      title: "HHV8-related lymphoid proliferations: a broad spectrum of lesions from reactive lymphoid hyperplasia to overt lymphoma",
      journal: "Mod Pathol",
      year: 2017,
      doi: "10.1038/modpathol.2016.233",
    }),
    "23282971": article({
      pmid: "23282971",
      title: "KSHV/HHV8-negative effusion-based lymphoma, a distinct entity associated with fluid overload states",
      journal: "Am J Surg Pathol",
      year: 2013,
      doi: "10.1097/PAS.0b013e318267fabc",
    }),
  },
};
