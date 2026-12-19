"use client";

import { useState, type ReactNode } from "react";
import { announce } from "@/components/kit/rh";

const GROUPS: { legend: string; tone: string; icon: ReactNode; items: string[] }[] = [
  {
    legend: "Lessons",
    tone: "grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent",
    icon: <path d="m3 20 6-12 4 7 3-4 5 9z" />,
    items: ["Levels explained, with what a child must already do", "Minimum age per lesson type", "Group size and private options"],
  },
  {
    legend: "The day",
    tone: "grid h-10 w-10 place-items-center rounded-lg bg-cta/10 text-cta",
    icon: (
      <>
        <path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    items: ["Meeting points, by name, with how to find them", "Morning and afternoon lesson times", "Whether lift passes are included (usually not)"],
  },
  {
    legend: "Booking",
    tone: "grid h-10 w-10 place-items-center rounded-lg bg-ok/10 text-ok",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    items: ["Languages taught, as plain words", "Prices in your currency, with what's included", "Cancellation and change terms"],
  },
];

/** Public facts sheet: a printable 9-item checklist with a live count. */
export function FactsChecklist({ intro }: { intro: ReactNode }) {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());

  function toggle(key: string, on: boolean) {
    const next = new Set(checked);
    if (on) next.add(key);
    else next.delete(key);
    setChecked(next);
    announce(`${next.size} of 9 published.`);
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {intro}
        <div className="flex items-center gap-4">
          <p className="text-sm text-ink-2">
            <span id="fact-count" className="num font-semibold text-ink">
              {checked.size}
            </span>{" "}
            of 9 published
          </p>
          <button type="button" id="print-btn" className="btn-ghost tap" onClick={() => window.print()}>
            Print checklist
          </button>
        </div>
      </div>
      <div id="facts" className="mt-10 grid gap-4 md:grid-cols-3">
        {GROUPS.map((g, gi) => (
          <fieldset key={g.legend} className="card p-6">
            <legend className="sr-only">{g.legend}</legend>
            <p className="flex items-center gap-3">
              <span className={g.tone} aria-hidden="true">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {g.icon}
                </svg>
              </span>
              <span className="font-semibold">{g.legend}</span>
            </p>
            <ul className="mt-5 space-y-1 text-[15px] text-ink-2">
              {g.items.map((item, ii) => {
                const key = `${gi}-${ii}`;
                return (
                  <li key={key}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 shrink-0 accent-[oklch(50%_0.17_235)]"
                        checked={checked.has(key)}
                        onChange={(e) => toggle(key, e.target.checked)}
                      />
                      {item}
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
    </>
  );
}
