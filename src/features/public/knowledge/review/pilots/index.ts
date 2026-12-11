import { CD20 } from "./cd20";
import { CK7 } from "./ck7";
import { DESMIN } from "./desmin";
import { EMA } from "./ema";
import { MYC } from "./myc";
import { PANKERATIN } from "./pankeratin";
import { S100 } from "./s100";
import { SMA } from "./sma";
import type { Pilot } from "./types";

const byslug = (...pilots: Pilot[]): Record<string, Pilot> =>
  Object.fromEntries(pilots.map((p) => [p.slug, p]));

/** Drafted reviews of marker pages (/m/<slug>). */
export const MARKER_PILOTS: Record<string, Pilot> = byslug(
  CD20,
  S100,
  PANKERATIN,
  EMA,
  CK7,
  SMA,
  DESMIN,
);
/** Drafted reviews of gene pages (/g/<symbol>). */
export const GENE_PILOTS: Record<string, Pilot> = byslug(MYC);

export type { Pilot };
