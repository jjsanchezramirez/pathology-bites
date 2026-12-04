/**
 * Marker synonyms for Ask Dr. Albright, from the knowledge base.
 *
 * Asked about "CD117", the answer left oncocytoma blank: the PathologyOutlines
 * panel calls that column "KIT", and nothing said they are one marker. The
 * knowledge base already knows (its names: CD117 ↔ KIT ↔ c-KIT, TTF-1 ↔
 * NKX2-1, D2-40 ↔ podoplanin, AMACR ↔ P504S, melan-A ↔ MART1, EMA ↔ MUC1…), so
 * this reads it rather than keeping a second list. Stain markers only
 * (antibodies, proteins, stains, probes): the same names also label
 * alterations ("KIT mutations"), which would only add noise here.
 *
 * Pure helpers are exported for tests; `lookupMarkerAliases` is the DB read.
 */

/** Same normalisation the old marker_synonyms.term_normalized used: lowercase, punctuation → space. */
export function normalizeTerm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Separator-free key, so "TTF-1", "TTF1" and "ttf 1" are one name. */
export function compactTerm(s: string): string {
  return normalizeTerm(s).replace(/ /g, "");
}

export interface AliasGroup {
  /** The knowledge base's name for the marker. */
  name: string;
  /** Every short name it goes by, including `name`, de-duplicated. */
  aliases: string[];
  /** Knowledge-base concept id and slug (for its IHC profile and /m page). */
  id?: string;
  slug?: string;
  /**
   * Every concept that is this marker (the TTF-1 antibody and the NKX2-1
   * protein): stain facts sit on either, so the profile pools them.
   */
  ids?: string[];
}

const NOT_A_NAME =
  /mutation|amplification|fusion|rearrangement|translocation|deletion|loss|expression/i;

/**
 * Split stored terms like "KIT (CD117, c-KIT)" into usable names and keep the
 * short ones (≤2 words, ≤20 chars) that name the protein, not an event.
 */
export function namesFromTerm(term: string): string[] {
  return term
    .split(/[(),;/]/)
    .map((t) => t.replace(/‑/g, "-").trim())
    .filter((t) => t && t.length <= 20 && t.split(/\s+/).length <= 2 && !NOT_A_NAME.test(t));
}

export function aliasGroup(row: {
  id?: string;
  slug?: string;
  ids?: string[];
  name: string;
  gene_symbols?: string[] | null;
  marker_synonyms?: Array<{ term: string }> | null;
}): AliasGroup {
  const seen = new Map<string, string>();
  for (const n of [
    row.name,
    ...(row.gene_symbols ?? []),
    ...(row.marker_synonyms ?? []).flatMap((s) => namesFromTerm(s.term)),
  ]) {
    const key = compactTerm(n);
    if (key && !seen.has(key)) seen.set(key, n);
  }
  return {
    name: row.name,
    aliases: [...seen.values()],
    id: row.id,
    slug: row.slug,
    ...(row.ids && { ids: row.ids }),
  };
}

/** Candidate marker words in a question: "CD117", "TTF-1", "D2-40", "podoplanin"… */
export function markerCandidates(question: string, limit = 24): string[] {
  const words = question.match(/[A-Za-z0-9][A-Za-z0-9-]*/g) ?? [];
  const out = new Set<string>();
  for (const w of words) {
    const n = normalizeTerm(w);
    if (n.length >= 2 && !/^\d+$/.test(n)) out.add(n);
  }
  return [...out].slice(0, limit);
}

/** A regex fragment matching an alias however it is punctuated: "ttf 1" → ttf-1 / ttf1 / ttf 1. */
export function aliasPattern(alias: string): string {
  return normalizeTerm(alias)
    .split(" ")
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("[\\s-]?");
}

/**
 * Map each question key term to the alternatives it should also match. A term
 * maps when it is (the normalised form of) one of a group's aliases.
 */
export function termAlternatives(terms: string[], groups: AliasGroup[]): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const g of groups) {
    const norms = g.aliases.map(normalizeTerm);
    const keys = g.aliases.map(compactTerm);
    for (const t of terms) {
      if (keys.includes(compactTerm(t))) {
        out.set(t, [...new Set([...(out.get(t) ?? []), ...norms])]);
      }
    }
  }
  return out;
}

/** One prompt line, e.g. "Same marker: CD117 = KIT = c-KIT." (empty when nothing to say). */
export function sameMarkerNote(groups: AliasGroup[]): string {
  const lines = groups.filter((g) => g.aliases.length > 1).map((g) => g.aliases.join(" = "));
  return lines.length ? `Same marker: ${lines.join("; ")}.` : "";
}

/** A knowledge-base concept that can be a stain marker (antibody, protein, stain, probe). */
export interface MarkerConcept {
  id: string;
  slug: string;
  name: string;
  kind: string;
}

/** One `names` row of a marker concept. */
export interface MarkerName {
  concept_id: string;
  name: string;
  name_type: string;
}

/**
 * Spellings worth a name lookup for a question word: as written, without
 * hyphens, and hyphenated between letters and digits ("TTF1" → "TTF-1"), since
 * the knowledge base stores whichever spelling its source used.
 */
