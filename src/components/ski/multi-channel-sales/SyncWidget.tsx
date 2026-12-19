"use client";

import { BADGE } from "@/components/kit/rh";
import { useMultiChannel } from "./MultiChannelStore";

/** Widget B: the desk register and the website booking widget draw from one counter. */
export function SyncWidget() {
  const { state, sellSnow } = useMultiChannel();
  const s = state.snow;
  const left = s.max - s.booked;
  const sync = state.lastSync;
  const seatsClass = left === 0 ? BADGE.danger : left <= 4 ? BADGE.warning : BADGE.success;
  const seatsText = left === 0 ? "Sold out" : `${left} seat${left === 1 ? "" : "s"} left`;

  return (
    <div
      data-theme="light" className="overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]"
      aria-labelledby="sync-title"
    >
      <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
        <h4 id="sync-title" className="text-sm font-semibold">
          Register · Desk 1
        </h4>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-[11px] font-medium text-app-muted sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-st-success" aria-hidden="true" />
            Register Open
          </span>
          <span className="demo-badge">Demo data</span>
        </div>
      </div>
      <div className="grid gap-3 p-3 sm:grid-cols-2">
        <div className="rounded-xl border border-app-border bg-white p-3">
          <p className="text-xs font-semibold text-app-muted">Basket</p>
          <div className="relative mt-2 overflow-hidden rounded-md border border-app-border py-2 pl-3.5 pr-2.5">
            <span className="absolute inset-y-0 left-0 w-1.5 bg-[#16a34a]" aria-hidden="true" />
            <div className="flex justify-between text-[13px] font-medium">
              <span>Adult Snowboard Beginners</span>
              <span className="font-mono">CHF 480</span>
            </div>
            <p className="font-mono text-[11px] text-app-muted">2 × CHF 240 · Sat 19 Dec 09:30</p>
          </div>
          <div className="relative mt-2 overflow-hidden rounded-md border border-app-border py-2 pl-3.5 pr-2.5">
            <span className="absolute inset-y-0 left-0 w-1.5 bg-[#7c3aed]" aria-hidden="true" />
            <div className="flex justify-between text-[13px] font-medium">
              <span>Helmet rental</span>
              <span className="font-mono">CHF 60</span>
            </div>
            <p className="font-mono text-[11px] text-app-muted">2 × CHF 30 · Rental</p>
          </div>
          <div className="mt-3 flex justify-between border-t border-app-border pt-2.5 text-sm font-semibold">
            <span>Total</span>
            <span className="font-mono">CHF 540</span>
          </div>
          <button
            type="button"
            id="sell-desk"
            className="app-btn app-btn-primary mt-3 min-h-11 w-full text-sm disabled:opacity-50"
            disabled={left < 2}
            onClick={() => sellSnow(2, "Desk")}
          >
            Simulate desk sale · 2 seats
          </button>
        </div>
        <div className="rounded-xl border border-app-border bg-white p-3">
          <p className="text-xs font-semibold text-app-muted">demoskischool.ch · booking widget</p>
          <div id="widget-card" className={`mt-2 rounded-md border border-app-border p-2.5${left === 0 ? " opacity-60" : ""}`}>
            <p className="text-[13px] font-medium">Adult Snowboard Beginners</p>
            <p className="font-mono text-[11px] text-app-muted">Sat 19 Dec · 09:30–12:30 · CHF 240</p>
            <p className="mt-2">
              <span id="web-seats" className={seatsClass}>
                {seatsText}
              </span>
            </p>
          </div>
          <button
            type="button"
            id="sell-web"
            className="app-btn app-btn-secondary mt-2 min-h-11 w-full text-sm disabled:opacity-50"
            disabled={left < 1}
            onClick={() => sellSnow(1, "Website")}
          >
            Simulate online booking · 1 seat
          </button>
          <div
            id="sync-drawer"
            hidden={!sync}
            className="mt-2 rounded-md border border-st-info/20 bg-st-info/10 p-2.5 text-st-info-text"
          >
            <p id="sync-time" className="text-[11px] font-semibold">
              {sync ? `Sync event · ${sync.time} · ${sync.origin}` : "Sync event"}
            </p>
            <p id="sync-text" className="mt-0.5 font-mono text-[12px]">
              {sync ? `Seats: ${sync.from} → ${left} left on every channel` : ""}
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-app-border bg-white px-4 py-2.5 text-[12px]">
        <span className="text-app-muted">Direct booking · Platform commission</span>
        <span className="app-badge app-badge-success font-mono">CHF 0.00</span>
      </div>
    </div>
  );
}
