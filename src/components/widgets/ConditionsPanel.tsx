import type { ReactNode } from "react";
import { AppWindow } from "./app";

export interface ConditionsSession {
  label: string;
  from: number;
  to: number;
  color: string;
}

const X0 = 36;
const X1 = 584;
const Y0 = 18;
const Y1 = 132;

/** Marine conditions beside the day's sessions, with the business's own limit checked. */
export function ConditionsPanel({
  id,
  place,
  summary,
  tide,
  maxTide,
  low,
  high,
  description,
  sessions,
  wind,
  flaggedHour,
  rule,
}: {
  id: string;
  place: string;
  summary: [label: string, value: string][];
  /** Tide height in metres at an hour of the day. */
  tide: (hour: number) => number;
  maxTide: number;
  low: { hour: number; label: string };
  high: { hour: number; label: string };
  /** Text version of the chart. */
  description: string;
  sessions: ConditionsSession[];
  wind: [hour: string, knots: number][];
  flaggedHour?: string;
  rule: ReactNode;
}) {
  const start = 6;
  const end = 22;
  const x = (t: number) => X0 + ((t - start) / (end - start)) * (X1 - X0);
  const y = (m: number) => Y1 - (m / maxTide) * (Y1 - Y0);
  const line = Array.from({ length: (end - start) * 4 + 1 }, (_, i) => {
    const t = start + i / 4;
    return `${i ? "L" : "M"}${x(t).toFixed(1)} ${y(tide(t)).toFixed(1)}`;
  }).join("");
  return (
    <AppWindow id={id} title={`Conditions · ${place}`} meta="Marine data via Stormglass · updated hourly">
      <div className="rounded-xl border border-app-border bg-white p-4">
        <dl className="grid grid-cols-3 gap-2 text-center">
          {summary.map(([k, v]) => (
            <div key={k} className="rounded-lg bg-app-bg p-2">
              <dt className="text-[11px] text-app-muted">{k}</dt>
              <dd className="num text-[13px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <svg viewBox="0 0 600 190" className="mt-4 w-full" role="img" aria-label={description}>
          <defs>
            <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#007a70" stopOpacity=".2" />
              <stop offset="1" stopColor="#007a70" stopOpacity="0" />
            </linearGradient>
          </defs>
          {sessions.map((s) => (
            <g key={s.label}>
              <rect x={x(s.from)} y={Y0} width={x(s.to) - x(s.from)} height={Y1 - Y0} fill={s.color} opacity=".06" />
              <rect x={x(s.from)} y={Y1 + 6} width={x(s.to) - x(s.from) - 2} height="7" rx="3.5" fill={s.color} />
              <text x={x(s.from) + 2} y={Y1 + 28} fontSize="12" fill="#4b5968">
                {s.label}
              </text>
            </g>
          ))}
          <path d={`${line}L${x(end)} ${Y1}L${x(start)} ${Y1}Z`} fill={`url(#${id}-fill)`} />
          <path d={line} fill="none" stroke="#007a70" strokeWidth="2" />
          <g fontSize="12" fill="#4b5968" textAnchor="middle">
            {[6, 10, 14, 18, 22].map((t) => (
              <text key={t} x={x(t)} y="186">
                {String(t).padStart(2, "0")}:00
              </text>
            ))}
            {[low, high].map((p) => (
              <g key={p.label}>
                <text x={x(p.hour)} y={y(tide(p.hour)) - 8}>
                  {p.label}
                </text>
                <circle cx={x(p.hour)} cy={y(tide(p.hour))} r="3.5" fill="#007a70" />
              </g>
            ))}
          </g>
        </svg>
        <ul className="num mt-2 grid gap-1 text-center text-[12px]" style={{ gridTemplateColumns: `repeat(${wind.length}, 1fr)` }} aria-label="Wind forecast">
          {wind.map(([h, kn]) => (
            <li key={h} className={`rounded py-1.5 ${h === flaggedHour ? "bg-st-warning/10 text-st-warning-text" : "bg-app-bg"}`}>
              {h}
              <span className="block font-semibold">{kn} kn</span>
            </li>
          ))}
        </ul>
        <div className="mt-4">{rule}</div>
      </div>
    </AppWindow>
  );
}
