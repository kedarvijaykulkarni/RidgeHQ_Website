"use client";

import { useState } from "react";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const RANGE_CLASS = "mt-2 h-6 w-full accent-[oklch(50%_0.17_235)]";
const LABEL_CLASS = "flex justify-between text-[13px] text-ink-2";

/** No-show cost per season (marketing widget, not app). */
export function NoShowCalc() {
  const [b, setB] = useState(120);
  const [v, setV] = useState(95);
  const [r, setR] = useState(6);
  const [w, setW] = useState(30);

  return (
    <form
      id="calc"
      className="card p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] lg:order-1 lg:col-span-7"
      aria-labelledby="calc-title"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex items-center justify-between">
        <h4 id="calc-title" className="text-sm font-semibold">
          No-show cost per season
        </h4>
        <span className="demo-badge">Estimate</span>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-bookings" className={LABEL_CLASS}>
            Bookings / week{" "}
            <output className="num font-semibold text-ink" htmlFor="c-bookings" id="o-bookings">
              {fmt(b)}
            </output>
          </label>
          <input id="c-bookings" type="range" min={10} max={1000} step={10} value={b} onChange={(e) => setB(+e.target.value)} className={RANGE_CLASS} />
        </div>
        <div>
          <label htmlFor="c-value" className={LABEL_CLASS}>
            Average booking value (CHF){" "}
            <output className="num font-semibold text-ink" htmlFor="c-value" id="o-value">
              {fmt(v)}
            </output>
          </label>
          <input id="c-value" type="range" min={20} max={800} step={5} value={v} onChange={(e) => setV(+e.target.value)} className={RANGE_CLASS} />
        </div>
        <div>
          <label htmlFor="c-rate" className={LABEL_CLASS}>
            No-show rate (%){" "}
            <output className="num font-semibold text-ink" htmlFor="c-rate" id="o-rate">
              {r}
            </output>
          </label>
          <input id="c-rate" type="range" min={0} max={25} step={0.5} value={r} onChange={(e) => setR(+e.target.value)} className={RANGE_CLASS} />
        </div>
        <div>
          <label htmlFor="c-weeks" className={LABEL_CLASS}>
            Operating weeks{" "}
            <output className="num font-semibold text-ink" htmlFor="c-weeks" id="o-weeks">
              {w}
            </output>
          </label>
          <input id="c-weeks" type="range" min={4} max={52} step={1} value={w} onChange={(e) => setW(+e.target.value)} className={RANGE_CLASS} />
        </div>
      </div>
      <div className="mt-6 rounded-lg bg-warn/10 p-4">
        <p className="text-[13px] text-ink-2">Revenue tied up in no-shows per season</p>
        <p id="c-out" className="num mt-1 text-3xl font-bold text-warning" aria-live="polite">
          CHF {fmt(b * (r / 100) * v * w)}
        </p>
        <p id="c-formula" className="num mt-2 text-[12px] text-ink-3">
          {`${fmt(b)} × ${r}% × CHF ${fmt(v)} × ${w} weeks`}
        </p>
      </div>
      <p className="mt-3 text-[12px] text-ink-3">
        An estimate from your inputs, not a RidgeHQ result. Deposits and reminders reduce the cost; they don{"'"}t remove it.
      </p>
    </form>
  );
}
