// How to cite a review page, in the styles the Cite dialog offers (reading-tools.tsx).
// Author names come from the review's front matter, ";"-separated (l11_reviews.py). Write a
// name as "Family, Given" when the family name is more than one word ("Sanchez Ramirez, Juan
// Jose"); without a comma the last word is taken as the family name.

export interface Person {
  family: string;
  given: string;
}

export function parsePerson(raw: string): Person {
  const s = raw.trim().replace(/\s+/g, " ");
  const comma = s.indexOf(",");
  if (comma >= 0) return { family: s.slice(0, comma).trim(), given: s.slice(comma + 1).trim() };
  const parts = s.split(" ");
  return { family: parts.pop() ?? s, given: parts.join(" ") };
}

/** "Juan Jose Sanchez Ramirez": how the page itself names an author. */
export function displayName(raw: string): string {
  const p = parsePerson(raw);
  return [p.given, p.family].filter(Boolean).join(" ");
}

const initials = (given: string, sep: string) =>
  given
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((g) => g[0].toUpperCase() + sep)
    .join(sep === "." ? " " : "");

export interface CiteInput {
  authors: string[];
  title: string;
  /** YYYY-MM-DD of the current version. */
  reviewed: string;
  url: string;
  accessed: Date;
}

export type CiteStyle = "ama" | "apa" | "vancouver" | "bibtex";
export const CITE_STYLES: { v: CiteStyle; label: string }[] = [
  { v: "ama", label: "AMA" },
  { v: "apa", label: "APA" },
  { v: "vancouver", label: "Vancouver" },
  { v: "bibtex", label: "BibTeX" },
];

const SITE = "Pathology Bites";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function ymd(iso: string): { y: number; m: number; d: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? { y: +m[1], m: +m[2], d: +m[3] } : null;
}
const long = (x: { y: number; m: number; d: number }) => `${MONTHS[x.m - 1]} ${x.d}, ${x.y}`;
const short = (x: { y: number; m: number; d: number }) => `${x.y} ${MONTHS[x.m - 1].slice(0, 3)} ${x.d}`;
const fromDate = (d: Date) => ({ y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() });

export function formatCitation(style: CiteStyle, c: CiteInput): string {
  const people = c.authors.map(parsePerson);
  const r = ymd(c.reviewed);
  const a = fromDate(c.accessed);
  const year = r?.y ?? a.y;
  const t = c.title.replace(/\.$/, "");
  switch (style) {
    case "ama": {
      const who = people.map((p) => `${p.family} ${initials(p.given, "")}`.trim()).join(", ");
      return [who && `${who}.`, `${t}.`, `${SITE}.`, r && `Updated ${long(r)}.`, `Accessed ${long(a)}.`, c.url]
        .filter(Boolean)
        .join(" ");
    }
    case "vancouver": {
      const who = people.map((p) => `${p.family} ${initials(p.given, "")}`.trim()).join(", ");
      return `${who ? `${who}. ` : ""}${t} [Internet]. ${SITE}; ${r ? short(r) : year} [cited ${short(a)}]. Available from: ${c.url}`;
    }
    case "apa": {
      const names = people.map((p) => `${p.family}, ${initials(p.given, ".")}`.replace(/, $/, ""));
      const who = names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names.at(-1)}` : (names[0] ?? SITE);
      const when = r ? `${r.y}, ${MONTHS[r.m - 1]} ${r.d}` : String(year);
      return `${who} (${when}). ${t}. ${SITE}. ${c.url}`;
    }
    case "bibtex": {
      const key = `${(people[0]?.family ?? "pathologybites").toLowerCase().replace(/[^a-z]/g, "")}${year}${t.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, "")}`;
      const lines = [
        `@misc{${key},`,
        people.length ? `  author = {${people.map((p) => `${p.family}, ${p.given}`).join(" and ")}},` : null,
        `  title = {${t}},`,
        `  howpublished = {${SITE}},`,
        `  year = {${year}},`,
        r ? `  month = {${MONTHS[r.m - 1].slice(0, 3).toLowerCase()}},` : null,
        `  url = {${c.url}},`,
        `  note = {Accessed ${long(a)}}`,
        `}`,
      ];
      return lines.filter(Boolean).join("\n");
    }
  }
}

/** RIS, for Zotero, EndNote and Mendeley. */
export function formatRis(c: CiteInput): string {
  const r = ymd(c.reviewed);
  const a = fromDate(c.accessed);
  const pad = (n: number) => String(n).padStart(2, "0");
  return [
    "TY  - ELEC",
    ...c.authors.map((x) => {
      const p = parsePerson(x);
      return `AU  - ${p.family}, ${p.given}`;
    }),
    `TI  - ${c.title.replace(/\.$/, "")}`,
    `T2  - ${SITE}`,
    r ? `PY  - ${r.y}` : null,
    r ? `DA  - ${r.y}/${pad(r.m)}/${pad(r.d)}` : null,
    `Y2  - ${a.y}/${pad(a.m)}/${pad(a.d)}`,
    `UR  - ${c.url}`,
    "ER  - ",
    "",
  ]
    .filter((x) => x !== null)
    .join("\r\n");
}
