import { NextResponse } from "next/server";
import { saveCaseSchema } from "@/features/admin/flow/case-schema";
import { deleteFlowCase, readLibraryFile, saveFlowCase } from "@/features/admin/flow/flow-store";
import type { CaseDef } from "@/features/public/flow-sim/types";
import { requireAdmin } from "@/shared/utils/api/api-guard";
import { apiError, parseBody } from "@/shared/utils/api/parse-body";

type Context = { params: Promise<{ path: string[] }> };

/**
 * @swagger
 * /api/admin/flow/{path}:
 *   get:
 *     summary: Get a flow cytometry case file
 *     description: Returns one file of the de-identified flow cytometry library (case index, saved gates, channel list or event data). The X-Flow-Version header carries the file's version, to send back when saving. Admins only.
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
 *         description: The file (JSON, or event data)
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 *       404:
 *         description: No such file
 */
export async function GET(request: Request, { params }: Context) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  // The bucket is private, so the bytes pass through here. Files are about 1 MB at most.
  const path = (await params).path.join("/");
  const file = await readLibraryFile(path);
  if (!file) return apiError("Not found", 404);

  return new NextResponse(Buffer.from(file.body), {
    headers: {
      "Content-Type": path.endsWith(".json") ? "application/json" : "application/octet-stream",
      "Cache-Control": "private, no-store",
      "X-Flow-Version": file.version,
      // Stored compressed; the browser unpacks it.
      ...(path.endsWith(".br") && { "Content-Encoding": "br" }),
    },
  });
}

/**
 * @swagger
 * /api/admin/flow/{path}:
 *   put:
 *     summary: Save a flow cytometry case
 *     description: Saves a case's title, notes, gates and plots ({case id}/case.json). The version it replaces is kept. Refused with 409 if the case was saved since the version the edit started from. Admins only.
 *     tags:
 *       - Admin - Flow
 *     parameters:
 *       - in: path
 *         name: path
 *         required: true
 *         schema:
 *           type: string
 *         example: lbcl/case.json
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               base:
 *                 type: string
 *                 nullable: true
 *                 description: Version the edit started from; null for a case never saved
 *               case:
 *                 type: object
 *     responses:
 *       200:
 *         description: Saved; returns the new version
 *       400:
 *         description: Not a valid case
 *       403:
 *         description: Not an admin
 *       404:
 *         description: No such case
 *       409:
 *         description: Saved by someone else in the meantime; returns the current version
 */
export async function PUT(request: Request, { params }: Context) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const body = await parseBody(request, saveCaseSchema);
  if (body instanceof NextResponse) return body;
  const def = body.case as CaseDef;
  if ((await params).path.join("/") !== `${def.id}/case.json`) return apiError("Not found", 404);

  const result = await saveFlowCase(def, body.base ?? null);
  if (result.status === "unknown-case")
    return apiError("No such case, or its tubes do not match", 404);
  if (result.status === "conflict") {
    return NextResponse.json(
      { error: "This case was saved somewhere else", version: result.version },
      { status: 409 }
    );
  }
  return NextResponse.json({ version: result.version });
}

/**
 * @swagger
 * /api/admin/flow/{path}:
 *   delete:
 *     summary: Delete a flow cytometry case
 *     description: Takes a case out of the library. Its files are kept in a private "deleted" folder. Admins only.
 *     tags:
 *       - Admin - Flow
 *     parameters:
 *       - in: path
 *         name: path
 *         required: true
 *         description: The case id
 *         schema:
 *           type: string
 *         example: case-0123456789ab
 *     responses:
 *       200:
 *         description: Deleted
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 *       404:
 *         description: No such case
 */
export async function DELETE(request: Request, { params }: Context) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const result = await deleteFlowCase((await params).path.join("/"));
  if (result === "unknown-case") return apiError("No such case", 404);
  return NextResponse.json({ deleted: true });
}
