"use client";

import { Bot, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { announce, prefersReducedMotion } from "@/components/kit/rh";
import { AppBadge, type BadgeTone } from "./app";

export type Risk = "read" | "low" | "medium" | "high";

const RISK_CLASS: Record<Risk, string> = {
  read: "bg-st-neutral/10 text-st-neutral",
  low: "bg-st-info/10 text-st-info-text",
  medium: "bg-st-warning/10 text-st-warning-text",
  high: "bg-st-danger/10 text-st-danger-text",
};

export interface CopilotAction {
  id: string;
  /** A real tool name from the app's registry. */
  tool: string;
  risk: Exclude<Risk, "read">;
  rows: [label: string, value: string][];
  /** Outcome sentence shown once confirmed. */
  done: string;
}

function ConfirmCard({ action, onConfirm }: { action: CopilotAction; onConfirm?: (id: string) => void }) {
  const [state, setState] = useState<"open" | "pending" | "done" | "cancelled">("open");
  const result = useRef<HTMLParagraphElement>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (state === "done" || state === "cancelled") result.current?.focus();
  }, [state]);

  if (state === "cancelled")
    return (
      <p ref={result} id={`confirm-${action.id}`} tabIndex={-1} className="scroll-mt-24 rounded-md border border-app-border bg-app-bg px-3 py-2 text-xs text-app-muted">
        Cancelled <code>{action.tool}</code>. Nothing changed.
      </p>
    );
  if (state === "done")
    return (
      <p ref={result} id={`confirm-${action.id}`} tabIndex={-1} className="scroll-mt-24 rounded-md bg-st-success/10 px-3 py-2 text-xs text-st-success-text">
        ✓ <code>{action.tool}</code> done. {action.done}
      </p>
    );

  const titleId = `confirm-${action.id}-title`;
  return (
    <div
      id={`confirm-${action.id}`}
      role="group"
      aria-labelledby={titleId}
      className={`scroll-mt-24 rounded-lg border bg-white p-4 shadow-sm ${action.risk === "high" ? "border-st-danger/40" : "border-st-warning/40"}`}
    >
      <p id={titleId} className="text-[14px] font-semibold [overflow-wrap:anywhere]">
        Confirm action: <code className="rounded bg-app-bg px-1 text-[12px]">{action.tool}</code>
        <span className={`app-risk ${RISK_CLASS[action.risk]}`}>{action.risk}</span>
      </p>
      <p className="mt-1 text-[13px]">This action requires your explicit approval before the AI can execute it.</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px]">
        {action.rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-app-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          disabled={state === "pending"}
          onClick={() => {
            setState("cancelled");
            announce(`Cancelled ${action.tool}. Nothing changed.`);
          }}
          className="app-btn app-btn-secondary min-h-11 px-4 text-[13px] disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={state === "pending"}
          onClick={() => {
            setState("pending");
            timer.current = window.setTimeout(
              () => {
                onConfirm?.(action.id);
                setState("done");
                announce(`${action.tool} done. ${action.done}`);
              },
              prefersReducedMotion() ? 0 : 600,
            );
          }}
          className={`app-btn min-h-11 px-4 text-[13px] text-white hover:brightness-110 disabled:opacity-60 ${action.risk === "high" ? "bg-st-danger-fill" : "bg-st-warning-fill"}`}
        >
          {state === "pending" ? "Confirming…" : "Confirm"}
        </button>
      </div>
    </div>
  );
}

/** Low-risk tools in the demos run straight away; the other tools in a question only read. */
const LOW = new Set(["suggest_reschedule_for_weather", "toggle_ecommerce_visibility"]);
const toolRisk = (tool: string): Risk => (LOW.has(tool) ? "low" : "read");

