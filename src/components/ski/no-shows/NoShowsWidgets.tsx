"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BADGE, announce, prefersReducedMotion } from "@/components/kit/rh";
import { chf, computeNoShows, fmt, useNoShows, type CalcInputs } from "./NoShowsState";

/* ---------- Hero figure (driven by the calculator) ---------- */
export function HeroFigure() {
  const { inputs: i } = useNoShows();
  const { cost } = computeNoShows(i);
  return (
    <>
      <p id="hero-figure" className="num mt-1 text-4xl font-bold text-warning">{chf(cost)}</p>
      <p id="hero-formula" className="num mt-1 text-[12px] text-ink-3">
        {`${i.bookings} bookings/week × ${i.rate}% × CHF ${i.value} × ${i.weeks} weeks`}
      </p>
    </>
  );
}

/* ---------- Calculator (example inputs) ---------- */
const SLIDERS: { key: keyof CalcInputs; label: string; min: number; max: number; step: number }[] = [
  { key: "bookings", label: "Lesson bookings / week", min: 10, max: 2000, step: 10 },
  { key: "value", label: "Average price per place (CHF)", min: 20, max: 600, step: 5 },
  { key: "rate", label: "No-show rate (%)", min: 0, max: 25, step: 0.5 },
  { key: "weeks", label: "Season length (weeks)", min: 4, max: 52, step: 1 },
  { key: "resell", label: "Share of freed places you resell (%)", min: 0, max: 100, step: 5 },
];
const INPUT_ID: Record<keyof CalcInputs, string> = { bookings: "c-bookings", value: "c-value", rate: "c-rate", weeks: "c-weeks", resell: "c-resell" };
const OUTPUT_ID: Record<keyof CalcInputs, string> = { bookings: "o-bookings", value: "o-value", rate: "o-rate", weeks: "o-weeks", resell: "o-resell" };

