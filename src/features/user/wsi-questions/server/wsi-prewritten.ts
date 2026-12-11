/**
 * Serving side of the pre-written WSI questions.
 *
 * A slide maps to a question set (wsi_prewritten_slides), a set holds parts per
 * kind (wsi_prewritten_questions), and one serving is a draw from those parts
 * (assembleQuestion). Anything short of a clean hit returns null -- a missing table, a
 * missing row and a slide whose id now points at a different case are all "no
 * pre-written question". There is no runtime fallback: the caller offers
 * another slide instead of writing one on the spot.
 *
 * Service role only: both tables have RLS on and no policy.
 */
import { createHash } from "node:crypto";

import { createClient as createServiceClient } from "@supabase/supabase-js";

import type { VirtualSlide } from "@/shared/types/virtual-slides";
import { log } from "@/shared/utils/logging";
import {
  assembleQuestion,
  type AssembledWsiQuestion,
  type WsiQuestionParts,
} from "../utils/wsi-question-parts";
import type { WsiQuestionKind } from "../utils/wsi-question-kinds";

/**
 * Detects a slide id that now points at a different case.
 *
 * PathPresenter ids are positional ("pathpresenter_<n>"), so a corpus republish
 * that reorders or drops a case re-aims every id after it. A stored question is
 * only valid for the diagnosis and image it was written against.
 */
export function slideFingerprint(diagnosis: string, tileSource: string): string {
  return createHash("sha1")
    .update(`${diagnosis.trim()}\n${tileSource.trim()}`)
    .digest("hex")
    .slice(0, 12);
}

export interface PrewrittenServing extends AssembledWsiQuestion {
  id: string;
  /** The set the slide maps to; typed-answer keys are stored per set. */
  setKey: string;
  writerModel: string;
  checkerModel: string | null;
}

export async function findPrewrittenQuestion(
  slide: VirtualSlide,
  kind: WsiQuestionKind
): Promise<PrewrittenServing | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || !slide.id) return null;

  try {
    const db = createServiceClient(url, key, { auth: { persistSession: false } });
    const { data: mapped } = await db
      .from("wsi_prewritten_slides")
      .select("fingerprint, set_key")
      .eq("slide_id", slide.id)
      .maybeSingle();
    if (!mapped) return null;

    const fingerprint = slideFingerprint(
      slide.diagnosis || "",
      slide.tileSourceUrl || slide.slide_url || ""
    );
    if (mapped.fingerprint !== fingerprint) {
      log.warn(`[WSI prewritten] ${slide.id} no longer matches its stored fingerprint`);
      return null;
    }

    const { data: row } = await db
      .from("wsi_prewritten_questions")
      .select("id, parts, writer_model, checker_model")
      .eq("set_key", mapped.set_key)
      .eq("kind", kind)
      .eq("active", true)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!row) return null;

    return {
      ...assembleQuestion(row.parts as WsiQuestionParts),
      id: row.id as string,
      setKey: mapped.set_key as string,
      writerModel: row.writer_model as string,
      checkerModel: (row.checker_model as string | null) ?? null,
    };
  } catch (error) {
    log.warn("[WSI prewritten] lookup failed:", error);
    return null;
  }
}

const PAGE = 1000;

/**
 * Which kinds each slide can be served, for the client to narrow its slide pool
 * to slides that actually have a stored question. Fingerprints are NOT checked
 * here (the client has no tile source to compare); a slide whose id has since
 * moved is rejected at serve time and the client simply draws another.
 *
 * Both tables are paged in key order -- an unordered range read drops rows.
 */
export async function listPrewrittenCoverage(): Promise<{
  coverage: Record<string, WsiQuestionKind[]>;
  /** The set each covered slide maps to. */
  setKeys: Record<string, string>;
}> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { coverage: {}, setKeys: {} };
  const db = createServiceClient(url, key, { auth: { persistSession: false } });

  const kindsBySet = new Map<string, Set<WsiQuestionKind>>();
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db
      .from("wsi_prewritten_questions")
      .select("id, set_key, kind")
      .eq("active", true)
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    for (const r of data ?? []) {
      const set = kindsBySet.get(r.set_key as string) ?? new Set<WsiQuestionKind>();
      set.add(r.kind as WsiQuestionKind);
      kindsBySet.set(r.set_key as string, set);
    }
    if (!data || data.length < PAGE) break;
  }

  const coverage: Record<string, WsiQuestionKind[]> = {};
  const setKeys: Record<string, string> = {};
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db
      .from("wsi_prewritten_slides")
      .select("slide_id, set_key")
      .order("slide_id")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    for (const r of data ?? []) {
      const kinds = kindsBySet.get(r.set_key as string);
      if (kinds && kinds.size > 0) {
        coverage[r.slide_id as string] = [...kinds];
        setKeys[r.slide_id as string] = r.set_key as string;
      }
    }
    if (!data || data.length < PAGE) break;
  }
  return { coverage, setKeys };
}
