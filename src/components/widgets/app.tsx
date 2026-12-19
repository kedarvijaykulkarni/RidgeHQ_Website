// Small pieces of the RidgeHQ app's look, shared by every product widget.
import type { ReactNode } from "react";
import { BADGE } from "@/components/kit/rh";

export type BadgeTone = keyof typeof BADGE;

export function AppBadge({ tone, className = "", children }: { tone: BadgeTone; className?: string; children: ReactNode }) {
  return <span className={`${BADGE[tone]} ${className}`}>{children}</span>;
}

/** App window: title bar with a "Demo data" badge. Always light, like the app itself. */
export function AppWindow({
  id,
  title,
  meta,
  status,
  badge = "Demo data",
  footer,
  className = "",
  bodyClassName = "p-3",
  children,
}: {
  id: string;
  title: ReactNode;
  meta?: ReactNode;
  status?: ReactNode;
  badge?: string;
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-theme="light"
      aria-labelledby={`${id}-title`}
      className={`overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
        <div className="min-w-0">
          <p id={`${id}-title`} className="truncate text-sm font-semibold">
            {title}
          </p>
          {meta ? <p className="text-[11px] text-app-muted">{meta}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {status}
          <span className="demo-badge">{badge}</span>
        </div>
      </div>
      <div className={bodyClassName}>{children}</div>
      {footer ? <div className="border-t border-app-border bg-white px-4 py-2.5 text-[12px] text-app-muted">{footer}</div> : null}
    </section>
  );
}

export function RegisterOpen() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-app-muted">
      <span className="h-2 w-2 rounded-full bg-st-success" aria-hidden="true" />
      Register Open
    </span>
  );
}

export const hhmm = (h: number) =>
  `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

/** Occupancy bar colour, at the app's own thresholds. */
export const occupancyClass = (booked: number, max: number) =>
  booked >= max ? "bg-st-danger" : booked / max >= 0.7 ? "bg-st-warning" : "bg-app-primary";
