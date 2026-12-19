import { NextResponse } from "next/server";
import { saveCaseSchema } from "@/features/admin/flow/case-schema";
import {
  deleteFlowCase,
  deleteFlowTube,
  publishUploadedCase,
  putTubeMap,
  putUploadedTube,
  readLibraryFile,
  saveFlowCase,
} from "@/features/admin/flow/flow-store";
import {
  publishCaseSchema,
  tubeMapSchema,
  uploadTubeSchema,
  type UploadTube,
} from "@/features/admin/flow/upload-schema";
import type { CaseDef } from "@/features/public/flow-sim/types";
import { MAP_FILE } from "@/features/public/flow-sim/map-file";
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
 *     summary: Save a flow cytometry case, or a tube's UMAP
 *     description: Saves a case's title, notes, gates and plots ({case id}/case.json). The version it replaces is kept. Refused with 409 if the case was saved since the version the edit started from. Also stores a tube's UMAP ({case id}/{tube id}/umap.p12.br), sent as {data}, the base64 of two positions per event. Admins only.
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

  const { path } = await params;
  if (path.length === 3 && path[2] === MAP_FILE) {
    const map = await parseBody(request, tubeMapSchema);
    if (map instanceof NextResponse) return map;
    const stored = await putTubeMap(path[0], path[1], map.data as string);
    if (stored === "unknown-tube") return apiError("No such tube", 404);
    if (stored === "bad-data") return apiError("The map does not match the tube", 400);
    return NextResponse.json({ stored: true });
  }
  const body = await parseBody(request, saveCaseSchema);
  if (body instanceof NextResponse) return body;
  const def = body.case as CaseDef;
  if (path.join("/") !== `${def.id}/case.json`) return apiError("Not found", 404);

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
 *     summary: Delete a flow cytometry case, or one of its tubes
 *     description: Takes a case ({case id}) or a single tube ({case id}/{tube id}) out of the library. The files are kept in a private "deleted" folder. A case's last tube cannot be deleted. Admins only.
 *     tags:
 *       - Admin - Flow
 *     parameters:
 *       - in: path
 *         name: path
 *         required: true
 *         description: The case id, or case id/tube id
 *         schema:
 *           type: string
 *         example: case-0123456789ab/tube2
 *       - in: query
 *         name: base
 *         schema:
 *           type: string
 *         description: For a tube, the saved version on screen; left out when the case was never saved
 *     responses:
 *       200:
 *         description: Deleted; for a tube, returns the case's new version
 *       400:
 *         description: It is the case's only tube
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 *       404:
 *         description: No such case or tube
 *       409:
 *         description: For a tube, the case was saved since that version
 */
/**
 * @swagger
 * /api/admin/flow/{path}:
 *   post:
 *     summary: Upload a flow cytometry case
 *     description: >-
 *       Builds a new case in two steps. POST {case id}/{tube id} stores one tube; the body holds only
 *       event values (12-bit, at most 30,000 events) and channel names from a fixed list, as the
 *       browser makes them from an FCS file. POST {case id} with the tube ids then adds the case to
 *       the library. A case id already listed, saved or deleted is refused. Admins only.
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: path
 *         required: true
 *         schema:
 *           type: string
 *         example: case-0123456789ab/tube1
 *     responses:
 *       200:
 *         description: Stored, or added to the library
 *       400:
 *         description: Not a valid tube, or a tube is missing
 *       401:
 *         description: Not signed in
 *       403:
 *         description: Not an admin
 *       409:
 *         description: The case id is already used
 */
export async function POST(request: Request, { params }: Context) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { path } = await params;
  if (path.length === 2) {
    const tube = await parseBody(request, uploadTubeSchema);
    if (tube instanceof NextResponse) return tube;
    const result = await putUploadedTube(path[0], path[1], tube as UploadTube);
    if (result === "taken") return apiError("That case id is already used", 409);
    if (result === "bad-data") return apiError("The tube's data is not valid", 400);
    return NextResponse.json({ stored: true });
  }
  if (path.length !== 1) return apiError("Not found", 404);
  const body = await parseBody(request, publishCaseSchema);
  if (body instanceof NextResponse) return body;
  const result = await publishUploadedCase(path[0], body.tubes);
  if (result === "taken") return apiError("That case id is already used", 409);
  if (result === "missing-tube") return apiError("A tube was not uploaded", 400);
  return NextResponse.json({ id: path[0] });
}

export async function DELETE(request: Request, { params }: Context) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { path } = await params;
  if (path.length === 2) {
    const tube = await deleteFlowTube(
      path[0],
      path[1],
      new URL(request.url).searchParams.get("base")
    );
    if (tube.status === "unknown-tube") return apiError("No such tube", 404);
    if (tube.status === "last-tube") return apiError("A case needs at least one tube", 400);
    if (tube.status === "conflict")
      return NextResponse.json(
        { error: "This case was saved somewhere else", version: tube.version },
        { status: 409 }
      );
    return NextResponse.json({ version: tube.version });
  }
  const result = await deleteFlowCase(path.join("/"));
  if (result === "unknown-case") return apiError("No such case", 404);
  return NextResponse.json({ deleted: true });
}
