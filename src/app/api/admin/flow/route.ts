import { NextResponse } from "next/server";
import { listFlowCases } from "@/features/admin/flow/flow-store";
import { requireAdmin } from "@/shared/utils/api/api-guard";

/**
 * @swagger
 * /api/admin/flow:
 *   get:
 *     summary: List the flow cytometry cases
 *     description: Every de-identified case with its title, tubes, number of gated populations and when it was last saved. Admins only.
 *     tags:
 *       - Admin - Flow
 *     responses:
 *       200:
 *         description: Array of cases
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 */
export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;
  return NextResponse.json(await listFlowCases(), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
