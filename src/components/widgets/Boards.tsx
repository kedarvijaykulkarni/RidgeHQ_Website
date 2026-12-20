"use client";

// Data-driven product screens shared by the marketing pages. Each one is a
// working demo: state changes are real within the page, fictional in content.
import { useState } from "react";
import { announce } from "@/components/kit/rh";
import { useTabs } from "@/components/kit/useTabs";
import { AppBadge, AppWindow, hhmm, type BadgeTone } from "./app";

export type Cell = string | { text: string; tone?: BadgeTone; mono?: boolean };

function CellView({ cell }: { cell: Cell }) {
  if (typeof cell === "string") return <>{cell}</>;
  if (cell.tone) return <AppBadge tone={cell.tone}>{cell.text}</AppBadge>;
  return <span className={cell.mono ? "font-mono text-[12px]" : ""}>{cell.text}</span>;
}

const TAB =
  "-mb-px min-h-11 shrink-0 border-b-2 border-transparent px-1 text-[13px] text-app-muted hover:text-app-text data-[active]:border-app-primary data-[active]:font-medium data-[active]:text-app-primary";

export interface BoardRow {
  id: string;
  cells: Cell[];
  /** Filter values this row matches, besides "All". */
  tags?: string[];
}
export interface BoardAction {
  label: string;
  /** Replaces cells of existing rows, by row id. */
  patch?: Record<string, Cell[]>;
  /** New filter tags, by row id, when the step moves a row to another filter. */
  tags?: Record<string, string[]>;
  /** Rows added to the top. */
  add?: BoardRow[];
  /** What happened, shown under the table and read out. */
  result: string;
}

/**
 * A list screen: filter chips, rows and simulated steps. Steps run in order;
 * after the last one the demo can be started again. Rows stack on phones.
 */
