import { NextResponse } from "next/server";
import { getFileContent } from "@/shared/services/r2-storage";
import { requireAdmin } from "@/shared/utils/api/api-guard";

// The flow viewer's cases live in the private bucket (no domain, no r2.dev URL), so their bytes
// pass through here, behind the admin check. Files are about 1 MB at most.
const BUCKET = "pathology-bites-sources";
const PREFIX = "cases/flow/library/";
const FILE =
  /^(index\.json|(lbcl|case-[0-9a-f]{12})\/(case\.json|tube\d{1,2}\/(channels\.json|events\.u16)))$/;

/**
 * @swagger
 * /api/admin/flow/{path}:
 *   get:
 *     summary: Get a flow cytometry case file
 *     description: Returns one file of the de-identified flow cytometry library (case index, saved gates, channel list or event data). Admins only.
 *     tags:
 *       - Admin - Flow
 *     parameters:
 *       - in: path
 *         name: path
 *         required: true
 *         schema:
 *           type: string
 *         example: lbcl/tube1/channels.json
 *     responses:
 *       200:
 *         description: The file (JSON, or little-endian uint16 event data)
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 *       404:
 *         description: No such file
 */
export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const path = (await params).path.join("/");
  const body = FILE.test(path) ? await getFileContent(BUCKET, PREFIX + path) : null;
  if (!body) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return new NextResponse(Buffer.from(body), {
    headers: {
      "Content-Type": path.endsWith(".json") ? "application/json" : "application/octet-stream",
      "Cache-Control": "private, no-store",
    },
  });
}
