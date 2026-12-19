"use client";

import { useEffect, useRef, useState } from "react";
import { announce, prefersReducedMotion } from "@/components/kit/rh";
import { usePlaybook } from "./PlaybookStore";

type Phase = "pending" | "confirming" | "cancelled" | "done" | "undone";

/** Copilot confirm card for reschedule_session (medium risk). */
export function CopilotConfirm() {
  const { set } = usePlaybook();
  const [phase, setPhase] = useState<Phase>("pending");
  const cardRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const resolved = phase === "cancelled" || phase === "done" || phase === "undone";

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (resolved) cardRef.current?.focus();
  }, [phase, resolved]);

  const onCancel = () => {
    setPhase("cancelled");
    announce("Cancelled. Nothing changed.");
  };

  const onConfirm = () => {
    setPhase("confirming");
    timer.current = window.setTimeout(
      () => {
        set({ moved: true, privateFrom: "12:30", privateTo: "15:30" });
        setPhase("done");
        announce("Done. Private moved to 12:30. See the 08:10 moment in the day timeline.");
      },
      prefersReducedMotion() ? 0 : 600,
    );
  };

  const onUndo = () => {
    set({ moved: false, privateFrom: "09:30", privateTo: "12:30" });
    setPhase("undone");
    announce("Undone. The private is back at 09:30.");
  };

  if (phase === "cancelled") {
    return (
      <div id="confirm-move" ref={cardRef} tabIndex={-1} role="group" className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-xs text-app-muted">
        Cancelled <code>reschedule_session</code>. Nothing changed.
      </div>
    );
  }

  if (phase === "done" || phase === "undone") {
    return (
      <div
        id="confirm-move"
        ref={cardRef}
        tabIndex={-1}
        role="group"
        className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-st-success/10 px-3 py-2 text-xs text-st-success-text"
      >
        {phase === "done" ? (
          <>
            <span>
              ✓ <code>reschedule_session</code> done. Private · 3 h moved to 12:30–15:30.
            </span>
            <button type="button" onClick={onUndo} className="min-h-11 px-2 text-xs font-medium text-app-primary underline underline-offset-2">
              Undo
            </button>
          </>
        ) : (
          <span>Undone. A reversal was logged and the private is back at 09:30.</span>
        )}
      </div>
    );
  }

  const busy = phase === "confirming";
  return (
    <div id="confirm-move" className="rounded-lg border border-st-warning/40 bg-white p-4 shadow-sm" role="group" aria-labelledby="confirm-move-title">
      <p id="confirm-move-title" className="text-[14px] font-semibold">
        Confirm action: <code className="rounded bg-app-bg px-1 text-[12px]">reschedule_session</code>
        <span className="app-risk bg-st-warning/10 text-st-warning-text">medium</span>
      </p>
      <p className="mt-1 text-[13px]">This action requires your explicit approval before the AI can execute it.</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px]">
        <dt className="text-app-muted">Session</dt>
        <dd className="font-medium">Private · 3 h · Martin family</dd>
        <dt className="text-app-muted">From</dt>
        <dd className="font-mono font-medium">Sat 19 Dec 09:30–12:30</dd>
        <dt className="text-app-muted">To</dt>
        <dd className="font-mono font-medium">Sat 19 Dec 12:30–15:30</dd>
      </dl>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" onClick={onCancel} disabled={busy} className="rh-cancel app-btn app-btn-secondary min-h-11 px-4 text-[13px] disabled:opacity-50">
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={busy}
          className="rh-confirm app-btn min-h-11 bg-st-warning-fill px-4 text-[13px] text-white hover:brightness-110 disabled:opacity-60"
        >
          {busy ? "Confirming…" : "Confirm"}
        </button>
      </div>
    </div>
  );
}
