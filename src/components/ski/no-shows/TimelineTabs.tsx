"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useTabs } from "@/components/kit/useTabs";

const IDS = ["t1", "t2", "t3", "t4", "t5"] as const;
type Step = (typeof IDS)[number];

const TABS: Record<Step, { time: string; label: string }> = {
  t1: { time: "D-3 · 21:40", label: "Booked" },
  t2: { time: "D-1 · 09:30", label: "Reminder" },
  t3: { time: "D-1 · 18:05", label: "Cancels" },
  t4: { time: "08:40", label: "Resold" },
  t5: { time: "09:35", label: "Roster" },
};

export const STEPS: Record<Step, [string, string]> = {
  t1: [
    "At 21:40, three days out, the Moreau family books two places for Emma and Louis on the website. Each child's level is asked because the group requires Level 2.",
    "Paid in full and confirmed on payment. The policy was on the checkout.",
  ],
  t2: [
    "The day before, a reminder email goes out to every confirmed order on the session. Both waivers were signed at booking.",
    "The family has the time, the meeting point and the policy in their inbox.",
  ],
  t3: [
    "At 18:05 Mrs Moreau calls: Louis is ill. The desk cancels the booking; under 24 h, so the policy gives no refund.",
    "A credit note records the change, and 2 places reopen on every channel.",
  ],
  t4: [
    "At 08:40 a walk-in family asks for a Level 2 group. The desk sells one of the freed places.",
    "The place that would have stood empty is sold again, at 0% commission.",
  ],
  t5: [
    "At 09:35 the instructor marks attendance at the meeting point. One booked child didn't arrive.",
    "Attendance is on the roster, and the walk-in is in the group.",
  ],
};

const PANEL = "overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text";

function PanelHead({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
      <p className="text-sm font-semibold">{title}</p>
      <span className="demo-badge">Demo data</span>
    </div>
  );
}

