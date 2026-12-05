/**
 * Ask Dr. Albright — reading the CAP Cancer Protocols (the pure half; the
 * knowledge-base reads are in kb-cap.ts). Pure so it is unit-testable.
 *
 * Owner decision 2026-12-04: CAP is quoted as CAP, behind a kill switch
 * (CAP_PROTOCOLS_ENABLED, router.ts). The library is every current protocol,
 * whole: its scope tables, every case-summary element (one passage per element,
 * so a pT / pN / pM / FIGO / grade element arrives with all its categories) and
 * the explanatory notes, one passage per paragraph, list or table
 * (dev/resources/kb2/sources/cap/parse_docx.py).
 *
 * Two steps, no model calls:
 *   1. pickProtocols — which protocol the question is about (organ words in the
 *      title and the scope tables, plus the adjectives people use: "colorectal",
 *      "gastric", "RCC"). A question that names an organ reads only that organ's
 *      protocols (and those that name no organ, like the catch-all). What a
 *      protocol's "do not use this protocol for" table names counts against it.
 *      Resection protocols win over biopsy / TURP ones, and the narrower
 *      protocols (biomarker templates, DCIS, sarcoma, neuroendocrine, mucosal
 *      melanoma, extragonadal germ cell) answer only questions that ask for them.
 *   2. rankPassages — which of its passages answer it (term rarity, with a push
 *      for the element a TNM category belongs to).
 */

import { questionTerms } from "./router";

export interface CapProtocol {
  id: string;
  /** CAP's title with version and posting date, as stored in the knowledge base. */
  title: string;
  /** cap.org PDF of this version. */
  url: string;
  /** Lower-cased words that say what the protocol covers: title, case summary, scope tables. */
  profile: string;
  /** Lower-cased "do not use this protocol for" table: what it does NOT cover. */
  exclude?: string;
}

export interface CapPassage {
  position: number;
  heading: string;
  kind: string;
  topic: string | null;
  body: string;
}

/**
 * Adjectives and abbreviations -> the words CAP's titles and scope tables use,
 * and the organ group they name (default: the first word). A question that names
 * a group reads only protocols whose title is in it, or names no group at all.
 */
