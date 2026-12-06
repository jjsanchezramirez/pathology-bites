/**
 * Which slides have a stored (pre-written, fact-checked) question, and for which
 * kinds. The slide-question page draws only from these, since questions are no
 * longer written on demand.
 */
import { NextResponse } from "next/server";

import { listPrewrittenCoverage } from "@/features/user/wsi-questions/server/wsi-prewritten";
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
 *         description: Map of slide id to available kinds (diagnosis, ihc, molecular)
 *       500:
 *         description: Coverage could not be loaded
 */
export async function GET() {
  try {
    const coverage = await listPrewrittenCoverage();
    return NextResponse.json(
      { success: true, coverage },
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
