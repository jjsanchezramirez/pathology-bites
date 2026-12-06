import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { VirtualSlide } from "@/shared/types/virtual-slides";
import { parseBody } from "@/shared/utils/api/parse-body";
import { findPrewrittenQuestion } from "@/features/user/wsi-questions/server/wsi-prewritten";
import { log } from "@/shared/utils/logging";
import { recordWsiQuestionEvent } from "./wsi-question-events";

// wsi is a loosely-structured VirtualSlide-ish blob (normalized by normalizeWSI).
const generateQuestionSchema = z.object({
  wsi: z.record(z.unknown()),
  kind: z.enum(["diagnosis", "ihc", "molecular"]),
});

/**
 * @swagger
 * /api/user/wsi-questions/generate:
 *   post:
 *     summary: Serve a stored WSI question
 *     description: Returns the stored, fact-checked question for a slide and kind. Questions are not generated on demand; a slide with no stored question gets 404. Requires authentication.
 *     tags:
 *       - User - WSI Questions
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [wsi, kind]
 *             properties:
 *               wsi:
 *                 type: object
 *               kind:
 *                 type: string
 *                 enum: [diagnosis, ihc, molecular]
 *     responses:
 *       200:
 *         description: Stored question with writer and checker model metadata
 *       404:
 *         description: No stored question for this slide and kind
 *       500:
 *         description: Lookup failed
 */
/**
 * Serve the stored, fact-checked question for a slide.
 *
 * Questions are no longer written on demand: if the slide has no stored set for
 * this kind (or its id now points at a different case), the answer is 404 and
 * the client draws another slide.
 */
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  try {
    const body = await parseBody(request, generateQuestionSchema);
    if (body instanceof NextResponse) return body;
    const { kind } = body;
    const raw = body.wsi as unknown as VirtualSlide;
    const wsi: VirtualSlide = {
      ...raw,
      image_url: raw.image_url || raw.slide_url || raw.case_url || "",
    };

    const prewritten = await findPrewrittenQuestion(wsi, kind);
    if (!prewritten) {
      log.warn(`[WSI question] no stored ${kind} question for ${wsi.id}`);
      return NextResponse.json(
        { success: false, error: "No stored question for this slide." },
        { status: 404 }
      );
    }

    const eventId = await recordWsiQuestionEvent(request, {
      outcome: "generated",
      wsi,
      questionKind: kind,
      model: `prewritten:${prewritten.writerModel}`,
      generationTimeMs: Date.now() - startTime,
      prewritten: {
        id: prewritten.id,
        stem: prewritten.picks.stem,
        distractors: prewritten.picks.distractors,
      },
    });
    return NextResponse.json(
      {
        success: true,
        question: prewritten.question,
        metadata: {
          generated_at: new Date().toISOString(),
          generation_time_ms: Date.now() - startTime,
          model: `prewritten:${prewritten.writerModel}`,
          checker_model: prewritten.checkerModel,
          diagnosis: wsi.diagnosis,
          event_id: eventId,
        },
      },
      { status: 200, headers: { "Cache-Control": "no-cache, no-store, must-revalidate" } }
    );
  } catch (error) {
    const details = error instanceof Error ? error.message : "Unknown error";
    log.error("[WSI question] serve failed:", details);
    return NextResponse.json(
      { success: false, error: "Could not load a question. Please try again.", details },
      { status: 500 }
    );
  }
}