const ALIASES: Array<[RegExp, string, string?]> = [
  [
    /\bcolorectal|\bcolon(ic)?\b|\brect(um|al)\b|\bcrc\b|\bsigmoid\b|\bcec(um|al)\b|mesorect|\btme\b/,
    "colon rectum",
  ],
  [/\brcc\b|renal cell|\brenal\b|\bkidney/, "kidney renal"],
  [/\bhcc\b|hepatocellular|\bhepatic\b|\bliver\b/, "hepatocellular liver", "liver"],
  [/\bgist\b|gastrointestinal stromal/, "gastrointestinal stromal gist", "gist"],
  [/\bnsclc\b|\bpulmonary\b|\blung\b|\bbronch|visceral pleura/, "lung"],
  // "Endometrial" is the endometrium protocol's word, not the uterine sarcoma one's.
  [/\bendometri/, "endometrium", "uterus"],
  [/\buter(us|ine)\b/, "endometrium", "uterus"],
  // Not every "peritoneum": a colon cancer through the visceral peritoneum is pT4a.
  [
    /\bovar(y|ian)\b|fallopian|\btubal\b|primary peritone|peritoneal (serous )?carcinoma/,
    "ovary fallopian",
  ],
  [/\bgastric\b|\bstomach\b/, "stomach"],
  [/\besophag|\boesophag/, "esophagus"],
  [/\bcervi(x|cal)\b/, "cervix"],
  [/\bvulva/, "vulva"],
  [/\bvagina/, "vagina"],
  [/\bpenile\b|\bpenis\b/, "penis"],
  [/\btesticular\b|\btestis\b|\bseminoma|\bgerm cell/, "testis germ cell"],
  [/\bpancrea/, "pancreas"],
  // CAP's title for these is "Tumors of the Endocrine Pancreas".
  [/\bpannet\b|pancreatic neuroendocrine/, "endocrine pancreas neuroendocrine", "pancreas"],
  [/\banal\b|\banus\b/, "anus"],
  [/\blaryn|\bglottic|supraglott|subglott/, "larynx"],
  [/\bnasopharyn/, "nasopharynx"],
  [/\boropharyn|\btonsil|base of tongue/, "oropharynx"],
  [/\bhypopharyn|\bp[iy]riform/, "hypopharynx"],
  [/\bsinonasal|nasal cavity|paranasal/, "nasal cavity paranasal", "nasal"],
  [/\boral cavity|\btongue\b|\blip\b|floor of mouth|gingiva|\bbuccal/, "oral cavity lip", "oral"],
  [/\bsalivary|\bparotid|submandibular/, "salivary"],
  [/\burothelial\b|\bbladder\b/, "urinary bladder urothelial", "bladder"],
  [/\bureter|renal pelvis/, "ureter renal pelvis", "ureter"],
  [/\burethra/, "urethra"],
  // Visceral pleural invasion is a lung cancer's pT, not a mesothelioma.
  [/\bmesotheli|(?<!visceral )\bpleura/, "pleura pericardium mesothelioma", "pleura"],
  [/\bmelanoma\b/, "melanoma"],
  // Choroidal invasion is also a retinoblastoma's pT.
  [
    /^(?![\s\S]*retinoblastoma)[\s\S]*(?:\buvea|\bchoroid|ciliary body|\biris\b|\bocular\b|intraocular)/,
    "uvea uveal",
    "uvea",
  ],
  [
    /\bsarcomas?\b|leiomyosarcoma|liposarcoma|angiosarcoma|synovial sarcoma|fibrosarcoma|\bmpnst\b|adenosarcoma/,
    "sarcoma",
  ],
  // A sarcoma not named for a site or a protocol of its own (Ewing, uterine, bone) is a soft tissue one.
  [
    /^(?![\s\S]*(?:ewing|rhabdo|uter|endometri|osteosarcoma|chondrosarcoma|kaposi))[\s\S]*(?:\bsarcomas?\b|leiomyosarcoma|liposarcoma|angiosarcoma|synovial sarcoma|fibrosarcoma|\bmpnst\b)/,
    "soft tissue",
    "sarcoma",
  ],
  [/\bsoft tissue/, "soft tissue", "sarcoma"],
  [/\bbone\b|osteosarcoma|chondrosarcoma/, "bone"],
  [/\bwilms|nephroblastoma/, "wilms"],
  [/\bmerkel/, "merkel"],
  [/\blymphomas?\b|lymphoid|\bhodgkin/, "lymphoid lymphoma", "lymphoid"],
  [/\bmyeloma\b|plasma cell|plasmacytoma/, "plasma cell", "plasma"],
  [/\bleuka?emi|myelodysplas|\bmyeloid|\bmyeloprolif|\baml\b|\bmds\b/, "myeloid"],
  [/cholangiocarcinoma|bile duct|\bbiliary|klatskin|perihilar/, "bile duct", "bile"],
  [/\bgallbladder/, "gallbladder"],
  [/\bampull/, "ampulla"],
  [/\bduoden/, "duodenum"],
  [
    /small (bowel|intestine)|\bjejun|\bileum\b|\bileal\b/,
    "small intestine jejunum ileum",
    "intestine",
  ],
  [/\bappendi/, "appendix"],
  [/\bthym/, "thymus thymic", "thymus"],
  [/\badrenal|adrenocortical/, "adrenal"],
  [/pheochromocytoma|paraganglioma/, "pheochromocytoma paraganglioma"],
  [/\bpituitary|\bpitnet\b/, "pituitary"],
  [/neuroblastoma/, "neuroblastoma"],
  [/\bretinoblastoma/, "retinoblastoma"],
  [/\brhabdomyosarcoma/, "rhabdomyosarcoma"],
  [/\bewing/, "ewing"],
  [/\bhepatoblastoma/, "hepatoblastoma"],
  [/\bbreast|\bmammary|ductal carcinoma|lobular carcinoma|\bdcis\b|\blcis\b/, "breast"],
  [/\bdcis\b|ductal carcinoma in situ/, "ductal carcinoma in situ dcis", "breast"],
  [/\bphyllodes/, "phyllodes"],
  [/\bprostat/, "prostate"],
  [/\bthyroid/, "thyroid"],
  [
    /\bglioma|\bglioblastoma|\bastrocytoma|oligodendroglioma|\bependymoma|medulloblastoma|\bmeningioma|\bcns\b|\bbrain\b|spinal cord|intracranial/,
    "central nervous system brain",
    "cns",
  ],
  [/\bgtn\b|gestational trophoblastic|choriocarcinoma|trophoblast|hydatidiform/, "trophoblastic"],
  [/neuroendocrine|\bcarcinoid|\bnets?\b|\bpannet\b/, "neuroendocrine"],
  [/\bcutaneous\b|\bskin\b/, "cutaneous skin", "skin"],
  [/head and neck|\bhnscc\b/, "head neck", "head neck"],
  [/\bmmr\b|mismatch repair|\bmsi\b|microsatellite|\blynch\b/, "mismatch repair", "mmr"],
  // Grading and staging systems name their organ ("Nottingham score" is the breast's).
  [/nottingham|elston|bloom-richardson|miller-payne|residual cancer burden|van nuys/, "breast"],
  [/gleason|grade group/, "prostate"],
  [/fuhrman/, "kidney renal", "kidney"],
  [/breslow|clark level/, "melanoma"],
  [/masaoka/, "thymus thymic", "thymus"],
  [/ann arbor|lugano/, "lymphoid lymphoma", "lymphoid"],
  [/\binrg|\binpc\b|shimada/, "neuroblastoma"],
  [/\bweiss\b/, "adrenal"],
  [/haggitt|kikuchi|\bdukes\b/, "colon rectum", "colon"],
  [/edmondson/, "hepatocellular liver", "liver"],
  [/kadish|hyams/, "nasal cavity paranasal", "nasal"],
  [/fnclcc/, "soft tissue", "sarcoma"],
];

