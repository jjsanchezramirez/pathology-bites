/**
 * Knowledge page search for the header search bar. Pure and client-safe: the index is built on the
 * server once a day (./search-index.ts, served by /api/public/knowledge-index from the CDN) and
 * every keystroke is matched here, in the browser, so a search costs no server work.
 *
 * The index holds exactly the pages the sitemap lists (/m and /g with a shown fact, /e once it has
 * a hand-written review; lib/indexing.ts), so a result never lands on an empty shell.
 */

/** [slug, preferred name, other names (abbreviations, acceptable and common names)] */
export type KnowledgeIndexRow = [slug: string, name: string, aliases?: string[]];

/** What /api/public/knowledge-index returns. Genes are their symbols (the /g slug). */
export interface KnowledgeIndex {
  entities: KnowledgeIndexRow[];
  markers: KnowledgeIndexRow[];
  genes: string[];
}

export type KnowledgeKind = "entity" | "marker" | "gene";

export interface KnowledgeHit {
  kind: KnowledgeKind;
  name: string;
  href: string;
  /** The other name that matched, when the query matched an alias rather than the name. */
  matchedAlias?: string;
}

interface Prepared {
  kind: KnowledgeKind;
  name: string;
  href: string;
  normName: string;
  aliases: { raw: string; norm: string }[];
}

const KIND_ORDER: Record<KnowledgeKind, number> = { entity: 0, marker: 1, gene: 2 };

/**
 * Lower case, accents off, punctuation to spaces, and British WHO spellings folded to American
 * ones (the WHO books say "tumour", "haematolymphoid", "oesophageal"; people type the other).
 */
export function normalizeForSearch(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/tumour/g, "tumor")
    .replace(/haem/g, "hem")
    .replace(/aemia/g, "emia")
    .replace(/oesophag/g, "esophag")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const prepCache = new WeakMap<KnowledgeIndex, Prepared[]>();

function prepare(index: KnowledgeIndex): Prepared[] {
  const hit = prepCache.get(index);
  if (hit) return hit;
  const rows = (kind: "entity" | "marker", path: string, list: KnowledgeIndexRow[]) =>
    list.map(([slug, name, aliases]) => ({
      kind,
      name,
      href: `/${path}/${encodeURIComponent(slug)}`,
      normName: normalizeForSearch(name),
      aliases: (aliases ?? []).map((raw) => ({ raw, norm: normalizeForSearch(raw) })),
    }));
  const out: Prepared[] = [
    ...rows("entity", "e", index.entities ?? []),
    ...rows("marker", "m", index.markers ?? []),
    ...(index.genes ?? []).map((symbol) => ({
      kind: "gene" as const,
      name: symbol,
      href: `/g/${encodeURIComponent(symbol)}`,
      normName: normalizeForSearch(symbol),
      aliases: [],
    })),
  ];
  prepCache.set(index, out);
  return out;
}

/** 100 exact, 80 starts with the query, 60 every word of the query starts a word; 0 no match. */
function scoreText(text: string, q: string, tokens: string[]): number {
  if (!text) return 0;
  if (text === q) return 100;
  if (text.startsWith(q)) return 80;
  const words = text.split(" ");
  return tokens.every((t) => words.some((w) => w.startsWith(t))) ? 60 : 0;
}

/**
 * The best `limit` knowledge pages for a query. A name match outranks an alias match of the same
 * strength; ties go to diagnoses, then markers, then genes, then the shorter name.
 */
export function searchKnowledge(index: KnowledgeIndex, query: string, limit = 5): KnowledgeHit[] {
  const q = normalizeForSearch(query);
  if (q.length < 2) return [];
  const tokens = q.split(" ");
  const scored: { p: Prepared; score: number; alias?: string }[] = [];
  for (const p of prepare(index)) {
    let score = scoreText(p.normName, q, tokens);
    let alias: string | undefined;
    if (score < 100) {
      for (const a of p.aliases) {
        const s = scoreText(a.norm, q, tokens) - 5;
        if (s > score) {
          score = s;
          alias = a.raw;
        }
      }
    }
    if (score > 0) scored.push({ p, score, alias });
  }
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      KIND_ORDER[a.p.kind] - KIND_ORDER[b.p.kind] ||
      a.p.name.length - b.p.name.length ||
      a.p.name.localeCompare(b.p.name)
  );
  return scored.slice(0, limit).map(({ p, alias }) => ({
    kind: p.kind,
    name: p.name,
    href: p.href,
    ...(alias ? { matchedAlias: alias } : {}),
  }));
}
