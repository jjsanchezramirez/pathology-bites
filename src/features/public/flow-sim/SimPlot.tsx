"use client";

import { useEffect, useRef } from "react";
import type { EventData, PopDef, Pt } from "./types";

const W = 360;
const H = 320;
const ML = 46;
const MB = 30;
const MT = 8;
const MR = 8;
const PW = W - ML - MR;
const PH = H - MT - MB;

interface Props {
  data: EventData;
  x: string;
  y: string;
  /** For each event: 0 = grey, k = colour of shown[k-1]. */
  owner: Uint8Array;
  shown: PopDef[];
  /** Populations whose gate is drawn (and editable) on this plot. */
  gates: PopDef[];
  onAxes: (x: string, y: string) => void;
  onGate: (popId: string, i: number, p: Pt) => void;
  onRemove?: () => void;
}

export function SimPlot({ data, x, y, owner, shown, gates, onAxes, onGate, onRemove }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const xi = data.channels.findIndex((c) => c.id === x);
  const yi = data.channels.findIndex((c) => c.id === y);

  useEffect(() => {
    const cv = ref.current;
    if (!cv || xi < 0 || yi < 0) return;
    const dpr = 2;
    cv.width = W * dpr;
    cv.height = H * dpr;
    const g = cv.getContext("2d")!;
    g.scale(dpr, dpr);
    g.clearRect(0, 0, W, H);
    g.fillStyle = "#fff";
    g.fillRect(0, 0, W, H);
    const P = data.channels.length;
    const a = data.a;
    const px = (e: number) => ML + (a[e * P + xi] / 65535) * PW;
    const py = (e: number) => MT + PH - (a[e * P + yi] / 65535) * PH;
    // grey events first, then each shown population on top, in order
    g.fillStyle = "rgba(110,110,110,0.30)";
    for (let e = 0; e < data.n; e++) if (owner[e] === 0) g.fillRect(px(e), py(e), 1.6, 1.6);
    shown.forEach((p, k) => {
      g.fillStyle = p.color;
      for (let e = 0; e < data.n; e++) if (owner[e] === k + 1) g.fillRect(px(e), py(e), 1.8, 1.8);
    });
    // frame + ticks
    g.strokeStyle = "#334155";
    g.lineWidth = 1;
    g.strokeRect(ML, MT, PW, PH);
    g.fillStyle = "#334155";
    g.font = "10px system-ui, sans-serif";
    const cx = data.channels[xi];
    const cy = data.channels[yi];
    g.textAlign = "center";
    for (const t of cx.ticks) {
      const X = ML + t.u * PW;
      g.beginPath();
      g.moveTo(X, MT + PH);
      g.lineTo(X, MT + PH + (t.major ? 5 : 2.5));
      g.stroke();
      if (t.major && t.label) g.fillText(t.label, X, MT + PH + 16);
    }
    g.textAlign = "right";
    for (const t of cy.ticks) {
      const Y = MT + PH - t.u * PH;
      g.beginPath();
      g.moveTo(ML, Y);
      g.lineTo(ML - (t.major ? 5 : 2.5), Y);
      g.stroke();
      if (t.major && t.label) g.fillText(t.label, ML - 7, Y + 3);
    }
  }, [data, xi, yi, owner, shown]);

  const toU = (e: React.PointerEvent<SVGElement>, swap: boolean): Pt => {
    const r = (e.currentTarget.ownerSVGElement ?? (e.currentTarget as SVGSVGElement)).getBoundingClientRect();
    const u = Math.min(1, Math.max(0, (e.clientX - r.left - ML) / PW));
    const v = Math.min(1, Math.max(0, 1 - (e.clientY - r.top - MT) / PH));
    return swap ? [v, u] : [u, v];
  };

  return (
    <div className="rounded-lg border bg-white p-2">
      <div className="mb-1 flex items-center gap-2 text-xs">
        <span className="text-muted-foreground">Y</span>
        <AxisSelect data={data} value={y} onChange={(v) => onAxes(x, v)} />
        <span className="text-muted-foreground">X</span>
        <AxisSelect data={data} value={x} onChange={(v) => onAxes(v, y)} />
        {onRemove && (
          <button onClick={onRemove} className="ml-auto text-muted-foreground hover:text-foreground" aria-label="Remove plot">
            ×
          </button>
        )}
      </div>
      <div className="relative" style={{ width: W, height: H }}>
        <canvas ref={ref} style={{ width: W, height: H }} />
        <svg width={W} height={H} className="absolute left-0 top-0">
          {gates.map((p) => {
            const swap = p.x === y && p.y === x;
            const pts = p.poly.map(([u, v]) => (swap ? [v, u] : [u, v]) as Pt);
            const sx = (u: number) => ML + u * PW;
            const sy = (v: number) => MT + PH - v * PH;
            return (
              <g key={p.id}>
                <polygon
                  points={pts.map(([u, v]) => `${sx(u)},${sy(v)}`).join(" ")}
                  fill={p.color}
                  fillOpacity={0.08}
                  stroke={p.color}
                  strokeWidth={1.5}
                />
                {pts.map(([u, v], i) => (
                  <circle
                    key={i}
                    cx={sx(u)}
                    cy={sy(v)}
                    r={5}
                    fill="#fff"
                    stroke={p.color}
                    strokeWidth={2}
                    style={{ cursor: "grab", touchAction: "none" }}
                    onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
                    onPointerMove={(e) => {
                      if (e.buttons) onGate(p.id, i, toU(e, swap));
                    }}
                  />
                ))}
                <text x={sx(pts[0][0]) + 6} y={sy(pts[0][1]) - 6} fontSize={10} fill={p.color} fontWeight={600}>
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function AxisSelect({ data, value, onChange }: { data: EventData; value: string; onChange: (v: string) => void }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="rounded border bg-white px-1 py-0.5 font-medium">
      {data.channels.map((c) => (
        <option key={c.id} value={c.id}>
          {c.id}
        </option>
      ))}
    </select>
  );
}