/** Abbreviations and near-synonyms for what CAP reports (words only, no organ group). */
const TERMS: Array<[RegExp, string]> = [
  [/\bmultifocal|\bmulticentric/, "multiple"],
  [/\blvi\b|\blvsi\b/, "lymphovascular"],
  [/\bpni\b/, "perineural"],
  [/\bene\b/, "extranodal extension"],
  [/\bdoi\b/, "depth invasion"],
  [/\bwpoi\b/, "worst pattern invasion"],
  [/\brcb\b/, "residual cancer burden"],
  [/\btrg\b/, "tumor regression"],
  [/\bcrm\b/, "circumferential radial margin"],
];

const BIOMARKER =
  /biomarker|molecular|mutation|\bher2\b|erbb2|\ber\b|\bpr\b|estrogen|progesterone|ki-?67|\bmmr\b|mismatch|\bmsi\b|pd-?l1|\bkras\b|\begfr\b|\balk\b|\bros1\b|\bbraf\b|\bihc\b|immunohisto|\bfish\b|\bish\b|amplif|fusion|sequenc/;
const NEURO =
  /neuroendocrine|\bcarcinoid|\bnets?\b|\bpannet\b|\bpitnet\b|\bislet|insulinoma|gastrinoma|\bendocrine|pituitary/;
/** A procedure the question names: then the biopsy / TURP / lymphadenectomy protocols may answer. */
const PROCEDURE =
  /biops|\bbx\b|needle|\bcore\b|turbt|transurethral|\bturp\b|enucleat|curett|polypectomy|\bcone\b|\bleep\b|local excision|lymphadenectomy|retroperitoneal|rplnd/;
/**
 * Narrow protocols answer only questions that ask for them: [what marks the
 * protocol (title + file name), what the question must say, the penalty].
 */
