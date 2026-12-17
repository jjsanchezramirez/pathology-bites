// Copied from the FCS viewer repo (pathology-bites-fcs-viewer/lib/fcs/compensation.ts). Runs in the browser only.
// Compensation / spillover.
//
// Parses the acquisition $SPILLOVER matrix, inverts it (Gauss–Jordan), and exposes:
//   - an editable working matrix (S) plus the pristine acquired copy (origS) for reset,
//   - a per-parameter compensated value accessor,
//   - CSV import/export of the matrix.
// Editing S and recomputing the inverse is what makes live, draggable compensation possible.

import type { FcsFile } from "./types";
import { isScatterOrTime } from "./naming";

export interface Compensation {
  n: number;
  /** Spillover channel $PnN names, in matrix order. */
  names: string[];
  /** Global parameter index for each spillover channel. */
  colIdx: number[];
  /** Working (editable) spillover matrix. */
  S: number[][];
  /** Pristine copy from the file, for "reset to acquisition". */
  origS: number[][];
  /** Inverse of S (the compensation matrix). */
  inv: number[][];
}

export function buildCompensation(fcs: FcsFile): Compensation | null {
  // Standard keys, plus vendor variants: BD FACSuite/Diva exports often store the acquisition
  // matrix under ORIGINAL_SPILLOVER or a bare SPILLOVER instead of $SPILLOVER.
  const spill =
    fcs.text["$SPILLOVER"] ||
    fcs.text["$SPILL"] ||
    fcs.text["SPILL"] ||
    fcs.text["SPILLOVER"] ||
    fcs.text["ORIGINAL_SPILLOVER"];
  if (!spill) return null;
  const tokens = spill
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length);
  const n = parseInt(tokens[0], 10);
  if (!n || tokens.length < 1 + n + n * n) return null;
  const names = tokens.slice(1, 1 + n);
  const vals = tokens.slice(1 + n, 1 + n + n * n).map(Number);
  const full: number[][] = [];
  for (let r = 0; r < n; r++) full.push(vals.slice(r * n, r * n + n));

  // Compensation is a fluorescence-only operation. Some acquisition matrices list the scatter (and
  // even Time) detectors — occasionally with stray non-zero off-diagonals — but scatter is a physical
  // measurement and must never be spectrally compensated. Keep only fluorescence channels that resolve
  // to a parameter, and invert that submatrix, so scatter passes through raw and never leaks into a
  // fluorophore's compensated value either.
  const keep: number[] = [];
  const colIdx: number[] = [];
  const kept: string[] = [];
  for (let i = 0; i < n; i++) {
    const p = fcs.params.find((q) => q.name === names[i]);
    if (p && !isScatterOrTime(p.name)) {
      keep.push(i);
      colIdx.push(p.index);
      kept.push(names[i]);
    }
  }
  if (keep.length < 2) return null;
  const S = keep.map((r) => keep.map((c) => full[r][c]));
  const inv = invertMatrix(S);
  if (!inv) return null;
  return { n: keep.length, names: kept, colIdx, S, origS: S.map((r) => r.slice()), inv };
}

/** Position of a global parameter index within the spillover set, or -1. */
export function posOf(comp: Compensation, gi: number): number {
  return comp.colIdx.indexOf(gi);
}

/** Recompute the inverse after S is edited. Returns false if singular. */
export function recomputeInverse(comp: Compensation): boolean {
  const inv = invertMatrix(comp.S);
  if (!inv) return false;
  comp.inv = inv;
  return true;
}

export function resetToAcquired(comp: Compensation): void {
  comp.S = comp.origS.map((r) => r.slice());
  const inv = invertMatrix(comp.S);
  if (inv) comp.inv = inv;
}

/**
 * A value accessor for one parameter, optionally compensated.
 * Compensated value at spill-position p = Σ_k raw[colIdx[k]] · inv[k][p].
 */
export function accessor(
  fcs: FcsFile,
  comp: Compensation | null,
  gi: number,
  useComp: boolean
): (i: number) => number {
  const { data, par } = fcs;
  const on = useComp && comp && posOf(comp, gi) >= 0;
  if (!on) return (i) => data[i * par + gi];
  const pos = posOf(comp!, gi);
  const invCol = comp!.inv.map((row) => row[pos]);
  const cols = comp!.colIdx;
  const n = comp!.n;
  return (i) => {
    let s = 0;
    const base = i * par;
    for (let k = 0; k < n; k++) s += data[base + cols[k]] * invCol[k];
    return s;
  };
}

/** Gauss–Jordan inverse. Returns null if singular. */
export function invertMatrix(M: number[][]): number[][] | null {
  const n = M.length;
  const A = M.map((r, i) => r.concat(Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))));
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
    if (Math.abs(A[piv][c]) < 1e-12) return null;
    [A[c], A[piv]] = [A[piv], A[c]];
    const dv = A[c][c];
    for (let j = 0; j < 2 * n; j++) A[c][j] /= dv;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const factor = A[r][c];
      if (!factor) continue;
      for (let j = 0; j < 2 * n; j++) A[r][j] -= factor * A[c][j];
    }
  }
  return A.map((r) => r.slice(n));
}

/** Export the working matrix as CSV with a header row of channel names. */
export function matrixToCSV(comp: Compensation): string {
  const head = ["", ...comp.names].join(",");
  const rows = comp.S.map((row, i) => [comp.names[i], ...row.map((v) => v.toFixed(6))].join(","));
  return [head, ...rows].join("\n");
}

/** Parse a CSV matrix (optional header/row labels). Returns names+matrix or null. */
export function parseMatrixCSV(text: string): { names: string[]; S: number[][] } | null {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .filter((l) => l.trim().length);
  if (lines.length < 2) return null;
  const cells = lines.map((l) => l.split(",").map((c) => c.trim()));
  const first = cells[0];
  const hasHeader = first[0] === "" || isNaN(Number(first[1] ?? first[0]));
  const names = hasHeader ? first.slice(1) : first.map((_, i) => `P${i + 1}`);
  const bodyRows = hasHeader ? cells.slice(1) : cells;
  const n = names.length;
  const S: number[][] = [];
  for (const row of bodyRows) {
    const nums = (hasHeader ? row.slice(1) : row).map(Number);
    if (nums.length !== n || nums.some((x) => isNaN(x))) return null;
    S.push(nums);
  }
  if (S.length !== n) return null;
  return { names, S };
}
