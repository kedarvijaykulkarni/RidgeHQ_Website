"use client";

import * as React from "react";
import { event } from "@/lib/analytics/google-analytics";
import { readNumber } from "@/lib/calculators/readNumber";
import { calculateRoi } from "@/lib/calculators/roi";

function formatCurrency(n: number) {
  if (!Number.isFinite(n)) return "$0";
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function formatPercent(n: number) {
  if (!Number.isFinite(n)) return "0%";
  return `${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}%`;
}

const inputClass =
  "w-full rounded-lg border border-[var(--border-strong)] bg-bg min-h-11 px-4 py-2.5 text-[var(--ink)] placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent";

export function RoiCalculator() {
  const [monthlyCost, setMonthlyCost] = React.useState(300);
  const [monthlySavingsOrGains, setMonthlySavingsOrGains] = React.useState(600);
  const hasTrackedCompletion = React.useRef(false);

  function trackCompletionOnce() {
    if (hasTrackedCompletion.current) return;
    hasTrackedCompletion.current = true;
    event("calculator_completed", { calculator: "roi" });
  }

  const { netMonthlyValue, annualRoiPercent } = calculateRoi({ monthlyCost, monthlySavingsOrGains });

  return (
    <div className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <label htmlFor="roi-monthly-cost" className="block text-sm font-medium text-ink-secondary mb-2">
              Monthly cost of the system/process being evaluated (USD)
            </label>
            <input
              id="roi-monthly-cost"
              type="number"
              min={0}
              className={inputClass}
              value={monthlyCost}
              onChange={(e) => { setMonthlyCost(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
          <div>
            <label htmlFor="roi-monthly-gains" className="block text-sm font-medium text-ink-secondary mb-2">
              Your own estimate of monthly savings or gains (USD) (divide a yearly figure by 12)
            </label>
            <input
              id="roi-monthly-gains"
              type="number"
              min={0}
              className={inputClass}
              value={monthlySavingsOrGains}
              onChange={(e) => { setMonthlySavingsOrGains(readNumber(e.target)); trackCompletionOnce(); }}
            />
          </div>
        </div>

        <div
          className="flex flex-col justify-center space-y-6 border-t border-[var(--border)] pt-8 md:border-t-0 md:border-l md:pl-10 md:pt-0"
          aria-live="polite"
        >
          <div>
            <p className="text-sm text-ink-secondary mb-1">Net value per month</p>
            <p className="text-3xl font-bold text-ink">{formatCurrency(netMonthlyValue)}</p>
          </div>
          <div>
            <p className="text-sm text-ink-secondary mb-1">Annual ROI</p>
            <p className="text-4xl font-bold text-accent">{annualRoiPercent === null ? "N/A" : formatPercent(annualRoiPercent)}</p>
          </div>
          <p className="text-xs text-ink-tertiary leading-relaxed">
            Formula: ROI% = (annual gains &minus; annual cost) &divide; annual cost &times; 100. The
            monthly-gains figure is your own estimate — not a RidgeHQ-guaranteed saving. The No-Show, Admin Time, Cancellation and Revenue Leakage
            calculators give a yearly figure, so divide it by 12 first. Without a cost there is no ROI to show.
          </p>
        </div>
      </div>
    </div>
  );
}
