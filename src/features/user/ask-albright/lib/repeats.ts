/**
 * Ask Dr. Albright — one sentence, not one per site. Asked "Is CD117 positive
 * in GIST?", the model looped "CD117 is positive in GISTs of the appendix [2].
 * CD117 is positive in GISTs of the stomach [2]. …" through twenty sites until
 * the length cap cut it mid-word (Nov 2026). This folds a run of sentences
 * that differ only in their last few words into one sentence that lists them,
 * each keeping its citations, and drops repeats. Pure; used on the final
 * answer and on the text while it streams.
 */

/**
 * Words two sentences must share from the start to count as one template.
 * Not 4: "The sources do not answer the question. The sources do not cover
 * sarcomatoid mesothelioma." folded into "…do not answer the question, cover
 * sarcomatoid mesothelioma and …" — the run differed at the verb.
 */
const MIN_PREFIX = 5;
/** The differing tail may be at most this many words (a site, a tumour, a percentage). */
const MAX_TAIL = 6;

const SENTENCE = /[^.!?]+[.!?]+(?:\s*\[\d+\](?:\s*,?\s*\[\d+\])*)?/g;

interface Parsed {
  words: string[];
  cites: string;
  end: string;
}

/** A complete sentence split into its words, its trailing citations and its full stop. */
function parse(sentence: string): Parsed | null {
  const m = sentence
    .trim()
    .match(/^([\s\S]*?)(\s*(?:\[\d+\](?:\s*,?\s*)?)*)\s*([.!?])\s*((?:\[\d+\](?:\s*,?\s*)?)*)$/);
  if (!m) return null;
  const words = m[1].trim().split(/\s+/);
  const cites = `${m[2] ?? ""} ${m[4] ?? ""}`.trim().replace(/\s+/g, " ");
  return words.length > MIN_PREFIX ? { words, cites, end: m[3] } : null;
}

function sharedPrefix(a: string[], b: string[]): number {
  let n = 0;
  while (n < a.length && n < b.length && a[n].toLowerCase() === b[n].toLowerCase()) n++;
  return n;
}

function list(items: string[]): string {
  return items.length <= 2
    ? items.join(" and ")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Fold one run of same-template sentences; null when the run doesn't qualify. */
function fold(run: Parsed[], prefix: number): string | null {
  // tail (lowercased) → its spelling and every citation it carried, in order.
  const tails = new Map<string, { text: string; cites: string[] }>();
  for (const p of run) {
    const text = p.words.slice(prefix).join(" ");
    if (!text || p.words.length - prefix > MAX_TAIL) return null;
    const entry = tails.get(text.toLowerCase()) ?? { text, cites: [] };
    for (const c of p.cites.match(/\[\d+\]/g) ?? [])
      if (!entry.cites.includes(c)) entry.cites.push(c);
    tails.set(text.toLowerCase(), entry);
  }
  const items = [...tails.values()].map((t) =>
    t.cites.length ? `${t.text} ${t.cites.join("")}` : t.text
  );
  return `${run[0].words.slice(0, prefix).join(" ")} ${list(items)}${run[0].end}`;
}

/** Collapse runs of near-identical sentences in one line of prose; text outside a run is kept byte for byte. */
function collapseLine(line: string): string {
  const parts = [...line.matchAll(SENTENCE)].map((m) => ({ text: m[0], at: m.index ?? 0 }));
  if (parts.length < 2) return line;
  let out = "";
  let pos = 0;
  for (let i = 0; i < parts.length; ) {
    const first = parse(parts[i].text);
    let j = i + 1;
    let prefix = Infinity;
    if (first) {
      while (j < parts.length && parts[j].at === parts[j - 1].at + parts[j - 1].text.length) {
        const next = parse(parts[j].text);
        if (!next) break;
        const p = Math.min(prefix, sharedPrefix(first.words, next.words));
        if (p < MIN_PREFIX || first.words.length - p > MAX_TAIL || next.words.length - p > MAX_TAIL)
          break;
        prefix = p;
        j++;
      }
    }
    const folded =
      first && j - i >= 2
        ? fold(
            parts.slice(i, j).map((x) => parse(x.text)!),
            prefix
          )
        : null;
    if (!folded) {
      i++;
      continue;
    }
    const lead = parts[i].text.match(/^\s*/)![0];
    const last = parts[j - 1];
    out += line.slice(pos, parts[i].at) + lead + folded;
    pos = last.at + last.text.length;
    i = j;
  }
  return out + line.slice(pos);
}

/**
 * The answer with each run of same-template sentences folded into one.
 * Only prose lines are touched: table rows, bullets and headings keep their shape.
 * A half-written last sentence (no full stop yet) never joins a run.
 */
export function collapseRepeats(answer: string): string {
  return answer
    .split("\n")
    .map((line) => (/^\s*(\||[-*•]\s|#|\d+\.\s)/.test(line) ? line : collapseLine(line)))
    .join("\n");
}

/**
 * Drop an unfinished last sentence: a looping answer stops at the length cap
 * mid-word ("…GISTs of the rect"). Kept as is when nothing would be left.
 */
export function dropPartialSentence(answer: string): string {
  const trimmed = answer.trimEnd();
  if (/[.!?)\]|]$/.test(trimmed)) return answer;
  const cut = trimmed.search(/[.!?](?:\s*\[\d+\](?:\s*,?\s*\[\d+\])*)?\s+[^.!?]*$/);
  if (cut < 0) return answer;
  const end = trimmed.slice(cut).match(/^[.!?](?:\s*\[\d+\](?:\s*,?\s*\[\d+\])*)?/)![0];
  return trimmed.slice(0, cut + end.length);
}
