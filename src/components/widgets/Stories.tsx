"use client";

import { useEffect, useState } from "react";
import { announce, prefersReducedMotion } from "@/components/kit/rh";
import { AppBadge, AppWindow } from "./app";
import { useStory } from "./live";
import { ActivityLog, CopilotPanel, type CopilotAction, type LogEntry } from "./Copilot";

type Entry = Omit<LogEntry, "onUndo"> & { undo?: string };

export interface StoryAction extends CopilotAction {
  /** Log line once confirmed, e.g. "reschedule_session · … · confirmed by Nok". */
  log: string;
}

/** The demo tools the app can reverse. Blocking gear, editing a customer or opening a register has no undo. */
const UNDOABLE = new Set(["reschedule_session"]);

/** Copilot panel with its log. Only reversible actions offer Undo. */
export function CopilotStory({
  id,
  question,
  tools,
  answer,
  actions = [],
  log,
  time,
  stacked = false,
  children,
}: {
  id: string;
  question: string;
  tools: string[];
  answer: string;
  actions?: StoryAction[];
  log: { time: string; who: LogEntry["who"]; text: string }[];
  /** Clock time on new log rows. */
  time: string;
  /** One column, for use inside a hero. */
  stacked?: boolean;
  /** Extra cell under the log, e.g. an MCP transcript. */
  children?: React.ReactNode;
}) {
  const [entries, setEntries] = useState<Entry[]>(() => log.map((l, i) => ({ id: `s${i}`, ...l })));
  const [undone, setUndone] = useState<Record<string, number>>({});
  const story = useStory();
  const shown: LogEntry[] = entries.map(({ undo, ...e }) => ({
    ...e,
    onUndo: undo
      ? () => {
          setEntries((l) => [
            { id: `${e.id}-undo-${l.length}`, time, who: "Staff", text: `Undo · ${undo} reversed` },
            ...l.map((x) => (x.id === e.id ? { ...x, undo: undefined } : x)),
          ]);
          story?.set(e.id, false);
          setUndone((u) => ({ ...u, [e.id]: (u[e.id] ?? 0) + 1 }));
          announce(`Undone. ${undo} reversed.`);
        }
      : undefined,
  }));
  return (
    <div className={`grid gap-6 [&>*]:min-w-0 ${stacked ? "" : "lg:grid-cols-12"}`}>
      <CopilotPanel
        id={id}
        className={stacked ? "" : "lg:col-span-7"}
        question={question}
        tools={tools}
        answer={answer}
        actions={actions}
        undone={undone}
        onConfirm={(actionId) => {
          const a = actions.find((x) => x.id === actionId)!;
          story?.set(a.id, true);
          // Confirmed again after an undo: the earlier entry keeps its text but gives up the id.
          setEntries((l) => [{ id: a.id, time, who: "AI", text: a.log, undo: UNDOABLE.has(a.tool) ? a.tool : undefined }, ...l.map((x) => (x.id === a.id ? { ...x, id: `${x.id}-${l.length}` } : x))]);
        }}
      />
      <div className={`flex flex-col gap-6 ${stacked ? "" : "lg:col-span-5"}`}>
        <ActivityLog id={`${id}-log`} entries={shown} />
        {children}
      </div>
    </div>
  );
}

export interface ConditionLayer {
  label: string;
  unit: string;
  /** Hourly points shown: [hour label, value]. */
  points: [hour: string, value: number][];
  max?: number;
  min?: number;
}

