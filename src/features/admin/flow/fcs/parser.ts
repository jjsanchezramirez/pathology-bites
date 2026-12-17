// Copied from the FCS viewer repo (pathology-bites-fcs-viewer/lib/fcs/parser.ts). Runs in the browser only.
// FCS 2.0 / 3.0 / 3.1 parser.
//
// Improvements over the reference prototype:
//   - Per-parameter $PnB bit widths (no assumption that all channels share a width).
//   - Integer bit-masking to the parameter's $PnR range (fixes e.g. 10-bit data stored in 16-bit words).
//   - $PnE log-amplifier decoding to true linear intensities (older analog instruments).
//   - $PnG gain recovery for linear parameters.
//   - $NEXTDATA multi-dataset chaining.
//   - Fast typed-array read paths for the common little-endian float/int cases
//     (no per-value DataView calls → does not freeze on millions of events).
//   - Correct TEXT parsing with doubled-delimiter escaping.
//
// Everything is dependency-free so it runs identically in the browser, a Web Worker, or Node.

import type { FcsFile, FcsParameter, FcsDataType } from "./types";

const NATIVE_LE = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;

/** Parse every dataset in the file (follows $NEXTDATA). Almost always length 1. */
export function parseAllFCS(buf: ArrayBuffer): FcsFile[] {
  const out: FcsFile[] = [];
  const seen = new Set<number>();
  let base = 0;
  let index = 0;
  // Bounded loop; $NEXTDATA cycles or nonsense values terminate cleanly.
  while (base >= 0 && base < buf.byteLength && !seen.has(base) && index < 64) {
    seen.add(base);
    const { file, nextData } = parseDataset(buf, base, index);
    out.push(file);
    index++;
    if (!nextData || nextData <= 0) break;
    base = nextData;
  }
  // Backfill the discovered count now that we know it.
  for (const f of out) f.datasetCount = out.length;
  return out;
}

/** Parse the first (usually only) dataset. */
export function parseFCS(buf: ArrayBuffer): FcsFile {
  const all = parseAllFCS(buf);
  return all[0];
}

const latin1 = new TextDecoder("latin1");

