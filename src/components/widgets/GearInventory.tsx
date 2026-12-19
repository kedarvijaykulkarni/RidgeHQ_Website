"use client";

import { useTabs } from "@/components/kit/useTabs";
import { AppBadge, type BadgeTone } from "./app";

export interface GearUnit {
  name: string;
  size: string;
  nextCheck: string;
  due?: "overdue" | "soon";
  state: "Available" | "Reserved" | "Maintenance";
}
export interface GearRepair {
  name: string;
  reason: string;
  back: string;
}
const STATE_TONE: Record<GearUnit["state"], BadgeTone> = { Available: "success", Reserved: "info", Maintenance: "warning" };
const TAB =
  "-mb-px min-h-11 border-b-2 border-transparent text-app-muted hover:text-app-text data-[active]:border-app-primary data-[active]:font-medium data-[active]:text-app-primary";

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <table className="w-full min-w-[420px] text-[13px]">
      <caption className="sr-only">{caption}</caption>
      <thead className="border-b border-app-border text-left font-mono text-[11px] text-app-muted">
        <tr>
          {head.map((h, i) => (
            <th key={h} scope="col" className={`px-3 py-2 font-medium ${i === head.length - 1 ? "text-right" : ""}`}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-app-border">
        {rows.map((cells, r) => (
          <tr key={r}>
            {cells.map((c, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="px-3 py-2.5 text-left font-medium text-app-primary sm:whitespace-nowrap">
                  {c}
                </th>
              ) : (
                <td key={i} className={`px-3 py-2.5 whitespace-nowrap ${i === cells.length - 1 ? "text-right" : ""}`}>
                  {c}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The app's gear board: units by size and service date, and what is out for repair. */
export function GearInventory({ id, title = "Gear Inventory", units, repairs }: { id: string; title?: string; units: GearUnit[]; repairs: GearRepair[] }) {
  const t = useTabs(["inventory", "maintenance"] as const, "inventory", id);
  const due = units.filter((u) => u.due).length;
  return (
    <section
      id={id}
      data-theme="light"
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]"
    >
      <div className="flex items-start justify-between gap-3 px-5 pt-4">
        <div>
          <p id={`${id}-title`} className="text-xl font-bold tracking-tight">
            {title}
          </p>
          <span className="mt-1 block h-0.5 w-8 rounded bg-app-primary" aria-hidden="true" />
          <p className="mt-1.5 text-[13px] text-st-warning-text">
            {due} unit{due === 1 ? " has" : "s have"} maintenance due within 14 days.
          </p>
        </div>
        <span className="demo-badge">Demo data</span>
      </div>
      <div className="mt-3 flex gap-5 border-b border-app-border px-5 text-[13px]" role="tablist" aria-label={`${title} views`}>
        <button {...t.tabProps("inventory")} className={TAB}>
          Inventory
        </button>
        <button {...t.tabProps("maintenance")} className={TAB}>
          Maintenance
        </button>
      </div>
      <div {...t.panelProps("inventory")} className="relative m-4 overflow-x-auto rounded-xl border border-app-border bg-white">
        <Table
          caption="Units and availability"
          head={["Unit", "Size", "Next check", "Availability"]}
          rows={units.map((u) => [
            u.name,
            <span key="s" className="font-mono">{u.size}</span>,
            <span key="n">
              <span className={`font-mono ${u.due === "overdue" ? "text-st-danger-text" : ""}`}>{u.nextCheck}</span>
              {u.due ? (
                <AppBadge tone={u.due === "overdue" ? "danger" : "warning"} className="ml-1.5">
                  {u.due === "overdue" ? "Overdue" : "Due soon"}
                </AppBadge>
              ) : null}
            </span>,
            <AppBadge key="a" tone={STATE_TONE[u.state]}>{u.state}</AppBadge>,
          ])}
        />
      </div>
      <div {...t.panelProps("maintenance")} className="relative m-4 overflow-x-auto rounded-xl border border-app-border bg-white">
        <Table
          caption="Units in maintenance"
          head={["Unit", "Reason", "Expected back", "Status"]}
          rows={repairs.map((r) => [r.name, r.reason, <span key="b" className="font-mono">{r.back}</span>, <AppBadge key="m" tone="warning">In maintenance</AppBadge>])}
        />
      </div>
    </section>
  );
}