export function Calculator() {
  const { inputs, setInput } = useNoShows();
  const { places, cost, back } = computeNoShows(inputs);
  return (
    <form
      id="calculator"
      className="card mt-12 grid gap-8 p-6 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-8 lg:grid-cols-2"
      aria-labelledby="calc-title"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <h3 id="calc-title" className="text-lg font-bold">Empty-place cost</h3>
          <span className="demo-badge">Example inputs</span>
        </div>
        <p className="mt-1 text-[13px] text-ink-3">Defaults are example inputs for illustration, not RidgeHQ claims or customer data.</p>
        <div className="mt-5 space-y-5">
          {SLIDERS.map((s) => (
            <div key={s.key}>
              <label htmlFor={INPUT_ID[s.key]} className="flex justify-between text-[13px] text-ink-2">
                {s.label} <output className="num font-semibold text-ink" id={OUTPUT_ID[s.key]}>{fmt(inputs[s.key])}</output>
              </label>
              <input
                id={INPUT_ID[s.key]}
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={inputs[s.key]}
                onChange={(e) => setInput(s.key, Number(e.target.value))}
                className="mt-2 h-6 w-full accent-[oklch(50%_0.17_235)]"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="grid content-start gap-3">
        <div className="rounded-lg bg-warn/10 p-5">
          <p className="text-[13px] text-ink-2">Empty places per season</p>
          <p id="c-places" className="num mt-1 text-3xl font-bold text-warning">{fmt(Math.round(places))}</p>
        </div>
        <div className="rounded-lg bg-warn/10 p-5">
          <p className="text-[13px] text-ink-2">Revenue those places represent</p>
          <p id="c-cost" className="num mt-1 text-3xl font-bold text-warning" aria-live="polite">{chf(cost)}</p>
        </div>
        <div className="rounded-lg bg-ok/10 p-5">
          <p className="text-[13px] text-ink-2">Back on the books if you resell that share</p>
          <p id="c-back" className="num mt-1 text-3xl font-bold text-ok-text">{chf(back)}</p>
        </div>
        <p className="num text-[12px] text-ink-3">places = bookings × weeks × rate · revenue = places × price · back = revenue × resell share</p>
        <Link href="/tools/no-show-cost-calculator" className="link text-sm">Full no-show cost calculator →</Link>
      </div>
    </form>
  );
}

/* ---------- Resell widget (desk + website share one count) ---------- */
export function ResellDesk() {
  const { cancelled, resold, setResold } = useNoShows();
  const left = cancelled ? (resold ? 1 : 2) : 0;
  const log = !cancelled
    ? "The Moreau booking (#SK-2291, 2 places) is still active. Cancel it in the Copilot below to free the places."
    : resold
      ? "Desk sale · places 2 → 1 on every channel · platform commission CHF 0.00"
      : "cancel_booking · #SK-2291 · credit note CN-0412 · places 0 → 2 on every channel";
  return (
    <>
      <div className="grid gap-3 p-3 sm:grid-cols-2 [&>*]:min-w-0">
        <div className="rounded-xl border border-app-border bg-white p-3">
          <p className="text-xs font-semibold text-app-muted">Desk 1 · register</p>
          <p className="mt-2 text-[13px]">Walk-in, Level 2, 1 place</p>
          <p className="font-mono text-[11px] text-app-muted">CHF 95 · card</p>
          <button
            type="button"
            id="desk-sell"
            className="app-btn app-btn-primary mt-3 min-h-11 w-full text-sm disabled:opacity-60"
            disabled={left === 0 || resold}
            onClick={() => {
              setResold();
              announce("Desk sale simulated. One freed place resold; 1 place left on every channel.");
            }}
          >
            {resold ? "Sold ✓ · CHF 95" : "Simulate desk sale · CHF 95"}
          </button>
        </div>
        <div className="rounded-xl border border-app-border bg-white p-3">
          <p className="text-xs font-semibold text-app-muted">demoskischool.ch · widget</p>
          <p className="mt-2 text-[13px] font-medium">Kids Group · Level 2</p>
          <p className="font-mono text-[11px] text-app-muted">Médran meeting point</p>
          <p className="mt-2">
            <span id="kids-places" className={left === 0 ? BADGE.danger : BADGE.warning}>
              {left === 0 ? "Sold out" : `${left} place${left === 1 ? "" : "s"} left`}
            </span>
          </p>
        </div>
      </div>
      <div id="resell-log" className="border-t border-app-border bg-white px-4 py-2.5 text-[12px] text-app-muted" aria-live="polite">
        {log}
      </div>
    </>
  );
}

/* ---------- Copilot: cancel_booking (high risk, red confirm) ---------- */
const TOOL = "cancel_booking";

export function CopilotConfirm() {
  const { setCancelled } = useNoShows();
  const [status, setStatus] = useState<"pending" | "confirming" | "rejected" | "done">("pending");
  const resolvedRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (status === "rejected" || status === "done") resolvedRef.current?.focus();
  }, [status]);

  function reject() {
    setStatus("rejected");
    announce(`Cancelled ${TOOL}. Nothing changed.`);
  }

  function confirm() {
    setStatus("confirming");
    timer.current = window.setTimeout(
      () => {
        setCancelled();
        setStatus("done");
        announce(`${TOOL} done. Two places are back on sale on every channel.`);
      },
      prefersReducedMotion() ? 0 : 600,
    );
  }

  return (
    <div id="confirms" className="sm:pl-7">
      {status === "rejected" ? (
        <div ref={resolvedRef} tabIndex={-1} data-action="cancel" className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-xs text-app-muted">
          Cancelled <code>{TOOL}</code>. Nothing changed.
        </div>
      ) : status === "done" ? (
        <div ref={resolvedRef} tabIndex={-1} data-action="cancel" className="rounded-md bg-st-success/10 px-3 py-2 text-xs text-st-success-text">
          ✓ <code>{TOOL}</code> done. Order #SK-2291 cancelled, credit note CN-0412 created, 2 places back on sale.{" "}
          <a href="#resell-title" className="font-medium text-app-primary underline underline-offset-2">See the desk</a>
        </div>
      ) : (
        <div className="rounded-lg border border-st-danger/40 bg-white p-4 shadow-sm" data-action="cancel" role="group" aria-labelledby="confirm-cancel-title">
          <p id="confirm-cancel-title" className="text-[14px] font-semibold">
            Confirm action: <code className="rounded bg-app-bg px-1 text-[12px]">cancel_booking</code>
            <span className="app-risk bg-st-danger/10 text-st-danger-text">high</span>
          </p>
          <p className="mt-1 text-[13px]">This action requires your explicit approval before the AI can execute it.</p>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px]">
            <dt className="text-app-muted">Order</dt>
            <dd className="font-mono font-medium">#SK-2291</dd>
            <dt className="text-app-muted">Places freed</dt>
            <dd className="font-medium">2 · Kids Group · Level 2</dd>
            <dt className="text-app-muted">Refund</dt>
            <dd className="font-mono font-medium">CHF 0.00 (policy: under 24 h)</dd>
          </dl>
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className="rh-cancel app-btn app-btn-secondary min-h-11 px-4 text-[13px] disabled:opacity-50" disabled={status === "confirming"} onClick={reject}>
              Cancel
            </button>
            <button
              type="button"
              className="rh-confirm app-btn min-h-11 bg-st-danger-fill px-4 text-[13px] text-white hover:brightness-110 disabled:opacity-60"
              disabled={status === "confirming"}
              onClick={confirm}
            >
              {status === "confirming" ? "Confirming…" : "Confirm"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Print ---------- */
export function PrintButton() {
  return (
    <button type="button" id="print" className="btn-ghost tap" onClick={() => window.print()}>
      Print checklist
    </button>
  );
}