function parseDataset(
  buf: ArrayBuffer,
  base: number,
  datasetIndex: number
): { file: FcsFile; nextData: number } {
  const bytes = new Uint8Array(buf);
  const asc = (s: number, e: number) => latin1.decode(bytes.subarray(s, e));
  const warnings: string[] = [];

  const version = asc(base, base + 6);
  if (!/FCS\d/.test(version)) {
    throw new Error(
      `Not an FCS file — expected an "FCS3.x" signature but found "${version.replace(/[^\x20-\x7e]/g, "?")}".`
    );
  }

  const headerInt = (s: number, e: number) => {
    const v = parseInt(asc(s, e).trim() || "0", 10);
    return isNaN(v) ? 0 : v;
  };
  // HEADER offset fields are relative to the start of this dataset (base).
  const txtStart = headerInt(base + 10, base + 18) + base;
  const txtEnd = headerInt(base + 18, base + 26) + base;
  let datStart = headerInt(base + 26, base + 34);
  let datEnd = headerInt(base + 34, base + 42);

  if (txtEnd <= txtStart) {
    throw new Error("FCS TEXT segment offsets are invalid (empty or reversed).");
  }

  // ---- TEXT segment ----
  const delim = asc(txtStart, txtStart + 1);
  const raw = asc(txtStart + 1, txtEnd + 1);
  const text = tokenizeText(raw, delim);

  const numKw = (k: string, d = 0) => {
    const v = text[k];
    if (v == null) return d;
    const n = parseFloat(v.trim());
    return isNaN(n) ? d : n;
  };

  // Large files put real data offsets in TEXT (header fields are 0).
  if (!datStart && text["$BEGINDATA"]) datStart = parseInt(text["$BEGINDATA"].trim(), 10) || 0;
  if (!datEnd && text["$ENDDATA"]) datEnd = parseInt(text["$ENDDATA"].trim(), 10) || 0;

  const par = Math.trunc(numKw("$PAR", 0));
  const tot = Math.trunc(numKw("$TOT", 0));
  if (par <= 0) throw new Error("FCS file declares no parameters ($PAR missing or zero).");

  const mode = (text["$MODE"] || "L").trim().toUpperCase();
  if (mode !== "L") {
    throw new Error(
      `This file uses $MODE=${mode}. Only list-mode (L) data is supported; histogram-mode files are legacy and rare.`
    );
  }

  const datatype = ((text["$DATATYPE"] || "F").trim().toUpperCase() as FcsDataType) || "F";
  const byteord = (text["$BYTEORD"] || "1,2,3,4").trim();
  const bigEndian = /^4\s*,\s*3/.test(byteord) || byteord === "4,3,2,1" || byteord === "2,1";

  // ---- parameter metadata ----
  const params: FcsParameter[] = [];
  for (let p = 1; p <= par; p++) {
    const name = (text[`$P${p}N`] || `P${p}`).trim();
    const stain = (text[`$P${p}S`] || "").trim();
    const range = parseFloat(text[`$P${p}R`] || "262144") || 262144;
    const bits = parseInt(text[`$P${p}B`] || "32", 10) || 32;
    const eStr = text[`$P${p}E`] || "0,0";
    const eParts = eStr.split(",").map((x) => parseFloat(x.trim()));
    const amp: [number, number] = [eParts[0] || 0, eParts[1] || 0];
    const gain = parseFloat(text[`$P${p}G`] || "1") || 1;
    const voltage = text[`$P${p}V`] != null ? parseFloat(text[`$P${p}V`]) : null;
    const displayHintRaw = (text[`P${p}DISPLAY`] || "").trim().toUpperCase();
    const displayHint = displayHintRaw === "LOG" ? "LOG" : displayHintRaw === "LIN" ? "LIN" : "";

    // Effective linear full-scale after decoding, used for default axis ranges.
    let displayMax: number;
    if (amp[0] > 0) {
      const f2 = amp[1] > 0 ? amp[1] : 1;
      displayMax = f2 * Math.pow(10, amp[0]);
    } else {
      displayMax = range / (gain || 1);
    }

    params.push({
      index: p - 1,
      name,
      stain,
      range,
      bits,
      amp,
      gain,
      voltage: voltage != null && !isNaN(voltage) ? voltage : null,
      displayMax,
      displayHint,
    });
  }

  // ---- resolve data segment ----
  if (!datStart || !datEnd || datEnd < datStart) {
    throw new Error(
      "FCS data segment offsets could not be resolved (missing $BEGINDATA/$ENDDATA)."
    );
  }
  if (datEnd >= buf.byteLength) datEnd = buf.byteLength - 1;

  const data = readEvents(buf, datStart, datEnd, params, tot, par, datatype, bigEndian, warnings);

  const nextData = Math.trunc(numKw("$NEXTDATA", 0));
  if (nextData > 0 && datasetIndex === 0) {
    warnings.push(
      "File contains multiple datasets ($NEXTDATA); each is loaded as a separate sample."
    );
  }

  const file: FcsFile = {
    version: version.trim(),
    text,
    params,
    par,
    tot,
    data,
    datatype,
    bigEndian,
    timestep: numKw("$TIMESTEP", 0),
    cyt: (text["$CYT"] || "").trim(),
    datasetIndex,
    datasetCount: 1,
    warnings,
  };
  return { file, nextData };
}

/**
 * Tokenize an FCS TEXT segment into a keyword map, honoring the FCS rule that a
 * delimiter character inside a value is escaped by doubling it.
 */
function tokenizeText(raw: string, delim: string): Record<string, string> {
  const tokens: string[] = [];
  let cur = "";
  let i = 0;
  const n = raw.length;
  while (i < n) {
    const ch = raw[i];
    if (ch === delim) {
      if (raw[i + 1] === delim) {
        // Escaped literal delimiter.
        cur += delim;
        i += 2;
        continue;
      }
      tokens.push(cur);
      cur = "";
      i += 1;
      continue;
    }
    cur += ch;
    i += 1;
  }
  if (cur.length) tokens.push(cur);

  const map: Record<string, string> = {};
  for (let k = 0; k + 1 < tokens.length; k += 2) {
    const key = tokens[k].trim().toUpperCase();
    if (key) map[key] = tokens[k + 1];
  }
  return map;
}

/** Smallest bitmask that covers [0, range); strips garbage high bits from padded integers. */
function bitmaskFor(range: number, bits: number): number {
  if (bits >= 32) return 0xffffffff;
  const storageMask = ((1 << bits) - 1) >>> 0;
  if (range <= 1) return storageMask;
  let need = 0;
  while (1 << need < range) need++;
  const rangeMask = need >= 32 ? 0xffffffff : ((1 << need) - 1) >>> 0;
  return Math.min(storageMask, rangeMask) >>> 0;
}

/** Build a per-parameter value decoder: log-amp decode, or gain-corrected linear. */
function decoderFor(p: FcsParameter): (raw: number) => number {
  if (p.amp[0] > 0) {
    const decades = p.amp[0];
    const f2 = p.amp[1] > 0 ? p.amp[1] : 1;
    const R = p.range > 0 ? p.range : 262144;
    return (raw) => f2 * Math.pow(10, (decades * raw) / R);
  }
  const g = p.gain || 1;
  return g === 1 ? (raw) => raw : (raw) => raw / g;
}

