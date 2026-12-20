import { markerLabel, NOT_A_MARKER, type MarkerStat } from "./phenotype";

/** One group of cells, as far as its name goes. */
export interface GroupLook {
  stats: MarkerStat[];
  /** Middle of its side scatter, 0..1, and how far apart its quarters lie. */
  ssc: number;
  sscSpread: number;
}

export const UNCLEAR = "Unclear";
/** Lymphocytes carry more CD45 than this; blasts less. */
const CD45_DIM = 2500;
/** Side scatter of lymphocytes ends about here, and that of granulocytes starts. */
const LOW_SSC = 0.15;
const HIGH_SSC = 0.25;
/** Quarters further apart than this are more than one kind of cell. */
const WIDE = 0.25;
/** Share of the markers at which a group stains for everything, as dead and clumped cells do. */
const ALL = 0.75;

const sign = (pct: number) => (pct >= 65 ? "+" : pct <= 35 ? "−" : "");

/**
 * What a group of cells most likely is, from its markers and side scatter. It names the kind of cell
 * and never calls one abnormal. Whatever fits no rule, or two at once, is "Unclear".
 */
export function groupName({ stats, ssc, sscSpread }: GroupLook): string {
  const find = (id: string) => stats.find((s) => s.id === id || s.id.split("+").includes(id));
  const has = (id: string) => !!find(id);
  const pos = (id: string) => find(id)?.extent === "positive";
  const neg = (id: string) => find(id)?.extent === "negative";
  const none = (...ids: string[]) => !ids.some((id) => has(id) && !neg(id));
  /** On most of the cells, or on few of them. */
  const most = (id: string) => sign(find(id)?.pct ?? 50) === "+";
  const few = (...ids: string[]) => ids.every((id) => (find(id)?.pct ?? 0) <= 35);

  const b = pos("CD19") || pos("CD20") || pos("CD22");
  const everything = stats.length > 4 && stats.filter((s) => s.extent === "positive").length >= ALL * stats.length;
  if (everything || sscSpread > WIDE) return UNCLEAR;
  if (b && (pos("CD3") || (pos("Kappa") && pos("Lambda")))) return UNCLEAR;

  if (pos("CD3")) return tCells(find);
  if ((pos("CD138") || pos("CD319")) && pos("CD38") && !pos("CD20")) return "Plasma cells";
  if (b) {
    if (ssc > HIGH_SSC) return UNCLEAR;
    const [k, l] = [find("Kappa"), find("Lambda")];
    if (k && l && sign(k.pct) === "+" && sign(l.pct) === "−") return "Kappa B cells";
    if (k && l && sign(l.pct) === "+" && sign(k.pct) === "−") return "Lambda B cells";
    return "B cells";
  }
  if (pos("CD117") && none("CD34")) return "CD117+ cells";
  if (pos("CD34")) return "CD34+ cells";
  if (pos("CD14")) return "Monocytes";

  if (ssc < LOW_SSC && neg("CD3") && none("CD5", "CD4")) {
    const seen = ["CD56", "CD16"].filter(most);
    if (seen.length && (seen.includes("CD56") || pos("CD2") || pos("CD7")))
      return `${seen.map((id) => `${markerLabel(find(id)!.id)}+`).join(" ")} NK cells`;
  }
  // Monocytes carry some CD4, and scatter more than lymphocytes.
  if (neg("CD3") && (pos("CD4") || pos("CD64")) && none("CD5", "CD7", "CD8") && ssc > 0.1 && ssc < HIGH_SSC)
    return "Monocytes";
  if (!has("CD3") && ssc < LOW_SSC && none("CD117")) {
    if (pos("CD5")) return tCells(find);
    if (pos("CD2") && !few("CD7")) return "T or NK cells";
  }

  // Granulocytes glow a little by themselves, so a few of them pass any cutoff.
  if (!few("CD2", "CD5", "CD7", "CD8", "CD56", "CD4", "CD117", "CD19", "CD20")) return UNCLEAR;
  const cd45 = find("CD45");
  if (ssc >= HIGH_SSC && cd45?.extent !== "negative") return "Granulocytes";
  if (!cd45) return UNCLEAR;
  if (cd45.extent === "negative") return "CD45− cells";
  if (ssc >= LOW_SSC || cd45.extent !== "positive" || pos("CD16")) return UNCLEAR;
  if (cd45.mfi < CD45_DIM) return "CD45-dim cells";
  // CD45-bright and low in scatter, with the T and NK markers looked for and missing.
  if (has("CD3") && has("CD2") && !has("CD19") && !has("CD20")) return "Likely B cells";
  return UNCLEAR;
}

function tCells(find: (id: string) => MarkerStat | undefined): string {
  const gd = find("TCR-γδ");
  if (gd?.extent === "positive") return "Gamma-delta T cells";
  const [four, eight] = [find("CD4"), find("CD8")];
  const parts: string[] = [];
  if (four && eight) {
    const [f, e] = [sign(four.pct), sign(eight.pct)];
    if (f === "+" || e === "+") parts.push(...(f === "+" ? ["CD4+"] : []), ...(e === "+" ? ["CD8+"] : []));
    else if (f && e) parts.push("CD4− CD8−");
  } else for (const s of [four, eight]) if (s && sign(s.pct)) parts.push(s.id + sign(s.pct));
  const trbc = find("TRBC1");
  if (trbc && sign(trbc.pct)) parts.push(`TRBC1${sign(trbc.pct)}`);
  return [...parts, "T cells"].join(" ");
}

/** Share of a group, in percentage points, by which a marker must differ to tell two apart. */
const APART = 30;

/** Names for groups side by side: those that would read the same get the marker that tells them apart, or a number. */
export function tellApart(groups: { name: string; stats: MarkerStat[] }[], used: string[]): string[] {
  const names = groups.map((g) => g.name);
  for (const name of new Set(names)) {
    const same = groups.flatMap((g, i) => (g.name === name ? [i] : []));
    if (same.length < 2) continue;
    const gap = (m: number) => {
      if (NOT_A_MARKER.test(groups[same[0]].stats[m].id)) return 0;
      const shares = same.map((i) => groups[i].stats[m].pct);
      return Math.max(...shares) - Math.min(...shares);
    };
    const best = groups[same[0]].stats.reduce((top, _, m) => (gap(m) > gap(top) ? m : top), 0);
    if (gap(best) < APART) continue;
    for (const i of same) {
      const s = groups[i].stats[best];
      names[i] = `${name}, ${markerLabel(s.id)}${sign(s.pct) || " partial"}`;
    }
  }
  const taken = new Set(used.map((n) => n.toLowerCase()));
  return names.map((name) => {
    let out = name;
    for (let k = 2; taken.has(out.toLowerCase()); k++) out = `${name} ${k}`;
    taken.add(out.toLowerCase());
    return out;
  });
}
