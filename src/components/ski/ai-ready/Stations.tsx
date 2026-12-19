"use client";

import { useState } from "react";
import { announce } from "@/components/kit/rh";

const STATION_X = [20, 160, 300, 440, 580];
const STATION_Y = [108, 84.5, 61, 37.5, 14];
const LABELS = ["Valley station", "Station 2", "Mid-station", "Station 4", "Summit"];

const STATIONS: { title: string; tag: string; ours: boolean; items: string[] }[] = [
  {
    title: "Your facts are public and consistent",
    tag: "Your website",
    ours: false,
    items: [
      "Levels, ages, meeting points and lesson times are written out on your own site, not only in a PDF",
      "Languages and prices match everywhere you're listed",
    ],
  },
  {
    title: "A guest can book where the answer sends them",
    tag: "RidgeHQ: booking widget",
    ours: true,
    items: [
      "Live places are bookable on your own website, at any hour",
      "The booking form asks for the child's level where the class needs it",
    ],
  },
  {
    title: "One record of the day",
    tag: "RidgeHQ: one operational core",
    ours: true,
    items: ["Bookings, instructors, rosters and payments live in one system, not five spreadsheets"],
  },
  {
    title: "AI proposes, a person confirms",
    tag: "RidgeHQ: confirm cards + logs",
    ours: true,
    items: ["Any AI change to your schedule waits for a staff confirm", "Every AI action is logged with who confirmed it"],
  },
  {
    title: "Your own assistant can read your day",
    tag: "RidgeHQ: MCP, Grow & Scale",
    ours: true,
    items: ["You can ask Claude or ChatGPT about today's sessions with a scoped, revocable token"],
  },
];

/** 8 ticks map onto 5 stations: two ticks per step, the summit at 8. */
export function stationStep(n: number): number {
  return n === 8 ? 4 : Math.min(4, Math.floor(n / 2));
}

/** (b) Five-station self-assessment with gondola progress. */
export function Stations() {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const n = checked.size;
  const step = stationStep(n);

  function toggle(key: string, on: boolean) {
    const next = new Set(checked);
    if (on) next.add(key);
    else next.delete(key);
    setChecked(next);
    const s = stationStep(next.size);
    announce(`${next.size} of 8. ${LABELS[s]}.`);
  }

  return (
    <div className="card p-6 lg:col-span-8" aria-labelledby="stations-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 id="stations-title" className="font-semibold">
          Five stations to the top
        </h3>
        <p className="text-[13px] text-ink-2">
          <span id="st-score" className="num font-semibold text-ink">
            {n}
          </span>{" "}
          of 8 · <span id="st-label">{LABELS[step]}</span>
        </p>
      </div>
      <svg viewBox="0 0 600 120" className="mt-4 w-full" role="img" aria-labelledby="gondola-desc">
        <desc id="gondola-desc">
          A gondola line climbing from the valley to the summit through five stations. The cabin moves up one step for each item you tick.
        </desc>
        <path d="M20 108 L580 14" stroke="#c8d0da" strokeWidth="2" fill="none" />
        <g fill="#ffffff" stroke="#5e6e80" strokeWidth="1.5">
          <circle cx="20" cy="108" r="6" />
          <circle cx="160" cy="84.5" r="6" />
          <circle cx="300" cy="61" r="6" />
          <circle cx="440" cy="37.5" r="6" />
          <circle cx="580" cy="14" r="6" />
        </g>
        <g fontFamily="JetBrains Mono" fontSize="11" fill="#5e6e80">
          <text x="20" y="96" textAnchor="middle">
            1
          </text>
          <text x="160" y="73" textAnchor="middle">
            2
          </text>
          <text x="300" y="49" textAnchor="middle">
            3
          </text>
          <text x="440" y="26" textAnchor="middle">
            4
          </text>
          <text x="572" y="34" textAnchor="end">
            5
          </text>
        </g>
        <g id="cabin" style={{ transition: "transform .4s ease-out" }} transform={`translate(${STATION_X[step]} ${STATION_Y[step]})`}>
          <line x1="0" y1="0" x2="0" y2="8" stroke="#0B0D12" strokeWidth="1.5" />
          <rect x="-11" y="8" width="22" height="16" rx="4" fill="oklch(55% 0.18 55)" />
          <rect x="-7" y="11" width="14" height="6" rx="1.5" fill="#fff" opacity=".85" />
        </g>
      </svg>
      <ol id="stations" className="mt-4 space-y-3">
        {STATIONS.map((st, si) => (
          <li key={st.title} className="rounded-lg border border-line p-4">
            <p className="flex flex-wrap items-center gap-2 text-[14px] font-semibold">
              <span className="num text-accent">{si + 1}</span>
              {st.title}
              <span
                className={
                  st.ours
                    ? "rounded-full bg-ok/10 px-2 py-0.5 text-[11px] font-medium text-ok-text"
                    : "rounded-full bg-soft px-2 py-0.5 text-[11px] font-medium text-ink-3"
                }
              >
                {st.tag}
              </span>
            </p>
            {st.items.map((item, ii) => {
              const key = `${si}-${ii}`;
              return (
                <label
                  key={key}
                  className={`${ii === 0 ? "mt-2 " : ""}flex min-h-11 cursor-pointer items-start gap-3 text-[14px] text-ink-2`}
                >
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 shrink-0 accent-[oklch(50%_0.17_235)]"
                    checked={checked.has(key)}
                    onChange={(e) => toggle(key, e.target.checked)}
                  />
                  {item}
                </label>
              );
            })}
          </li>
        ))}
      </ol>
    </div>
  );
}
