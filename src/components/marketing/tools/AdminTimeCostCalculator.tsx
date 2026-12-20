"use client";

import * as React from "react";
import { event } from "@/lib/analytics/google-analytics";
import { readNumber } from "@/lib/calculators/readNumber";
import { calculateAdminTimeCost } from "@/lib/calculators/adminTimeCost";

function formatCurrency(n: number) {
  if (!Number.isFinite(n)) return "$0";
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

const inputClass =
  "w-full rounded-lg border border-[var(--border-strong)] bg-bg min-h-11 px-4 py-2.5 text-[var(--ink)] placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent";

export function AdminTimeCostCalculator() {
  const [hoursPerWeek, setHoursPerWeek] = React.useState(8);
  const [hourlyCost, setHourlyCost] = React.useState(35);
  const [weeksPerYear, setWeeksPerYear] = React.useState(50);
  const hasTrackedCompletion = React.useRef(false);

  function trackCompletionOnce() {
    if (hasTrackedCompletion.current) return;
    hasTrackedCompletion.current = true;
    event("calculator_completed", { calculator: "admin_time_cost" });
  }

  const { weeklyCost, annualCost } = calculateAdminTimeCost({
    hoursPerWeek,
    hourlyCost,
    weeksPerYear,
  });

  return (
    <div className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <label htmlFor="hours-per-week" className="block text-sm font-medium text-ink-secondary mb-2">
              Hours per week spent re-keying bookings, chasing waivers, or reconciling gear/staff
              across separate tools
            </label>
            <input
              id="hours-per-week"
              type="number"
              min={0}
              className={inputClass}
              value={hoursPerWeek}
              onChange={(e) => { setHoursPerWeek(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
          <div>
            <label htmlFor="hourly-cost" className="block text-sm font-medium text-ink-secondary mb-2">
              Fully-loaded cost of that time (USD/hour)
            </label>
            <input
              id="hourly-cost"
              type="number"
              min={0}
              className={inputClass}
              value={hourlyCost}
              onChange={(e) => { setHourlyCost(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
          <div>
            <label htmlFor="admin-weeks-per-year" className="block text-sm font-medium text-ink-secondary mb-2">
              Operating weeks per year
            </label>
            <input
              id="admin-weeks-per-year"
              type="number"
              min={0}
              max={52}
              className={inputClass}
              value={weeksPerYear}
              onChange={(e) => { setWeeksPerYear(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
        </div>

        <div
          className="flex flex-col justify-center space-y-6 border-t border-[var(--border)] pt-8 md:border-t-0 md:border-l md:pl-10 md:pt-0"
          aria-live="polite"
        >
          <div>
            <p className="text-sm text-ink-secondary mb-1">Estimated admin cost per week</p>
            <p className="text-3xl font-bold text-ink">{formatCurrency(weeklyCost)}</p>
          </div>
          <div>
            <p className="text-sm text-ink-secondary mb-1">Estimated admin cost per year</p>
            <p className="text-4xl font-bold text-accent">{formatCurrency(annualCost)}</p>
          </div>
          <p className="text-xs text-ink-tertiary leading-relaxed">
            Formula: hours/week &times; hourly cost &times; operating weeks/year. This is an estimate
            from the numbers you enter, not a measured result or a guaranteed RidgeHQ saving — edit the
            inputs above to match your own operation.
          </p>
        </div>
      </div>
    </div>
  );
}
