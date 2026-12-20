"use client";

import * as React from "react";
import { event } from "@/lib/analytics/google-analytics";
import { readNumber } from "@/lib/calculators/readNumber";
import { calculateCapacityUtilization } from "@/lib/calculators/capacityUtilization";

function formatPercent(n: number) {
  if (!Number.isFinite(n)) return "0%";
  return `${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}%`;
}

const inputClass =
  "w-full rounded-lg border border-[var(--border-strong)] bg-bg min-h-11 px-4 py-2.5 text-ink placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent";

export function CapacityUtilizationCalculator() {
  const [unitsAvailable, setUnitsAvailable] = React.useState(10);
  const [availableHoursPerUnitPerWeek, setAvailableHoursPerUnitPerWeek] = React.useState(8);
  const [bookedHoursPerWeek, setBookedHoursPerWeek] = React.useState(40);
  const hasTrackedCompletion = React.useRef(false);

  function trackCompletionOnce() {
    if (hasTrackedCompletion.current) return;
    hasTrackedCompletion.current = true;
    event("calculator_completed", { calculator: "capacity_utilization" });
  }

  const { totalAvailableHours, utilizationPercent } = calculateCapacityUtilization({
    unitsAvailable,
    availableHoursPerUnitPerWeek,
    bookedHoursPerWeek,
  });

  return (
    <div className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <label htmlFor="cu-units-available" className="block text-sm font-medium text-ink-secondary mb-2">
              Units available (boats, bikes, rooms, gear sets)
            </label>
            <input
              id="cu-units-available"
              type="number"
              min={0}
              className={inputClass}
              value={unitsAvailable}
              onChange={(e) => { setUnitsAvailable(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
          <div>
            <label htmlFor="cu-available-hours" className="block text-sm font-medium text-ink-secondary mb-2">
              Available hours per unit per week
            </label>
            <input
              id="cu-available-hours"
              type="number"
              min={0}
              className={inputClass}
              value={availableHoursPerUnitPerWeek}
              onChange={(e) => { setAvailableHoursPerUnitPerWeek(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
          <div>
            <label htmlFor="cu-booked-hours" className="block text-sm font-medium text-ink-secondary mb-2">
              Total booked hours per week, across all units
            </label>
            <input
              id="cu-booked-hours"
              type="number"
              min={0}
              className={inputClass}
              value={bookedHoursPerWeek}
              onChange={(e) => { setBookedHoursPerWeek(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
        </div>

        <div
          className="flex flex-col justify-center space-y-6 border-t border-border pt-8 md:border-t-0 md:border-l md:pl-10 md:pt-0"
          aria-live="polite"
        >
          <div>
            <p className="text-sm text-ink-secondary mb-1">Total available hours per week</p>
            <p className="text-3xl font-bold text-ink">{totalAvailableHours.toLocaleString("en-US")}</p>
          </div>
          <div>
            <p className="text-sm text-ink-secondary mb-1">Capacity utilization</p>
            <p className="text-4xl font-bold text-accent">{utilizationPercent === null ? "N/A" : formatPercent(utilizationPercent)}</p>
            {utilizationPercent !== null && utilizationPercent > 100 ? (
              <p className="mt-2 text-sm font-medium text-ink">More hours booked than available. Check the numbers.</p>
            ) : null}
          </div>
          <p className="text-xs text-ink-tertiary leading-relaxed">
            Formula: booked hours &divide; (units &times; available hours per unit) &times; 100. This is
            a standalone educational calculator — check the current product pages for what RidgeHQ
            reports today rather than assuming this figure is a built-in report.
          </p>
        </div>
      </div>
    </div>
  );
}
