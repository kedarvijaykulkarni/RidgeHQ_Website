"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useTabs } from "@/components/kit/useTabs";

const IDS = ["1", "2", "3", "4", "5", "6"] as const;
type RungId = (typeof IDS)[number];

const LIVE = "app-badge border-ok/20 bg-ok/10 text-ok-text";

const RUNGS: Record<
  RungId,
  { tab: string; badge: string; badgeClass: string; product: string; title: string; body: string; points: string[]; extra?: ReactNode }
> = {
  "1": {
    tab: "Front desk",
    badge: "Live",
    badgeClass: LIVE,
    product: "Front-desk POS",
    title: "The 08:45 queue",
    body: "Walk-ins buy group places, privates, rentals and retail on one basket. The register opens and closes with a daily count.",
    points: [
      "✓ Sells against the same sessions as the website",
      "✓ Level asked at the desk where the class requires it",
      "✓ Order origin recorded as walk-in",
    ],
  },
  "2": {
    tab: "Phone",
    badge: "Live",
    badgeClass: LIVE,
    product: "Staff booking",
    title: "The parent who calls",
    body: "Your desk takes the booking on the phone and enters it in the same order model, with a deposit or full payment.",
    points: [
      "✓ Same availability as every other channel",
      "✓ Customer record found or created",
      "✓ Waiver link sent per pupil",
    ],
  },
  "3": {
    tab: "Your website",
    badge: "Live",
    badgeClass: LIVE,
    product: "Booking widget",
    title: "The booking at 22:14",
    body: "The widget on your own website shows live places, takes a deposit or full payment, and accepts promo codes. Direct bookings carry no platform commission.",
    points: ["✓ Embed on an allow-listed domain", "✓ Payments to your own Stripe account", "✓ 0% RidgeHQ commission"],
  },
  "4": {
    tab: "QR at the meeting point",
    badge: "Live",
    badgeClass: LIVE,
    product: "QR walk-in registration",
    title: "The family already in line",
    body: "A QR code lets a walk-in register on their own phone while they queue. RidgeHQ finds their record by email or creates one, so the desk only takes payment.",
    points: [
      "✓ Fewer details typed at the counter",
      "✓ Existing customers matched by email",
      "✓ Sizes and levels kept for next time",
    ],
  },
  "5": {
    tab: "Partner hotels & agents",
    badge: "Live",
    badgeClass: LIVE,
    product: "Agent & partner bookings",
    title: "The hotel concierge",
    body: "Agent and partner bookings are recorded with their commission against the order. RidgeHQ summarises what you owe each partner and generates their invoice.",
    points: [
      "✓ Commission rules per partner and product",
      "✓ Partner statements for settlement",
      "✓ Origin shown on every order",
    ],
  },
  "6": {
    tab: "Online marketplaces",
    badge: "In development",
    badgeClass: "app-badge app-badge-warning",
    product: "Channel Manager · early access",
    title: "Marketplaces and OTAs",
    body: "Pushing live availability to external sales channels is not available yet. The data foundations are in place, and connectors are being built one channel at a time with design partners.",
    points: ["○ Booking origin and external references already in the data model", "○ Tell us which channel you sell on"],
    extra: (
      <Link href="/products/channel-manager" className="link mt-4 inline-block text-sm">
        Channel Manager status →
      </Link>
    ),
  },
};

/** The channel ladder: six vertical WAI-ARIA tabs (the prototype's RH.tabs on #ladder-tabs). */
export function LadderTabs() {
  const t = useTabs(IDS, "1", "lt");
  return (
    <div className="grid sm:grid-cols-[220px_1fr]">
      <div
        className="relative flex gap-1 overflow-x-auto border-b border-line p-2 sm:flex-col sm:overflow-visible sm:border-b-0 sm:border-r"
        role="tablist"
        aria-label="Sales channels, first rung to last"
        id="ladder-tabs"
      >
        {IDS.map((id) => (
          <button
            key={id}
            {...t.tabProps(id)}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-md px-3 text-left text-[14px] font-medium text-ink-2 hover:bg-soft data-[active]:bg-ink data-[active]:text-bg"
          >
            <span className="num text-[11px] opacity-70">{id}</span>
            {RUNGS[id].tab}
          </button>
        ))}
      </div>
      <div className="p-6">
        {IDS.map((id) => {
          const r = RUNGS[id];
          return (
            <div key={id} {...t.panelProps(id)}>
              <p className="flex items-center gap-2">
                <span className={r.badgeClass}>{r.badge}</span>
                <span className="text-[12px] text-ink-3">{r.product}</span>
              </p>
              <h3 className="mt-3 text-xl font-bold">{r.title}</h3>
              <p className="mt-2 text-[15px] text-ink-2">{r.body}</p>
              <ul className="mt-4 space-y-2 text-[14px] text-ink-2">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {r.extra}
            </div>
          );
        })}
      </div>
    </div>
  );
}
