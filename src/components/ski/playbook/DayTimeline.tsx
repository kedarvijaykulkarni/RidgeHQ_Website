"use client";

import { BADGE } from "@/components/kit/rh";
import { useTabs } from "@/components/kit/useTabs";
import { usePlaybook } from "./PlaybookStore";

const MOMENTS = ["1", "2", "3", "4", "5"] as const;
const TAB_CLASS =
  "-mb-px min-h-11 whitespace-nowrap border-b-2 border-transparent px-3 font-mono text-[12px] text-app-muted hover:text-app-text data-[active]:border-app-primary data-[active]:font-semibold data-[active]:text-app-primary";

function DayFix() {
  const { state: s } = usePlaybook();
  return (
    <div id="day-fix" className="rounded-xl border border-app-border bg-white p-3">
      {s.moved ? (
        <>
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <span className={BADGE.success}>Moved</span>
            <span>
              Private · 3 h now{" "}
              <span className="font-mono">
                {s.privateFrom}–{s.privateTo}
              </span>
              . Léa D. is free after Kids Group · Level 2, so Marc can assign her.
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-app-muted">Log · reschedule_session · confirmed by Marc (Desk Manager)</p>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <span className={BADGE.warning}>Proposed</span>
            <span>
              Move Private · 3 h from <span className="font-mono">09:30</span> to <span className="font-mono">12:30</span>, after
              Léa D.{"'"}s group.
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-app-muted">Waiting for a confirm · nothing has changed yet</p>
        </>
      )}
    </div>
  );
}