function readEvents(
  buf: ArrayBuffer,
  datStart: number,
  datEnd: number,
  params: FcsParameter[],
  tot: number,
  par: number,
  datatype: FcsDataType,
  bigEndian: boolean,
  warnings: string[]
): Float32Array {
  if (datatype === "A") {
    throw new Error(
      "ASCII-mode ($DATATYPE=A) FCS files are not yet supported. This is a rare legacy format; please export as binary."
    );
  }

  const widths = params.map((p) => (datatype === "F" ? 32 : datatype === "D" ? 64 : p.bits));
  const uniformWidth = widths.every((w) => w === widths[0]) ? widths[0] : 0;
  const stride = widths.reduce((a, w) => a + w / 8, 0);
  const needBytes = stride * tot;
  const haveBytes = datEnd - datStart + 1;
  if (needBytes > haveBytes + 8) {
    warnings.push(
      `Data segment is shorter than expected (${haveBytes} bytes for ${tot} events × ${par} params); reading what is present.`
    );
  }
  const nEvents = Math.min(tot, Math.floor(haveBytes / stride) || tot);
  const out = new Float32Array(nEvents * par);
  const decoders = params.map(decoderFor);
  const masks = params.map((p) => (datatype === "I" ? bitmaskFor(p.range, p.bits) : 0));
  const linearNoop = datatype === "F" && params.every((p) => p.amp[0] === 0 && (p.gain || 1) === 1);

  // ---- Fast path: uniform width, little-endian on a little-endian host ----
  if (uniformWidth && !bigEndian && NATIVE_LE) {
    const seg = buf.slice(datStart, datStart + nEvents * (uniformWidth / 8) * par);
    if (datatype === "F" && uniformWidth === 32) {
      const raw = new Float32Array(seg);
      if (linearNoop) return raw.length === out.length ? raw : out.map((_, i) => raw[i]);
      for (let i = 0; i < out.length; i++) out[i] = decoders[i % par](raw[i]);
      return out;
    }
    if (datatype === "D" && uniformWidth === 64) {
      const raw = new Float64Array(seg);
      for (let i = 0; i < out.length; i++) out[i] = decoders[i % par](raw[i]);
      return out;
    }
    if (datatype === "I" && (uniformWidth === 16 || uniformWidth === 32 || uniformWidth === 8)) {
      const raw =
        uniformWidth === 16
          ? new Uint16Array(seg)
          : uniformWidth === 32
            ? new Uint32Array(seg)
            : new Uint8Array(seg);
      for (let i = 0; i < out.length; i++) {
        const p = i % par;
        out[i] = decoders[p]((raw[i] & masks[p]) >>> 0);
      }
      return out;
    }
  }

  // ---- General path: DataView, per value; handles big-endian, mixed widths, 24-bit ----
  const dv = new DataView(buf, datStart, Math.min(haveBytes, buf.byteLength - datStart));
  const little = !bigEndian;
  const byteOffsets: number[] = [];
  {
    let o = 0;
    for (let p = 0; p < par; p++) {
      byteOffsets.push(o);
      o += widths[p] / 8;
    }
  }
  for (let e = 0; e < nEvents; e++) {
    const evBase = e * stride;
    for (let p = 0; p < par; p++) {
      const off = evBase + byteOffsets[p];
      let v: number;
      if (datatype === "F") v = dv.getFloat32(off, little);
      else if (datatype === "D") v = dv.getFloat64(off, little);
      else {
        // integer of widths[p] bits
        const w = widths[p];
        if (w === 8) v = dv.getUint8(off);
        else if (w === 16) v = dv.getUint16(off, little);
        else if (w === 32) v = dv.getUint32(off, little) >>> 0;
        else if (w === 24) {
          const b0 = dv.getUint8(off),
            b1 = dv.getUint8(off + 1),
            b2 = dv.getUint8(off + 2);
          v = little ? b0 | (b1 << 8) | (b2 << 16) : (b0 << 16) | (b1 << 8) | b2;
        } else {
          // arbitrary bit width fallback: read enough bytes, big/little assembled
          v = readArbitraryInt(dv, off, w, little);
        }
        v = (v & masks[p]) >>> 0;
      }
      out[e * par + p] = decoders[p](v);
    }
  }
  return out;
}

function readArbitraryInt(dv: DataView, off: number, bits: number, little: boolean): number {
  const nBytes = Math.ceil(bits / 8);
  let v = 0;
  if (little) {
    for (let i = nBytes - 1; i >= 0; i--) v = v * 256 + dv.getUint8(off + i);
  } else {
    for (let i = 0; i < nBytes; i++) v = v * 256 + dv.getUint8(off + i);
  }
  return v;
}
