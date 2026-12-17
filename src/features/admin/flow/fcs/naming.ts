// Copied from the FCS viewer repo (pathology-bites-fcs-viewer/lib/fcs/naming.ts). Runs in the browser only.
// Marker naming — reduce a channel to its clean antigen label.
//
// Labels like "CD45-H7-A", "CD8 APC-A", or a $PnS of "HLA-DR BV711-A" collapse to the marker
// itself ("CD45", "CD8", "HLA-DR"). Scatter and Time are kept as-is. The approach: strip the
// -A/-H/-W area/height/width suffix and any fluorochrome tokens (a maintained table), then, if a
// recognizable antigen remains, keep it. A regex antigen-extractor is the fallback.

import type { FcsParameter } from "./types";

// Fluorochrome / dye tokens to strip. Longer/compound tokens first so they match before parts.
const FLUOROCHROMES = [
  "PERCP-EFLUOR710",
  "PERCP-CY5.5",
  "PERCP-CY5",
  "PERCP",
  "APC-EFLUOR780",
  "APC-FIRE810",
  "APC-FIRE750",
  "APC-CY7",
  "APC-R700",
  "APC-H7",
  "APC-A700",
  "APC",
  "PE-EFLUOR610",
  "PE-DAZZLE594",
  "PE-CF594",
  "PE-CY5.5",
  "PE-CY5",
  "PE-CY7",
  "PE-FIRE",
  "PE",
  "ALEXA FLUOR 488",
  "ALEXA FLUOR 647",
  "ALEXA FLUOR 700",
  "ALEXA",
  "AF488",
  "AF532",
  "AF594",
  "AF647",
  "AF700",
  "AF750",
  "A488",
  "A532",
  "A594",
  "A647",
  "A700",
  "A750",
  "BV421",
  "BV480",
  "BV510",
  "BV570",
  "BV605",
  "BV650",
  "BV711",
  "BV750",
  "BV785",
  "BV786",
  "BB515",
  "BB630",
  "BB660",
  "BB700",
  "BB755",
  "BB790",
  "BUV395",
  "BUV496",
  "BUV563",
  "BUV661",
  "BUV737",
  "BUV805",
  "SB436",
  "SB600",
  "SB645",
  "SB702",
  "SB780",
  "EFLUOR450",
  "EFLUOR506",
  "EFLUOR660",
  "EFLUOR780",
  "PACIFIC BLUE",
  "PACIFIC ORANGE",
  "AMCYAN",
  "KROME ORANGE",
  "KRO",
  "V450",
  "V500-C",
  "V500",
  "V450-C",
  "ECD",
  "PC5.5",
  "PC5",
  "PC7",
  "PB",
  "PO",
  "KO",
  "FITC",
  "APC",
  "PE",
  "PERCP",
  "7-AAD",
  "7AAD",
  "DAPI",
  "PI",
  "TOPRO",
  "DRAQ5",
  "DRAQ7",
  "CY5.5",
  "CY5",
  "CY7",
  "CY3",
  "H7",
  "R718",
  "RB705",
  "RB744",
  "RB780",
  "ZOMBIE",
  "FVS",
  "FVD",
  "GHOST",
  "LIVE/DEAD",
  "LIVEDEAD",
  "AQUA",
  "NIR",
  "UV",
];

// Build a single global regex, longest tokens first, matched as standalone segments.
const FL_RE = new RegExp(
  "(?:^|[-_ /])(" +
    FLUOROCHROMES.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") +
    ")(?=$|[-_ /])",
  "gi"
);

const SCATTER_RE = /(^|[^A-Z])(FSC|SSC)([^A-Z]|$)/i;

/** Scatter (FSC/SSC) or Time — physical measurements that are never spectrally compensated. */
export function isScatterOrTime(name: string): boolean {
  const n = name.toUpperCase();
  return SCATTER_RE.test(n) || n === "TIME" || n.includes("SCATTER");
}