const NARROW: Array<[RegExp, RegExp, number]> = [
  [/\.bmk|biomarker/, BIOMARKER, 3],
  [/neuroendocrine|\.net|\.endo|endocrine pancreas|pitnet/, NEURO, 2],
  [/in situ|\.dcis/, /in situ|\bdcis\b|intraductal/, 2],
  [/phyllodes/, /phyllodes/, 2],
  [/uterus\.sarc|sarcoma of the uterus/, /sarcoma|leiomyo|stromal|mesenchymal|smooth muscle/, 2],
  [/ewing/, /ewing/, 2],
  [/uterine cervix/, /cervi/, 2],
  [
    /wilms|pediatric renal/,
    /wilms|nephroblastoma|pa?ediatric|child|infant|rhabdoid|mesoblastic|clear cell sarcoma/,
    2,
  ],
  [/rhabdomyosarcoma/, /rhabdo/, 2],
  [/\bmucosal\b/, /mucosa|sinonasal|nasal|oral|head and neck/, 2],
  [/\buveal\b/, /uvea|choroid|ciliary|\biris\b|ocular|\beyes?\b/, 2],
  [/extragonadal/, /extragonadal|mediastin|sacrococcyg|retroperitone|pineal|intracranial/, 2],
  [/hpv-independent/, /hpv-independent|hpv-negative|p16-negative|non-hpv|hypopharyn/, 1.5],
  // The catch-all protocol: only when nothing else fits.
  [/\btumor(\.bx)?_\d|site-specific protocol is not available/, /(?!)/, 2],
];
const STOP = new Set(
  "protocol examination specimens specimen patients with from the of and or for in cap cancer cancers carcinoma carcinomas adenocarcinoma tumor tumors tumour tumours primary resection excision report reporting template results testing".split(
    " "
  )
);
/**
 * Words that say nothing about WHICH protocol (every protocol stages, grades and
 * has margins): TNM categories, FIGO stages, numbers, "grade", "margin".
 */
const NOT_ORGAN =
  /^(?:(?:y?p|c|r)?[tnm](?:is|x|[0-4][a-d]?(?:mi)?\d?)$|[ivx]+[a-d]?\d?$|\d|stag|grad|categor|figo|ajcc|tnm$|margin|report|requir|element|defin|mean|scor|assess|classif|system|lymph$|nodes?$)/;

/**
 * Endings dropped before matching (as a prefix), so "staging" finds "stage",
 * "endometrial" finds "endometrium", "biopsies" finds "biopsy".
 */
const SUFFIXES: Array<[RegExp, string, number]> = [
  [/(ies|y)$/, "", 4],
  [/(ing|ed)$/, "", 4],
  [/(ical|ial|ic|al|ary|ar|ous|ium|um|is|us|es|a)$/, "", 6],
  [/(?<!s)s$/, "", 6],
];

/** A crude stem: the first ending in SUFFIXES whose removal leaves enough of the word. */
export function stem(word: string): string {
  if (word.length < 5 || /\d/.test(word)) return word;
  for (const [re, by, min] of SUFFIXES) {
    if (!re.test(word)) continue;
    const s = word.replace(re, by);
    if (s.length >= min) return s;
  }
  return word;
}

/** The question's words plus the CAP wording its adjectives stand for, stemmed. */
export function capWords(question: string): string[] {
  const q = question.toLowerCase();
  const extra = [...ALIASES, ...TERMS]
    .filter(([re]) => re.test(q))
    .flatMap(([, words]) => words.split(" "));
  return [
    ...new Set(
      [...questionTerms(q), ...extra].filter((w) => w.length > 2 && !STOP.has(w)).map(stem)
    ),
  ];
}

/** The organ groups a (lower-cased) text names. */
function groupsOf(text: string): Set<string> {
  return new Set(
    ALIASES.flatMap(([re, words, key]) => (re.test(text) ? [key ?? words.split(" ")[0]] : []))
  );
}

/**
 * What a protocol covers and what it does not, from its title and its scope /
 * outline passages: the "do not use this protocol for" table names other
 * tumours ("Merkel cell carcinoma (consider the Merkel Cell Carcinoma
 * protocol)"), so it must count against the protocol, never for it; so does any
 * other scope line that sends the reader elsewhere ("Biopsy (consider the
 * Prostate Biopsy protocol)").
 */
