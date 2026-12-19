"use client";

import { useState } from "react";
import Link from "next/link";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const SLIDER = "mt-2 h-6 w-full accent-[oklch(50%_0.17_235)]";
const LABEL = "flex justify-between text-[13px] text-ink-2";

/** Widget C: commission a per-booking fee would take over a year. */
export function CommissionCalc() {
  const [bookings, setBookings] = useState(320);
  const [value, setValue] = useState(95);
  const [fee, setFee] = useState(6);

  return (
    <form
      id="calc"
      className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] lg:col-span-7"
      aria-labelledby="calc-title"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex items-center justify-between">
        <h4 id="calc-title" className="text-sm font-semibold">
          Commission kept per year
        </h4>
        <span className="demo-badge">Estimate</span>
      </div>
      <div className="mt-5 space-y-5">
        <div>
          <label htmlFor="c-bookings" className={LABEL}>
            Direct bookings / month{" "}
            <output className="num font-semibold text-ink" htmlFor="c-bookings" id="o-bookings">
              {fmt(bookings)}
            </output>
          </label>
          <input
            id="c-bookings"
            type="range"
            min="20"
            max="2000"
            step="10"
            value={bookings}
            onChange={(e) => setBookings(+e.target.value)}
            className={SLIDER}
          />
        </div>
        <div>
          <label htmlFor="c-value" className={LABEL}>
            Average booking value (CHF){" "}
            <output className="num font-semibold text-ink" htmlFor="c-value" id="o-value">
              {fmt(value)}
            </output>
          </label>
          <input
            id="c-value"
            type="range"
            min="20"
            max="1000"
            step="5"
            value={value}
            onChange={(e) => setValue(+e.target.value)}
            className={SLIDER}
          />
        </div>
        <div>
          <label htmlFor="c-fee" className={LABEL}>
            Fee a commission-based platform would charge (%){" "}
            <output className="num font-semibold text-ink" htmlFor="c-fee" id="o-fee">
              {fee}
            </output>
          </label>
          <input
            id="c-fee"
            type="range"
            min="1"
            max="25"
            step="0.5"
            value={fee}
            onChange={(e) => setFee(+e.target.value)}
            className={SLIDER}
          />
        </div>
      </div>
      <div className="mt-6 rounded-lg bg-ok/10 p-4">
        <p className="text-[13px] text-ink-2">Commission kept per year with RidgeHQ</p>
        <p id="c-out" className="num mt-1 text-3xl font-bold text-ok-text" aria-live="polite">
          {`CHF ${fmt(bookings * value * (fee / 100) * 12)}`}
        </p>
        <p id="c-formula" className="num mt-2 text-[12px] text-ink-3">
          {`${fmt(bookings)} × CHF ${fmt(value)} × ${fee}% × 12`}
        </p>
      </div>
      <p className="mt-3 text-[12px] text-ink-3">
        Payment processor fees apply on any platform and are not included, nor is the RidgeHQ subscription.{" "}
        <Link href="/tools/revenue-leakage-calculator" className="underline underline-offset-2">
          Revenue leakage calculator
        </Link>
      </p>
    </form>
  );
}
