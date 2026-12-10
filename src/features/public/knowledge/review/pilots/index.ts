import { CD20 } from "./cd20";
import { MYC } from "./myc";
import type { Pilot } from "./types";

/** Drafted reviews of marker pages (/m/<slug>). */
export const MARKER_PILOTS: Record<string, Pilot> = { [CD20.slug]: CD20 };
/** Drafted reviews of gene pages (/g/<symbol>). */
export const GENE_PILOTS: Record<string, Pilot> = { [MYC.slug]: MYC };

export type { Pilot };
