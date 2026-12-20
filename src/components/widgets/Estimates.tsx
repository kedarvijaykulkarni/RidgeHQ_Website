"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { event } from "@/lib/analytics/google-analytics";

export interface EstimateInput {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
}
type Values = Record<string, number>;

/** The sums behind each calculator. Inputs are read by key; null means there is nothing to divide by. */
export const FORMULAS = {
  adminTime: (v: Values) => Math.round(v.hours * v.rate * v.weeks),
  noShow: (v: Values) => Math.round((v.bookings * v.value * v.rate * v.weeks) / 100),
  emptyPlaces: (v: Values) => (v.bookings * v.rate * v.weeks) / 100,
  resold: (v: Values) => Math.round((v.bookings * v.value * v.rate * v.weeks * v.resell) / 10000),
  utilisation: (v: Values) => (v.staff * v.hours ? Math.round((v.taught / (v.staff * v.hours)) * 100) : null),
  freeHours: (v: Values) => Math.max(0, v.staff * v.hours - v.taught),
  fleetUse: (v: Values) => (v.units * v.hours ? Math.round((v.rented / (v.units * v.hours)) * 100) : null),
  fleetIdle: (v: Values) => Math.max(0, v.units * v.hours - v.rented) * v.price,
  groupPlaces: (v: Values) => Math.round(v.staff * (1 - v.privates / 100)) * v.pupils,
  groupRevenue: (v: Values) => Math.round(v.staff * (1 - v.privates / 100)) * v.pupils * v.price,
  commission: (v: Values) => Math.round((v.bookings * v.value * v.fee * 12) / 100),
  // Multiplied out first, so 100 at 80% leaves exactly 20 and not 19.999…
  breakEven: (v: Values) => (v.fixed <= 0 ? 0 : v.value * (100 - v.variable) > 0 ? Math.ceil((v.fixed * 100) / (v.value * (100 - v.variable))) : null),
} as const;

/** What a result box shows. A small amount is "<1", never a misleading 0. */
export function formatEstimate(n: number | null, prefix = "", suffix = ""): string {
  if (n === null) return "N/A";
  if (n > 0 && n < 1) return `<${prefix}1${suffix}`;
  return `${prefix}${Math.round(n).toLocaleString("en-US")}${suffix}`;
}

// Compared before rounding: 100.3% shows as 100% but is still too many.
const overbooked = (formula: string, v: Values) =>
  formula === "utilisation" ? v.taught > v.staff * v.hours : formula === "fleetUse" ? v.rented > v.units * v.hours : false;

export interface EstimateResult {
  formula: keyof typeof FORMULAS;
  label: string;
  /** Currency before the number, or a unit after it. */
  prefix?: string;
  suffix?: string;
}

/** Sliders with a visible formula. Every number is the visitor's own. */
export function EstimateCard({
  id,
  title,
  inputs,
  results,
  how,
  link,
  source,
}: {
  id: string;
  title: string;
  inputs: EstimateInput[];
  results: EstimateResult[];
  /** The formula in words. */
  how: string;
  link?: { label: string; href: string };
  /** Page name in the analytics event. */
  source: string;
}) {
  const [values, setValues] = useState<Values>(() => Object.fromEntries(inputs.map((i) => [i.key, i.value])));
  const tracked = useRef(false);
  return (
    <div className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-8" role="group" aria-labelledby={`${id}-title`}>
      <div className="flex items-center justify-between gap-3">
        <h3 id={`${id}-title`} className="text-sm font-semibold">
          {title}
        </h3>
        <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-2">Estimate</span>
      </div>
      <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {inputs.map((s) => (
          <div key={s.key}>
            <div className="flex justify-between gap-3 text-[13px] text-ink-2">
              <label htmlFor={`${id}-${s.key}`}>{s.label}</label>
              <span className="num font-semibold text-ink" aria-hidden="true">
                {values[s.key].toLocaleString("en-US")}
              </span>
            </div>
            <input
              id={`${id}-${s.key}`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={values[s.key]}
              onChange={(e) => {
                setValues((v) => ({ ...v, [s.key]: Number(e.target.value) }));
                if (!tracked.current) {
                  tracked.current = true;
                  event("calculator_completed", { calculator: `${source}_${results[0].formula}` });
                }
              }}
              className="h-11 w-full accent-[var(--accent)]"
            />
          </div>
        ))}
      </div>
      <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4 rounded-xl border border-line bg-soft p-5" aria-live="polite">
        {results.map((r) => (
          <div key={r.formula}>
            <dt className="text-[13px] text-ink-2">{r.label}</dt>
            <dd className="num mt-1 text-[30px] leading-tight font-bold">
              {formatEstimate(FORMULAS[r.formula](values), r.prefix, r.suffix)}
            </dd>
            {overbooked(r.formula, values) ? <dd className="text-[13px] font-medium">More booked than available. Check the numbers.</dd> : null}
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-5 text-ink-3">
        {how} An estimate from your inputs, not a RidgeHQ result.{" "}
        {link ? (
          <Link href={link.href} className="link inline-block py-1">
            {link.label}
          </Link>
        ) : null}
      </p>
    </div>
  );
}
