"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { BADGE, announce, prefersReducedMotion } from "@/components/kit/rh";

type ActionId = "gear" | "move";
type CardState = "pending" | "confirming" | "cancelled" | "done" | "undone";
type Kind = "ai" | "mcp" | "staff";
interface LogRow {
  id: number;
  text: string;
  kind: Kind;
  /** Shows an Undo button until it is used. */
  undoable: boolean;
}

const ACTIONS: Record<ActionId, { tool: string; log: string; done: string; undo: boolean }> = {
  gear: {
    tool: "block_gear_for_maintenance",
    log: "block_gear_for_maintenance · Helmet Kids S #KH-08 · confirmed by Marc (Desk Manager)",
    done: "Helmet #KH-08 is out of service until 22 Dec.",
    undo: false,
  },
  move: {
    tool: "reschedule_session",
    log: "reschedule_session · Private · 3 h → 12:30–15:30 · confirmed by Marc (Desk Manager)",
    done: "Private moved to 12:30–15:30.",
    undo: true,
  },
};

const BOT_ICON = (
  <>
    <path d="M12 8V4H8" />
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
  </>
);

function ConfirmCard({
  action,
  state,
  onCancel,
  onConfirm,
  children,
}: {
  action: ActionId;
  state: CardState;
  onCancel: () => void;
  onConfirm: () => void;
  children: ReactNode;
}) {
  const a = ACTIONS[action];
  const ref = useRef<HTMLDivElement>(null);
  const resolved = state === "cancelled" || state === "done" || state === "undone";

  // Move focus to the result each time it changes (done, cancelled, undone):
  // the log's Undo button disappears once used.
  useEffect(() => {
    if (resolved) ref.current?.focus();
  }, [resolved, state]);

  if (state === "cancelled") {
    return (
      <div ref={ref} id={`confirm-${action}`} data-action={action} tabIndex={-1} className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-xs text-app-muted">
        Cancelled <code>{a.tool}</code>. Nothing changed.
      </div>
    );
  }
  if (state === "undone") {
    return (
      <div ref={ref} id={`confirm-${action}`} data-action={action} tabIndex={-1} className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-xs text-app-muted">
        Undone <code>{a.tool}</code>. The private is back at 09:30. See the log below.
      </div>
    );
  }
  if (state === "done") {
    return (
      <div ref={ref} id={`confirm-${action}`} data-action={action} tabIndex={-1} className="rounded-md bg-st-success/10 px-3 py-2 text-xs text-st-success-text">
        ✓ <code>{a.tool}</code> done. {a.done} See the log below.
      </div>
    );
  }
  const busy = state === "confirming";
  return (
    <div
      id={`confirm-${action}`}
      data-action={action}
      className="rounded-lg border border-st-warning/40 bg-white p-4 shadow-sm"
      role="group"
      aria-labelledby={`confirm-${action}-title`}
    >
      <p id={`confirm-${action}-title`} className="text-[14px] font-semibold">
        Confirm action: <code className="rounded bg-app-bg px-1 text-[12px]">{a.tool}</code>
        <span className="app-risk bg-st-warning/10 text-st-warning-text">medium</span>
      </p>
      <p className="mt-1 text-[13px]">This action requires your explicit approval before the AI can execute it.</p>
      {children}
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" className="rh-cancel app-btn app-btn-secondary min-h-11 px-4 text-[13px] disabled:opacity-50" disabled={busy} onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className="rh-confirm app-btn min-h-11 bg-st-warning-fill px-4 text-[13px] text-white hover:brightness-110 disabled:opacity-60"
          disabled={busy}
          onClick={onConfirm}
        >
          {busy ? "Confirming…" : "Confirm"}
        </button>
      </div>
    </div>
  );
}

const BADGE_FOR: Record<Kind, string> = { ai: BADGE.ai, mcp: BADGE.info, staff: BADGE.neutral };
const LABEL_FOR: Record<Kind, string> = { ai: "AI", mcp: "MCP", staff: "Staff" };

/**
 * Copilot confirm cards and the Logs widget. One parent owns the state (the
 * prototype's RH.createStore): confirming a card writes a row into the log,
 * and the reversible move can be undone from there.
 */
