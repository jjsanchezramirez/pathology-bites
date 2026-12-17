/**
 * Where to fetch a case file. Cases name their data by a path under /data/flow-sim/; the files
 * are in the private bucket and come through the admin-only route.
 */
export const flowDataUrl = (path: string) => path.replace(/^\/data\/flow-sim\//, "/api/admin/flow/");