export function ListBoard({
  id,
  title,
  meta,
  columns,
  rows: initial,
  filters,
  filterLabel = "Filter",
  actions = [],
  footer,
}: {
  id: string;
  title: string;
  meta?: string;
  columns: string[];
  rows: BoardRow[];
  filters?: string[];
  filterLabel?: string;
  actions?: BoardAction[];
  footer?: string;
}) {
  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState("All");
  const [step, setStep] = useState(0);
  const action = actions[step];
  const shown = rows.filter((r) => filter === "All" || r.tags?.includes(filter));

  function run() {
    if (!action) {
      setRows(initial);
      setStep(0);
      announce("Demo started again.");
      return;
    }
    setRows((rs) => [...(action.add ?? []), ...rs.map((r) => ({ ...r, cells: action.patch?.[r.id] ?? r.cells, tags: action.tags?.[r.id] ?? r.tags }))]);
    setStep(step + 1);
    announce(action.result);
  }

  return (
    <AppWindow id={id} title={title} meta={meta} footer={footer}>
      {filters ? (
        <div className="mb-2 flex flex-wrap gap-1.5" role="group" aria-label={filterLabel}>
          {["All", ...filters].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                const n = rows.filter((r) => f === "All" || r.tags?.includes(f)).length;
                announce(`Showing ${n} of ${rows.length}.`);
              }}
              className="min-h-11 rounded-full border border-app-border bg-white px-3.5 text-[12px] font-medium text-app-muted aria-pressed:border-app-primary aria-pressed:bg-app-sky aria-pressed:text-app-teal-800"
            >
              {f}
            </button>
          ))}
        </div>
      ) : null}
      <div className="overflow-hidden rounded-xl border border-app-border bg-white">
        <table className="w-full text-[13px] max-sm:block">
          <caption className="sr-only">{title}</caption>
          <thead className="border-b border-app-border text-left font-mono text-[11px] text-app-muted max-sm:sr-only">
            <tr>
              {columns.map((c) => (
                <th key={c} scope="col" className="px-3 py-2 font-medium">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-app-border max-sm:block">
            {shown.map((r) => (
              <tr key={r.id} className="max-sm:grid max-sm:gap-1 max-sm:px-3 max-sm:py-2.5">
                {r.cells.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="text-left font-medium text-app-text sm:px-3 sm:py-2.5">
                      <CellView cell={cell} />
                    </th>
                  ) : (
                    <td key={i} className="max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3 sm:px-3 sm:py-2.5">
                      <span className="text-[12px] text-app-muted sm:hidden">{columns[i]}</span>
                      <span className="max-sm:text-right">
                        <CellView cell={cell} />
                      </span>
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 ? <p className="px-3 py-6 text-center text-[13px] text-app-muted">Nothing here in the demo data.</p> : null}
      </div>
      {actions.length ? (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" onClick={run} className={`app-btn min-h-11 px-4 text-[13px] ${action ? "app-btn-primary" : "app-btn-secondary"}`}>
            {action ? `Simulate: ${action.label}` : "Start the demo again"}
          </button>
          {step > 0 ? <p className="min-w-0 flex-1 text-[13px] text-st-success-text">✓ {actions[step - 1].result}</p> : null}
        </div>
      ) : null}
    </AppWindow>
  );
}

export interface FlowStep {
  label: string;
  title: string;
  rows?: [label: string, value: string][];
  badge?: { tone: BadgeTone; text: string };
  note?: string;
}

/** A process shown one step at a time: checkout, waiver, order history. */
export function FlowDemo({ id, title, meta, steps, footer }: { id: string; title: string; meta?: string; steps: FlowStep[]; footer?: string }) {
  const [at, setAt] = useState(0);
  const s = steps[at];
  const go = (n: number) => {
    setAt(n);
    announce(`Step ${n + 1} of ${steps.length}: ${steps[n].title}`);
  };
  return (
    <AppWindow id={id} title={title} meta={meta} footer={footer}>
      <ol className="mb-2 flex gap-1.5" aria-label="Steps">
        {steps.map((x, i) => (
          <li
            key={x.label}
            aria-current={i === at ? "step" : undefined}
            className={`min-w-0 flex-1 truncate border-t-2 pt-1.5 text-[11px] ${i <= at ? "border-app-primary text-app-teal-800" : "border-app-border text-app-muted"} ${i === at ? "font-semibold" : ""}`}
          >
            {i + 1} · {x.label}
          </li>
        ))}
      </ol>
      <div className="min-h-[190px] rounded-xl border border-app-border bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-semibold">{s.title}</p>
          {s.badge ? <AppBadge tone={s.badge.tone}>{s.badge.text}</AppBadge> : null}
        </div>
        {s.rows ? (
          <dl className="mt-3 divide-y divide-app-border text-[13px]">
            {s.rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2">
                <dt className="text-app-muted">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {s.note ? <p className="mt-3 text-[13px] text-app-muted">{s.note}</p> : null}
      </div>
      <div className="mt-3 flex justify-between gap-3">
        <button type="button" disabled={at === 0} onClick={() => go(at - 1)} className="app-btn app-btn-secondary min-h-11 px-4 text-[13px] disabled:opacity-50">
          Back
        </button>
        <button
          type="button"
          onClick={() => go(at === steps.length - 1 ? 0 : at + 1)}
          className="app-btn app-btn-primary min-h-11 px-5 text-[13px]"
        >
          {at === steps.length - 1 ? "Start again" : "Next"}
        </button>
      </div>
    </AppWindow>
  );
}

export interface StatView {
  label: string;
  tiles?: [label: string, value: string][];
  barsTitle?: string;
  /** `share` is the bar length, 0 to 100. */
  bars?: { label: string; value: string; share: number; color?: string }[];
  list?: { text: string; badge?: { tone: BadgeTone; text: string } }[];
  note?: string;
}

/** Report screen: tiles, bars and lists, with a tab per view. */
export function StatBoard({ id, title, meta, views, footer }: { id: string; title: string; meta?: string; views: StatView[]; footer?: string }) {
  const ids = views.map((_, i) => String(i));
  const t = useTabs(ids, "0", id);
  return (
    <AppWindow id={id} title={title} meta={meta} footer={footer}>
      {views.length > 1 ? (
        <div className="relative mb-3 flex gap-5 overflow-x-auto border-b border-app-border" role="tablist" aria-label={`${title} views`}>
          {views.map((v, i) => (
            <button key={v.label} {...t.tabProps(ids[i])} className={TAB}>
              {v.label}
            </button>
          ))}
        </div>
      ) : null}
      {views.map((v, i) => (
        <div key={v.label} {...(views.length > 1 ? t.panelProps(ids[i]) : {})} className="space-y-3">
          {v.tiles ? (
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(120px,1fr))]">
              {v.tiles.map(([k, val]) => (
                <div key={k} className="rounded-lg border border-app-border bg-white p-3">
                  <dt className="text-[11px] text-app-muted">{k}</dt>
                  <dd className="mt-0.5 font-mono text-[17px] font-semibold">{val}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {v.bars ? (
            <div className="rounded-xl border border-app-border bg-white p-4">
              {v.barsTitle ? <p className="mb-3 text-[12px] font-semibold text-app-muted">{v.barsTitle}</p> : null}
              <ul className="space-y-3 text-[13px]">
                {v.bars.map((b) => (
                  <li key={b.label}>
                    <span className="flex justify-between gap-3">
                      <span>{b.label}</span>
                      <span className="font-mono font-semibold">{b.value}</span>
                    </span>
                    <span className="mt-1 block h-2 overflow-hidden rounded-full bg-app-bg" aria-hidden="true">
                      <span className="block h-full rounded-full" style={{ width: `${b.share}%`, background: b.color ?? "#007a70" }} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {v.list ? (
            <ul className="divide-y divide-app-border rounded-xl border border-app-border bg-white text-[13px]">
              {v.list.map((l) => (
                <li key={l.text} className="flex items-start justify-between gap-3 px-3 py-2.5">
                  <span>{l.text}</span>
                  {l.badge ? <AppBadge tone={l.badge.tone}>{l.badge.text}</AppBadge> : null}
                </li>
              ))}
            </ul>
          ) : null}
          {v.note ? <p className="text-[12px] text-app-muted">{v.note}</p> : null}
        </div>
      ))}
    </AppWindow>
  );
}

export interface AssignSession {
  id: string;
  title: string;
  from: number;
  to: number;
  /** Staff id, or null for the session to fill. */
  staff: string | null;
}
export interface AssignStaff {
  id: string;
  name: string;
  role: string;
  /** Set when this person isn't linked to the open session's activity. */
  notLinked?: boolean;
}

/** Picks a person for the open session and refuses overlaps, as the app does. */
export function AssignBoard({
  id,
  title,
  meta,
  sessions,
  staff,
  footer,
}: {
  id: string;
  title: string;
  meta?: string;
  sessions: AssignSession[];
  staff: AssignStaff[];
  footer?: string;
}) {
  const [assigned, setAssigned] = useState<string | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const open = sessions.find((s) => s.staff === null)!;
  const time = (s: AssignSession) => `${hhmm(s.from)}–${hhmm(s.to)}`;

  function pick(p: AssignStaff) {
    const clash = sessions.find((s) => s.staff === p.id && s.from < open.to && s.to > open.from);
    const next = p.notLinked
      ? { ok: false, text: `Refused. ${p.name} isn't linked to this activity.` }
      : clash
        ? { ok: false, text: `Refused. ${p.name} overlaps ${time(clash)} ${clash.title}.` }
        : { ok: true, text: `${p.name} assigned to ${open.title}.` };
    if (next.ok) setAssigned(p.id);
    setMessage(next);
    announce(next.text);
  }

  return (
    <AppWindow id={id} title={title} meta={meta} footer={footer}>
      <ul className="divide-y divide-app-border rounded-xl border border-app-border bg-white text-[13px]">
        {sessions.map((s) => {
          const who = staff.find((p) => p.id === (s.staff ?? assigned));
          return (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2.5">
              <span>
                <span className="font-medium">{s.title}</span>
                <span className="block font-mono text-[11px] text-app-muted">{time(s)}</span>
              </span>
              {who ? <AppBadge tone="info">{who.name}</AppBadge> : <AppBadge tone="warning">Needs someone</AppBadge>}
            </li>
          );
        })}
      </ul>
      <p id={`${id}-pick`} className="mt-3 text-[12px] font-semibold text-app-muted">
        Who takes {open.title}?
      </p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3" role="group" aria-labelledby={`${id}-pick`}>
        {staff.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={assigned === p.id}
            onClick={() => pick(p)}
            className="min-h-11 rounded-md border border-app-border bg-white px-3 py-2 text-left text-[13px] hover:border-app-primary aria-pressed:border-app-primary aria-pressed:bg-app-sky"
          >
            <span className="block font-medium">{p.name}</span>
            <span className="block text-[11px] text-app-muted">{p.role}</span>
          </button>
        ))}
      </div>
      <p className={`mt-3 min-h-10 text-[13px] ${message ? (message.ok ? "text-st-success-text" : "text-st-danger-text") : "text-app-muted"}`}>
        {message ? message.text : "Pick a person. An overlap is refused when you assign it."}
      </p>
    </AppWindow>
  );
}

export interface Stay {
  room: string;
  /** First night, as an index into `nights`. */
  from: number;
  nights: number;
  label: string;
  kind: "booked" | "maintenance" | "unavailable";
}
const STAY_TONE: Record<Stay["kind"], string> = {
  booked: "border-st-info/30 bg-st-info/10 text-st-info-text",
  maintenance: "border-st-warning/30 bg-st-warning/10 text-st-warning-text",
  unavailable: "border-app-border bg-app-bg text-app-muted",
};

/** Rooms by night. One simulated booking fills free nights; a taken night can't be sold twice. */
export function NightsBoard({
  id,
  title,
  meta,
  nights,
  rooms,
  stays,
  request,
  footer,
}: {
  id: string;
  title: string;
  meta?: string;
  nights: string[];
  rooms: string[];
  stays: Stay[];
  /** The booking to place. */
  request: { label: string; from: number; nights: number };
  footer?: string;
}) {
  const [placed, setPlaced] = useState<Stay | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  // The request is one booking: choosing another free room moves it.
  const all = placed ? [...stays, placed] : stays;
  const span = `${nights[request.from]}, ${request.nights} night${request.nights === 1 ? "" : "s"}`;

  function place(room: string) {
    const clash = stays.find((s) => s.room === room && s.from < request.from + request.nights && s.from + s.nights > request.from);
    const next = clash
      ? { ok: false, text: `${room} isn't free: ${clash.label}.` }
      : { ok: true, text: `${request.label} placed in ${room} from ${span}.` };
    if (next.ok) setPlaced({ room, from: request.from, nights: request.nights, label: request.label, kind: "booked" });
    setMessage(next);
    announce(next.text);
  }

  return (
    <AppWindow id={id} title={title} meta={meta} footer={footer}>
      <div className="relative overflow-x-auto rounded-xl border border-app-border bg-white" role="region" aria-label={`${title}, rooms by night`} tabIndex={0}>
        <div className="min-w-[520px] text-[12px]">
          <div className="grid border-b border-app-border font-mono text-[11px] text-app-muted" style={{ gridTemplateColumns: `110px repeat(${nights.length}, 1fr)` }}>
            <span className="px-3 py-2">Room</span>
            {nights.map((n) => (
              <span key={n} className="border-l border-app-border/60 px-2 py-2">
                {n}
              </span>
            ))}
          </div>
          <ul>
            {rooms.map((room) => (
              <li
                key={room}
                className="grid items-stretch border-b border-app-border last:border-b-0"
                style={{ gridTemplateColumns: `110px repeat(${nights.length}, 1fr)` }}
              >
                <span className="row-start-1 px-3 py-3 font-medium">{room}</span>
                {all
                  .filter((s) => s.room === room)
                  .map((s) => (
                    <span
                      key={s.label + s.from}
                      className={`row-start-1 m-1 truncate rounded-md border px-2 py-2 ${STAY_TONE[s.kind]}`}
                      style={{ gridColumn: `${s.from + 2} / span ${s.nights}` }}
                    >
                      {s.label}
                      <span className="sr-only">
                        {" "}
                        from {nights[s.from]}, {s.nights} night{s.nights === 1 ? "" : "s"}
                      </span>
                    </span>
                  ))}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p id={`${id}-place`} className="mt-3 text-[12px] font-semibold text-app-muted">
        Place {request.label}, {span}
      </p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby={`${id}-place`}>
        {rooms.map((r) => (
          <button key={r} type="button" aria-pressed={placed?.room === r} onClick={() => place(r)} className="app-btn app-btn-secondary min-h-11 px-3 text-[13px] aria-pressed:border-app-primary aria-pressed:bg-app-sky">
            {r}
          </button>
        ))}
      </div>
      <p className={`mt-3 min-h-5 text-[13px] ${message?.ok ? "text-st-success-text" : "text-st-danger-text"}`}>{message?.text}</p>
    </AppWindow>
  );
}
