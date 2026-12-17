import { z } from "zod";
import type { CaseDef } from "@/features/public/flow-sim/types";

export const CASE_ID = /^(lbcl|case-[0-9a-f]{12})$/;
export const TUBE_ID = /^tube\d{1,2}$/;

const id = z.string().regex(/^[a-z0-9-]{1,100}$/);
const channel = z.string().min(1).max(60);
const text = (max: number) => z.string().max(max);
// Plot space is 0..1; a gate may be dragged a little past the edge.
const coord = z.number().min(-1).max(2);
const gate = z.object({
  x: channel,
  y: channel,
  poly: z
    .array(z.tuple([coord, coord]))
    .min(3)
    .max(500),
});
const population = z.object({
  id,
  name: text(200).min(1),
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  parent: id.optional(),
  gates: z.array(gate).max(50),
  combine: z.object({ add: z.array(id).max(100), subtract: z.array(id).max(100) }).optional(),
  note: text(5000).optional(),
});
const tube = z.object({
  id: z.string().regex(TUBE_ID),
  label: text(500),
  populations: z.array(population).max(200),
  cleanup: z.array(population).max(10).optional(),
  panels: z.array(z.object({ x: channel, y: channel, source: id.optional() })).max(200),
  show: z.array(id).max(200),
  highlight: z.array(id).max(200).optional(),
});

/** A case as the editor saves it. Fields not listed here are dropped, never stored. */
const caseDef = z
  .object({
    id: z.string().regex(CASE_ID),
    title: text(200).trim().min(1),
    summary: text(5000).optional(),
    placeholder: z.boolean().optional(),
    tubes: z.array(tube).min(1).max(20),
    palette: z.number().int().optional(),
  })
  // Where a tube's events live follows from its id; the client does not get to say.
  .transform((c) => ({
    ...c,
    tubes: c.tubes.map((t) => ({ ...t, dataUrl: `/data/flow-sim/${c.id}/${t.id}` })),
  }));

export const saveCaseSchema = z.object({
  /** The version the edit started from; null when the case had never been saved. */
  base: z.string().max(200).nullable(),
  case: caseDef,
});

export const parseCase = (raw: unknown): CaseDef => caseDef.parse(raw) as CaseDef;
