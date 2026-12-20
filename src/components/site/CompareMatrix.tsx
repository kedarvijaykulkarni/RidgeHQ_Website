"use client";

import Link from "next/link";
import { useState } from "react";
import type { ComparisonRow } from "@/lib/config/comparisons";
import { StackTable } from "./StackTable";

export interface MatrixTab {
  label: string;
  href: string;
  rows: ComparisonRow[];
}

/** The category comparisons in one place, one at a time. */
export function CompareMatrix({ tabs }: { tabs: MatrixTab[] }) {
  const [at, setAt] = useState(0);
  const t = tabs[at];
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Compare with">
        {tabs.map((x, i) => (
          <button
            key={x.label}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className="min-h-11 rounded-lg border border-line bg-bg px-4 text-sm font-semibold text-ink-2 aria-pressed:border-accent aria-pressed:text-ink"
          >
            {x.label}
          </button>
        ))}
      </div>
      <StackTable
        key={t.label}
        label={`RidgeHQ and ${t.label}`}
        head={["Point", t.label, "RidgeHQ"]}
        groups={[{ rows: t.rows.map((r) => ({ name: r.dimension, cells: [r.category, r.ridgehq], gap: r.gap })) }]}
        filter
      />
      <Link href={t.href} className="link mt-4 inline-flex min-h-11 items-center gap-1">
        Read the full comparison <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
