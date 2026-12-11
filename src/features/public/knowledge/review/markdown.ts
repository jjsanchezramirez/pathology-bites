/**
 * The small markdown a review page is written in (dev/resources/kb2/reviews/*.md), parsed to plain
 * data so it can be rendered and tested without React. Inline: **bold**, *italic*, [text](href) and
 * citation markers; blocks: pipe tables, ```mermaid diagrams and computed blocks ([[slides]]).
 */
import type { ReviewBlock, ReviewData } from "../lib/types";
import { displayName } from "./citation";

export type Inline =
  | { t: "text"; v: string }
  | { t: "b" | "i"; c: Inline[] }
  | { t: "a"; href: string; c: Inline[] }
  | { t: "cite"; n: number[] };

const TOKEN = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/;

/** Inline markup without citations. */
export function parseInline(s: string): Inline[] {
  const out: Inline[] = [];
  let rest = s;
  while (rest) {
    const m = TOKEN.exec(rest);
    if (!m) {
      out.push({ t: "text", v: rest });
      break;
    }
    if (m.index > 0) out.push({ t: "text", v: rest.slice(0, m.index) });
    if (m[1] !== undefined) out.push({ t: "b", c: parseInline(m[1]) });
    else if (m[2] !== undefined) out.push({ t: "i", c: parseInline(m[2]) });
    else out.push({ t: "a", href: m[4], c: parseInline(m[3]) });
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}

/**
 * Reference numbers in order of first citation across the whole page, as printed articles number
 * them. Returns source id -> number and the ordered list of source ids.
 */
export function numberRefs(blocks: ReviewBlock[]): { num: Map<string, number>; order: string[] } {
  const num = new Map<string, number>();
  const order: string[] = [];
  for (const b of blocks)
    for (const r of b.refs)
      if (!num.has(r.source_id)) {
        num.set(r.source_id, order.length + 1);
        order.push(r.source_id);
      }
  return { num, order };
}

/**
 * A block's text with its citation markers replaced by numbered citations. Adjacent markers
 * ("{WHO}{33657296}") become one citation "1,2". Positions come from the database, so a marker
 * is only ever replaced where the loader found it.
 */
export function parseBody(block: Pick<ReviewBlock, "body" | "refs">, num: Map<string, number>): Inline[] {
  const refs = [...block.refs].sort((a, b) => a.at - b.at);
  const out: Inline[] = [];
  let pos = 0;
  let pending: number[] = [];
  const flush = () => {
    if (pending.length) out.push({ t: "cite", n: [...new Set(pending)].sort((a, b) => a - b) });
    pending = [];
  };
  for (const r of refs) {
    if (block.body.slice(r.at, r.at + r.text.length) !== r.text) continue;
    const between = block.body.slice(pos, r.at);
    if (between) {
      flush();
      out.push(...parseInline(between));
    }
    const n = num.get(r.source_id);
    if (n) pending.push(n);
    pos = r.at + r.text.length;
  }
  flush();
  if (pos < block.body.length) out.push(...parseInline(block.body.slice(pos)));
  return out;
}

export interface Table {
  head: string[];
  /** `at`: where each cell's text starts in the block body, so its citations can be placed. */
  rows: { group: string | null; cells: string[]; at: number[] }[];
}

/** A pipe table. A row whose only non-empty cell is the first, all in **bold**, is a group row. */
export function parseTable(body: string): Table {
  const split = (line: string, start: number) => {
    const cells: string[] = [];
    const at: number[] = [];
    let i = line.indexOf("|") + 1;
    while (i > 0 && i < line.length) {
      const j = line.indexOf("|", i);
      const raw = line.slice(i, j < 0 ? line.length : j);
      const lead = raw.length - raw.trimStart().length;
      if (j < 0 && !raw.trim()) break;
      cells.push(raw.trim());
      at.push(start + i + lead);
      if (j < 0) break;
      i = j + 1;
    }
    return { cells, at };
  };
  const lines: { text: string; start: number }[] = [];
  let pos = 0;
  for (const text of body.split("\n")) {
    if (text.trim().startsWith("|")) lines.push({ text, start: pos });
    pos += text.length + 1;
  }
  const head = lines[0] ? split(lines[0].text, lines[0].start).cells : [];
  const rows = lines.slice(2).map(({ text, start }) => {
    const { cells, at } = split(text, start);
    const g = /^\*\*(.+)\*\*$/.exec(cells[0] ?? "");
    return g && cells.slice(1).every((c) => !c)
      ? { group: g[1], cells: [], at: [] }
      : { group: null, cells, at };
  });
  return { head, rows };
}

/** One table cell's inline content, its citation markers numbered like the paragraphs'. */
export function parseCell(
  block: Pick<ReviewBlock, "refs">,
  text: string,
  at: number,
  num: Map<string, number>
): Inline[] {
  const refs = block.refs.filter((r) => r.at >= at && r.at < at + text.length).map((r) => ({ ...r, at: r.at - at }));
  return parseBody({ body: text, refs }, num);
}

/** A [[facts <kind>]] block: one "Group: Item, Name=Label @Col" line per group; "*" = every other row. */
export interface FactsSpec {
  kind: "test_result" | "carries";
  groups: { label: string; items: { name: string; label: string; col: string | null }[]; rest: boolean }[];
}

export function parseFactsSpec(body: string): FactsSpec | null {
  const [first, ...lines] = body.split("\n");
  const m = /^\[\[facts (test_result|carries)\]\]$/.exec(first.trim());
  if (!m) return null;
  const groups = lines
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      // the label may itself hold a link with a colon in it: split on the last ": "
      const at = l.lastIndexOf(": ");
      const label = l.slice(0, at);
      const list = l.slice(at + 2);
      const parts = list.split(",").map((x) => x.trim()).filter(Boolean);
      return {
        label,
        rest: parts.includes("*"),
        items: parts
          .filter((x) => x !== "*")
          .map((x) => {
            const col = /\s@(\S+)$/.exec(x);
            const bare = col ? x.slice(0, col.index).trim() : x;
            const [name, shown] = bare.split("=").map((y) => y.trim());
            return { name, label: shown || name, col: col ? col[1] : null };
          }),
      };
    });
  return { kind: m[1] as FactsSpec["kind"], groups };
}