/** A spot's forecast against the operator's own limits, with the optional booking stop. */
export function ConditionsBoard({
  id,
  place,
  stats,
  layer: first,
  layers = [first],
  session,
  bookingStop = false,
  message,
  move,
}: {
  id: string;
  place: string;
  stats: [label: string, value: string][];
  layer: ConditionLayer;
  /** More forecasts to switch between; the first is shown first. */
  layers?: ConditionLayer[];
  /** Session checked against the limit: its hour must be one of the points. */
  session: { title: string; hour: string };
  bookingStop?: boolean;
  /** Message to everyone booked on the session. */
  message?: { to: string; text: string };
  /** Copilot action on this page that moves the session to another day. */
  move?: { action: string; to: string };
}) {
  const moved = Boolean(useStory()?.done[move?.action ?? ""]);
  const [stopped, setStopped] = useState(false);
  const [sent, setSent] = useState(false);
  const [picked, setPicked] = useState(0);
  const layer = layers[picked];
  const limited = layer.max !== undefined || layer.min !== undefined;
  const outside = (v: number) => (layer.max !== undefined && v > layer.max) || (layer.min !== undefined && v < layer.min);
  const value = layer.points.find(([h]) => h === session.hour)![1];
  const top = Math.max(...layer.points.map((p) => p[1]), layer.max ?? 0) * 1.1;
  const over = layer.max !== undefined && value > layer.max;
  return (
    <AppWindow id={id} title={`Conditions · ${place}`} meta="Marine data via Stormglass">
      <div className="rounded-xl border border-app-border bg-white p-4">
        <dl className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
          {stats.map(([k, v]) => (
            <div key={k} className="rounded-lg bg-app-bg p-2">
              <dt className="text-[11px] text-app-muted">{k}</dt>
              <dd className="font-mono text-[12px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        {layers.length > 1 ? (
          <div className="mt-3 flex gap-1 rounded-lg bg-app-bg p-1" role="group" aria-label="Forecast">
            {layers.map((l, i) => (
              <button
                key={l.label}
                type="button"
                aria-pressed={i === picked}
                onClick={() => setPicked(i)}
                className="min-h-11 flex-1 rounded-md text-[13px] text-app-muted aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:text-app-text aria-pressed:shadow-sm"
              >
                {l.label}
              </button>
            ))}
          </div>
        ) : null}
        <p className="mt-4 text-[12px] font-semibold text-app-muted">
          {limited ? (
            <>
          {layer.label} against your limit ({[layer.min && `min ${layer.min}`, layer.max && `max ${layer.max}`].filter(Boolean).join(", ")} {layer.unit})
            </>
          ) : (
            `${layer.label}, ${layer.unit}`
          )}
        </p>
        <div className="relative mt-2">
          {layer.max !== undefined ? (
            <span
              className="absolute inset-x-0 border-t-2 border-dashed border-st-danger/60"
              style={{ bottom: `${(layer.max / top) * 96 + 40}px` }}
              aria-hidden="true"
            />
          ) : null}
          <ul className="flex items-end gap-1.5 text-center font-mono text-[11px]" aria-label={`${layer.label} forecast`}>
            {layer.points.map(([h, v]) => (
              <li key={h} className="flex-1">
                <span
                  className={`block rounded-t ${outside(v) ? "bg-st-warning" : "bg-app-primary/60"}`}
                  style={{ height: `${(v / top) * 96}px` }}
                  aria-hidden="true"
                />
                <span className={`block h-5 pt-1 font-semibold ${outside(v) ? "text-st-warning-text" : ""}`}>
                  {v}
                  <span className="sr-only"> {layer.unit}</span>
                </span>
                <span className="block h-5 text-app-muted">{h}</span>
              </li>
            ))}
          </ul>
        </div>
        {moved ? (
          <p className="mt-3 rounded-lg border border-st-success/30 bg-st-success/10 px-3 py-2.5 text-[13px] text-st-success-text">
            <AppBadge tone="success" className="mr-1.5">
              Resolved
            </AppBadge>
            {session.title} moved to {move!.to}. It is no longer planned for {session.hour} here.
          </p>
        ) : !limited ? null : outside(value) ? (
          <p className="mt-3 rounded-lg border border-st-warning/40 bg-st-warning/5 px-3 py-2.5 text-[13px]">
            <AppBadge tone="warning" className="mr-1.5">
              Outside limits
            </AppBadge>
            {session.title} {session.hour}: {value} {layer.unit} is {over ? "above" : "below"} your {over ? layer.max : layer.min} {layer.unit} limit. Flagged on the planner.
          </p>
        ) : (
          <p className="mt-3 rounded-lg border border-st-success/30 bg-st-success/10 px-3 py-2.5 text-[13px] text-st-success-text">
            {session.title} {session.hour}: within your limits.
          </p>
        )}
        {bookingStop ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <label className="flex min-h-11 items-center gap-2">
              <input
                type="checkbox"
                checked={stopped}
                onChange={(e) => {
                  setStopped(e.target.checked);
                  announce(e.target.checked ? "New bookings stopped for this session." : "Session open for bookings again.");
                }}
                className="h-4 w-4 accent-app-primary"
              />
              Stop new bookings when outside limits
            </label>
            <AppBadge tone={stopped ? "danger" : "success"}>{stopped ? "Closed on the widget" : "Open on the widget"}</AppBadge>
          </div>
        ) : null}
        {message ? (
          <div className="mt-3 rounded-lg border border-app-border p-3 text-[13px]">
            <p className="text-[12px] font-semibold text-app-muted">Email to {message.to}</p>
            <p className="mt-1">{message.text}</p>
            <button
              type="button"
              disabled={sent}
              onClick={() => {
                setSent(true);
                announce(`Sent to ${message.to}.`);
              }}
              className="app-btn app-btn-primary mt-3 min-h-11 px-4 text-[13px] disabled:opacity-70"
            >
              {sent ? `Sent to ${message.to} ✓` : "Simulate send"}
            </button>
          </div>
        ) : null}
      </div>
      <p className="mt-2 px-1 text-[12px] text-app-muted">When forecast data is missing, nothing is blocked. The final call stays with your team.</p>
    </AppWindow>
  );
}

/** What an outside assistant asked and which tools it ran over MCP. */
export function McpTranscript({ lines, note }: { lines: { who: "You" | "Assistant" | "Tool"; text: string }[]; note: React.ReactNode }) {
  const [shown, setShown] = useState(1);
  useEffect(() => {
    if (shown >= lines.length) return;
    const t = window.setTimeout(() => setShown((n) => (prefersReducedMotion() ? lines.length : n + 1)), prefersReducedMotion() ? 0 : 900);
    return () => window.clearTimeout(t);
  }, [shown, lines.length]);
  return (
    <div className="card-dark p-5 text-white">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">Your assistant, over MCP</p>
        <span className="demo-badge-dark text-white/70">Demo data</span>
      </div>
      <div className="mt-4 space-y-2 rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-[12px] leading-5 [overflow-wrap:anywhere]">
        {lines.map((l, i) => (
          <p key={l.text} className={`transition-opacity duration-500 motion-reduce:transition-none ${i < shown ? "" : "opacity-0"} ${l.who === "Tool" ? "text-indigo-300" : ""}`}>
            {l.who === "Tool" ? `→ ${l.text}` : `${l.who}: ${l.text}`}
          </p>
        ))}
      </div>
      <p className="mt-3 text-[13px] leading-6 text-white/70">{note}</p>
    </div>
  );
}
