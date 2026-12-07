/* eslint-disable no-console -- a CLI: stdout is its interface */
/**
 * Production smoke check for the features that must never fail.
 *
 *   npx tsx --env-file=.env.local scripts/smoke.mts                          # production
 *   npx tsx --env-file=.env.local scripts/smoke.mts http://localhost:3000    # a dev server
 *
 * Needs NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and
 * SUPABASE_SERVICE_ROLE_KEY. Exits 1 if any check fails, naming the feature.
 *
 * Covers: virtual slides, image library, quizzes, slide questions and cell quiz
 * end to end, plus a page load for those and the differential counter (which
 * needs no data). It signs in as a throwaway learner,
 * pb-test-smoke@pathologybites.test, and deletes it afterwards, together with the
 * slide-question event its check records (that table keeps rows when a user is
 * deleted, and its rows feed the slide-question study).
 *
 * Third-party slide hosts are not checked one by one: the virtual-slides
 * manifest already records their health. The one tile check goes through a host
 * the manifest marks "up", and is skipped otherwise.
 *
 * Why it exists: on 2026-12-06 slide questions broke in production because the
 * /coverage route never shipped, and nothing noticed. See
 * tests/deploy-ignore-rules.test.ts for the guard on that specific cause.
 */
import { randomBytes } from "node:crypto";

import { createClient } from "@supabase/supabase-js";

import * as caseTransformMod from "@/features/user/wsi-questions/utils/wsi-case-transform";

// tsx loads app modules as CommonJS, so named exports arrive under `default`.
const { transformWsiCases } = ((caseTransformMod as { default?: typeof caseTransformMod })
  .default ?? caseTransformMod) as typeof caseTransformMod;

const BASE = (process.argv[2] || "https://www.pathologybites.com").replace(/\/$/, "");
const DATA = "https://data.pathologybites.com";
const TILE_PROXY = "https://wsi.pathologybites.com/?url=";
const SMOKE_EMAIL = "pb-test-smoke@pathologybites.test";
const TIMEOUT_MS = 20_000;

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !ANON_KEY || !SERVICE_KEY) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY (run with --env-file=.env.local)."
  );
  process.exit(2);
}

const admin = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });

// ---------------------------------------------------------------- helpers

class CheckError extends Error {}
class Skip extends Error {}

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new CheckError(msg);
}

async function get(url: string, init: RequestInit = {}): Promise<Response> {
  return fetch(url, { redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS), ...init });
}

async function getJson<T = unknown>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await get(url, init);
  const text = await res.text();
  assert(res.ok, `${short(url)} → HTTP ${res.status}`);
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new CheckError(`${short(url)} → not JSON (${text.slice(0, 60).replace(/\s+/g, " ")}…)`);
  }
}

function short(url: string): string {
  return url.replace(BASE, "").replace(DATA, "r2:").slice(0, 110);
}

type Result = { feature: string; check: string; status: "ok" | "FAIL" | "skip"; detail: string };
const results: Result[] = [];

async function check(feature: string, name: string, fn: () => Promise<string>): Promise<void> {
  const t = Date.now();
  try {
    const detail = await fn();
    results.push({
      feature,
      check: name,
      status: "ok",
      detail: `${detail} (${Date.now() - t} ms)`,
    });
  } catch (e) {
    const skipped = e instanceof Skip;
    const msg = e instanceof Error ? e.message : String(e);
    results.push({ feature, check: name, status: skipped ? "skip" : "FAIL", detail: msg });
  }
}

// ---------------------------------------------------------------- smoke account

async function deleteSmokeUser(): Promise<void> {
  const { data } = await admin.from("users").select("id").eq("email", SMOKE_EMAIL);
  for (const { id } of data ?? []) {
    await admin.from("wsi_question_events").delete().eq("user_id", id);
    await admin.auth.admin.deleteUser(id);
  }
}

async function createSmokeUser(): Promise<{ id: string; token: string }> {
  await deleteSmokeUser(); // a crashed earlier run may have left one behind
  const password = randomBytes(18).toString("base64url");
  const { data, error } = await admin.auth.admin.createUser({
    email: SMOKE_EMAIL,
    password,
    email_confirm: true,
    user_metadata: { first_name: "Smoke", last_name: "Check", user_type: "other" },
  });
  if (error) throw error;
  const anon = createClient(SUPABASE_URL!, ANON_KEY!, { auth: { persistSession: false } });
  const { data: s, error: e2 } = await anon.auth.signInWithPassword({
    email: SMOKE_EMAIL,
    password,
  });
  if (e2) throw e2;
  return { id: data.user.id, token: s.session.access_token };
}

// ---------------------------------------------------------------- checks

