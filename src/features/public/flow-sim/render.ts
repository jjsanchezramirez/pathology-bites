import { declutter, type Scale } from "./scale";
import type { EventData, Tick } from "./types";

/** Plot margins in CSS px: room for tick labels and the axis titles. */
export const M = { l: 50, r: 8, t: 8, b: 38 };

export interface AxisDef {
  title: string;
  ticks: Tick[];
  /** Remap of stored positions; null = draw them as stored. */
  scale: Scale | null;
}

export interface PlotInput {
  data: EventData;
  xi: number;
  yi: number;
  x: AxisDef;
  y: AxisDef;
  /** Events displayed on this plot (the panel's source population); null = all. */
  source: Uint8Array | null;
  /** Per event: 0 = grey, k = colours[k-1]. */
  owner: Uint8Array;
  colours: string[];
  /** Backgating highlight: these events drawn in `focusColour`, everything else faded. */
  focus: Uint8Array | null;
  focusColour: string | null;
  /** Highlighted populations: drawn again on top as big dots, in tree order. */
  big: { mask: Uint8Array; colour: string }[];
  /** Square plot size in CSS px. */
  size: number;
}

function rgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const pack = (r: number, g: number, b: number) => (255 << 24) | (b << 16) | (g << 8) | r;
const fade = (c: number, k: number) => Math.round(c + (255 - c) * k);

/** Dot plot on a white field, one CSS pixel per event bin; coloured populations over grey. */
export function drawPlot(cv: HTMLCanvasElement, p: PlotInput) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const S = p.size;
  const pw = Math.max(1, Math.floor(S - M.l - M.r));
  const ph = Math.max(1, Math.floor(S - M.t - M.b));
  cv.width = Math.round(S * dpr);
  cv.height = Math.round(S * dpr);
  const g = cv.getContext("2d")!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = "#fff";
  g.fillRect(0, 0, S, S);

  const { data, xi, yi, source, owner, focus } = p;
  const P = data.channels.length;
  const a = data.a;
  const grey = new Uint16Array(pw * ph);
  const col = new Uint8Array(pw * ph);
  const colN = new Uint16Array(pw * ph);
  const hit = focus ? new Uint16Array(pw * ph) : null;
  const lx = p.x.scale?.lut;
  const ly = p.y.scale?.lut;
  for (let e = 0; e < data.n; e++) {
    if (source && !source[e]) continue;
    const vx = a[e * P + xi];
    const vy = a[e * P + yi];
    const px = Math.min(pw - 1, (((lx ? lx[vx] : vx) * pw) / 65536) | 0);
    const py = ph - 1 - Math.min(ph - 1, (((ly ? ly[vy] : vy) * ph) / 65536) | 0);
    const i = py * pw + px;
    if (hit && focus![e] && hit[i] < 65535) hit[i]++;
    const o = owner[e];
    if (o) {
      if (o > col[i]) col[i] = o;
      if (colN[i] < 65535) colN[i]++;
    } else if (grey[i] < 65535) grey[i]++;
  }

  // Coloured dots get the same density cue as grey ones: lone events paler, dense cores darker.
  const SHADES = 6;
  const fk = focus ? 0.8 : 0;
  const shade = (c: number, k: number) => {
    const t = k / (SHADES - 1); // 0 = sparse, 1 = dense
    return t < 0.5 ? fade(c, 0.45 * (1 - 2 * t)) : Math.round(c * (1 - 0.35 * (2 * t - 1)));
  };
  const pal = p.colours.map((c) => {
    const [r, gg, b] = rgb(c);
    return Array.from({ length: SHADES }, (_, k) =>
      pack(fade(shade(r, k), fk), fade(shade(gg, k), fk), fade(shade(b, k), fk))
    );
  });
  const fc = p.focusColour ? rgb(p.focusColour) : [0, 0, 0];
  const focusPal = Array.from({ length: SHADES }, (_, k) => pack(shade(fc[0], k), shade(fc[1], k), shade(fc[2], k)));
  const greys = new Uint32Array(8);
  for (let k = 0; k < 8; k++) {
    const v = fade(Math.round(170 - k * 14), focus ? 0.6 : 0);
    greys[k] = pack(v, v, v);
  }
  const img = new ImageData(pw, ph);
  const px32 = new Uint32Array(img.data.buffer);
  const white = pack(255, 255, 255);
  for (let i = 0; i < px32.length; i++) {
    if (hit && hit[i]) px32[i] = focusPal[Math.min(SHADES - 1, Math.floor(Math.log2(hit[i]) / 1.2))];
    else if (col[i]) px32[i] = pal[col[i] - 1][Math.min(SHADES - 1, Math.floor(Math.log2(colN[i]) / 1.2))];
    else if (grey[i]) px32[i] = greys[Math.min(7, Math.floor(Math.log2(grey[i])))];
    else px32[i] = white;
  }
  g.imageSmoothingEnabled = false;
  g.drawImage(scratch(img), M.l, M.t, pw, ph);
  if (p.big.length) drawBigDots(g, p, pw, ph, dpr);

  siteFont ||= getComputedStyle(cv).fontFamily || "sans-serif";
  drawAxes(g, p.x, p.y, pw, ph, siteFont);
}