export function nameVariants(word: string): string[] {
  const out = new Set([word, word.replace(/-/g, "")]);
  if (!word.includes("-")) out.add(word.replace(/([A-Za-z])(\d)/, "$1-$2"));
  return [...out].filter((w) => w.length >= 2);
}

/**
 * Whether a stored name counts as named by these question words. Short names
 * and abbreviations ("IN" is an HGNC alias of CD44, "MET" a protein) must be
 * written like a marker — with a capital or a digit — so plain English words
 * never become markers.
 */
export function namedBy(name: string, nameType: string, words: string[]): boolean {
  const key = compactTerm(name);
  if (key.length < 2) return false;
  const hits = words.filter((w) => compactTerm(w) === key);
  if (!hits.length) return false;
  const strict = nameType === "abbreviation" || key.length <= 4;
  return !strict || hits.some((w) => /[A-Z0-9]/.test(w));
}

const IHC_KINDS = new Set(["antibody", "stain", "probe"]);

/**
 * Marker alias groups from knowledge-base names (pure). One group is one
 * marker: concepts that share a name are joined (the TTF-1 antibody and the
 * NKX2-1 protein, whose HGNC aliases include TTF-1).
 *
 * Proteins are every HGNC gene product, so one only counts when stains are
 * reported on it (`factObjects`) or when it carries an antibody's name as an
 * alias (MUC1 for EMA, PDPN for D2-40) — never by its own symbol alone, which
 * keeps the termination factor TTF1 out of TTF-1's group. The aliases offered
 * are the antibody's names, a protein's symbol and common name, and the
 * protein names the question itself used: HGNC's other aliases (MUC1's
 * "ADMCKD", "PEM") would only send the search astray.
 */
export function buildMarkerGroups(
  words: string[],
  concepts: MarkerConcept[],
  names: MarkerName[],
  factObjects: Set<string>
): AliasGroup[] {
  const namesOf = new Map<string, MarkerName[]>();
  for (const n of names) namesOf.set(n.concept_id, [...(namesOf.get(n.concept_id) ?? []), n]);
  const ihcKeys = new Set(
    concepts
      .filter((c) => IHC_KINDS.has(c.kind))
      .flatMap((c) => [c.name, ...(namesOf.get(c.id) ?? []).map((n) => n.name)])
      .map(compactTerm)
  );
  // What a concept is called, for joining and for the aliases offered.
  const offered = (c: MarkerConcept): string[] => {
    const own = namesOf.get(c.id) ?? [];
    if (IHC_KINDS.has(c.kind)) return [c.name, ...own.map((n) => n.name)];
    return [
      c.name,
      ...own
        .filter(
          (n) =>
            n.name_type === "preferred" ||
            n.name_type === "common" ||
            namedBy(n.name, n.name_type, words) ||
            ihcKeys.has(compactTerm(n.name))
        )
        .map((n) => n.name),
    ];
  };
  // How many proteins carry each alias: "EMA" is MUC1's alias and ETFA's too,
  // so a protein without stain facts joins only through an alias it alone has.
  const aliasCarriers = new Map<string, number>();
  for (const c of concepts.filter((x) => !IHC_KINDS.has(x.kind)))
    for (const key of new Set((namesOf.get(c.id) ?? []).map((n) => compactTerm(n.name))))
      aliasCarriers.set(key, (aliasCarriers.get(key) ?? 0) + 1);
  const kept = concepts.filter(
    (c) =>
      IHC_KINDS.has(c.kind) ||
      factObjects.has(c.id) ||
      (namesOf.get(c.id) ?? []).some(
        (n) =>
          n.name_type !== "preferred" &&
          ihcKeys.has(compactTerm(n.name)) &&
          aliasCarriers.get(compactTerm(n.name)) === 1
      )
  );

  // Union concepts that share a name.
  const parent = new Map(kept.map((c) => [c.id, c.id]));
  const find = (id: string): string => {
    while (parent.get(id) !== id) id = parent.get(id)!;
    return id;
  };
  const owner = new Map<string, string>();
  for (const c of kept) {
    for (const key of offered(c).map(compactTerm).filter(Boolean)) {
      const other = owner.get(key);
      if (other && find(other) !== find(c.id)) parent.set(find(c.id), find(other));
      else if (!other) owner.set(key, c.id);
    }
  }
  const members = new Map<string, MarkerConcept[]>();
  for (const c of kept) members.set(find(c.id), [...(members.get(find(c.id)) ?? []), c]);

  // Earliest question word first; within a group an antibody names it.
  const position = (g: MarkerConcept[]) => {
    const keys = new Set(g.flatMap(offered).map(compactTerm));
    const i = words.findIndex((w) => keys.has(compactTerm(w)));
    return i < 0 ? words.length : i;
  };
  const rank = (c: MarkerConcept) => (IHC_KINDS.has(c.kind) ? 0 : factObjects.has(c.id) ? 1 : 2);
  return [...members.values()]
    .sort((a, b) => position(a) - position(b))
    .map((g) => {
      const head = [...g].sort((a, b) => rank(a) - rank(b))[0];
      return aliasGroup({
        id: head.id,
        slug: head.slug,
        ids: g.map((c) => c.id),
        name: head.name,
        marker_synonyms: g.flatMap(offered).map((term) => ({ term })),
      });
    });
}
