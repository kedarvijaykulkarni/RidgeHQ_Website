// App-screen shell for product widgets: white title bar with a "Demo data"
// badge over the app's grey body, matching web.ridgehq.app. Fixed light
// colours in both site themes (D3: widgets stay light "screens").
import type * as React from "react";

export function DemoFrame({
  id,
  title,
  meta,
  badge = "Demo data",
  children,
}: {
  id: string;
  title: string;
  meta?: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
        <div className="min-w-0">
          {/* Not a heading: the region is named by aria-labelledby, and the
              widget can sit before its section's <h2> in DOM order. */}
          <p id={`${id}-title`} className="truncate text-sm font-semibold">
            {title}
          </p>
          {meta && <p className="text-[11px] text-app-muted">{meta}</p>}
        </div>
        <span className="demo-badge">{badge}</span>
      </div>
      <div className="p-3">{children}</div>
    </section>
  );
}