async function pages(auth: HeadersInit): Promise<void> {
  const publicPages = {
    "Virtual slides": "/tools/virtual-slides",
    "Image library": "/tools/images",
    "Cell quiz": "/tools/cell-quiz",
    "Differential counter": "/tools/cell-counter",
  };
  const signedInPages = {
    Quizzes: "/dashboard/quiz/new",
    "Slide questions": "/dashboard/wsi-questions",
  };
  for (const [feature, path] of Object.entries(publicPages)) {
    await check(feature, `page ${path}`, async () => {
      const res = await get(BASE + path);
      assert(res.status === 200, `HTTP ${res.status}`);
      return "200";
    });
  }
  for (const [feature, path] of Object.entries(signedInPages)) {
    await check(feature, `page ${path} (signed in)`, async () => {
      const res = await get(BASE + path, { headers: auth });
      assert(
        res.status === 200,
        `HTTP ${res.status}${res.headers.get("location") ? ` → ${res.headers.get("location")}` : ""}`
      );
      return "200";
    });
  }
}

/** Same query the page runs (fetchImages), with the anon key, as a signed-out visitor. */
async function imageLibrary(): Promise<void> {
  let firstUrl = "";
  await check("Image library", "anonymous read of images", async () => {
    const anon = createClient(SUPABASE_URL!, ANON_KEY!, { auth: { persistSession: false } });
    const { data, error } = await anon
      .from("images")
      .select("*, pathology_category:categories(id, name, short_form)")
      .neq("category", "external")
      .in("category", ["microscopic", "gross"])
      .limit(5);
    assert(!error, `query error: ${error?.message}`);
    assert(
      data && data.length > 0,
      "0 rows: signed-out visitors would see an empty library (check RLS on images/categories)"
    );
    firstUrl = (data[0] as { url?: string }).url ?? "";
    return `${data.length} rows`;
  });
  await check("Image library", "image file loads", async () => {
    if (!firstUrl) throw new Skip("no image row to try");
    const res = await get(firstUrl);
    assert(res.ok, `${firstUrl} → HTTP ${res.status}`);
    return `${res.headers.get("content-type")}`;
  });
}

type SlidesManifest = {
  corpus?: { url: string };
  url?: string;
  cases?: { url: string };
  sources?: Record<string, { status?: string }>;
};

async function virtualSlides(): Promise<SlidesManifest | null> {
  let manifest: SlidesManifest | null = null;
  await check("Virtual slides", "manifest + search corpus", async () => {
    manifest = await getJson<SlidesManifest>(`${DATA}/virtual-slides/manifest.json`, {
      cache: "no-cache",
    });
    const corpusUrl = manifest.corpus?.url ?? manifest.url;
    assert(corpusUrl, "manifest names no corpus");
    const corpus = await getJson<{ data?: unknown[] }>(corpusUrl);
    const n = corpus.data?.length ?? 0;
    assert(n > 10_000, `corpus has only ${n} slides`);
    return `${n} slides`;
  });
  return manifest;
}

/** One LearnHaem slide: our tile-source route, then one tile through the Worker. */
async function slideViewer(manifest: SlidesManifest | null, cases: CaseRow[]): Promise<void> {
  await check("Virtual slides", "tile source + tile via Worker", async () => {
    const status = manifest?.sources?.learnhaem?.status;
    if (status && status !== "up") throw new Skip(`LearnHaem marked ${status} in the manifest`);
    const c = cases.find((x) => x.repository === "LearnHaem" && x.tile_source_url);
    if (!c) throw new Skip("no LearnHaem case in the cases dataset");
    const ts = await getJson<{ kind: string; tilesUrl?: string; format?: string; reason?: string }>(
      `${BASE}/api/public/tools/virtual-slides/wsi-tilesource?slideUrl=${encodeURIComponent(
        c.tile_source_url!
      )}&repository=LearnHaem`
    );
    assert(ts.kind === "dzi" && ts.tilesUrl, `tile source: ${ts.kind} ${ts.reason ?? ""}`);
    const tile = `${TILE_PROXY}${ts.tilesUrl}0/0_0.${ts.format}`;
    const res = await get(tile);
    assert(res.ok, `Worker tile → HTTP ${res.status}`);
    assert(
      res.headers.get("content-type")?.startsWith("image/"),
      `Worker tile is ${res.headers.get("content-type")}`
    );
    return `dzi, tile ${res.headers.get("content-type")}`;
  });
}

type CaseRow = { repository?: string; tile_source_url?: string };

/** The dataset slide questions draws from, resolved like the app does (manifest, then fallback). */
async function loadCases(
  manifest: SlidesManifest | null
): Promise<{ raw: unknown; rows: CaseRow[] }> {
  let out: { raw: unknown; rows: CaseRow[] } = { raw: null, rows: [] };
  await check("Slide questions", "case dataset", async () => {
    const url = manifest?.cases?.url ?? `${DATA}/virtual-slides/public_wsi_cases.json`;
    const raw = await getJson<{ cases?: CaseRow[] }>(url);
    const rows = raw.cases ?? [];
    assert(rows.length > 100, `only ${rows.length} cases`);
    out = { raw, rows };
    return `${rows.length} cases${manifest?.cases ? "" : " (compiled fallback URL; manifest has no `cases`)"}`;
  });
  return out;
}

