/**
 * Records whether the learner got a generated WSI question right.
 *
 * Volume alone cannot support a claim about an educational tool -- "we served
 * 6,000 questions" says nothing about whether anyone learned. This closes the
 * loop on the row `/generate` already wrote, so each generation carries both
 * what was asked and how it went.
 *
 * Two things this route deliberately does NOT do:
 *
 * - It does not accept a user id from the caller. The row is matched on
 *   `user_id = <the middleware's x-user-id>`, so one learner cannot write an
 *   answer onto another learner's question even with a guessed event id.
 * - It does not let an answer be rewritten. The guard lives in the UPDATE's
 *   WHERE clause (`answered_at IS NULL`), not in a prior SELECT — a read-then-
 *   write check races itself, which is documented in CLAUDE.md and has bitten
 *   the quiz session route before. A second submission simply matches no rows.
 */
import { NextRequest, NextResponse } from "next/server";
import { createClient as createServiceClient } from "@supabase/supabase-js";
import { z } from "zod";

import { gradeTypedEvent, TYPED_TEXT_MAX } from "@/features/user/wsi-questions/server/wsi-typed";
import { parseBody } from "@/shared/utils/api/parse-body";
import { log } from "@/shared/utils/logging";

/**
 * Two things can be reported against a generation, and they arrive at different
 * moments: that the reader was SHOWN it, and how they answered.
 *
 * Delivery is not implied by generation. The generator prefetches the next
 * question while the reader works through the current one, so a question can be
 * built and then discarded when the category changes — never seen by anyone.
 * Without this signal those orphans are indistinguishable from questions that
 * were read and skipped.
 */
const choiceSchema = z
  .object({
    event_id: z.string().uuid(),
    delivered: z.literal(true).optional(),
    was_correct: z.boolean().optional(),
  })
  .strict()
  .refine((b) => b.delivered !== undefined || b.was_correct !== undefined, {
    message: "report delivered, was_correct, or both",
  });

/**
 * A typed answer is graded HERE, never by the client: the client was never sent
 * the answer. An empty typed_text is "show me the answer" and counts as wrong.
 * `confirmed` means the learner already saw the did-you-mean names and chose to
 * keep what they typed.
 */
const typedSchema = z
  .object({
    event_id: z.string().uuid(),
    typed_text: z.string().max(TYPED_TEXT_MAX),
    confirmed: z.boolean().optional(),
  })
  .strict();

const answerSchema = z.union([typedSchema, choiceSchema]);

/**
 * @swagger
 * /api/user/wsi-questions/answer:
 *   post:
 *     summary: Record delivery and/or the answer outcome for a generated WSI question
 *     description: >
 *       Closes the loop on a row written by /generate. Accepts a delivery signal
 *       (the question was actually shown) and/or the answer outcome (was_correct).
 *       The row is matched on the caller's x-user-id, so one learner cannot write
 *       onto another's event. Guards live in the UPDATE WHERE clause (a delivery
 *       may be re-reported; an answer may not be rewritten).
 *     tags:
 *       - User - WSI Questions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [event_id]
 *             properties:
 *               event_id:
 *                 type: string
 *                 format: uuid
 *               delivered:
 *                 type: boolean
 *                 description: Set true to stamp that the question was shown
 *               was_correct:
 *                 type: boolean
 *                 description: Whether the learner answered correctly
 *               typed_text:
 *                 type: string
 *                 maxLength: 200
 *                 description: >
 *                   Typed-answer questions only. The server grades it and returns the verdict
 *                   and the answer, or did-you-mean suggestions (status "suggest", nothing
 *                   recorded) when the text names nothing it knows. Empty means "show answer".
 *               confirmed:
 *                 type: boolean
 *                 description: Keep the typed text even though suggestions were offered
 *     responses:
 *       200:
 *         description: Outcome recorded (recorded=false if already answered / not found)
 *       400:
 *         description: Validation failed (bad event_id or neither field supplied)
 *       401:
 *         description: Not signed in
 *       500:
 *         description: Server error
 */
export async function POST(request: NextRequest) {
  const body = await parseBody(request, answerSchema);
  if (body instanceof NextResponse) return body;

  const userId = request.headers.get("x-user-id");
  if (!userId) {
    return NextResponse.json({ success: false, error: "Not signed in" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ success: false, error: "Not configured" }, { status: 500 });
  }

  if ("typed_text" in body) {
    try {
      const result = await gradeTypedEvent({
        eventId: body.event_id,
        userId,
        typedText: body.typed_text,
        confirmed: body.confirmed === true,
      });
      if (result.status === "not_found") {
        return NextResponse.json(
          { success: false, error: "No typed question with that id" },
          { status: 404 }
        );
      }
      if (result.status === "unavailable") {
        return NextResponse.json(
          { success: false, error: "Typed answers are not available right now" },
          { status: 503 }
        );
      }
      if (result.status === "suggest") {
        return NextResponse.json({
          success: true,
          status: "suggest",
          suggestions: result.suggestions,
        });
      }
      return NextResponse.json({
        success: true,
        status: "graded",
        recorded: result.recorded,
        verdict: result.grade.verdict,
        was_correct: result.grade.verdict === "correct",
        matched_name: result.grade.matchedName,
        answer: result.answer,
      });
    } catch (e) {
      log.error("[WSI Answer] typed grading threw:", e instanceof Error ? e.message : String(e));
      return NextResponse.json({ success: false, error: "Could not record" }, { status: 500 });
    }
  }

  // Not a typed answer, so the multiple-choice report.
  const choice = body as z.infer<typeof choiceSchema>;

  try {
    const db = createServiceClient(url, key, { auth: { persistSession: false } });
    const now = new Date().toISOString();
    const patch: Record<string, unknown> = {};
    // A question can only be answered after it was shown, and the answer may be
    // the first report we get if the delivery POST was lost. Stamping delivery
    // here too keeps the CHECK (answered => delivered) satisfiable without a
    // second round trip.
    if (choice.delivered || choice.was_correct !== undefined) patch.delivered_at = now;
    if (choice.was_correct !== undefined) {
      patch.answered_at = now;
      patch.was_correct = choice.was_correct;
    }

    let q = db
      .from("wsi_question_events")
      .update(patch)
      .eq("id", choice.event_id)
      .eq("user_id", userId);
    // Guards live in the WHERE clause, never in a prior SELECT. Delivery may be
    // re-reported harmlessly (first stamp wins); an answer may not be rewritten.
    q = choice.was_correct !== undefined ? q.is("answered_at", null) : q.is("delivered_at", null);
    // A typed question is graded by the server only: a client-reported outcome
    // must not land on one.
    if (choice.was_correct !== undefined) q = q.eq("answer_mode", "choice");
    const { data, error } = await q.select("id");

    if (error) {
      log.error("[WSI Answer] update failed:", error.message);
      return NextResponse.json({ success: false, error: "Could not record" }, { status: 500 });
    }
    // Zero rows means already answered, not this user's, or no such event. All
    // three are fine to report as success: nothing is wrong, and the client has
    // nothing to do about any of them.
    return NextResponse.json({ success: true, recorded: (data ?? []).length > 0 });
  } catch (e) {
    log.error("[WSI Answer] threw:", e instanceof Error ? e.message : String(e));
    return NextResponse.json({ success: false, error: "Could not record" }, { status: 500 });
  }
}
