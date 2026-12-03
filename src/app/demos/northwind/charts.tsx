"use client";

import * as React from "react";
import { motion } from "motion/react";

type Point = { label: string; revenue: number; prevRevenue?: number };

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Smooth path through points (monotone-ish cubic). */
function smooth(pts: [number, number][]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1] ?? pts[i];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const [x3, y3] = pts[i + 2] ?? pts[i + 1];
    const t = 0.16;
    d += ` C${x1 + (x2 - x0) * t},${y1 + (y2 - y0) * t} ${x2 - (x3 - x1) * t},${y2 - (y3 - y1) * t} ${x2},${y2}`;
  }
  return d;
}

export function RevenueChart({ data, compare }: { data: Point[]; compare: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [w, setW] = React.useState(700);
  const [hover, setHover] = React.useState<number | null>(null);
  const H = 288;
  const pad = { l: 52, r: 8, t: 8, b: 26 };

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const values = data.flatMap((d) => [d.revenue, compare ? d.prevRevenue ?? 0 : 0]);
  const top = Math.ceil(Math.max(...values) / 2000) * 2000 || 2000;
  const iw = w - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (data.length === 1 ? 0 : (i / (data.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - (v / top) * ih;

  const cur = data.map((d, i) => [x(i), y(d.revenue)] as [number, number]);
  const prev = data.filter((d) => d.prevRevenue !== undefined).map((d, i) => [x(i), y(d.prevRevenue!)] as [number, number]);
  const line = smooth(cur);
  const area = `${line} L${x(data.length - 1)},${pad.t + ih} L${x(0)},${pad.t + ih} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => top * f);
  const every = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(iw / 70))));
  const key = `${data.length}-${data[0]?.label}`;

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left - pad.l;
    const i = Math.round((px / iw) * (data.length - 1));
    setHover(Math.max(0, Math.min(data.length - 1, i)));
  };

  const h = hover !== null ? data[hover] : null;

  return (
    <div ref={ref} className="relative h-72 w-full">
      <svg width={w} height={H} className="block touch-none select-none" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        <defs>
          <linearGradient id="rev-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.22} />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity={0} />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="#f0f0f0" />
            <text x={pad.l - 10} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#a3a3a3">
              ${(t / 1000).toFixed(1)}k
            </text>
          </g>
        ))}
        {data.map((d, i) =>
          i % every === 0 ? (
            <text key={d.label} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="#a3a3a3">
              {d.label}
            </text>
          ) : null
        )}
        {compare && prev.length > 1 && <path d={smooth(prev)} fill="none" stroke="#d4d4d4" strokeWidth={1.5} strokeDasharray="4 4" />}
        <motion.path key={"a" + key} d={area} fill="url(#rev-fill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} />
        <motion.path
          key={"l" + key}
          d={line}
          fill="none"
          stroke="#4f46e5"
          strokeWidth={2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="#c7d2fe" strokeDasharray="4 4" />
            <circle cx={x(hover)} cy={y(data[hover].revenue)} r={4.5} fill="#4f46e5" stroke="white" strokeWidth={2} />
          </g>
        )}
      </svg>
      {h && hover !== null && (
        <div
          className="pointer-events-none absolute top-2 rounded-xl border border-neutral-200 bg-white/95 px-3 py-2 text-xs shadow-lg backdrop-blur"
          style={{ left: Math.min(Math.max(x(hover) + 12, 0), w - 150) }}
        >
          <div className="font-medium text-neutral-900">{h.label}</div>
          <div className="mt-1 flex items-center gap-2 text-neutral-600">
            <span className="size-2 rounded-full bg-indigo-600" /> {money(h.revenue)}
          </div>
          {compare && h.prevRevenue !== undefined && (
            <div className="flex items-center gap-2 text-neutral-400">
              <span className="size-2 rounded-full bg-neutral-300" /> {money(h.prevRevenue)} prev.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Donut({ data }: { data: { name: string; value: number; color: string }[] }) {
  const total = data.reduce((a, b) => a + b.value, 0);
  const R = 80;
  const r = 58;
  const gap = 0.02;
  let acc = 0;
  const arc = (start: number, end: number) => {
    const a0 = start * Math.PI * 2 - Math.PI / 2;
    const a1 = end * Math.PI * 2 - Math.PI / 2;
    const large = end - start > 0.5 ? 1 : 0;
    const p = (rad: number, a: number) => `${88 + rad * Math.cos(a)},${88 + rad * Math.sin(a)}`;
    return `M${p(R, a0)} A${R},${R} 0 ${large} 1 ${p(R, a1)} L${p(r, a1)} A${r},${r} 0 ${large} 0 ${p(r, a0)} Z`;
  };
  return (
    <svg viewBox="0 0 176 176" className="h-full w-full">
      {data.map((d, i) => {
        const s = acc / total;
        acc += d.value;
        const e = acc / total;
        return (
          <motion.path
            key={d.name}
            d={arc(s + gap / 2, e - gap / 2)}
            fill={d.color}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
            style={{ transformOrigin: "88px 88px" }}
          />
        );
      })}
    </svg>
  );
}