export function CopilotAndLogs({ copilotIntro, logsIntro }: { copilotIntro: ReactNode; logsIntro: ReactNode }) {
  const [cards, setCards] = useState<Record<ActionId, CardState>>({ gear: "pending", move: "pending" });
  const [rows, setRows] = useState<LogRow[]>([]);
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  function logRow(text: string, kind: Kind, undoable = false) {
    const id = nextId.current++;
    setRows((prev) => [{ id, text, kind, undoable }, ...prev]);
  }

  function cancel(action: ActionId) {
    const a = ACTIONS[action];
    setCards((c) => ({ ...c, [action]: "cancelled" }));
    announce(`Cancelled ${a.tool}. Nothing changed.`);
  }

  function confirm(action: ActionId) {
    const a = ACTIONS[action];
    setCards((c) => ({ ...c, [action]: "confirming" }));
    const t = window.setTimeout(
      () => {
        logRow(a.log, "ai", a.undo);
        setCards((c) => ({ ...c, [action]: "done" }));
        announce(`${a.tool} done. ${a.done}`);
      },
      prefersReducedMotion() ? 0 : 600,
    );
    timers.current.push(t);
  }

  function undo(rowId: number) {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, undoable: false } : r)));
    setCards((c) => ({ ...c, move: "undone" }));
    logRow(`Undo · ${ACTIONS.move.tool} reversed · Private back at 09:30`, "staff");
    announce("Undone. The private is back at 09:30, and the undo is logged.");
  }

  return (
    <>
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:col-span-5">{copilotIntro}</div>

        <div className="lg:col-span-7">
          <article data-theme="light" className="overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]" aria-labelledby="copilot-title">
            <header className="flex items-center gap-2 border-b border-app-border bg-white px-4 py-3">
              <svg className="h-5 w-5 shrink-0 text-app-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {BOT_ICON}
              </svg>
              <h4 id="copilot-title" className="font-semibold">
                Copilot
              </h4>
              <span className="demo-badge ml-auto">Demo data</span>
            </header>
            <div className="space-y-4 bg-white px-4 py-4">
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-lg bg-app-primary px-3 py-2 text-sm text-white">
                  <span className="sr-only">Marc asked: </span>What needs attention this morning?
                </p>
              </div>
              <div className="flex gap-2">
                <svg className="mt-1 h-5 w-5 shrink-0 text-app-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  {BOT_ICON}
                </svg>
                <div className="min-w-0 flex-1 space-y-2">
                  <ul className="space-y-2" aria-label="Tools the Copilot ran">
                    <li className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]">
                      list_today_sessions<span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                      <span className="ml-auto text-st-success-text" aria-label="completed">
                        ✓
                      </span>
                    </li>
                    <li className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]">
                      list_gear_availability<span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                      <span className="ml-auto text-st-success-text" aria-label="completed">
                        ✓
                      </span>
                    </li>
                  </ul>
                  <p className="rounded-lg bg-app-sky px-3 py-2 text-sm leading-relaxed">
                    <span className="sr-only">Copilot answered: </span>Two things. Helmet Kids S #KH-08 passed its check date on 15 Dec but still shows as available; spare #KH-11 is serviced and free. And the 09:30 Martin private has no French-speaking instructor. Léa D. is free from 12:30, and their note says any time Saturday.
                  </p>
                </div>
              </div>
              <div id="confirms" className="space-y-3 sm:pl-7">
                <ConfirmCard action="gear" state={cards.gear} onCancel={() => cancel("gear")} onConfirm={() => confirm("gear")}>
                  <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px]">
                    <dt className="text-app-muted">Unit</dt>
                    <dd className="font-medium">Helmet Kids S #KH-08</dd>
                    <dt className="text-app-muted">Reason</dt>
                    <dd className="font-medium">Check date passed</dd>
                    <dt className="text-app-muted">Until</dt>
                    <dd className="font-mono font-medium">22 Dec 2026</dd>
                  </dl>
                </ConfirmCard>
                <ConfirmCard action="move" state={cards.move} onCancel={() => cancel("move")} onConfirm={() => confirm("move")}>
                  <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px]">
                    <dt className="text-app-muted">Session</dt>
                    <dd className="font-medium">Private · 3 h · Martin family</dd>
                    <dt className="text-app-muted">From</dt>
                    <dd className="font-mono font-medium">Sat 19 Dec 09:30–12:30</dd>
                    <dt className="text-app-muted">To</dt>
                    <dd className="font-mono font-medium">Sat 19 Dec 12:30–15:30</dd>
                  </dl>
                </ConfirmCard>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div className="mt-20 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:order-2 lg:col-span-5">{logsIntro}</div>
        <div className="lg:order-1 lg:col-span-7">
          <article data-theme="light" className="overflow-hidden rounded-xl border border-app-border bg-white text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]" aria-labelledby="logs-title">
            <header className="flex items-center justify-between border-b border-app-border px-4 py-3">
              <h4 id="logs-title" className="font-semibold">
                Logs
              </h4>
              <span className="demo-badge">Demo data</span>
            </header>
            <ul id="audit-log" className="divide-y divide-app-border text-[13px]">
              {rows.map((r) => (
                <li key={r.id} className="flex items-start gap-2 bg-app-sky/50 px-4 py-2.5">
                  <span className="font-mono text-[11px] leading-5 text-app-muted">08:21</span>
                  <span className={BADGE_FOR[r.kind]}>{LABEL_FOR[r.kind]}</span>
                  <span className="min-w-0 flex-1">{r.text}</span>
                  {r.undoable && (
                    <button type="button" className="min-h-11 shrink-0 px-2 text-xs font-medium text-app-primary underline underline-offset-2" onClick={() => undo(r.id)}>
                      Undo
                    </button>
                  )}
                </li>
              ))}
              <li className="flex items-start gap-2 px-4 py-2.5">
                <span className="font-mono text-[11px] leading-5 text-app-muted">08:12</span>
                <span className="app-badge app-badge-info">MCP</span>
                <span className="min-w-0 flex-1">Token &quot;Ops-Claude&quot; ran list_today_sessions · Staff role</span>
              </li>
              <li className="flex items-start gap-2 px-4 py-2.5">
                <span className="font-mono text-[11px] leading-5 text-app-muted">07:41</span>
                <span className="app-badge app-badge-neutral">Staff</span>
                <span className="min-w-0 flex-1">Marc (Desk Manager) assigned Sofia B. to Adult Ski Group · Level 1</span>
              </li>
              <li className="flex items-start gap-2 px-4 py-2.5">
                <span className="font-mono text-[11px] leading-5 text-app-muted">07:32</span>
                <span className="app-badge app-badge-neutral">Staff</span>
                <span className="min-w-0 flex-1">Marc (Desk Manager) opened the register</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </>
  );
}
