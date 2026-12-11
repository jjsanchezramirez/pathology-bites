import type { Pilot } from "./types";
import { article } from "./sources";

/** p16 (/m/p16): a drafted marker review, not yet reviewed. */
export const P16: Pilot = {
  slug: "p16",
  gene: "CDKN2A",
  markdown: `## Overview
p16 (p16INK4a) is a cyclin-dependent kinase inhibitor encoded by *CDKN2A* on 9p21.3. It blocks CDK4 and CDK6, keeping the retinoblastoma protein (RB) hypophosphorylated and the cell in G1. RB in turn represses p16 transcription. In cells infected by high-risk human papillomavirus (HPV), the E7 oncoprotein inactivates RB, and p16 accumulates.{11291057} The stain is used in two opposite ways. Strong, diffuse (block-type) staining is a surrogate for transforming high-risk HPV infection or other loss of RB function, and complete loss of staining can reflect deletion of *CDKN2A*.

## Normal tissue
Normal squamous epithelium of the cervix is negative or shows scattered weak cells; no detectable p16 was seen in 42 normal cervical epithelia or in 48 inflammatory lesions.{11291057} Patchy staining of variable intensity occurs in endometrium, tubal and tuboendometrial metaplasia, immature squamous metaplasia, atrophic epithelium and some stromal and inflammatory cells. Staining is nuclear and cytoplasmic, and both compartments are read together.

> A normal biopsy contains no internal control for block-type staining, so an HPV-associated squamous lesion or carcinoma is used as the external control. When loss of p16 is assessed, non-neoplastic cells in the same section should stain before a tumour is called negative.

## Diagnostic use
### Reading the pattern
Block-type staining is strong, continuous nuclear or nuclear and cytoplasmic staining of the basal layer that extends upward through at least the lower third of the epithelium, without gaps between positive cells. Patchy, mosaic or focal staining, and staining confined to the upper layers, are negative for this purpose. In glandular and solid tumours, diffuse strong staining of nearly all tumour cells is the equivalent pattern.

### Cervix and lower anogenital tract: squamous intraepithelial lesions
Marked p16 overexpression was found in all CIN 1 lesions studied except the 7 associated with low-risk HPV types, in all 32 CIN 2 and all 60 CIN 3 lesions, and in 58 of 60 invasive cervical carcinomas.{11291057} The Lower Anogenital Squamous Terminology (LAST) recommendations use a two-tier system (LSIL and HSIL) for all lower anogenital sites and set out when biomarkers should be used.{22742517} p16 is used when the differential is HSIL versus a mimic (immature squamous metaplasia, atrophy, reactive change or tangential sectioning), when a lesion would otherwise be called CIN 2, and when pathologists disagree. Block-type staining supports HSIL, and negative or patchy staining argues against it. Routine p16 on morphologically clear LSIL or HSIL is not recommended, since many unequivocal LSILs show block-type staining and should not be upgraded. The same criteria apply to the vagina, vulva, anus and penis.

### Oropharyngeal squamous cell carcinoma
The College of American Pathologists recommends testing every newly diagnosed oropharyngeal squamous cell carcinoma for high-risk HPV, from the primary tumour or a cervical nodal metastasis, using p16 immunohistochemistry with a cut-off of 70% nuclear and cytoplasmic staining. Tumours are reported as HPV positive or p16 positive. Routine testing of non-squamous oropharyngeal carcinomas and of carcinomas outside the oropharynx is not recommended.{29251996} Intensity should be moderate to strong. In a nodal metastasis of squamous cell carcinoma of unknown primary, diffuse p16 points to the oropharynx.

### HPV-associated versus HPV-independent squamous neoplasia
In the vulva and penis, HPV-associated HSIL and squamous cell carcinoma show block-type p16. HPV-independent lesions, including differentiated VIN and keratinising carcinomas arising in lichen sclerosus, are p16 negative or patchy and usually show a mutant p53 pattern (see p53). The distinction now forms part of the WHO classification of these tumours.

### Endocervical adenocarcinoma
Diffuse, strong staining of 100% of tumour cells was seen in 22 of 23 usual-type endocervical adenocarcinomas. Endometrioid carcinomas of the endometrium were usually positive, but staining was mostly focal and involved fewer than 50% of cells; 3 of 29 showed 100% positivity.{12819388} p16 is used with ER, vimentin and CEA (see CEA and ER). HPV-independent endocervical adenocarcinomas, such as gastric type, lack block-type staining. Adenocarcinoma in situ of usual type shows block-type staining, which separates it from tubal metaplasia and endometriosis.

### Uterine serous and high-grade serous carcinoma
p16 is overexpressed in serous carcinomas without HPV, through disruption of the RB pathway alongside *TP53* mutation. All 11 uterine serous carcinomas showed strong staining in 100% of tumour cells, and HPV DNA in situ hybridisation was negative in the 4 pure serous carcinomas tested. Of 10 ovarian high-grade serous carcinomas, 5 stained diffusely and 4 showed strong staining in 20% to 80% of cells.{17581420} Diffuse p16 with an abnormal p53 pattern supports serous over endometrioid carcinoma in the endometrium, and it does not indicate a cervical origin.

### Loss of p16: CDKN2A deletion
- **Mesothelioma.** Homozygous 9p21 deletion by FISH was present in 35 of 52 (67%) pleural and 5 of 20 peritoneal mesotheliomas and in none of 40 reactive mesothelial proliferations. Loss of p16 protein did not correlate with deletion and was seen in 15% of reactive proliferations.{18327208} The test of choice is therefore FISH, not p16 immunohistochemistry. Loss of MTAP by immunohistochemistry is a practical surrogate: it showed the best agreement with 9p21 FISH among 9p21-related proteins, with 100% specificity, and combined with BAP1 loss reached a sensitivity of 76.5% at 100% specificity.{28213009}
- **Gliomas.** Homozygous *CDKN2A/B* deletion marks grade 4 status in IDH-mutant astrocytoma. In 100 gliomas tested by sequencing, p16 in 5% or fewer tumour cells predicted homozygous deletion with 100% specificity, and staining in more than 20% excluded it with 100% specificity; 6% to 20% was a grey zone.{37138345} Molecular testing remains the reference method.
- **Melanocytic tumours.** *CDKN2A* deletion is frequent in melanoma, and loss of p16 is used as one feature favouring melanoma over naevus. In 130 Spitz naevi, 20 atypical Spitz tumours and 11 spitzoid melanomas, p16 loss was related to heavy melanin content, the proportion of p16-negative cases was similar in Spitz naevi and atypical Spitz tumours, and FISH and MLPA detected *CDKN2A* alterations more accurately than immunohistochemistry.{29489509}

## Negative or weak staining
| Diagnosis | Usual p16 pattern | Other markers |
|---|---|---|
| **Lower genital tract** | | |
| CIN 1 with low-risk HPV, normal and inflamed epithelium | Negative{11291057} | Ki-67, HPV ISH |
| Immature squamous metaplasia, atrophy, reactive change | Negative or patchy | Ki-67 |
| Tubal and tuboendometrial metaplasia | Patchy, mosaic{22236746} | Ciliated cells on morphology |
| Differentiated VIN and HPV-independent squamous carcinoma | Negative or patchy | p53 (mutant pattern) |
| Gastric-type endocervical adenocarcinoma | Negative or patchy | MUC6, CK7 |
| **Uterus** | | |
| Endometrioid carcinoma | Patchy, usually fewer than 50% of cells{12819388} | ER, vimentin |
| **Other** | | |
| Mesothelioma | Variable; does not reflect 9p21 status{18327208} | MTAP, BAP1, 9p21 FISH{28213009} |
| IDH-mutant astrocytoma with *CDKN2A/B* deletion | 5% or fewer tumour cells{37138345} | MTAP, molecular testing |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Patchy or mosaic staining is not block-type. Tubal metaplasia and benign endometrium show patchy staining that can be mistaken for adenocarcinoma in situ or HSIL in small samples.{22236746}
- Atrophic and immature metaplastic epithelium can show weak or discontinuous staining. Block-type staining requires strong, continuous basal and parabasal positivity.
- Diffuse p16 is not specific for HPV. Uterine serous carcinoma{17581420}, high-grade serous carcinoma, small cell and other high-grade neuroendocrine carcinomas, and some squamous cell carcinomas of the lung, bladder and non-oropharyngeal head and neck show diffuse staining without HPV. Confirm with HPV in situ hybridisation or PCR when the site or morphology is unusual.
- Unequivocal LSIL can be block-type positive. Do not upgrade it to HSIL on p16 alone.
- Retained p16 does not exclude *CDKN2A* deletion, and loss of p16 can follow promoter methylation without deletion. In mesothelioma use FISH or MTAP, and in gliomas confirm grey-zone results by molecular testing.{18327208}{37138345}
- Loss of p16 is associated with heavy melanin content, so the stain is of little value in heavily pigmented spitzoid lesions.{29489509}

## Synonyms
[[x-names]]
`,
  sources: {
    "11291057": article({
      pmid: "11291057",
      title: "Overexpression of p16(INK4A) as a specific marker for dysplastic and neoplastic epithelial cells of the cervix uteri",
      journal: "Int J Cancer",
      year: 2001,
      doi: "10.1002/ijc.1174",
    }),
    "22742517": article({
      pmid: "22742517",
      title:
        "The Lower Anogenital Squamous Terminology Standardization Project for HPV-Associated Lesions: background and consensus recommendations from the College of American Pathologists and the American Society for Colposcopy and Cervical Pathology",
      journal: "Arch Pathol Lab Med",
      year: 2012,
      doi: "10.5858/arpa.LGT200570",
    }),
    "29251996": article({
      pmid: "29251996",
      title: "Human Papillomavirus Testing in Head and Neck Carcinomas: Guideline From the College of American Pathologists",
      journal: "Arch Pathol Lab Med",
      year: 2018,
      doi: "10.5858/arpa.2017-0286-CP",
    }),
    "12819388": article({
      pmid: "12819388",
      title: "p16 immunoreactivity may assist in the distinction between endometrial and endocervical adenocarcinoma",
      journal: "Int J Gynecol Pathol",
      year: 2003,
      doi: "10.1097/01.PGP.0000055172.04957.2F",
    }),
    "17581420": article({
      pmid: "17581420",
      title: "Immunohistochemical overexpression of p16 and p53 in uterine serous carcinoma and ovarian high-grade serous carcinoma",
      journal: "Int J Gynecol Pathol",
      year: 2007,
      doi: "10.1097/01.pgp.0000235065.31301.3e",
    }),
    "18327208": article({
      pmid: "18327208",
      title: "Diagnostic importance of 9p21 homozygous deletion in malignant mesotheliomas",
      journal: "Mod Pathol",
      year: 2008,
      doi: "10.1038/modpathol.2008.45",
    }),
    "28213009": article({
      pmid: "28213009",
      title: "Immunohistochemical detection of MTAP and BAP1 protein loss for mesothelioma diagnosis: Comparison with 9p21 FISH and BAP1 immunohistochemistry",
      journal: "Lung Cancer",
      year: 2017,
      doi: "10.1016/j.lungcan.2016.12.017",
    }),
    "37138345": article({
      pmid: "37138345",
      title: "P16 immunohistochemistry is a sensitive and specific surrogate marker for CDKN2A homozygous deletion in gliomas",
      journal: "Acta Neuropathol Commun",
      year: 2023,
      doi: "10.1186/s40478-023-01573-2",
    }),
    "29489509": article({
      pmid: "29489509",
      title: "The Amount of Melanin Influences p16 Loss in Spitzoid Melanocytic Lesions: Correlation With CDKN2A Status by FISH and MLPA",
      journal: "Appl Immunohistochem Mol Morphol",
      year: 2019,
      doi: "10.1097/PAI.0000000000000633",
    }),
    "22236746": article({
      pmid: "22236746",
      title:
        "p16(INK4a) and ProEx C immunostains facilitate differential diagnosis of hyperchromatic crowded groups in liquid-based Papanicolaou tests with menstrual contamination",
      journal: "Acta Cytol",
      year: 2012,
      doi: "10.1159/000332978",
    }),
  },
};
