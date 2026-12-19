"use client";

import { useEffect, useRef, useState } from "react";
import { announce, prefersReducedMotion } from "@/components/kit/rh";
import { useMultiChannel } from "./MultiChannelStore";

type Phase = "pending" | "confirming" | "cancelled" | "done" | "undone";

const RESOLVED_DONE = "flex flex-wrap items-center justify-between gap-2 rounded-md bg-st-success/10 px-3 py-2 text-xs text-st-success-text";

/** Copilot confirm card for toggle_ecommerce_visibility (low risk). */
export function CopilotConfirm() {
  const { setVisible } = useMultiChannel();
  const [phase, setPhase] = useState<Phase>("pending");
  const card = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const focusNext = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The resolved card receives focus after each outcome renders.
  useEffect(() => {
    if (focusNext.current) {
      focusNext.current = false;
      card.current?.focus();
    }
  }, [phase]);

  function resolve(next: Phase, message: string) {
    focusNext.current = true;
    setPhase(next);
    announce(message);
  }

  function onConfirm() {
    setPhase("confirming");
    timer.current = window.setTimeout(
      () => {
        setVisible(true);
        resolve("done", "Done. Kids Group Level 1 is now visible on your website. See the partners widget above.");
      },
      prefersReducedMotion() ? 0 : 600,
    );
  }

  function onUndo() {
    setVisible(false);
    resolve("undone", "Undone. The session is hidden from the website again.");
  }

  if (phase === "cancelled") {
    return (
      <div
        ref={card}
        id="confirm-vis"
        tabIndex={-1}
        className="rounded-md border border-app-border bg-app-bg px-3 py-2 text-xs text-app-muted"
        role="group"
      >
        Cancelled <code>toggle_ecommerce_visibility</code>. Nothing changed.
      </div>
    );
  }

  if (phase === "done" || phase === "undone") {
    return (
      <div ref={card} id="confirm-vis" tabIndex={-1} className={RESOLVED_DONE} role="group">
        {phase === "done" ? (
          <>
            <span>
              ✓ <code>toggle_ecommerce_visibility</code> done. Kids Group · Level 1 is now on your website.
            </span>
            <button
              type="button"
              className="min-h-11 px-2 text-xs font-medium text-app-primary underline underline-offset-2"
              onClick={onUndo}
            >
              Undo
            </button>
          </>
        ) : (
          <span>Undone. A reversal was logged and the session is hidden again.</span>
        )}
      </div>
    );
  }

  const busy = phase === "confirming";
  return (
    <div
      ref={card}
      id="confirm-vis"
      className="rounded-lg border border-app-border bg-white p-4 shadow-sm"
      role="group"
      aria-labelledby="confirm-vis-title"
    >
      <p id="confirm-vis-title" className="text-[14px] font-semibold">
        Confirm action: <code className="rounded bg-app-bg px-1 text-[12px]">toggle_ecommerce_visibility</code>
        <span className="app-risk bg-st-info/10 text-st-info-text">low</span>
      </p>
      <p className="mt-1 text-[13px]">This action requires your explicit approval before the AI can execute it.</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px]">
        <dt className="text-app-muted">Session</dt>
        <dd className="font-medium">Kids Group · Level 1 · Sat 13:30</dd>
        <dt className="text-app-muted">Website</dt>
        <dd className="font-mono font-medium">Hidden → Visible</dd>
      </dl>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          className="rh-cancel app-btn app-btn-secondary min-h-11 px-4 text-[13px] disabled:opacity-50"
          disabled={busy}
          onClick={() => resolve("cancelled", "Cancelled. Nothing changed.")}
        >
          Cancel
        </button>
        <button
          type="button"
          className="rh-confirm app-btn app-btn-primary min-h-11 px-4 text-[13px] disabled:opacity-60"
          disabled={busy}
          onClick={onConfirm}
        >
          {busy ? "Confirming…" : "Confirm"}
        </button>
      </div>
    </div>
  );
}
