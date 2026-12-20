"use client";

import { useState } from "react";
import { formatEur, plans } from "@/lib/config/plans";

const VALUE = 50;
const FEE = 6;
const grow = plans.find((p) => p.id === "grow")!;

/** One slider under the plan cards: a percentage against the flat plan, per month. */
export function CommissionStrip() {
  const [bookings, setBookings] = useState(320);
  return (
    <div className="card mt-8 grid items-center gap-6 p-6 md:p-8 lg:grid-cols-12" role="group" aria-labelledby="strip-title">
      <div className="lg:col-span-6">
        <div className="flex items-start justify-between gap-3">
          <h3 id="strip-title" className="font-semibold">
            Platform commission on direct bookings: 0% on every plan
          </h3>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-2">Estimate</span>
        </div>
        <div className="mt-4 flex justify-between gap-3 text-sm text-ink-2">
          <label htmlFor="strip-bookings">Your direct bookings a month</label>
          <span className="num font-semibold text-ink" aria-hidden="true">
            {bookings}
          </span>
        </div>
        <input
          id="strip-bookings"
          type="range"
          min={20}
          max={2000}
          step={20}
          value={bookings}
          onChange={(e) => setBookings(Number(e.target.value))}
          className="mt-2 h-6 w-full accent-[var(--accent)]"
        />
        <p className="mt-1 text-xs text-ink-2">At an average booking of {formatEur(VALUE)}.</p>
      </div>
      <div role="status" className="lg:col-span-6">
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-soft p-4">
            <dt className="text-xs text-ink-2">A {FEE}% commission, per month</dt>
            <dd className="num mt-1 text-xl font-semibold">{formatEur((bookings * VALUE * FEE) / 100)}</dd>
          </div>
          <div className="rounded-lg border border-accent/40 p-4">
            <dt className="text-xs text-ink-2">RidgeHQ Grow, per month</dt>
            <dd className="num mt-1 text-xl font-semibold">{formatEur(grow.monthlyPrice)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