const PANELS: Record<Step, ReactNode> = {
  t1: (
    <>
      <PanelHead title="Order #SK-2291 · Moreau family" />
      <div className="p-3">
        <div className="rounded-xl border border-app-border bg-white p-4 text-[13px]">
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            <dt className="text-app-muted">Product</dt>
            <dd className="font-medium">Kids Group · Level 2 · Sat 19 Dec 09:30</dd>
            <dt className="text-app-muted">Participants</dt>
            <dd>Emma (Level 2), Louis (Level 2)</dd>
            <dt className="text-app-muted">Origin</dt>
            <dd><span className="app-badge app-badge-info">Online</span></dd>
            <dt className="text-app-muted">Payment</dt>
            <dd><span className="app-badge app-badge-success">Paid</span> <span className="font-mono">CHF 190.00</span></dd>
            <dt className="text-app-muted">Status</dt>
            <dd><span className="app-badge app-badge-success">Confirmed</span> on payment</dd>
            <dt className="text-app-muted">Policy</dt>
            <dd>Winter groups: 100% refund ≥ 72 h · 50% ≥ 24 h · none after</dd>
          </dl>
        </div>
      </div>
    </>
  ),
  t2: (
    <>
      <PanelHead title="Notifications · Order #SK-2291" />
      <div className="p-3">
        <ul className="divide-y divide-app-border rounded-xl border border-app-border bg-white text-[13px]">
          <li className="flex flex-wrap items-center gap-2 px-3 py-2.5"><span className="font-mono text-[11px] text-app-muted">16 Dec 21:41</span><span className="min-w-0 flex-1">Booking confirmation</span><span className="app-badge app-badge-success">Sent</span></li>
          <li className="flex flex-wrap items-center gap-2 px-3 py-2.5"><span className="font-mono text-[11px] text-app-muted">18 Dec 09:30</span><span className="min-w-0 flex-1">Session reminder · about 24 h before</span><span className="app-badge app-badge-success">Sent</span></li>
          <li className="flex flex-wrap items-center gap-2 px-3 py-2.5"><span className="font-mono text-[11px] text-app-muted">18 Dec 09:30</span><span className="min-w-0 flex-1">Waivers · Emma, Louis</span><span className="app-badge app-badge-success">Waiver valid</span></li>
        </ul>
      </div>
    </>
  ),
  t3: (
    <>
      <PanelHead title="Credit note · against #SK-2291" />
      <div className="p-3">
        <div className="rounded-xl border border-app-border bg-white p-4 text-[13px]">
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            <dt className="text-app-muted">Notice</dt>
            <dd className="font-mono">15 h 25 min before start</dd>
            <dt className="text-app-muted">Policy tier</dt>
            <dd>Under 24 h · no refund</dd>
            <dt className="text-app-muted">Credit note</dt>
            <dd className="font-mono">CN-0412 · CHF 0.00 refunded</dd>
            <dt className="text-app-muted">Places</dt>
            <dd><span className="font-mono">0 → 2</span> free on every channel</dd>
          </dl>
          <p className="mt-3 rounded-md bg-app-sky px-3 py-2 text-[12px]">The paid order isn{"'"}t rewritten. The cancellation is a credit note, so the daily close still reconciles.</p>
        </div>
      </div>
    </>
  ),
  t4: (
    <>
      <PanelHead title="Register · Desk 1" />
      <div className="p-3">
        <div className="rounded-xl border border-app-border bg-white p-4 text-[13px]">
          <div className="relative overflow-hidden rounded-md border border-app-border py-2 pl-3.5 pr-2.5">
            <span className="absolute inset-y-0 left-0 w-1.5 bg-[#1565d8]" aria-hidden="true" />
            <div className="flex justify-between font-medium"><span>Kids Group · Level 2</span><span className="font-mono">CHF 95</span></div>
            <p className="font-mono text-[11px] text-app-muted">1 × CHF 95 · walk-in · Level 2 asked at the desk</p>
          </div>
          <p className="mt-3 flex justify-between"><span className="text-app-muted">Places left after sale</span><span className="app-badge app-badge-warning">1 left</span></p>
        </div>
      </div>
    </>
  ),
  t5: (
    <>
      <PanelHead title="Roster · Kids Group · Level 2 · 09:30" />
      <div className="p-3">
        <ul className="divide-y divide-app-border rounded-xl border border-app-border bg-white text-[13px]">
          <li className="flex items-center gap-2 px-3 py-2"><span className="min-w-0 flex-1 font-medium">Noah K.</span><span className="app-badge app-badge-info">Level 3</span><span className="app-badge app-badge-success">Present</span></li>
          <li className="flex items-center gap-2 px-3 py-2"><span className="min-w-0 flex-1 font-medium">Lina S.</span><span className="app-badge app-badge-info">Level 2</span><span className="app-badge app-badge-success">Present</span></li>
          <li className="flex items-center gap-2 px-3 py-2"><span className="min-w-0 flex-1 font-medium">Hugo P.</span><span className="app-badge app-badge-info">Level 2</span><span className="app-badge app-badge-danger">Absent</span></li>
          <li className="flex items-center gap-2 px-3 py-2"><span className="min-w-0 flex-1 font-medium">Zoé F. <span className="font-mono text-[11px] font-normal text-app-muted">walk-in 08:40</span></span><span className="app-badge app-badge-info">Level 2</span><span className="app-badge app-badge-success">Present</span></li>
        </ul>
      </div>
    </>
  ),
};

/** Booking timeline: five tabs, their app-screen panels, and the "What happened" card. */
export function TimelineTabs() {
  const t = useTabs(IDS, "t1", "tl");
  const [what, result] = STEPS[t.active];
  return (
    <>
      <div className="relative mt-8 overflow-x-auto">
        <div className="inline-flex min-w-full rounded-lg border border-line bg-bg p-1" role="tablist" aria-label="Booking timeline" id="tl-tabs">
          {IDS.map((id) => (
            <button
              key={id}
              {...t.tabProps(id)}
              className="min-h-11 flex-1 whitespace-nowrap rounded-md px-3 text-[13px] font-semibold text-ink-2 data-[active]:bg-ink data-[active]:text-bg"
            >
              <span className="num">{TABS[id].time}</span> {TABS[id].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:col-span-7">
          {IDS.map((id) => (
            <div key={id} {...t.panelProps(id)} data-theme="light" className={PANEL}>
              {PANELS[id]}
            </div>
          ))}
        </div>
        <div className="lg:col-span-5">
          <div className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">What happened</p>
            <p id="tl-what" className="mt-2 text-[17px] leading-7" aria-live="polite">{what}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-3">Result</p>
            <p id="tl-result" className="mt-1 text-[15px] text-ink-2">{result}</p>
          </div>
          <figure className="relative photo-slot mt-4 aspect-[4/3] bg-gradient-to-br from-[#e9eef2] to-[#a7b8c8]" data-photo="SKI-NOSHOWS-P2">
            <Image
              src="/images/photos/SKI-NOSHOWS-P2.webp"
              alt="The desk manager sells a freed group place to a walk-in family during the morning rush."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </>
  );
}
