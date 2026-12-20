import type { CaseDef, PopDef } from "./types";

/**
 * Bright, saturated colors, one per population we teach, keeping the ICSH/ICCS-backed four:
 * lymphocytes magenta, monocytes green, granulocytes red, blasts cyan. The two-way splits
 * share one pair of colors (kappa/lambda, CD4/CD8, TRBC1+/TRBC1-, TCR alpha-beta/gamma-delta)
 * so that there are fewer colors to tell apart.
 *
 * Listed in the order the swatches show them.
 */
export const LINEAGES = [
  { name: "Lymphocytes", color: "#ff00dd", match: /lymph/i },
  { name: "T cells", color: "#1a4dff", match: /\bt[\s-]?(cell|lymph)/i },
  { name: "B cells", color: "#ff8000", match: /\bb[\s-]?(cell|lymph)/i },
  { name: "NK cells", color: "#8b00e8", match: /\bnk\b/i },
  {
    name: "Kappa, CD4, TRBC1+, αβ",
    color: "#00d6a4",
    match: /kappa|(trbc1|tcr ?(b|β|cb|cβ)1)\s*(\+|pos|bright)|αβ|alpha.?beta|\btcr ?ab\b|^(?!.*cd8(?![0-9])).*\bcd4(?![0-9])/i,
  },
  {
    name: "Lambda, CD8, TRBC1−, γδ",
    color: "#b8004f",
    match: /lambda|(trbc1|tcr ?(b|β|cb|cβ)1)\s*(-|−|neg|dim)|γδ|gamma.?delta|\btcr ?gd\b|^(?!.*cd4(?![0-9])).*\bcd8(?![0-9a-z])/i,
  },
  { name: "Plasma cells", color: "#9d9dff", match: /plasma/i },
  { name: "Hematogones", color: "#ffb3ec", match: /hematogone|haematogone/i },
  { name: "Lymphoblasts", color: "#00708f", match: /lympho-?blast/i },
  { name: "Blasts", color: "#00c4ff", match: /blast|precursor|progenitor/i },
  { name: "Granulocytes", color: "#ff1414", match: /granulo|neutro|myeloid/i },
  { name: "Eosinophils", color: "#ff5c85", match: /eosino/i },
  { name: "Basophils", color: "#a65a12", match: /basophil/i },
  { name: "Monocytes", color: "#00a814", match: /mono(cyte|s\b)/i },
  {
    name: "Immature or atypical monocytes",
    color: "#8ee600",
    match: /mono-?blast|(immature|atypical|abnormal) mono|pro-?mono/i,
  },
  { name: "Plasmacytoid dendritic cells", color: "#001f8f", match: /\bp-?dcs?\b|plasmacytoid/i },
  { name: "Erythroid", color: "#000000", match: /erythr|red cell|nrbc/i },
  { name: "Abnormal", color: "#ffc400", match: /abnormal|atypical|neoplastic|malignant|clonal/i },
];

/**
 * The most specific rule wins: "Abnormal B cells" is abnormal, "Lambda B cells" is lambda,
 * "Plasmacytoid dendritic cells" are not plasma cells.
 */
const PRIORITY = [
  "Immature or atypical monocytes",
  "Abnormal",
  "NK cells",
  "Kappa, CD4, TRBC1+, αβ",
  "Lambda, CD8, TRBC1−, γδ",
  "Erythroid",
  "Plasmacytoid dendritic cells",
  "Plasma cells",
  "Hematogones",
  "Lymphoblasts",
  "Monocytes",
  "Blasts",
  "Eosinophils",
  "Basophils",
  "Granulocytes",
  "T cells",
  "B cells",
  "Lymphocytes",
];

export function lineageColor(name: string): string | undefined {
  for (const key of PRIORITY) {
    const l = LINEAGES.find((x) => x.name === key)!;
    if (l.match.test(name)) return l.color;
  }
}

/** Muted tones for steps along the way ("CD3−"), so that no lineage finds its color taken. */
const SPARE = ["#5b6f95", "#8a6f4e", "#4f7f6b", "#8b5f7d"];

/** A color for a population whose name says nothing about its lineage: the least used tone. */
export function spareColor(used: string[]): string {
  const times = (c: string) => used.filter((u) => u === c).length;
  return SPARE.reduce((best, c) => (times(c) < times(best) ? c : best));
}

/** Color of a population called `name`, given the others' colors. */
export const colorFor = (name: string, used: string[]): string => lineageColor(name) ?? spareColor(used);

const mix = (color: string, other: number, share: number) =>
  "#" +
  [1, 3, 5]
    .map((i) => Math.round(parseInt(color.slice(i, i + 2), 16) * (1 - share) + other * share))
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("");

/** The usual color, or a lighter or darker shade of it while that is taken: several kinds of NK cells stay violet. */
export function shadeFor(name: string, used: string[]): string {
  const usual = lineageColor(name);
  if (!usual) return spareColor(used);
  const shades = [usual, mix(usual, 255, 0.45), mix(usual, 0, 0.4), mix(usual, 255, 0.25), mix(usual, 0, 0.2)];
  return shades.find((c) => !used.includes(c)) ?? usual;
}

/** The color after a new name: one chosen by hand stays, one that came from the old name follows the new one. */
export const recolored = (p: PopDef, name: string, used: string[]): string =>
  p.color === lineageColor(p.name) || SPARE.includes(p.color) ? colorFor(name, used) : p.color;

const PALETTE_VERSION = 3;

/** Cases saved with older colors get the current ones once, by population name. Saving records it. */
export function withLineageColors(c: CaseDef): CaseDef {
  if (c.palette === PALETTE_VERSION) return c;
  return {
    ...c,
    palette: PALETTE_VERSION,
    tubes: c.tubes.map((t) => ({
      ...t,
      populations: t.populations.map((p) => ({ ...p, color: lineageColor(p.name) ?? p.color })),
    })),
  };
}