/** Highlighted events as larger round dots, at device resolution so they stay round. */
function drawBigDots(g: CanvasRenderingContext2D, p: PlotInput, pw: number, ph: number, dpr: number) {
  const W = Math.round(pw * dpr);
  const H = Math.round(ph * dpr);
  const R = 1.5 * dpr;
  // One soft-edged dot: offsets and how opaque each pixel is.
  const stamp: [number, number, number][] = [];
  const reach = Math.ceil(R);
  for (let dy = -reach; dy <= reach; dy++)
    for (let dx = -reach; dx <= reach; dx++) {
      const a = Math.min(1, R + 0.5 - Math.hypot(dx, dy));
      if (a > 0) stamp.push([dx, dy, Math.round(a * 255)]);
    }
  const img = new ImageData(W, H);
  const px = new Uint32Array(img.data.buffer);
  const { data, xi, yi, source } = p;
  const P = data.channels.length;
  const a = data.a;
  const seen = new Uint8Array(W * H);
  const lx = p.x.scale?.lut;
  const ly = p.y.scale?.lut;
  for (const { mask, colour } of p.big) {
    // Faded, big dots would still cover the population in focus.
    if (p.focus && p.focus !== mask) continue;
    const [r, gg, b] = rgb(colour);
    const fill = pack(r, gg, b) & 0xffffff;
    seen.fill(0);
    for (let e = 0; e < data.n; e++) {
      if (!mask[e] || (source && !source[e])) continue;
      const vx = a[e * P + xi];
      const vy = a[e * P + yi];
      const cx = Math.min(W - 1, (((lx ? lx[vx] : vx) * W) / 65536) | 0);
      const cy = H - 1 - Math.min(H - 1, (((ly ? ly[vy] : vy) * H) / 65536) | 0);
      if (seen[cy * W + cx]) continue;
      seen[cy * W + cx] = 1;
      for (const [dx, dy, alpha] of stamp) {
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || x >= W || y < 0 || y >= H) continue;
        const i = y * W + x;
        // Where dots overlap, the more opaque one wins.
        if (alpha >= px[i] >>> 24) px[i] = (alpha << 24) | fill;
      }
    }
  }
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(scratch(img), Math.round(M.l * dpr), Math.round(M.t * dpr));
  g.restore();
}

let spare: HTMLCanvasElement | null = null;

/** An off-screen canvas holding `img`, ready for drawImage. One is enough: it is used at once. */
function scratch(img: ImageData): HTMLCanvasElement {
  spare ??= document.createElement("canvas");
  spare.width = img.width;
  spare.height = img.height;
  spare.getContext("2d")!.putImageData(img, 0, 0);
  return spare;
}

let siteFont = "";

function drawAxes(g: CanvasRenderingContext2D, x: AxisDef, y: AxisDef, pw: number, ph: number, font: string) {
  g.strokeStyle = "#cbd5e1";
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(M.l - 0.5, M.t);
  g.lineTo(M.l - 0.5, M.t + ph + 0.5);
  g.lineTo(M.l + pw, M.t + ph + 0.5);
  g.stroke();
  g.fillStyle = "#64748b";
  g.font = `10px ${font}`;
  g.textAlign = "center";
  g.textBaseline = "top";
  for (const t of declutter(x.ticks, pw, (s) => g.measureText(s).width)) {
    const X = M.l + t.u * pw;
    g.beginPath();
    g.moveTo(X, M.t + ph);
    g.lineTo(X, M.t + ph + (t.major ? 4 : 2));
    g.stroke();
    if (t.major && t.label) g.fillText(t.label, X, M.t + ph + 6);
  }
  g.textAlign = "right";
  g.textBaseline = "middle";
  for (const t of declutter(y.ticks, ph, () => 10)) {
    const Y = M.t + ph - t.u * ph;
    g.beginPath();
    g.moveTo(M.l, Y);
    g.lineTo(M.l - (t.major ? 4 : 2), Y);
    g.stroke();
    if (t.major && t.label) g.fillText(t.label, M.l - 6, Y);
  }
  g.fillStyle = "#262626";
  g.font = `600 12px ${font}`;
  g.textAlign = "center";
  g.textBaseline = "bottom";
  g.fillText(x.title, M.l + pw / 2, M.t + ph + M.b - 2);
  g.save();
  g.translate(11, M.t + ph / 2);
  g.rotate(-Math.PI / 2);
  g.textBaseline = "middle";
  g.fillText(y.title, 0, 0);
  g.restore();
}
