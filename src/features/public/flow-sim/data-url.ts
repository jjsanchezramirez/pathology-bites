const LOCAL = "/data/flow-sim/";

/**
 * Where to fetch a case file. Cases name their data by its local path (gitignored
 * public/data/flow-sim/, which Save writes to); the deployed site has no such folder and reads
 * the same files from the private bucket through the admin-only route.
 */
export function flowDataUrl(path: string, production = process.env.NODE_ENV === "production"): string {
  return production && path.startsWith(LOCAL) ? `/api/admin/flow/${path.slice(LOCAL.length)}` : path;
}