export function DayTimeline() {
  const t = useTabs(MOMENTS, "1", "day");
  return (
    <div
      data-theme="light" className="overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]"
      aria-labelledby="day-title"
    >
      <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
        <h4 id="day-title" className="text-sm font-semibold">
          Demo Ski School · Sat 19 Dec
        </h4>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-app-muted sm:inline">Europe/Zurich</span>
          <span className="demo-badge">Demo data</span>
        </div>
      </div>
      <div className="relative overflow-x-auto border-b border-app-border bg-white px-2">
        <div className="flex min-w-max gap-1" role="tablist" aria-label="Moments of the day" id="day-tabs">
          <button {...t.tabProps("1")} className={TAB_CLASS}>
            22:14 <span className="font-sans">Fri</span>
          </button>
          <button {...t.tabProps("2")} className={TAB_CLASS}>
            07:30
          </button>
          <button {...t.tabProps("3")} className={TAB_CLASS}>
            08:10
          </button>
          <button {...t.tabProps("4")} className={TAB_CLASS}>
            08:45
          </button>
          <button {...t.tabProps("5")} className={TAB_CLASS}>
            16:30
          </button>
        </div>
      </div>

      <div {...t.panelProps("1")} className="p-3">
        <p className="px-1 pb-2 text-[13px]">
          <strong>Booking after close.</strong> A family books a 3-hour private on the website after the desk has shut. It lands on
          Saturday{"'"}s plan straight away.
        </p>
        <div className="rounded-xl border border-app-border bg-white p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-semibold">
              Order <span className="font-mono">#2191</span> · Martin family
            </p>
            <span className="app-badge app-badge-success">Confirmed</span>
          </div>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[12px]">
            <dt className="text-app-muted">Product</dt>
            <dd>Private · 3 h · 2 pupils</dd>
            <dt className="text-app-muted">Session</dt>
            <dd className="font-mono">Sat 19 Dec 09:30–12:30</dd>
            <dt className="text-app-muted">Origin</dt>
            <dd>
              <span className="app-badge app-badge-info">Website</span>
            </dd>
            <dt className="text-app-muted">Note</dt>
            <dd>“Any time Saturday. French-speaking instructor please.”</dd>
            <dt className="text-app-muted">Paid</dt>
            <dd className="font-mono">
              CHF 285.00 deposit · <span className="text-st-success-text">Platform commission CHF 0.00</span>
            </dd>
          </dl>
        </div>
      </div>

      <div {...t.panelProps("2")} className="p-3">
        <p className="px-1 pb-2 text-[13px]">
          <strong>Board check.</strong> Marc, the desk manager, opens the day. One session has no instructor yet.
        </p>
        <ul className="divide-y divide-app-border overflow-hidden rounded-xl border border-app-border bg-white text-[13px]">
          <li className="flex items-center gap-3 px-3 py-2">
            <span className="w-12 font-mono text-[12px] text-app-muted">09:30</span>
            <span className="min-w-0 flex-1 truncate font-medium">Kids Group · Level 2</span>
            <span className="hidden font-mono text-[11px] text-app-muted sm:inline">7/8</span>
            <span className="app-badge app-badge-neutral">Léa D.</span>
          </li>
          <li className="flex items-center gap-3 px-3 py-2">
            <span className="w-12 font-mono text-[12px] text-app-muted">09:30</span>
            <span className="min-w-0 flex-1 truncate font-medium">Adult Ski Group · Level 1</span>
            <span className="hidden font-mono text-[11px] text-app-muted sm:inline">6/8</span>
            <span className="app-badge app-badge-neutral">Sofia B.</span>
          </li>
          <li className="flex items-center gap-3 px-3 py-2">
            <span className="w-12 font-mono text-[12px] text-app-muted">09:30</span>
            <span className="min-w-0 flex-1 truncate font-medium">Adult Snowboard Beginners</span>
            <span className="hidden font-mono text-[11px] text-app-muted sm:inline">2/8</span>
            <span className="app-badge app-badge-neutral">Jonas K.</span>
          </li>
          <li className="flex items-center gap-3 bg-st-warning/5 px-3 py-2">
            <span className="w-12 font-mono text-[12px] text-app-muted">09:30</span>
            <span className="min-w-0 flex-1 truncate font-medium">Private · 3 h</span>
            <span className="hidden font-mono text-[11px] text-app-muted sm:inline">2/2</span>
            <span className="app-badge app-badge-warning">No instructor</span>
          </li>
        </ul>
      </div>

      <div {...t.panelProps("3")} className="p-3">
        <p className="px-1 pb-2 text-[13px]">
          <strong>Copilot fix.</strong> Marc asks the Copilot what needs attention. Its proposal waits for his confirm in the{" "}
          <a href="#ai" className="font-medium text-app-primary underline underline-offset-2">
            AI section below
          </a>
          .
        </p>
        <DayFix />
      </div>

      <div {...t.panelProps("4")} className="p-3">
        <p className="px-1 pb-2 text-[13px]">
          <strong>Desk rush.</strong> Walk-ins buy places at the desk against the same sessions the website sells.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-app-border bg-white p-3">
            <p className="text-xs font-semibold text-app-muted">Register · Desk 1</p>
            <div className="relative mt-2 overflow-hidden rounded-md border border-app-border py-2 pl-3.5 pr-2.5">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-[#16a34a]" aria-hidden="true"></span>
              <p className="flex justify-between text-[13px] font-medium">
                <span>Adult Snowboard Beginners</span>
                <span className="font-mono">CHF 480</span>
              </p>
              <p className="font-mono text-[11px] text-app-muted">2 × CHF 240 · 09:30</p>
            </div>
            <div className="relative mt-2 overflow-hidden rounded-md border border-app-border py-2 pl-3.5 pr-2.5">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-[#7c3aed]" aria-hidden="true"></span>
              <p className="flex justify-between text-[13px] font-medium">
                <span>Helmet rental</span>
                <span className="font-mono">CHF 60</span>
              </p>
              <p className="font-mono text-[11px] text-app-muted">2 × CHF 30 · Rental</p>
            </div>
          </div>
          <div className="rounded-xl border border-app-border bg-white p-3">
            <p className="text-xs font-semibold text-app-muted">Website widget · same session</p>
            <p className="mt-2 text-[13px] font-medium">Adult Snowboard Beginners</p>
            <p className="font-mono text-[11px] text-app-muted">Sat 19 Dec · 09:30–12:30</p>
            <p className="mt-2">
              <span className="app-badge app-badge-success">4 seats left</span>
            </p>
            <p className="mt-2 font-mono text-[11px] text-app-muted">Seats 6 → 4 on every channel</p>
          </div>
        </div>
      </div>

      <div {...t.panelProps("5")} className="p-3">
        <p className="px-1 pb-2 text-[13px]">
          <strong>Close.</strong> The register closes with the day{"'"}s revenue by origin. Instructor fees come from the sessions taught.
        </p>
        <div className="relative overflow-x-auto rounded-xl border border-app-border bg-white" role="region" aria-label="Daily close by origin" tabIndex={0}>
          <table className="w-full min-w-[360px] text-[13px]">
            <thead className="border-b border-app-border text-left font-mono text-[11px] text-app-muted">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">
                  Origin
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  Orders
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  Revenue
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border">
              <tr>
                <th scope="row" className="px-3 py-2 text-left font-medium">
                  Website
                </th>
                <td className="px-3 py-2 text-right font-mono">14</td>
                <td className="px-3 py-2 text-right font-mono">CHF 3,420</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-2 text-left font-medium">
                  Desk (POS)
                </th>
                <td className="px-3 py-2 text-right font-mono">11</td>
                <td className="px-3 py-2 text-right font-mono">CHF 2,140</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-2 text-left font-medium">
                  Partner hotels
                </th>
                <td className="px-3 py-2 text-right font-mono">3</td>
                <td className="px-3 py-2 text-right font-mono">CHF 570</td>
              </tr>
              <tr className="font-semibold">
                <th scope="row" className="px-3 py-2 text-left">
                  Total
                </th>
                <td className="px-3 py-2 text-right font-mono">28</td>
                <td className="px-3 py-2 text-right font-mono">CHF 6,130</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p className="border-t border-app-border bg-white px-4 py-2 text-[11px] text-app-muted">Use the arrow keys to move between moments.</p>
    </div>
  );
}
