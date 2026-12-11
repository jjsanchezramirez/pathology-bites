import type { Pilot } from "./types";
import { article } from "./sources";

/** p57 (/m/p57): a drafted marker review, not yet reviewed. */
export const P57: Pilot = {
  slug: "p57",
  gene: "CDKN1C",
  markdown: `## Overview
p57 (KIP2) is a cyclin-dependent kinase inhibitor of the CIP/KIP family, encoded by *CDKN1C* in the imprinted region of 11p15.5. The gene is paternally imprinted and maternally expressed, so nuclear p57 in a cell shows that a functional maternal copy of chromosome 11p15.5 is present. In surgical pathology the antibody is used on products of conception to identify complete hydatidiform mole, which has no maternal genome and therefore lacks p57 in villous cells. It does not separate partial hydatidiform mole from a non-molar gestation, and short tandem repeat (STR) genotyping is used for that.{30500280}

## Normal tissue
In first trimester voluntary abortions, strong nuclear p57 was present in villous cytotrophoblast, intermediate trophoblast, villous stromal cells and decidual stromal cells. Syncytiotrophoblast was negative.{12514787} Only nuclear staining is read.

> Decidua and intervillous trophoblast islands expressed p57 in every gestation in one series, complete moles included,{11688455} and decidual stromal cells were a reliable internal control in all cases of another.{12514787} A villous stain without a positive internal control cannot be called negative.

## Diagnostic use
### Complete hydatidiform mole
- In 149 gestations, p57 in cytotrophoblast and villous stroma was absent or markedly reduced in 58 of 59 complete moles, and strongly expressed in all 39 partial moles and all 51 hydropic spontaneous abortions. Decidua and intervillous trophoblast islands stained in every case.{11688455}
- In first trimester specimens, 37 of 44 diploid complete moles were p57 negative in cytotrophoblast and villous stroma and 7 showed very low expression, while 19 of 20 partial moles and 16 of 20 hydropic abortions matched normal placenta.{12514787} The stain is most useful in early complete mole, where villous enlargement and cisterns may be absent.
- In a prospective series of 2217 potentially molar specimens, 563 of 564 complete moles were p57 negative. The single positive case was androgenetic and had retained a maternal chromosome 11.{33024305}
- Adding p57 to morphology raised the sensitivity of a complete mole diagnosis to 93% to 96% among three gynaecological pathologists, and interobserver agreement on reading the stain was almost perfect (kappa 0.96).{22245958}

### Partial mole and non-molar gestations
Partial hydatidiform mole (diandric triploid) and non-molar specimens (biparental diploid) both contain a maternal genome and are p57 positive. Of 486 immunostained partial moles in the large prospective series, 481 (99%) were positive.{33024305} Morphology alone separates partial mole from non-molar abortion poorly: even with p57, 20% to 30% of cases were misclassified in one reproducibility study.{22245958} The WHO 5th edition (female genital tumours) lists diandric triploidy by STR genotyping as an essential criterion for partial mole and retained p57 as a desirable one.

### Combined algorithm with genotyping
A validated approach uses p57 on all potentially molar specimens. A p57-negative result with compatible morphology supports complete mole, and p57-positive cases go to STR genotyping, which compares villous and decidual alleles to classify them as diandric triploid partial mole, biparental diploid non-molar gestation, or a rare complete mole with aberrant p57 retention.{19145201}{30500280} Of 51 genotyped cases in that study, all 47 with an unequivocal p57 pattern gave concordant genotyping results.{19145201}

### Mosaic and chimeric conceptions
- Androgenetic/biparental mosaic or chimeric conceptions contain one androgenetic and one biparental cell line. They produce discordant villi, in which cytotrophoblast and stroma of the same villus differ (one positive, one negative), and mixtures of positive and negative villi. In 70 cases with p57-discordant villi, 48 also had a complete molar component, and more than two villous populations and hybrid villi were more frequent in that group.{32387104}
- In the 2217-case series, 37 of 56 androgenetic/biparental mosaics had a p57-negative complete molar component.{33024305} Such cases are managed as complete mole.{32387104}
- Placental mesenchymal dysplasia without Beckwith-Wiedemann syndrome was caused by androgenetic/biparental mosaicism confined to the villous mesenchyme in one study, while Beckwith-Wiedemann placentas with abnormal IC2 methylation showed abnormal p57 expression and excess extravillous trophoblast without mesenchymal dysplasia.{22772341} In mesenchymal dysplasia the expected pattern is loss of p57 in stem villous stroma with retained cytotrophoblast staining and no trophoblastic proliferation.

### Familial biparental complete mole
Recurrent molar pregnancy caused by maternal biallelic *NLRP7* or *KHDC3L* mutations produces moles that look like complete moles and are p57 negative in cytotrophoblast and villous stroma, but are biparental diploid by genotyping.{23125094} Among 36 products of conception from women with two defective *NLRP7* alleles, all were diploid biparental. Absent p57 went with protein-truncating mutations, no embryonic tissue and marked trophoblastic proliferation, whereas variable p57 went with missense mutations and features closer to partial mole.{25097207} A p57-negative mole with a biparental genotype, or a history of repeated moles, is an indication for genetic evaluation of the patient.

## Negative or weak staining
| Diagnosis | p57 in villous cytotrophoblast and stroma | Other findings |
|---|---|---|
| **Molar** | | |
| Complete hydatidiform mole, sporadic | Negative in 563 of 564{33024305} | Androgenetic diploid by STR |
| Complete hydatidiform mole, familial biparental | Negative or variable{23125094}{25097207} | Biparental diploid; *NLRP7* or *KHDC3L* mutation |
| Partial mole with loss of maternal chromosome 11 | Negative in 3 of 486 partial moles{33024305} | Diandric triploid by STR |
| **Mosaic** | | |
| Androgenetic/biparental mosaic or chimera | Discordant or mixed{32387104} | Often contains a complete molar component |
| Placental mesenchymal dysplasia | Stromal loss in dysplastic villi{22772341} | No trophoblastic proliferation |
| **Normal component** | | |
| Syncytiotrophoblast, any gestation | Negative{12514787} | Not interpreted |

## Expression by diagnosis
[[x-reported-in]]

## Pitfalls
- Intermediate trophoblast retains p57 in complete mole: villous intermediate trophoblast stained in 12 of 44 complete moles in one series.{12514787} Score only villous cytotrophoblast and villous stroma, and do not read positive extravillous trophoblast, decidua or trophoblast islands as retained expression.
- No single numeric threshold is agreed. Complete moles may show rare scattered positive cytotrophoblast or stromal nuclei,{11688455}{12514787} so a stain is read as negative when villous cells are absent or near absent against strongly positive internal controls. Equivocal extent of staining occurred in 3 genotype-confirmed partial moles in one validation study, and these cases need genotyping.{19145201}
- A p57-positive result does not exclude complete mole: retention of a maternal chromosome 11 (trisomy 11) gives an androgenetic mole with diffuse p57.{19145201}{33024305}
- A p57-negative result is not always an androgenetic complete mole. Familial biparental moles and partial moles that have lost the maternal chromosome 11 are also negative.{23125094}{33024305}
- Twin gestation with a complete mole and a normal co-twin, and mosaic conceptions, give two villous populations on one slide. Assess each population separately rather than averaging the stain.
- p57 cannot tell partial mole from hydropic abortion, trisomies or digynic triploidy. Genotyping is needed when the morphology suggests partial mole.{30500280} See hCG and Ki-67 for markers of trophoblastic tumours.

## Synonyms
[[x-names]]
`,
  sources: {
    "30500280": article({
      pmid: "30500280",
      title: "Hydatidiform Moles: Ancillary Techniques to Refine Diagnosis",
      journal: "Arch Pathol Lab Med",
      year: 2018,
      doi: "10.5858/arpa.2018-0226-RA",
    }),
    "12514787": article({
      pmid: "12514787",
      title: "Immunohistochemical characterization of p57(KIP2) expression in early hydatidiform moles",
      journal: "Hum Pathol",
      year: 2002,
      doi: "10.1053/hupa.2002.129421",
    }),
    "11688455": article({
      pmid: "11688455",
      title: "Discrimination of complete hydatidiform mole from its mimics by immunohistochemistry of the paternally imprinted gene product p57KIP2",
      journal: "Am J Surg Pathol",
      year: 2001,
      doi: "10.1097/00000478-200110000-00001",
    }),
    "33024305": article({
      pmid: "33024305",
      title:
        "Refined diagnosis of hydatidiform moles with p57 immunohistochemistry and molecular genotyping: updated analysis of a prospective series of 2217 cases",
      journal: "Mod Pathol",
      year: 2021,
      doi: "10.1038/s41379-020-00691-9",
    }),
    "22245958": article({
      pmid: "22245958",
      title:
        "Diagnostic reproducibility of hydatidiform moles: ancillary techniques (p57 immunohistochemistry and molecular genotyping) improve morphologic diagnosis",
      journal: "Am J Surg Pathol",
      year: 2012,
      doi: "10.1097/PAS.0b013e31823b13fe",
    }),
    "19145201": article({
      pmid: "19145201",
      title:
        "Diagnosis and subclassification of hydatidiform moles using p57 immunohistochemistry and molecular genotyping: validation and prospective analysis in routine and consultation practice settings with development of an algorithmic approach",
      journal: "Am J Surg Pathol",
      year: 2009,
      doi: "10.1097/PAS.0b013e318191f309",
    }),
    "32387104": article({
      pmid: "32387104",
      title: "p57-discordant villi in hydropic products of conception: a clinicopathological study of 70 cases",
      journal: "Hum Pathol",
      year: 2020,
      doi: "10.1016/j.humpath.2020.04.011",
    }),
    "22772341": article({
      pmid: "22772341",
      title:
        "The placenta in Beckwith-Wiedemann syndrome: genotype-phenotype associations, excessive extravillous trophoblast and placental mesenchymal dysplasia",
      journal: "Pathology",
      year: 2012,
      doi: "10.1097/PAT.0b013e3283559c94",
    }),
    "23125094": article({
      pmid: "23125094",
      title: "Mutations in NLRP7 and KHDC3L confer a complete hydatidiform mole phenotype on digynic triploid conceptions",
      journal: "Hum Mutat",
      year: 2013,
      doi: "10.1002/humu.22228",
    }),
    "25097207": article({
      pmid: "25097207",
      title:
        "Comprehensive genotype-phenotype correlations between NLRP7 mutations and the balance between embryonic tissue differentiation and trophoblastic proliferation",
      journal: "J Med Genet",
      year: 2014,
      doi: "10.1136/jmedgenet-2014-102546",
    }),
  },
};