/** The app's Copilot panel: what it read, what it found, and the actions waiting for a yes. */
export function CopilotPanel({
  id,
  question,
  tools,
  answer,
  actions,
  onConfirm,
  undone = {},
  className = "",
}: {
  id: string;
  question: string;
  tools: string[];
  answer: string;
  actions: CopilotAction[];
  onConfirm?: (id: string) => void;
  /** How often each action was undone. Undoing one puts its proposal back. */
  undone?: Record<string, number>;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-theme="light"
      aria-labelledby={`${id}-title`}
      className={`flex flex-col overflow-hidden rounded-xl border border-app-border bg-white text-app-text ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-app-border px-4 py-3">
        <Bot className="h-5 w-5 shrink-0 text-app-primary" aria-hidden="true" />
        <p id={`${id}-title`} className="font-semibold">
          Copilot
        </p>
        <span className="demo-badge ml-auto">Demo data</span>
      </div>
      <div className="flex-1 space-y-4 px-4 py-4">
        <div className="flex justify-end">
          <p className="max-w-[85%] rounded-lg bg-app-primary px-3 py-2 text-sm text-white">
            <span className="sr-only">You asked: </span>
            {question}
          </p>
        </div>
        <div className="flex gap-2">
          <Bot className="mt-1 h-5 w-5 shrink-0 text-app-primary" aria-hidden="true" />
          <div className="min-w-0 flex-1 space-y-2">
            <ul className="space-y-2" aria-label="Tools the Copilot ran">
              {tools.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]"
                >
                  {t}
                  <span className={`app-risk ${RISK_CLASS[toolRisk(t)]}`}>{toolRisk(t)}</span>
                  <span className="ml-auto text-st-success-text">
                    <span aria-hidden="true">✓</span>
                    <span className="sr-only">completed</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="rounded-lg bg-app-sky px-3 py-2 text-sm leading-relaxed">
              <span className="sr-only">Copilot answered: </span>
              {answer}
            </p>
          </div>
        </div>
        <div className="space-y-3 sm:pl-7">
          {actions.map((a) => (
            <ConfirmCard key={`${a.id}-${undone[a.id] ?? 0}`} action={a} onConfirm={onConfirm} />
          ))}
        </div>
      </div>
      <div className="flex items-end gap-2 border-t border-app-border p-3" aria-hidden="true">
        <div className="flex-1 rounded-md border border-app-border px-3 py-2 text-[13px] text-app-muted">Ask the copilot… (preview)</div>
        <span className="grid h-9 w-9 place-items-center rounded-md bg-app-teal-700 text-white">
          <Send className="h-4 w-4" />
        </span>
      </div>
    </section>
  );
}

export interface LogEntry {
  id: string;
  time: string;
  who: "AI" | "MCP" | "Staff" | "System";
  text: string;
  /** Present while the entry can still be undone. */
  onUndo?: () => void;
}
const WHO_TONE: Record<LogEntry["who"], BadgeTone> = { AI: "ai", MCP: "info", Staff: "neutral", System: "neutral" };

/** The app's Logs screen: who did what, with Undo where the action allows it. */
export function ActivityLog({ id, entries, className = "" }: { id: string; entries: LogEntry[]; className?: string }) {
  return (
    <section
      data-theme="light"
      aria-labelledby={`${id}-title`}
      className={`overflow-hidden rounded-xl border border-app-border bg-white text-app-text ${className}`}
    >
      <div className="flex items-center justify-between border-b border-app-border px-4 py-3">
        <p id={`${id}-title`} className="font-semibold">
          Logs
        </p>
        <span className="demo-badge">Demo data</span>
      </div>
      <ul className="divide-y divide-app-border text-[13px]">
        {entries.map((e) => (
          <li key={e.id} className="flex items-start gap-2 px-4 py-2.5">
            <span className="font-mono text-[11px] leading-5 text-app-muted">{e.time}</span>
            <AppBadge tone={WHO_TONE[e.who]}>{e.who}</AppBadge>
            <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{e.text}</span>
            {e.onUndo ? (
              <button
                type="button"
                onClick={e.onUndo}
                className="-my-2 min-h-11 shrink-0 px-2 text-xs font-medium text-app-primary underline underline-offset-2"
              >
                Undo
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      {entries.some((e) => e.onUndo) ? (
        <p className="border-t border-app-border px-4 py-2.5 text-xs text-app-muted">You can undo a reversible action for 1 hour.</p>
      ) : null}
    </section>
  );
}
