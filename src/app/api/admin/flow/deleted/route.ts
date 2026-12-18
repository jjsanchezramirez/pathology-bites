import { NextResponse } from "next/server";
import { eraseDeletedFlow, listDeletedFlow } from "@/features/admin/flow/deleted-store";
import { requireAdmin } from "@/shared/utils/api/api-guard";
import { apiError } from "@/shared/utils/api/parse-body";

/**
 * @swagger
 * /api/admin/flow/deleted:
 *   get:
 *     summary: List deleted flow cytometry cases and tubes
 *     description: Cases and tubes that were deleted from the library but whose files are still kept. Admins only.
 *     tags:
 *       - Admin - Flow
 *     responses:
 *       200:
 *         description: Array of deleted cases and tubes, latest first
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 */
export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;
  return NextResponse.json(await listDeletedFlow(), {
    headers: { "Cache-Control": "private, no-store" },
  });
}

/**
 * @swagger
 * /api/admin/flow/deleted:
 *   delete:
 *     summary: Permanently delete a flow cytometry case or tube
 *     description: Erases the kept files and the edit history of a case or tube that was already deleted from the library. Cannot be undone. Admins only.
 *     tags:
 *       - Admin - Flow
 *     parameters:
 *       - in: query
 *         name: case
 *         required: true
 *         schema:
 *           type: string
 *         example: case-0123456789ab
 *       - in: query
 *         name: tube
 *         schema:
 *           type: string
 *         description: Only this tube; left out for a whole deleted case
 *     responses:
 *       200:
 *         description: Erased
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 *       404:
 *         description: No such deleted case or tube
 *       409:
 *         description: It is still in the library
 */
export async function DELETE(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;
  const query = new URL(request.url).searchParams;
  const result = await eraseDeletedFlow(query.get("case") ?? "", query.get("tube"));
  if (result === "unknown") return apiError("No such deleted case or tube", 404);
  if (result === "in-library") return apiError("It is still in the library", 409);
  return NextResponse.json({ erased: true });
}
