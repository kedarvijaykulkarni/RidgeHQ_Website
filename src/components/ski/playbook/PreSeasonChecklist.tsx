"use client";

import { useState, type ReactNode } from "react";
import { announce } from "@/components/kit/rh";

const GROUPS: { legend: string; iconClass: string; icon: ReactNode; items: string[] }[] = [
  {
    legend: "Sell",
    iconClass: "bg-cta/10 text-cta",
    icon: (
      <>
        <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6" />
        <circle cx="10" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </>
    ),
    items: [
      "Winter season set up in the catalogue, with lesson products and dated course variants",
      "Booking widget on your own website, with deposit or full payment chosen",
      "Partner hotels set up with their commission rule",
      "Desk register tested with a walk-in sale and a close",
    ],
  },
  {
    legend: "Run",
    iconClass: "bg-accent/10 text-accent",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    items: [
      "Minimum level set on every group product that needs one",
      "Every instructor invited, with their languages on their profile",
      "A standard week built once, then cloned forward",
      "Fee groups set, so no session is missing a rate",
    ],
  },
  {
    legend: "Keep",
    iconClass: "bg-ok/10 text-ok",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    items: [
      "Waiver written, with a medical questionnaire and conditional questions for children",
      "Cancellation and change terms on the booking page",
      "Staff roles set, including who may see revenue",
      "Your public facts checked: levels, ages, meeting points, languages",
    ],
  },
];

const TOTAL = GROUPS.reduce((n, g) => n + g.items.length, 0);

/** Pre-season checklist: tick count, announce, print. */
export function PreSeasonChecklist() {
  const [checked, setChecked] = useState<ReadonlySet<string>>(() => new Set());

  const toggle = (item: string, on: boolean) => {
    const next = new Set(checked);
    if (on) next.add(item);
    else next.delete(item);
    setChecked(next);
    announce(`${next.size} of ${TOTAL} done.`);
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <span className="eyebrow">Before the first holiday week</span>
          <h2 id="check-title" className="section-title mt-4">
            The pre-season checklist.
          </h2>
          <p className="section-lead">
            Twelve things to have in place before the first Saturday of the season. Tick them off here, or print the page.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm text-ink-2">
            <span id="check-count" className="num font-semibold text-ink">
              {checked.size}
            </span>{" "}
            of 12 done
          </p>
          <button type="button" id="print-btn" className="btn-ghost tap" onClick={() => window.print()}>
            Print checklist
          </button>
        </div>
      </div>
      <div id="checklist" className="mt-10 grid gap-4 md:grid-cols-3">
        {GROUPS.map((g) => (
          <fieldset key={g.legend} className="card p-6">
            <legend className="sr-only">{g.legend}</legend>
            <p className="flex items-center gap-3">
              <span className={`grid h-10 w-10 place-items-center rounded-lg ${g.iconClass}`} aria-hidden="true">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {g.icon}
                </svg>
              </span>
              <span className="font-semibold">{g.legend}</span>
            </p>
            <ul className="mt-5 space-y-1 text-[15px] text-ink-2">
              {g.items.map((item) => (
                <li key={item}>
                  <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 shrink-0 accent-[oklch(50%_0.17_235)]"
                      checked={checked.has(item)}
                      onChange={(e) => toggle(item, e.target.checked)}
                    />
                    {item}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>
    </>
  );
}
