"use client";

import { BADGE } from "@/components/kit/rh";
import { useMultiChannel } from "./MultiChannelStore";

type Row = [partner: string, order: string, value: string, commission: string, fresh?: boolean];

const PARTNER_BASE: Row[] = [
  ["Hôtel Médran (demo)", "#2164", "CHF 190", "CHF 19.00"],
  ["Chalet Lodge (demo)", "#2172", "CHF 285", "CHF 28.50"],
];

/** Widget A: one session sold across sources, plus the partner statement. */
export function AvailabilityWidget() {
  const { state, sellPartner } = useMultiChannel();
  const k = state.k1;
  const left = k.max - k.booked;
  const rows: Row[] = state.partnerSold
    ? [["Hôtel Médran (demo)", "#2196", "CHF 95", "CHF 9.50", true], ...PARTNER_BASE]
    : PARTNER_BASE;

  return (
    <div
      data-theme="light" className="overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]"
      aria-labelledby="avail-title"
    >
      <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
        <div>
          <h4 id="avail-title" className="text-sm font-semibold">
            Kids Group · Level 1 · Sat 13:30
          </h4>
          <p className="text-[11px] text-app-muted">Tom R. · Médran meeting point</p>
        </div>
        <span className="demo-badge">Demo data</span>
      </div>
      <div className="p-3">
        <div className="rounded-xl border border-app-border bg-white p-4">
          <p className="flex items-center justify-between text-[13px]">
            <span className="font-medium">Booked</span>
            <span id="k1-count" className="font-mono">
              {`${k.booked}/${k.max}`}
            </span>
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-app-border" aria-hidden="true">
            <div
              id="k1-bar"
              className="h-full rounded-full bg-app-primary transition-all"
              style={{ width: `${(k.booked / k.max) * 100}%` }}
            />
          </div>
          <ul className="mt-4 divide-y divide-app-border text-[13px]" aria-label="Where this session is sold">
            <li className="flex items-center justify-between gap-3 py-2">
              <span>Front desk</span>
              <span className="font-mono text-[12px]" data-left="">{`${left} left`}</span>
              <span className="app-badge app-badge-success">Live</span>
            </li>
            <li className="flex items-center justify-between gap-3 py-2">
              <span>Website widget</span>
              <span className="font-mono text-[12px]" data-left="">{`${left} left`}</span>
              <span id="vis-badge" className={k.visible ? BADGE.success : BADGE.neutral}>
                {k.visible ? "Visible" : "Hidden"}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 py-2">
              <span>Partner bookings</span>
              <span className="font-mono text-[12px]" data-left="">{`${left} left`}</span>
              <span className="app-badge app-badge-success">Live</span>
            </li>
            <li className="flex items-center justify-between gap-3 py-2 text-app-muted">
              <span>Marketplaces</span>
              <span className="font-mono text-[12px]">—</span>
              <span className="app-badge app-badge-warning">In development</span>
            </li>
          </ul>
          <button
            type="button"
            id="sell-partner"
            className="app-btn app-btn-secondary mt-3 min-h-11 w-full text-sm disabled:opacity-50"
            disabled={state.partnerSold}
            onClick={sellPartner}
          >
            {state.partnerSold ? "Partner booking recorded ✓" : "Simulate partner booking · 1 child"}
          </button>
        </div>
        <div
          className="relative mt-2 overflow-x-auto rounded-xl border border-app-border bg-white"
          role="region"
          aria-label="Partner statement"
          tabIndex={0}
        >
          <table className="w-full min-w-[400px] text-[12px]">
            <caption className="px-3 pt-2.5 text-left text-[12px] font-semibold">Partner statement · December</caption>
            <thead className="border-b border-app-border text-left font-mono text-[11px] text-app-muted">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">
                  Partner
                </th>
                <th scope="col" className="px-3 py-2 font-medium">
                  Order
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  Value
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  Commission
                </th>
              </tr>
            </thead>
            <tbody id="partner-rows" className="divide-y divide-app-border">
              {rows.map(([p, o, v, c, fresh]) => (
                <tr key={o} className={fresh ? "bg-app-sky/60" : undefined}>
                  <th scope="row" className="px-3 py-2 text-left font-medium">
                    {p}
                  </th>
                  <td className="px-3 py-2 font-mono">{o}</td>
                  <td className="px-3 py-2 text-right font-mono">{v}</td>
                  <td className="px-3 py-2 text-right font-mono">{`${c} · 10%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
