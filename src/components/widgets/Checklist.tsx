"use client";

import { useState } from "react";

export interface ChecklistGroup {
  title: string;
  /** What in RidgeHQ covers this group, if anything. */
  hint?: string;
  items: string[];
}

/** Tick list that stays on the page: nothing is stored or sent. */
export function Checklist({
  id,
  title,
  unit = "done",
  groups,
  levels,
  printable = true,
}: {
  id: string;
  title: string;
  /** Word after "3 of 12". */
  unit?: string;
  groups: ChecklistGroup[];
  /** Names reached as ticks add up, from the first (0 ticks) to the last (all ticked). */
  levels?: string[];
  printable?: boolean;
}) {
  const [ticked, setTicked] = useState<ReadonlySet<string>>(new Set());
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const done = ticked.size;
  const level = levels?.[Math.floor((done / total) * (levels.length - 1))];
  const toggle = (key: string) =>
    setTicked((s) => {
      const next = new Set(s);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  return (
    <div id={id} className="card p-6 md:p-8" role="group" aria-labelledby={`${id}-title`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 id={`${id}-title`} className="text-sm font-semibold">
          {title}
        </h3>
        <p className="num text-sm font-semibold text-accent" aria-live="polite">
          {done} of {total} {unit}
          {level ? ` · ${level}` : ""}
        </p>
      </div>
      <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-soft" aria-hidden="true">
        <span className="block h-full rounded-full bg-accent transition-[width]" style={{ width: `${(done / total) * 100}%` }} />
      </span>
      <div className="mt-5 space-y-6">
        {groups.map((g, gi) => (
          <fieldset key={g.title}>
            <legend className="text-xs font-semibold tracking-wider text-ink-3 uppercase">{g.title}</legend>
            {g.hint ? <p className="mt-1 text-xs text-ink-3">{g.hint}</p> : null}
            <ul className="mt-2">
              {g.items.map((item, i) => {
                const key = `${gi}-${i}`;
                return (
                  <li key={key}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 text-[15px] leading-6">
                      <input
                        type="checkbox"
                        checked={ticked.has(key)}
                        onChange={() => toggle(key)}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
                      />
                      {item}
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
      {printable ? (
        <button type="button" onClick={() => window.print()} className="btn-ghost tap mt-6 print:hidden">
          Print checklist
        </button>
      ) : null}
    </div>
  );
}
