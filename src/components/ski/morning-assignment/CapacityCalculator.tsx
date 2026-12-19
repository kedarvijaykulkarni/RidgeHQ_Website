"use client";

// Capacity calculator (marketing widget): outputs are computed in render from
// the slider values, so the server HTML already shows the default result.
import { useState } from "react";
import Link from "next/link";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const RANGE_CLASS = "mt-2 h-6 w-full accent-[oklch(50%_0.17_235)]";
const LABEL_CLASS = "flex justify-between text-[13px] text-ink-2";

export function CapacityCalculator() {
  const [staff, setStaff] = useState(12);
  const [ratio, setRatio] = useState(8);
  const [priv, setPriv] = useState(25);
  const [price, setPrice] = useState(95);

  const groupStaff = Math.round(staff * (1 - priv / 100));
  const places = groupStaff * ratio;

  return (
    <form id="cap" className="card p-6 lg:col-span-7" aria-labelledby="cap-title" onSubmit={(e) => e.preventDefault()}>
      <div className="flex items-center justify-between">
        <h3 id="cap-title" className="text-sm font-semibold">
          How many group places can your morning hold?
        </h3>
        <span className="demo-badge">Estimate</span>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="k-staff" className={LABEL_CLASS}>
            Instructors on shift{" "}
            <output className="num font-semibold text-ink" htmlFor="k-staff" id="ok-staff">
              {staff}
            </output>
          </label>
          <input id="k-staff" type="range" min={1} max={80} step={1} value={staff} onChange={(e) => setStaff(+e.target.value)} className={RANGE_CLASS} />
        </div>
        <div>
          <label htmlFor="k-ratio" className={LABEL_CLASS}>
            Max pupils per group{" "}
            <output className="num font-semibold text-ink" htmlFor="k-ratio" id="ok-ratio">
              {ratio}
            </output>
          </label>
          <input id="k-ratio" type="range" min={2} max={14} step={1} value={ratio} onChange={(e) => setRatio(+e.target.value)} className={RANGE_CLASS} />
        </div>
        <div>
          <label htmlFor="k-private" className={LABEL_CLASS}>
            Instructors on privates (%){" "}
            <output className="num font-semibold text-ink" htmlFor="k-private" id="ok-private">
              {priv}
            </output>
          </label>
          <input id="k-private" type="range" min={0} max={100} step={5} value={priv} onChange={(e) => setPriv(+e.target.value)} className={RANGE_CLASS} />
        </div>
        <div>
          <label htmlFor="k-price" className={LABEL_CLASS}>
            Group place price (CHF){" "}
            <output className="num font-semibold text-ink" htmlFor="k-price" id="ok-price">
              {price}
            </output>
          </label>
          <input id="k-price" type="range" min={20} max={300} step={5} value={price} onChange={(e) => setPrice(+e.target.value)} className={RANGE_CLASS} />
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-accent/10 p-4">
          <dt className="text-[13px] text-ink-2">Group places per morning</dt>
          <dd id="k-places" className="num mt-1 text-2xl font-bold text-ink" aria-live="polite">
            {fmt(places)}
          </dd>
        </div>
        <div className="rounded-lg bg-ok/10 p-4">
          <dt className="text-[13px] text-ink-2">Group revenue if full</dt>
          <dd id="k-rev" className="num mt-1 text-2xl font-bold text-ok-text" aria-live="polite">
            CHF {fmt(places * price)}
          </dd>
        </div>
      </dl>
      <p id="k-formula" className="num mt-3 text-[12px] text-ink-3">
        {`${groupStaff} group instructor${groupStaff === 1 ? "" : "s"} × ${ratio} pupils = ${fmt(places)} places`}
      </p>
      <p className="mt-1 text-[12px] text-ink-3">
        An estimate from your inputs.{" "}
        <Link href="/tools/capacity-utilization-calculator" className="underline underline-offset-2">
          Capacity utilization calculator
        </Link>{" "}
        ·{" "}
        <Link href="/tools/instructor-utilization-calculator" className="underline underline-offset-2">
          Instructor utilization
        </Link>
      </p>
    </form>
  );
}
