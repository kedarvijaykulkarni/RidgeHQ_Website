"use client";

import { useState } from "react";
import type { Integration, IntegrationState } from "@/lib/config/integrations";

const STATE: Record<IntegrationState, { label: string; meaning: string; tone: string }> = {
  implemented: { label: "Live", meaning: "Built and in use", tone: "border-ok/40 text-ok-text" },
  partial: { label: "Partial", meaning: "Exists, but not ready to rely on", tone: "border-line-strong text-ink-2" },
  planned: { label: "Planned", meaning: "On the roadmap, not built", tone: "border-line text-ink-3" },
};

/** Every integration with its status, filtered by what it's for. */
export function IntegrationList({ items }: { items: Integration[] }) {
  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const [at, setAt] = useState("All");
  const shown = items.filter((i) => at === "All" || i.category === at);
  return (
    <div>
      <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
        {Object.values(STATE).map((s) => (
          <div key={s.label} className="flex items-center gap-2">
            <dt className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${s.tone}`}>{s.label}</dt>
            <dd className="text-ink-2">{s.meaning}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Show integrations for">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === at}
            onClick={() => setAt(c)}
            className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm font-medium text-ink-2 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
          >
            {c}
          </button>
        ))}
        <span className="text-sm text-ink-3" role="status">
          {shown.length} shown
        </span>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li key={i.id} className="card p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold">{i.name}</h3>
              <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATE[i.state].tone}`}>{STATE[i.state].label}</span>
            </div>
            <p className="mt-1 text-xs text-ink-3">{i.category}</p>
            <p className="mt-3 text-sm leading-6 text-ink-2">{i.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
