"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { event } from "@/lib/analytics/google-analytics";


/** What a per-booking fee would cost in a year. */
export function CommissionSavings({
  symbol = "฿",
  value = 2400,
  valueMin = symbol === "฿" ? 200 : 10,
  valueMax = 20000,
  valueStep = 100,
  source = "home",
}: {
  symbol?: string;
  /** Starting average booking value. */
  value?: number;
  valueMin?: number;
  valueMax?: number;
  valueStep?: number;
  /** Page name in the analytics event. */
  source?: string;
}) {
  const sliders = [
    { key: "bookings", label: "Direct bookings / month", min: 20, max: 2000, step: 10 },
    { key: "value", label: `Average booking value (${symbol})`, min: valueMin, max: valueMax, step: valueStep },
    { key: "fee", label: "Fee charged by a commission platform (%)", min: 1, max: 25, step: 0.5 },
  ] as const;
  const [values, setValues] = useState({ bookings: 320, value, fee: 6 });
  const tracked = useRef(false);
  const perYear = Math.round((values.bookings * values.value * values.fee * 12) / 100);

  return (
    <div className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-8" role="group" aria-labelledby="savings-title">
      <div className="flex items-center justify-between gap-3">
        <h3 id="savings-title" className="text-sm font-semibold">
          Commission savings
        </h3>
        <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-2">Estimate</span>
      </div>
      <div className="mt-5 space-y-4">
        {sliders.map((s) => (
          <div key={s.key}>
            <div className="flex justify-between gap-3 text-[13px] text-ink-2">
              <label htmlFor={`savings-${s.key}`}>{s.label}</label>
              <span className="num font-semibold text-ink" aria-hidden="true">
                {values[s.key].toLocaleString("en-US")}
              </span>
            </div>
            <input
              id={`savings-${s.key}`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={values[s.key]}
              onChange={(e) => {
                setValues((v) => ({ ...v, [s.key]: Number(e.target.value) }));
                if (!tracked.current) {
                  tracked.current = true;
                  event("calculator_completed", { calculator: `${source}_commission_savings` });
                }
              }}
              className="h-11 w-full accent-[var(--accent)]"
            />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-ok/25 bg-ok/10 p-5">
        <p className="text-[13px] text-ink-2">Not paid in commission, per year</p>
        <p className="num mt-1 text-[34px] font-bold" aria-live="polite">
          {symbol}
          {perYear.toLocaleString("en-US")}
        </p>
      </div>
      <p className="mt-4 text-xs text-ink-3">
        Before your RidgeHQ subscription. Payment provider fees apply on any platform.{" "}
        <Link href="/tools/revenue-leakage-calculator" className="link inline-block py-1">
          Full calculator
        </Link>
      </p>
    </div>
  );
}
