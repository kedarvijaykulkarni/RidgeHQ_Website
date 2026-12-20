"use client";

import * as React from "react";
import Link from "next/link";
import { event } from "@/lib/analytics/google-analytics";
import { commissionVsPlan } from "@/lib/calculators/commissionVsPlan";
import { formatEur, plans, type PlanId } from "@/lib/config/plans";

const SLIDERS = [
  { key: "bookings", label: "Direct bookings a month", min: 0, max: 2000, step: 1 },
  { key: "value", label: "Average booking value (€)", min: 10, max: 600, step: 5 },
  { key: "fee", label: "Fee charged by a commission platform (%)", min: 0, max: 25, step: 0.5 },
] as const;
const MONTHLY = { key: "monthly", label: "Its monthly fee (€)", min: 0, max: 500, step: 5 } as const;

/** `monthlyFee` adds a slider for the other tool's fixed fee, starting at that amount. */
export function CommissionCalculator({
  defaultFee = 6,
  defaultBookings = 320,
  monthlyFee,
}: {
  defaultFee?: number;
  defaultBookings?: number;
  monthlyFee?: number;
}) {
  const [values, setValues] = React.useState({ bookings: defaultBookings, value: 50, fee: defaultFee, monthly: monthlyFee ?? 0 });
  const [planId, setPlanId] = React.useState<PlanId>("grow");
  const tracked = React.useRef(false);

  function trackOnce() {
    if (tracked.current) return;
    tracked.current = true;
    event("calculator_completed", { calculator: "commission_vs_plan" });
  }

  const other = monthlyFee !== undefined;
  const sliders = other ? [SLIDERS[0], SLIDERS[1], { ...SLIDERS[2], label: "Percentage your tool takes (%)" }, MONTHLY] : SLIDERS;
  const plan = plans.find((p) => p.id === planId)!;
  const { commissionPerYear, planPerYear, kept } = commissionVsPlan({
    bookingsPerMonth: values.bookings,
    avgBookingValue: values.value,
    feePercent: values.fee,
    planMonthlyPrice: plan.monthlyPrice,
    otherMonthlyFee: values.monthly,
  });

  return (
    <div className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-8" role="group" aria-labelledby="cvp-title">
      <div className="flex items-center justify-between gap-3">
        <h3 id="cvp-title" className="text-sm font-semibold">
          {other ? "Your tool against a flat plan, per year" : "Commission against a flat plan, per year"}
        </h3>
        <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-2">Estimate</span>
      </div>
      <div className="mt-5 space-y-5">
        {sliders.map((s) => (
          <div key={s.key}>
            <div className="flex justify-between gap-3 text-[13px] text-ink-2">
              <label htmlFor={`cvp-${s.key}`}>{s.label}</label>
              <span className="num font-semibold text-ink" aria-hidden="true">
                {values[s.key].toLocaleString("en-US")}
              </span>
            </div>
            <input
              id={`cvp-${s.key}`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={values[s.key]}
              onChange={(e) => {
                setValues((v) => ({ ...v, [s.key]: Number(e.target.value) }));
                trackOnce();
              }}
              className="mt-2 h-6 w-full accent-[var(--accent)]"
            />
          </div>
        ))}
        <fieldset>
          <legend className="text-[13px] text-ink-2">Compare with the RidgeHQ plan</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {plans.map((p) => (
              <label
                key={p.id}
                className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-line px-2 text-sm font-medium has-[:checked]:border-accent has-[:checked]:bg-accent/5"
              >
                <input
                  type="radio"
                  name="cvp-plan"
                  value={p.id}
                  checked={p.id === planId}
                  onChange={() => {
                    setPlanId(p.id);
                    trackOnce();
                  }}
                  className="accent-[var(--accent)]"
                />
                {p.name}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="mt-6" role="status">
        <dl className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-soft p-3">
            <dt className="text-xs text-ink-2">{other ? "Your tool a year" : "Commission a year"}</dt>
            <dd className="num mt-1 text-lg font-semibold">{formatEur(commissionPerYear + values.monthly * 12)}</dd>
          </div>
          <div className="rounded-lg bg-soft p-3">
            <dt className="text-xs text-ink-2">{plan.name} plan, 12 months</dt>
            <dd className="num mt-1 text-lg font-semibold">{formatEur(planPerYear)}</dd>
          </div>
          <div className="rounded-lg border border-line p-3">
            <dt className="text-xs text-ink-2">{kept < 0 ? "Plan costs more by" : "You keep"}</dt>
            <dd className="num mt-1 text-lg font-bold">{formatEur(Math.abs(kept))}</dd>
          </div>
        </dl>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-ink-2">
        Payment processor fees apply on any platform and are not included. Some platforms also charge no commission on direct
        bookings, so check your own contract.{" "}
        <Link href="/compare/commission-based-booking-platforms" className="link-inline">
          How commission platforms compare
        </Link>
      </p>
    </div>
  );
}
