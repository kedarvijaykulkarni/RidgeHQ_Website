"use client";

// Copilot confirm card: reschedule_session (medium). Confirm moves the Martin
// private to 12:30 in the shared store, so the board and the 09:30 tab update.
import { useEffect, useRef, useState } from "react";
import { announce, prefersReducedMotion } from "@/components/kit/rh";
import { useMorningStore } from "./MorningStore";

type Phase = "idle" | "pending" | "cancelled" | "done";

export function CopilotConfirm() {
  const { reschedule } = useMorningStore();
  const [phase, setPhase] = useState<Phase>("idle");
  const cardRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (phase === "cancelled" || phase === "done") cardRef.current?.focus();
  }, [phase]);

  if (phase === "cancelled") {
    return (
      <div id="confirm-move" ref={cardRef} tabIndex={-1} className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-xs text-app-muted">
        Cancelled <code>reschedule_session</code>. Nothing changed.
      </div>
    );
  }
  if (phase === "done") {
    return (
      <div id="confirm-move" ref={cardRef} tabIndex={-1} className="rounded-md bg-st-success/10 px-3 py-2 text-xs text-st-success-text">
        ✓ <code>reschedule_session</code> done. Private · 3 h moved to 12:30–15:30. Léa D. now shows as a fit on the board.
      </div>
    );
  }

  const pending = phase === "pending";
  return (
    <div
      id="confirm-move"
      className="rounded-lg border border-st-warning/40 bg-white p-4 shadow-sm"
      role="group"
      aria-labelledby="confirm-move-title"
    >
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
        <button
          type="button"
          className="rh-cancel app-btn app-btn-secondary min-h-11 px-4 text-[13px] disabled:opacity-50"
          disabled={pending}
          onClick={() => {
            setPhase("cancelled");
            announce("Cancelled. Nothing changed.");
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          className="rh-confirm app-btn min-h-11 bg-st-warning-fill px-4 text-[13px] text-white hover:brightness-110 disabled:opacity-60"
          disabled={pending}
          onClick={() => {
            setPhase("pending");
            timer.current = window.setTimeout(
              () => {
                reschedule();
                setPhase("done");
                announce("Done. Private moved to 12:30. Léa D. now fits on the assignment board.");
              },
              prefersReducedMotion() ? 0 : 600,
            );
          }}
        >
          {pending ? "Confirming…" : "Confirm"}
        </button>
      </div>
    </div>
  );
}