export function capProfile(
  title: string,
  rows: Array<{ heading: string; body: string }>
): { profile: string; exclude: string } {
  const covers = [title];
  const not: string[] = [];
  for (const r of rows) {
    if (r.heading === "Scope: do not use this protocol for") not.push(r.body);
    else if (r.heading.startsWith("Scope:"))
      for (const line of r.body.split("\n")) (/\bconsider\b/i.test(line) ? not : covers).push(line);
    else if (r.heading === "Case summary outline") covers.push(r.body.split("\n")[0]);
  }
  // What is excluded, not where it goes: "Mesothelioma (consider the Diffuse Pleural
  // Mesothelioma protocol)" must not count "pleural" against the lung protocol.
  const excluded = not.join(" ").replace(/\(consider[^)]*\)/gi, " ");
  return { profile: covers.join(" ").toLowerCase(), exclude: excluded.toLowerCase() };
}

const fileOf = (url: string) => decodeURIComponent(url.split("/").pop() ?? "").toLowerCase();
const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Every protocol the question could be about, scored, best first. */
export function scoreProtocols(
  question: string,
  protocols: CapProtocol[]
): Array<{ p: CapProtocol; s: number }> {
  const q = question.toLowerCase();
  const words = capWords(question).filter((w) => !NOT_ORGAN.test(w));
  if (!words.length || !protocols.length) return [];
  const has = (text: string, w: string) => new RegExp(`(^|[^a-z0-9])${escape(w)}`).test(text);
  const n = protocols.length;
  // Rarity among profiles and among titles: "biopsy" is in nearly every scope table
  // ("not required for accreditation: Biopsy") but in only a few titles.
  const rarity = (inText: (p: CapProtocol) => string) =>
    new Map(
      words.map((w) => {
        const k = protocols.filter((p) => has(inText(p), w)).length;
        return [w, k && k <= n * 0.6 ? Math.log(n / k) : 0]; // in most protocols: says nothing
      })
    );
  const inProfile = rarity((p) => p.profile);
  const inTitle = rarity((p) => p.title.toLowerCase());

  // A question that names an organ reads that organ's protocols (head and neck: every HN one).
  const asked = groupsOf(q);
  let pool = protocols;
  if (asked.size) {
    const fits = protocols.filter((p) => {
      const hn = fileOf(p.url).startsWith("hn.") ? " head and neck" : "";
      const about = groupsOf(`${p.title.toLowerCase()}${hn}`);
      return !about.size || [...about].some((g) => asked.has(g));
    });
    if (fits.length) pool = fits;
  }

  const scored = pool.map((p) => {
    const title = p.title.toLowerCase();
    const own = groupsOf(title);
    let s = 0;
    for (const w of words) {
      const ip = inProfile.get(w) ?? 0;
      const it = Math.max(ip, inTitle.get(w) ?? 0);
      if (has(title, w)) s += 2 * it;
      else if (has(p.profile, w)) s += ip;
      // Excluded, unless the word is the protocol's own organ ("uterine" in the
      // endometrium protocol's "carcinomas arising in the uterine cervix").
      else if (p.exclude && has(p.exclude, w) && ![...groupsOf(w)].some((g) => own.has(g))) s -= it;
    }
    const file = fileOf(p.url);
    const marks = `${title} ${file}`;
    for (const [is, wants, penalty] of NARROW) if (is.test(marks) && !wants.test(q)) s -= penalty;
    // A biomarker question is best answered by its biomarker template.
    if (/\.bmk|biomarker/.test(marks) && BIOMARKER.test(q)) s += 2;
    const variant =
      !/\.res/.test(file) && (/\.bx|needle|turbt|turp|\.rpl/.test(file) || /\bbiops/.test(title));
    if (variant) s += PROCEDURE.test(q) ? 1 : -1.5;
    return { p, s };
  });
  // Ties (twin protocols such as the case- and specimen-level prostate biopsy ones) break
  // on the title, so the pick never depends on the order the knowledge base returns rows in.
  const byTitle = (a: CapProtocol, b: CapProtocol) =>
    a.title < b.title ? -1 : a.title > b.title ? 1 : a.url < b.url ? -1 : a.url > b.url ? 1 : 0;
  return scored.sort((a, b) => b.s - a.s || byTitle(a.p, b.p));
}