/** "Section › Subsection" -> its parts; ids are the slug of the visible heading. */
export function headingParts(heading: string): { h2: string; h3: string | null } {
  const [h2, h3] = heading.split(" › ");
  return { h2, h3: h3 ?? null };
}

export const anchor = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** "Juan Jose Sanchez Ramirez, Dec 2026". */
export function reviewedLine(r: Pick<ReviewData, "source" | "reviewed" | "reviewed_by" | "versions">): string {
  const d = new Date(`${r.reviewed}T00:00:00Z`);
  const when = isNaN(d.getTime())
    ? String(r.source.year ?? "")
    : d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
  const who = r.reviewed_by?.length ? r.reviewed_by : (r.source.authors ?? []);
  const version = (r.versions?.length ?? 0) > 1 ? `version ${r.versions!.length}` : "";
  return [who.map(displayName).join(", "), when, version].filter(Boolean).join(", ");
}

/**
 * The text of the boxed note on a reviewed page whose knowledge-base rows changed after approval
 * (after its bold lead, "Data updated since review."), or null when nothing changed.
 */
export function dataChangedNote(r: Pick<ReviewData, "reviewed" | "data_changed" | "changes">): string | null {
  if (!r.data_changed) return null;
  const n = r.changes?.length ?? 0;
  const d = new Date(`${r.reviewed}T00:00:00Z`);
  const when = isNaN(d.getTime())
    ? ""
    : ` on ${d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}`;
  const rows = n === 1 ? "One row" : n > 1 ? `${n} rows` : "Some rows";
  return `${rows} in the tables below changed in the knowledge base after this review was approved${when}. The written text has not been rechecked against them yet.`;
}