/** Strip the -A/-H/-W area/height/width suffix; return base + suffix. */
export function splitSuffix(name: string): { base: string; suffix: string } {
  const m = /^(.*?)[-_ ]([AHW])$/.exec(name.trim());
  if (m) return { base: m[1], suffix: m[2] };
  return { base: name.trim(), suffix: "" };
}

/** Reduce a parameter to its clean marker label. */
export function cleanMarker(param: Pick<FcsParameter, "name" | "stain">): string {
  const name = (param.name || "").trim();
  if (isScatterOrTime(name)) {
    // Keep scatter/Time readable (FSC-A, SSC-H, Time) — no abbreviation.
    return name;
  }

  let candidate = (param.stain || "").trim() || name;
  // Drop the area/height/width suffix.
  candidate = splitSuffix(candidate).base;
  // Remove fluorochrome tokens.
  candidate = candidate.replace(FL_RE, " ");
  // Collapse leftover separators / whitespace.
  candidate = candidate
    .replace(/[-_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (candidate) {
    // If a recognizable antigen is embedded, prefer it (handles residue like "CD45 clone").
    const antigen = extractAntigen(candidate);
    return antigen || candidate;
  }

  // Nothing left (fluorochrome-only channel, e.g. a viability dye with no $PnS):
  // fall back to the fluorochrome name without the -A/-H/-W suffix.
  const anti = extractAntigen(param.stain || "") || extractAntigen(name);
  return anti || splitSuffix(name).base || name;
}

/** Pull a known antigen token out of a messy string, preserving correct casing (CD11b, not CD11B). */
function extractAntigen(s: string): string | null {
  if (!s) return null;
  if (/HLA[- ]?DR/i.test(s)) return "HLA-DR";
  const cd = /CD\d+[a-z]?/i.exec(s);
  if (cd) return cd[0].replace(/^cd/i, "CD"); // uppercase prefix, keep "11b"
  const kl = /(kappa|lambda)/i.exec(s);
  if (kl) return kl[1][0].toUpperCase() + kl[1].slice(1).toLowerCase();
  const ig = /Ig[MDGAE]/i.exec(s);
  if (ig) return "Ig" + ig[0].slice(2).toUpperCase();
  const tcr = /TCR[a-z/]*/i.exec(s);
  if (tcr) return tcr[0].toUpperCase();
  if (/foxp3/i.test(s)) return "FoxP3";
  if (/ki-?67/i.test(s)) return "Ki-67";
  const misc = /(TdT|MPO)/i.exec(s);
  if (misc) return /tdt/i.test(misc[0]) ? "TdT" : "MPO";
  return null;
}

export interface ChannelLabel {
  /** Prominent marker label, e.g. "CD45" or "FSC-A". */
  primary: string;
  /** Muted fluorochrome sub-label, e.g. "APC-H7". Empty for scatter/Time or when unknown. */
  secondary: string;
}

/** Marker (primary) + fluorochrome (muted secondary) for display. */
export function channelLabel(param: Pick<FcsParameter, "name" | "stain">): ChannelLabel {
  const primary = cleanMarker(param);
  if (isScatterOrTime(param.name) || !param.stain) return { primary, secondary: "" };
  // Secondary = the fluorochrome portion of the detector name (without -A/-H/-W).
  const fl = splitSuffix(param.name).base;
  const secondary = fl && fl.toUpperCase() !== primary.toUpperCase() ? fl : "";
  return { primary, secondary };
}

/** Compact single-line axis title (just the marker). */
export function axisTitle(param: Pick<FcsParameter, "name" | "stain">): string {
  return cleanMarker(param);
}

/** Detect duplicate markers so the UI can disambiguate if needed. */
export function duplicateMarkers(params: Pick<FcsParameter, "name" | "stain">[]): Set<string> {
  const counts = new Map<string, number>();
  for (const p of params) {
    const m = cleanMarker(p);
    counts.set(m, (counts.get(m) ?? 0) + 1);
  }
  const dups = new Set<string>();
  for (const [k, v] of counts) if (v > 1) dups.add(k);
  return dups;
}
