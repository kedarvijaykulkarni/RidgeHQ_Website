"use client";

import { useState, type ReactNode } from "react";

export interface StackRow {
  name: string;
  cells: ReactNode[];
  /** RidgeHQ lacks this or has only part of it. */
  gap?: boolean;
}
export interface StackGroup {
  title?: string;
  rows: StackRow[];
}

const FILTERS = [
  { key: "all", label: "All" },
  { key: "has", label: "RidgeHQ has it" },
  { key: "gap", label: "RidgeHQ gaps" },
] as const;

/**
 * Comparison table that turns into one block per row on phones, so nothing
 * scrolls sideways. Table roles are set by hand because the layout is a grid.
 */
export function StackTable({
  label,
  head,
  groups,
  filter = false,
  narrowCells = false,
  cellLabels,
}: {
  label: string;
  /** Column headings, first one for the row names. */
  head: ReactNode[];
  groups: StackGroup[];
  /** Offer the "RidgeHQ gaps" filter. */
  filter?: boolean;
  /** Short cells: keep them side by side on phones. */
  narrowCells?: boolean;
  /** Short column names shown inside each cell on phones; defaults to the headings. */
  cellLabels?: string[];
}) {
  const [show, setShow] = useState<(typeof FILTERS)[number]["key"]>("all");
  const n = head.length - 1;
  const cols = n === 3 ? "md:grid-cols-[1.3fr_1fr_1fr_1fr]" : "md:grid-cols-[0.8fr_1.2fr_1.2fr]";
  const phone = narrowCells ? "grid-cols-3" : "grid-cols-1";
  const visible = groups.map((g) => ({ ...g, rows: g.rows.filter((r) => show === "all" || (show === "gap") === Boolean(r.gap)) })).filter((g) => g.rows.length);
  const count = visible.reduce((sum, g) => sum + g.rows.length, 0);
  return (
    <div>
      {filter ? (
        <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Show rows">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={show === f.key}
              onClick={() => setShow(f.key)}
              className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm font-medium text-ink-2 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
            >
              {f.label}
            </button>
          ))}
          <span className="text-sm text-ink-3" role="status">
            {count} {count === 1 ? "row" : "rows"}
          </span>
        </div>
      ) : null}
      <div role="table" aria-label={label} className="overflow-hidden rounded-xl border border-line bg-bg text-sm">
        <div role="rowgroup" className={narrowCells ? "" : "max-md:sr-only"}>
          <div role="row" className={`grid gap-x-4 border-b border-line bg-soft px-4 py-4 md:px-5 ${phone} ${cols}`}>
            {head.map((h, i) => (
              <div key={i} role="columnheader" className={`font-semibold ${i === 0 && narrowCells ? "max-md:sr-only" : ""}`}>
                {h}
              </div>
            ))}
          </div>
        </div>
        {visible.map((g, gi) => (
          <div key={g.title ?? gi} role="rowgroup" aria-label={g.title}>
            {g.title ? (
              <p role="presentation" className="border-b border-line px-4 pt-6 pb-2 font-semibold text-accent md:px-5">
                {g.title}
              </p>
            ) : null}
            {g.rows.map((r) => (
              <div key={r.name} role="row" className={`grid gap-x-4 gap-y-3 border-b border-line px-4 py-4 last:border-0 md:px-5 ${phone} ${cols}`}>
                <div role="rowheader" className={`font-semibold ${narrowCells ? "col-span-3 md:col-span-1" : ""}`}>
                  {r.name}
                  {r.gap ? <span className="mt-1 block w-fit rounded-full border border-line-strong px-2 py-0.5 text-xs font-medium text-ink-2">RidgeHQ gap</span> : null}
                </div>
                {r.cells.map((c, i) => (
                  <div key={i} role="cell" className="text-ink-2">
                    <span className={`mb-1 block text-xs text-ink-3 md:hidden ${narrowCells ? "" : "font-semibold tracking-wider uppercase"}`} aria-hidden="true">
                      {cellLabels?.[i] ?? head[i + 1]}
                    </span>
                    {c}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
