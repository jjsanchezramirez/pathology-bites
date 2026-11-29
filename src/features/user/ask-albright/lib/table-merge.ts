/**
 * Ask Dr. Albright — one marker, one row. Asked "chromophobe RCC vs
 * oncocytoma", the table carried "KIT: not stated" two rows from "CD117: +",
 * and on another run separate EMA and MUC1 rows (Nov 2026). The model names a
 * marker however each source does; the knowledge base knows they are one
 * (marker_synonyms, read by marker-aliases.ts). This merges table rows — and
 * columns — whose labels are the same marker, or the same label twice.
 *
 * A merged cell keeps every distinct cited call, so a real disagreement
 * between sources stays visible ("+ [1] / − [2]"); "not stated" only survives
 * when nothing else is said. Pure.
 */

import { type AliasGroup, compactTerm } from "./synonyms";
import { isSeparator, splitRow } from "./table-check";

// A bare "-" is a call (negative), not a gap, so it is not in here.
const NOT_STATED = /^\s*(not stated|not reported|n\/?a|\?)?\s*$/i;

/** First column and header cells of every table: the labels worth a synonym lookup. */
export function tableLabels(answer: string): string[] {
  const lines = answer.split("\n");
  const out: string[] = [];
  for (let i = 0; i + 1 < lines.length; i++) {
    if (!lines[i].trim().startsWith("|") || !isSeparator(lines[i + 1])) continue;
    out.push(...splitRow(lines[i]).slice(1));
    for (let r = i + 2; r < lines.length && lines[r].trim().startsWith("|"); r++)
      out.push(splitRow(lines[r])[0] ?? "");
  }
  return [...new Set(out.map((l) => l.trim()).filter(Boolean))];
}

/**
 * Label → same-marker key. Groups that share any name are one marker: the
 * knowledge base holds EMA (synonyms "EMA (MUC1)") and MUC1 as two protein
 * markers, so keying on the first group that matched kept EMA and MUC1 apart.
 */
function keyMap(groups: AliasGroup[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const g of groups) {
    const keys = g.aliases.map(compactTerm).filter(Boolean);
    const found = keys.map((k) => map.get(k)).filter((r): r is string => !!r);
    const root = found[0] ?? `#${g.name}`;
    const merged = new Set(found.filter((r) => r !== root));
    for (const [k, r] of map) if (merged.has(r)) map.set(k, root);
    for (const k of keys) map.set(k, root);
  }
  return map;
}

/** "+ [1], [3]" → call "+" and citations 1, 3. */
function parseCell(cell: string): { call: string; cites: number[]; tight: boolean } {
  return {
    call: cell
      .replace(/\[\d+\](\s*,?\s*(?=\[))?/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
    cites: [...cell.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])),
    tight: /\]\[/.test(cell),
  };
}

function mergeCells(cells: string[]): string {
  const said = [...new Set(cells.map((c) => c.trim()).filter((c) => !NOT_STATED.test(c)))];
  if (!said.length) return cells.find((c) => c.trim()) ?? "";
  // The same call from different rows is one call with all its citations:
  // "+ [1][3]" and "+ [3][4]" → "+ [1][3][4]", not "+ [1][3] / + [3][4]".
  const parsed = said.map(parseCell);
  if (parsed.every((p) => p.call.toLowerCase() === parsed[0].call.toLowerCase())) {
    const cites = [...new Set(parsed.flatMap((p) => p.cites))].sort((x, y) => x - y);
    const tags = cites.map((n) => `[${n}]`).join(parsed.some((p) => p.tight) ? "" : ", ");
    return cites.length ? `${parsed[0].call} ${tags}` : parsed[0].call;
  }
  return said.join(" / ");
}

/** Merge rows whose first cell is the same marker. Returns null when nothing merged. */
function mergeRows(rows: string[][], keys: Map<string, string>): string[][] | null {
  const order: string[] = [];
  const byKey = new Map<string, string[][]>();
  for (const row of rows) {
    const label = compactTerm(row[0] ?? "");
    const k = keys.get(label) ?? (label || `#row${order.length}`);
    if (!byKey.has(k)) order.push(k);
    byKey.set(k, [...(byKey.get(k) ?? []), row]);
  }
  if (order.length === rows.length) return null;
  return order.map((k) => {
    const same = byKey.get(k)!;
    if (same.length === 1) return same[0];
    const labels = [...new Set(same.map((r) => r[0].trim()))];
    const width = Math.max(...same.map((r) => r.length));
    return [
      labels.join(" / "),
      ...Array.from({ length: width - 1 }, (_, c) => mergeCells(same.map((r) => r[c + 1] ?? ""))),
    ];
  });
}

const transpose = (m: string[][]) =>
  Array.from({ length: Math.max(...m.map((r) => r.length)) }, (_, c) => m.map((r) => r[c] ?? ""));

/** The answer with same-marker table rows and columns merged. */
export function mergeAliasRows(answer: string, groups: AliasGroup[]): string {
  if (!answer.includes("|")) return answer;
  const keys = keyMap(groups);
  const lines = answer.split("\n");
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (!(lines[i].trim().startsWith("|") && i + 1 < lines.length && isSeparator(lines[i + 1]))) {
      out.push(lines[i]);
      continue;
    }
    const header = splitRow(lines[i]);
    const sep = lines[i + 1];
    let end = i + 2;
    while (end < lines.length && lines[end].trim().startsWith("|")) end++;
    const body = lines.slice(i + 2, end).map(splitRow);

    let rows = mergeRows(body, keys) ?? body;
    // Columns: merge on the header row (its first cell, the corner, never merges).
    const cols = mergeRows(transpose([header, ...rows]).slice(1), keys);
    let head = header;
    if (cols) {
      const back = transpose(cols);
      head = [header[0], ...back[0]];
      rows = rows.map((r, n) => [r[0], ...back[n + 1]]);
    }
    const sepCells =
      splitRow(sep).length === head.length ? sep : `|${" --- |".repeat(head.length)}`;
    out.push(`| ${head.join(" | ")} |`, sepCells, ...rows.map((r) => `| ${r.join(" | ")} |`));
    i = end - 1;
  }
  return out.join("\n");
}
