/**
 * The entity names the typed-answer box autocompletes from: every KB diagnosis,
 * category and syndrome with its synonyms. Names only; the answer key never
 * leaves the server.
 */
import { NextResponse } from "next/server";

import { loadTypedLexicon } from "@/features/user/wsi-questions/server/wsi-typed";
import { lexiconSearchItems } from "@/features/user/wsi-questions/utils/wsi-typed-answer";
import { log } from "@/shared/utils/logging";

/**
 * @swagger
 * /api/user/wsi-questions/typed-lexicon:
 *   get:
 *     summary: Entity names for the typed-answer autocomplete
 *     description: Every knowledge-base diagnosis, category and syndrome name with its synonyms, as {id, name, aliases}. Requires authentication.
 *     tags:
 *       - User - WSI Questions
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lexicon version and name list
 *       503:
 *         description: The lexicon has not been loaded yet
 */
export async function GET() {
  try {
    const loaded = await loadTypedLexicon();
    if (!loaded) {
      return NextResponse.json(
        { success: false, error: "Typed answers are not available right now." },
        { status: 503 }
      );
    }
    return NextResponse.json(
      {
        success: true,
        version: loaded.lexicon.version,
        items: lexiconSearchItems(loaded.lexicon),
      },
      { headers: { "Cache-Control": "private, max-age=86400" } }
    );
  } catch (error) {
    log.error("[WSI typed lexicon] failed:", error);
    return NextResponse.json(
      { success: false, error: "Could not load the name list." },
      { status: 500 }
    );
  }
}
