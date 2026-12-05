// src/app/api/public/stats/route.ts
import { NextResponse } from "next/server";
import { createServiceRoleClient } from "@/shared/services/service-role-client";
import { log } from "@/shared/utils/logging";

/**
 * @swagger
 * /api/public/stats:
 *   get:
 *     summary: Landing-page counts
 *     description: Live counts behind the public stats row. Cached at the CDN for an hour, so the database is asked at most about once an hour however many people load the page.
 *     tags:
 *       - Public - Stats
 *     responses:
 *       200:
 *         description: Raw counts; a count that could not be read is null and the page keeps its fallback.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 expertQuestions: { type: integer, nullable: true }
 *                 images: { type: integer, nullable: true }
 *                 slideQuestions: { type: integer, nullable: true }
 */
export async function GET() {
  const db = createServiceRoleClient();
  const count = async (
    label: string,
    query: PromiseLike<{ count: number | null; error: { message: string } | null }>
  ) => {
    const { count: n, error } = await query;
    if (error) log.warn(`[public stats] ${label}: ${error.message}`);
    return error ? null : n;
  };

  const [expertQuestions, images, slideQuestions] = await Promise.all([
    count(
      "questions",
      db.from("questions").select("id", { count: "exact", head: true }).eq("status", "published")
    ),
    count("images", db.from("images").select("id", { count: "exact", head: true })),
    count(
      "slide questions",
      db
        .from("wsi_prewritten_questions" as never)
        .select("id", { count: "exact", head: true })
        .eq("active", true)
    ),
  ]);

  return NextResponse.json(
    { expertQuestions, images, slideQuestions },
    { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
  );
}