/** Which protocols the question is about, best first (at most `max`; [] when none fits). */
export function pickProtocols(question: string, protocols: CapProtocol[], max = 2): CapProtocol[] {
  const scored = scoreProtocols(question, protocols);
  const best = scored[0];
  if (!best || best.s < 1.5) return [];
  return scored
    .filter((x, i) => i === 0 || x.s >= best.s * 0.75)
    .slice(0, max)
    .map((x) => x.p);
}

/** "pT3a", "ypN1", "cM0", "T2b", "N1mi", "pTis": a category the question asks about. */
const TNM = /\b(?:y?p|c|r)?([tnm])(?:is|x|[0-4](?:[a-d]|mi)?\d?)\b/gi;
/** "the pN category", "pT staging", "N stage": an axis asked about without a category. */
const AXIS = /\by?p([tnm])\b|\b([tnm])[ -](?:category|stage|staging|classification)\b/gi;
const STAGE_WORDS = /\bstag(e|ed|es|ing)\b|\btnm\b|\bfigo\b|\bajcc\b/;
const GRADE_WORDS = /(?<!-)\bgrad(e|ed|es|ing)\b|gleason|nottingham|grade group|\bisup\b|fnclcc/;
/** How a question is put ("how is pT assigned", "what does it mean"): says nothing about which passage. */
const FRAME = /^(?:assign|defin|mean|describ|explain|determin|appli|apply|use|used|consider|need)/;
const ELEMENT_WORDS =
  /\b(required|optional|synoptic|elements?|checklist)\b|report (must |should )?(include|contain)/;

/** "ypT0N0" -> "ypT0 N0", "pT2N1M0" -> "pT2 N1 M0": one category per axis. */
export function splitTnm(question: string): string {
  return question
    .replace(/(\b(?:y?p|c|r)?t(?:is|x|[0-4](?:[a-d]\d?)?))(?=n[0-3x])/gi, "$1 ")
    .replace(/(\bn(?:x|[0-3](?:[a-c]|mi)?))(?=m[01x])/gi, "$1 ");
}

/**
 * The TNM categories a question names, spelt as the protocols print them:
 * "ypT0N0" -> ["pt0", "pn0"], "T3a" -> ["pt3a"]. ask.ts adds them to the words
 * its excerpts are chosen by: a prefix match never finds "pT0" from "ypT0N0",
 * so the excerpt the reranker scored missed the categories (Dec 2026).
 */
export function tnmCategories(question: string): string[] {
  const out = new Set<string>();
  for (const m of splitTnm(question).matchAll(TNM))
    out.add(`p${m[0].toLowerCase().replace(/^(?:y?p|c|r)/, "")}`);
  return [...out];
}

/** "ypT0", "ycN1", "rpT2": a prefix the protocols define ("The “y” prefix indicates…"). */
const PREFIXED = /\b([yr])[pc]?[tnm](?:is|[0-4])/gi;

