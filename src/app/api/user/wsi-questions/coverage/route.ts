/**
 * Which slides have a stored (pre-written, fact-checked) question, and for which
 * kinds. The slide-question page draws only from these, since questions are no
 * longer written on demand.
 */
import { NextResponse } from "next/server";

import { listPrewrittenCoverage } from "@/features/user/wsi-questions/server/wsi-prewritten";
import { listTypedSetKeys } from "@/features/user/wsi-questions/server/wsi-typed";
import { log } from "@/shared/utils/logging";

/**
 * @swagger
 * /api/user/wsi-questions/coverage:
 *   get:
 *     summary: Slides that have a stored WSI question
 *     description: Returns, for each slide id with a stored fact-checked question, the question kinds available. Requires authentication.
 *     tags:
 *       - User - WSI Questions
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Map of slide id to available kinds (diagnosis, ihc, molecular), and the slide ids that can be served as typed-answer questions
 *       500:
 *         description: Coverage could not be loaded
 */
export async function GET() {
  try {
    const typedSets = await listTypedSetKeys();
    const { coverage, setKeys } = await listPrewrittenCoverage();
    const typed = Object.keys(coverage).filter(
      (id) => coverage[id].includes("diagnosis") && typedSets.has(setKeys[id])
    );
    return NextResponse.json(
      { success: true, coverage, typed },
      { headers: { "Cache-Control": "private, max-age=300" } }
    );
  } catch (error) {
    log.error("[WSI coverage] failed:", error);
    return NextResponse.json(
      { success: false, error: "Could not load question coverage." },
      { status: 500 }
    );
  }
}
