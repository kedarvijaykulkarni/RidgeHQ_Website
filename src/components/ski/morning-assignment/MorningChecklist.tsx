"use client";

// Printable three-block morning checklist with a live "n of 9 done" count.
import { useState, type ReactNode } from "react";
import { announce } from "@/components/kit/rh";

const BLOCKS: { title: string; icon: ReactNode; tone: string; items: string[] }[] = [
  {
    title: "The night before",
    tone: "bg-accent-2/10 text-accent-2",
    icon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
    items: [
      "Tomorrow's sessions without an instructor reviewed",
      "Booking notes read for language and level requests",
      "Tomorrow's rosters checked for levels",
    ],
  },
  {
    title: "At opening, 07:30",
    tone: "bg-cta/10 text-cta",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    items: [
      "Register opened before the queue arrives",
      "Every group assigned, no session left empty",
      "QR walk-in code out at the counter",
    ],
  },
  {
    title: "Before groups leave, 09:15",
    tone: "bg-ok/10 text-ok",
    icon: <path d="m3 20 6-12 4 7 3-4 5 9z" />,
    items: [
      "Rosters printed or open on instructors' phones",
      "Unsigned waivers chased at the meeting point",
      "Walk-ins added to the roster before departure",
    ],
  },
];

export function MorningChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => Array(9).fill(false));
  const count = checked.filter(Boolean).length;

  function toggle(i: number, on: boolean) {
    const next = checked.slice();
    next[i] = on;
    setChecked(next);
    announce(`${next.filter(Boolean).length} of 9 done.`);
  }

  return (
    <div className="container-rh">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <span className="eyebrow">Pin it by the desk</span>
          <h2 id="check-title" className="section-title mt-4">
            The morning routine, in three blocks.
          </h2>
          <p className="section-lead">What to check the night before, at opening and before the groups leave the meeting point.</p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm text-ink-2">
            <span id="check-count" className="num font-semibold text-ink">
              {count}
            </span>{" "}
            of 9 done
          </p>
          <button type="button" id="print-btn" className="btn-ghost tap" onClick={() => window.print()}>
            Print checklist
          </button>
        </div>
      </div>
      <div id="checklist" className="mt-10 grid gap-4 md:grid-cols-3">
        {BLOCKS.map((b, bi) => (
          <fieldset key={b.title} className="card p-6">
            <legend className="sr-only">{b.title}</legend>
            <p className="flex items-center gap-3">
              <span className={`grid h-10 w-10 place-items-center rounded-lg ${b.tone}`} aria-hidden="true">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {b.icon}
                </svg>
              </span>
              <span className="font-semibold">{b.title}</span>
            </p>
            <ul className="mt-5 space-y-1 text-[15px] text-ink-2">
              {b.items.map((item, ii) => {
                const i = bi * 3 + ii;
                return (
                  <li key={item}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 shrink-0 accent-[oklch(50%_0.17_235)]"
                        checked={checked[i]}
                        onChange={(e) => toggle(i, e.target.checked)}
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
    </div>
  );
}