/** The passages of one protocol that answer the question, best first. */
export function rankPassages(asked: string, passages: CapPassage[]): CapPassage[] {
  const question = splitTnm(asked);
  const q = question.toLowerCase();
  const words = capWords(question).filter((w) => !FRAME.test(w));
  const categories = tnmCategories(question); // "pt3a" for "pT3a", "ypT3a" or "T3a"
  const axes = new Set<string>(categories.map((c) => c[1]));
  for (const m of question.matchAll(AXIS)) axes.add((m[1] ?? m[2]).toLowerCase());
  // "What does ypT0N0 mean?" asks what the "y" means too.
  const prefixes = new Set([...question.matchAll(PREFIXED)].map((m) => m[1].toLowerCase()));
  const staging = axes.size > 0 || STAGE_WORDS.test(q);
  const figo = /\bfigo\b/.test(q);
  // "How is thymoma staged?": every category element, a little less than one asked for by name.
  const anyAxis = staging && !axes.size && !figo;
  const lower = passages.map((p) => ({
    head: p.heading.toLowerCase(),
    body: p.body.toLowerCase(),
  }));
  const count = (text: string, w: string) =>
    text.match(new RegExp(`(^|[^a-z0-9])${escape(w)}`, "g"))?.length ?? 0;
  const df = new Map(
    words.map((w) => [w, lower.filter((l) => count(l.head, w) || count(l.body, w)).length])
  );
  const n = Math.max(1, passages.length);
  const avg = lower.reduce((t, l) => t + l.body.length, 0) / n || 1;
  // BM25 (k1 1.2, b 0.75), the heading counting twice: a short passage with the
  // question's rare word ("multifocal") beats a long one that says "papillary" often.
  const tf = (k: number, norm: number) => (k * 2.2) / (k + 1.2 * norm);
  const score = (p: CapPassage, i: number) => {
    const { head, body } = lower[i];
    const norm = 0.25 + (0.75 * body.length) / avg;
    let s = 0;
    for (const w of words) {
      // A word in half the protocol's passages ("renal" in the kidney one) counts nothing.
      const idf = Math.max(0, Math.log((n - (df.get(w) ?? 0) + 0.5) / ((df.get(w) ?? 0) + 0.5)));
      if (!idf) continue;
      s += idf * (2 * tf(count(head, w), 1) + tf(count(body, w), norm));
    }
    // A category asked about lives in its element: the pT element for "pT3a" or "the pT".
    for (const axis of axes) if (new RegExp(`\\bp${axis} category`).test(head)) s += 10;
    if (anyAxis && /\bp[tnm] category/.test(head)) s += 5;
    if (figo && /\bfigo\b/.test(head)) s += 10;
    for (const c of categories)
      if (new RegExp(`(^|[^a-z0-9])${escape(c)}($|[^a-z0-9])`).test(body)) s += 3;
    for (const x of prefixes) if (new RegExp(`["“‘']${x}["”’'] prefix`).test(body)) s += 6;
    if (staging && p.topic === "staging") s += 1.5;
    if (GRADE_WORDS.test(q) && /grade|grading|gleason|nottingham|fnclcc/.test(head)) s += 3;
    if (head === "case summary outline") s += ELEMENT_WORDS.test(q) ? 4 : -3;
    if (head.startsWith("scope:")) s -= 1;
    return s;
  };
  return passages
    .map((p, i) => ({ p, s: score(p, i) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.p.position - b.p.position)
    .map((x) => x.p);
}

/**
 * The passages one protocol contributes, as one source text: the best ones that
 * fit `max` characters, in the protocol's own order, each led by where CAP prints
 * it ("pTNM CLASSIFICATION (AJCC 8th Edition) > pT Category"). When they leave
 * half the room empty (a short biomarker template whose every element says
 * "MLH1" and nothing the question says), the rest is filled with the
 * protocol's own elements in order, since a picked protocol is about the question.
 */
export function capHitBody(ranked: CapPassage[], all: CapPassage[] = [], max = 4000): string {
  const kept = new Map<number, CapPassage>();
  let size = 0;
  const take = (p: CapPassage) => {
    const len = p.heading.length + p.body.length + 4;
    if (kept.has(p.position) || (kept.size && size + len > max)) return;
    kept.set(p.position, p);
    size += len;
  };
  for (const p of ranked) {
    take(p);
    if (size >= max * 0.9) break;
  }
  if (size < max / 2)
    for (const p of all) {
      if (/^(scope:|case summary outline|explanatory notes > references)/i.test(p.heading))
        continue;
      take(p);
      if (size >= max * 0.9) break;
    }
  return [...kept.values()]
    .sort((a, b) => a.position - b.position)
    .map((p) => `${p.heading}:\n${p.body}`)
    .join("\n\n");
}

/** "Protocol for the Examination of Specimens From Patients With Carcinomas of the Thyroid Gland (v4.4.0.0, March 2023)" -> "Carcinomas of the Thyroid Gland (v4.4.0.0, March 2023)". */
export function shortCapTitle(title: string): string {
  return title
    .replace(
      /^(?:Protocol for the Examination of|Template for Reporting Results of)\s+(?:(?:Resection|Biopsy|Excisional Biopsy)\s+(?:and\s+\w+\s+)?)?(?:Specimens?\s+)?(?:(?:From|from)\s+Patients?\s+(?:With|with)\s+)?/,
      ""
    )
    .replace(/^\w/, (c) => c.toUpperCase());
}