async function slideQuestions(auth: HeadersInit, rawCases: unknown): Promise<void> {
  let coverage: Record<string, string[]> = {};
  await check("Slide questions", "question list (/coverage)", async () => {
    const body = await getJson<{ success: boolean; coverage: Record<string, string[]> }>(
      `${BASE}/api/user/wsi-questions/coverage`,
      { headers: auth }
    );
    assert(body.success, "success: false");
    coverage = body.coverage;
    const n = Object.keys(coverage).length;
    assert(n > 0, "no slides have a stored question");
    return `${n} slides`;
  });
  await check("Slide questions", "serve one question (/generate)", async () => {
    if (!rawCases || Object.keys(coverage).length === 0)
      throw new Skip("needs the case dataset and /coverage");
    const slides = transformWsiCases(rawCases, []);
    const slide = slides.find((s) => coverage[s.id]?.length);
    assert(slide, "no slide in the case dataset has a stored question");
    const kind = coverage[slide.id][0];
    const body = await getJson<{ success: boolean; question?: { stem?: string } }>(
      `${BASE}/api/user/wsi-questions/generate`,
      {
        method: "POST",
        headers: { ...auth, "Content-Type": "application/json" },
        body: JSON.stringify({ wsi: slide, kind }),
      }
    );
    assert(body.success && body.question?.stem, "no question in the response");
    return `${slide.id} (${kind})`;
  });
}

async function quizzes(auth: HeadersInit): Promise<void> {
  let sessionId = "";
  await check("Quizzes", "create a quiz", async () => {
    const body = await getJson<{ data?: { sessionId?: string } }>(
      `${BASE}/api/user/quiz/sessions`,
      {
        method: "POST",
        headers: { ...auth, "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Smoke check",
          mode: "practice",
          timing: "untimed",
          questionType: "all",
          categorySelection: "all",
          questionCount: 1,
          shuffleQuestions: true,
          shuffleAnswers: true,
          showProgress: true,
          showExplanations: true,
        }),
      }
    );
    sessionId = body.data?.sessionId ?? "";
    assert(sessionId, "no sessionId returned");
    return sessionId.slice(0, 8);
  });
  await check("Quizzes", "open the quiz", async () => {
    if (!sessionId) throw new Skip("needs a created quiz");
    await getJson(`${BASE}/api/user/quiz/sessions/${sessionId}`, { headers: auth });
    return "200";
  });
  await check("Quizzes", "delete the quiz", async () => {
    if (!sessionId) throw new Skip("needs a created quiz");
    const res = await get(`${BASE}/api/user/quiz/sessions/${sessionId}`, {
      method: "DELETE",
      headers: auth,
    });
    assert(res.ok, `HTTP ${res.status}`);
    return "200";
  });
}

async function cellQuiz(): Promise<void> {
  await check("Cell quiz", "manifest + images + references", async () => {
    const m = await getJson<Record<string, { url: string }>>(`${DATA}/cell-quiz/manifest.json`, {
      cache: "no-cache",
    });
    assert(m.images?.url && m.references?.url, "manifest lacks images/references");
    const images = await getJson<Record<string, { images?: string[] }>>(m.images.url);
    const refs = await getJson<{ cells?: unknown[] }>(m.references.url);
    const cellTypes = Object.keys(images).length;
    assert(cellTypes > 0, "no cell types in images");
    assert((refs.cells?.length ?? 0) > 0, "no cells in references");
    const first = Object.values(images)[0]?.images?.[0];
    assert(first, "first cell type has no images");
    const res = await get(first);
    assert(res.ok, `${first} → HTTP ${res.status}`);
    return `${cellTypes} cell types, image loads`;
  });
}

// ---------------------------------------------------------------- run

async function main(): Promise<number> {
  console.log(`Smoke check against ${BASE}\n`);
  let user: { id: string; token: string } | null = null;
  try {
    user = await createSmokeUser();
  } catch (e) {
    console.error("Could not create the smoke account:", e instanceof Error ? e.message : e);
    return 1;
  }
  const auth = { Authorization: `Bearer ${user.token}` };
  try {
    await pages(auth);
    await imageLibrary();
    const manifest = await virtualSlides();
    const cases = await loadCases(manifest);
    await slideViewer(manifest, cases.rows);
    await slideQuestions(auth, cases.raw);
    await quizzes(auth);
    await cellQuiz();
  } finally {
    await deleteSmokeUser();
  }

  const width = Math.max(...results.map((r) => `${r.feature}: ${r.check}`.length));
  for (const r of results) {
    const label = `${r.feature}: ${r.check}`.padEnd(width);
    console.log(
      `${r.status === "ok" ? "ok  " : r.status === "skip" ? "skip" : "FAIL"}  ${label}  ${r.detail}`
    );
  }
  const failed = results.filter((r) => r.status === "FAIL");
  const broken = [...new Set(failed.map((r) => r.feature))];
  console.log(
    failed.length
      ? `\nFAILED: ${broken.join(", ")} (${failed.length} of ${results.length} checks)`
      : `\nAll ${results.length - results.filter((r) => r.status === "skip").length} checks passed.`
  );
  return failed.length ? 1 : 0;
}

process.exit(await main());
