"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Native modal <dialog>: Escape, focus trap and focus return come from the
 * browser. Closes on the ✕ button and on a click outside the panel.
 */
export function Dialog({
  open,
  onClose,
  labelledBy,
  className,
  style,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal?.();
    if (!open && el.open) el.close?.();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      data-theme="light"
      className={`rh-dialog m-auto p-0 shadow-xl ${className ?? ""}`}
      style={style}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {open ? children : null}
    </dialog>
  );
}
