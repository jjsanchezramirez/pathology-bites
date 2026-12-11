import { CD10 } from "./cd10";
import { CD20 } from "./cd20";
import { CK7 } from "./ck7";
import { DESMIN } from "./desmin";
import { EMA } from "./ema";
import { ER } from "./er";
import { KI67 } from "./ki-67";
import { MYC } from "./myc";
import { P63 } from "./p63";
import { PANKERATIN } from "./pankeratin";
import { S100 } from "./s100";
import { SMA } from "./sma";
import { SYNAPTOPHYSIN } from "./synaptophysin";
import { VIMENTIN } from "./vimentin";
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
  VIMENTIN,
  SYNAPTOPHYSIN,
  P63,
  KI67,
  CD10,
  ER,
);
/** Drafted reviews of gene pages (/g/<symbol>). */
export const GENE_PILOTS: Record<string, Pilot> = byslug(MYC);

export type { Pilot };
