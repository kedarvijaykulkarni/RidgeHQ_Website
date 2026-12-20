"use client";

import * as React from "react";
import { event } from "@/lib/analytics/google-analytics";
import { readNumber } from "@/lib/calculators/readNumber";
import { calculateInstructorUtilization } from "@/lib/calculators/instructorUtilization";

function formatPercent(n: number) {
  if (!Number.isFinite(n)) return "0%";
  return `${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}%`;
}

const inputClass =
  "w-full rounded-lg border border-[var(--border-strong)] bg-bg min-h-11 px-4 py-2.5 text-ink placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent";

export function InstructorUtilizationCalculator() {
  const [instructorCount, setInstructorCount] = React.useState(5);
  const [availableHoursPerWeek, setAvailableHoursPerWeek] = React.useState(30);
  const [bookedHoursPerWeek, setBookedHoursPerWeek] = React.useState(90);
  const hasTrackedCompletion = React.useRef(false);

  function trackCompletionOnce() {
    if (hasTrackedCompletion.current) return;
    hasTrackedCompletion.current = true;
    event("calculator_completed", { calculator: "instructor_utilization" });
  }

  const { totalAvailableHours, utilizationPercent } = calculateInstructorUtilization({
    instructorCount,
    availableHoursPerWeek,
    bookedHoursPerWeek,
  });

  return (
    <div className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <label htmlFor="iu-instructor-count" className="block text-sm font-medium text-ink-secondary mb-2">
              Number of instructors/guides
            </label>
            <input
              id="iu-instructor-count"
              type="number"
              min={0}
              className={inputClass}
              value={instructorCount}
              onChange={(e) => { setInstructorCount(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
          <div>
            <label htmlFor="iu-available-hours" className="block text-sm font-medium text-ink-secondary mb-2">
              Available hours per instructor per week
            </label>
            <input
              id="iu-available-hours"
              type="number"
              min={0}
              className={inputClass}
              value={availableHoursPerWeek}
              onChange={(e) => { setAvailableHoursPerWeek(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
          <div>
            <label htmlFor="iu-booked-hours" className="block text-sm font-medium text-ink-secondary mb-2">
              Total booked hours per week, across all instructors
            </label>
            <input
              id="iu-booked-hours"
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
            <p className="text-sm text-ink-secondary mb-1">Instructor utilization</p>
            <p className="text-4xl font-bold text-accent">{utilizationPercent === null ? "N/A" : formatPercent(utilizationPercent)}</p>
            {utilizationPercent !== null && utilizationPercent > 100 ? (
              <p className="mt-2 text-sm font-medium text-ink">More hours booked than available. Check the numbers.</p>
            ) : null}
          </div>
          <p className="text-xs text-ink-tertiary leading-relaxed">
            Formula: booked hours &divide; (instructor count &times; available hours per instructor)
            &times; 100. This is a standalone educational calculator — RidgeHQ does not currently
            publish an automated instructor-utilization report.
          </p>
        </div>
      </div>
    </div>
  );
}
