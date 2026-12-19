"use client";

import { useState } from "react";
import { announce } from "@/components/kit/rh";

const ITEMS: { tag: string; tagClass: string; text: string }[] = [
  { tag: "Catalogue", tagClass: "text-cta", text: "Winter season and lesson products set up, with dated course variants" },
  { tag: "Catalogue", tagClass: "text-cta", text: "Minimum level set where a group needs one" },
  { tag: "Desk", tagClass: "text-accent", text: "Register opened, a test sale made and the day closed" },
  { tag: "Desk", tagClass: "text-accent", text: "QR walk-in code printed for the queue and the meeting point" },
  { tag: "Website", tagClass: "text-accent-2", text: "Booking widget embedded on your domain, deposit rule chosen" },
  { tag: "Website", tagClass: "text-accent-2", text: "Stripe connected, a test booking paid and refunded" },
  { tag: "Website", tagClass: "text-accent-2", text: "Every session you want sold online marked visible" },
  { tag: "Partners", tagClass: "text-ok-text", text: "Partner hotels added with their commission rule" },
  { tag: "Partners", tagClass: "text-ok-text", text: "Settlement date agreed for monthly partner statements" },
];

/** Pre-season checklist: count of ticked steps, announced, plus a print button. */
export function SellChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => ITEMS.map(() => false));
  const count = checked.filter(Boolean).length;

  function toggle(i: number, on: boolean) {
    const next = checked.map((c, j) => (j === i ? on : c));
    setChecked(next);
    announce(`${next.filter(Boolean).length} of 9 done.`);
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <span className="eyebrow">Before the season</span>
          <h2 id="check-title" className="section-title mt-4">
            Switch on your channels in order.
          </h2>
          <p className="section-lead">
            Nine steps, from the desk to partner hotels. Tick them as you go, or print the page for your pre-season meeting.
          </p>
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
      <ul id="checklist" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item, i) => (
          <li key={item.text} className="card p-4">
            <label className="flex min-h-11 cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 accent-[oklch(50%_0.17_235)]"
                checked={checked[i]}
                onChange={(e) => toggle(i, e.target.checked)}
              />
              <span>
                <span className={`text-[11px] font-semibold uppercase tracking-wider ${item.tagClass}`}>{item.tag}</span>
                <span className="mt-1 block text-[15px] text-ink-2">{item.text}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
