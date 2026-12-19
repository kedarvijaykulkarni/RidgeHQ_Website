"use client";

// Logs: new staff and AI rows are prepended above the two seeded rows; the
// confirmed reschedule row carries an Undo button until it is used.
import { BADGE } from "@/components/kit/rh";
import { useMorningStore } from "./MorningStore";

export function AuditLog() {
  const { logs, undoReschedule } = useMorningStore();
  return (
    <ul id="audit-log" className="divide-y divide-app-border text-[13px]">
      {logs.map((e) => (
        <li key={e.key} className="flex items-start gap-2 bg-app-sky/50 px-4 py-2.5">
          <span className="font-mono text-[11px] leading-5 text-app-muted">08:12</span>
          <span className={e.kind === "ai" ? BADGE.ai : BADGE.neutral}>{e.kind === "ai" ? "AI" : "Staff"}</span>
          <span className="min-w-0 flex-1">{e.text}</span>
          {e.undo && (
            <button
              type="button"
              className="min-h-11 shrink-0 px-2 text-xs font-medium text-app-primary underline underline-offset-2"
              onClick={() => undoReschedule(e.key)}
            >
              Undo
            </button>
          )}
        </li>
      ))}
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
  );
}
