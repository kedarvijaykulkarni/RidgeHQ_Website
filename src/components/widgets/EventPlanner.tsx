"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/components/kit/rh";
import { AppBadge, hhmm, occupancyClass } from "./app";
import { Dialog } from "./Dialog";

export interface PlannerSession {
  id: string;
  title: string;
  /** Index into `days`. */
  day: number;
  from: number;
  to: number;
  booked: number;
  max: number;
  staff: string;
  status: "Scheduled" | "Active";
  /** Short warning shown in the phone agenda and the preview, e.g. "Wind 16 kn". */
  flag?: string;
}
export interface PlannerCalendar {
  name: string;
  color: string;
  sessions: PlannerSession[];
}
export interface PlannerDay {
  short: string;
  long: string;
}

export interface EventPlannerProps {
  id: string;
  business: string;
  clock: string;
  zone: string;
  days: PlannerDay[];
  /** The day the demo takes place on; the "now" line shows on this day only. */
  today: number;
  now: number;
  calendars: PlannerCalendar[];
  /** Conditions summary in the toolbar. */
  conditions?: string;
  /** Hour of high tide, for the tide curve; leave out for land activities. */
  tidePeak?: number;
  startHour?: number;
  hours?: number;
}

/** The app's day planner: one lane per calendar, an agenda on phones, and a session preview. */
export function EventPlanner({
  id,
  business,
  clock,
  zone,
  days,
  today,
  now,
  calendars,
  conditions,
  tidePeak,
  startHour = 8,
  hours = 13,
}: EventPlannerProps) {
  const [day, setDay] = useState(today);
  const [open, setOpen] = useState<string | null>(null);
  const [playhead, setPlayhead] = useState(startHour);

  useEffect(() => {
    const t = window.setTimeout(() => setPlayhead(now), prefersReducedMotion() ? 0 : 250);
    return () => window.clearTimeout(t);
  }, [now]);

  const onDay = calendars.map((cal) => ({ cal, sessions: cal.sessions.filter((s) => s.day === day) }));
  const agenda = onDay
    .flatMap(({ cal, sessions }) => sessions.map((s) => ({ s, cal })))
    .sort((a, b) => a.s.from - b.s.from);
  const picked = calendars.flatMap((cal) => cal.sessions.map((s) => ({ s, cal }))).find(({ s }) => s.id === open);
  const pct = (h: number) => `${((h - startHour) / hours) * 100}%`;
  const tide = (h: number) => 0.5 + 0.5 * Math.cos((2 * Math.PI * (h - (tidePeak ?? 0))) / 13.14);
  const tidePath = tidePeak !== undefined
    ? Array.from({ length: hours * 4 + 1 }, (_, i) => `${i ? "L" : "M"}${(i * 2.5).toFixed(1)} ${(15 - tide(startHour + i / 4) * 13).toFixed(1)}`).join("")
    : null;

  const navButton = "grid h-11 w-11 place-items-center rounded-md text-app-muted hover:bg-app-sky disabled:opacity-40";

  return (
    <section
      id={id}
      data-theme="light"
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_30px_60px_-30px_rgb(11_13_18_/_0.35)]"
    >
      <div className="flex h-11 items-center justify-between gap-3 border-b border-app-border bg-white px-3">
        <p id={`${id}-title`} className="truncate text-sm font-semibold">
          {business} <span className="sr-only">Event Planner demo</span>
        </p>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-app-muted sm:inline">
            {clock} <span className="text-[10px]">{zone}</span>
          </span>
          <span className="demo-badge">Demo data</span>
        </div>
      </div>

      <div className="p-2.5">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-app-border bg-white px-2 py-1">
          <button type="button" className={navButton} aria-label="Previous day" disabled={day === 0} onClick={() => setDay(day - 1)}>
            ‹
          </button>
          <button
            type="button"
            className="min-h-11 rounded-md bg-app-sky px-3 text-xs font-medium text-app-teal-800"
            onClick={() => setDay(today)}
          >
            Today
          </button>
          <button
            type="button"
            className={navButton}
            aria-label="Next day"
            disabled={day === days.length - 1}
            onClick={() => setDay(day + 1)}
          >
            ›
          </button>
          <p className="text-[13px] font-semibold" aria-live="polite">
            {days[day].long}
          </p>
          {conditions && day === today ? (
            <p className="ml-auto hidden font-mono text-[11px] text-app-muted md:block">{conditions}</p>
          ) : null}
        </div>

        {/* Phones: the same sessions as a list. */}
        <ol
          className="mt-2 divide-y divide-app-border overflow-hidden rounded-xl border border-app-border bg-white sm:hidden"
          aria-label={`Sessions, ${days[day].short}`}
        >
          {agenda.length ? (
            agenda.map(({ s, cal }) => (
              <li key={s.id}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setOpen(s.id)}
                  className="relative flex w-full items-center gap-3 py-2.5 pr-3 pl-4 text-left"
                >
                  <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: cal.color }} aria-hidden="true" />
                  <span className="w-12 shrink-0 font-mono text-[12px] text-app-muted">{hhmm(s.from)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold">{s.title}</span>
                    <span className="font-mono text-[11px] text-app-muted">
                      {s.booked}/{s.max} booked · {cal.name}
                    </span>
                  </span>
                  {s.flag ? <AppBadge tone="warning">{s.flag}</AppBadge> : null}
                </button>
              </li>
            ))
          ) : (
            <li className="px-4 py-6 text-center text-[13px] text-app-muted">No sessions in the demo data for this day.</li>
          )}
        </ol>

        <div
          className="relative mt-2 hidden overflow-x-auto rounded-xl border border-app-border bg-white sm:block"
          role="region"
          aria-label="Day timeline"
          tabIndex={0}
        >
          <div className="min-w-[600px]">
            <div className="flex h-10 border-b border-app-border">
              <div className="flex w-[108px] shrink-0 items-center border-r border-app-border px-3 text-xs text-app-muted">
                {tidePath ? "Tide" : "Time"}
              </div>
              <div className="relative flex-1" aria-hidden="true">
                <div className="grid h-full font-mono text-[10px] text-app-muted" style={{ gridTemplateColumns: `repeat(${hours}, 1fr)` }}>
                  {Array.from({ length: hours }, (_, i) => (
                    <span key={i} className="border-l border-app-border/60 pt-1 pl-0.5">
                      {hhmm(startHour + i)}
                    </span>
                  ))}
                </div>
                {tidePath ? (
                  <svg
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-4 w-full"
                    viewBox={`0 0 ${hours * 10} 16`}
                    preserveAspectRatio="none"
                  >
                    <path d={tidePath} fill="none" stroke="#007a70" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  </svg>
                ) : null}
              </div>
            </div>
            <div className="relative">
              {onDay.map(({ cal, sessions }) => (
                <div key={cal.name} className="flex h-[60px] border-b border-app-border last:border-b-0">
                  <div className="flex w-[108px] shrink-0 items-center gap-2 border-r border-app-border bg-white px-2.5">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: cal.color }} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-medium">{cal.name}</p>
                      <p className="font-mono text-[11px] text-app-muted">
                        {sessions.length} session{sessions.length === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>
                  <div
                    className="relative flex-1 bg-app-bg bg-[linear-gradient(90deg,#c8d0da_1px,transparent_1px)]"
                    style={{ backgroundSize: `calc(100% / ${hours}) 100%` }}
                  >
                    {sessions.map((s) => (
                      <div
                        key={s.id}
                        className="absolute top-1 z-10 pr-1"
                        style={{ left: pct(s.from), width: `${((s.to - s.from) / hours) * 100}%` }}
                      >
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          aria-label={`${s.title}, ${hhmm(s.from)} to ${hhmm(s.to)}, ${s.booked} of ${s.max} booked`}
                          onClick={() => setOpen(s.id)}
                          className="relative flex min-h-[48px] w-full items-stretch overflow-hidden rounded-md border border-app-border bg-white px-1.5 py-1 text-left shadow-sm transition-all duration-150 hover:border-app-primary/40 hover:shadow-md"
                        >
                          <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: cal.color }} aria-hidden="true" />
                          <span className="flex min-w-0 flex-1 flex-col justify-center pb-1 pl-1.5">
                            <span className="truncate text-[12px] leading-tight font-semibold">{s.title}</span>
                            <span className="truncate font-mono text-[11px] leading-tight text-app-muted">
                              {hhmm(s.from)} – {hhmm(s.to)}
                            </span>
                          </span>
                          <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-app-border" aria-hidden="true">
                            <span
                              className={`block h-full ${occupancyClass(s.booked, s.max)}`}
                              style={{ width: `${Math.min(100, (s.booked / s.max) * 100)}%` }}
                            />
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {day === today ? (
                <div className="pointer-events-none absolute inset-y-0 right-0 left-[108px]" aria-hidden="true">
                  <div
                    className="absolute inset-y-0 z-20 w-0.5 bg-st-danger transition-[left] duration-1000 ease-out motion-reduce:transition-none"
                    style={{ left: pct(playhead) }}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <p className="border-t border-app-border bg-white px-4 py-2 text-[11px] text-app-muted">
        Select a session for details. Drag to reschedule in the app.
      </p>

      <Dialog
        open={Boolean(picked)}
        onClose={() => setOpen(null)}
        labelledBy={`${id}-dialog-title`}
        className="w-[min(360px,92vw)] rounded-xl border border-t-4 border-app-border bg-white text-app-text"
        style={{ borderTopColor: picked?.cal.color }}
      >
        {picked ? (
          <div className="p-4">
            <div className="mb-3 flex items-start gap-2.5">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: picked.cal.color }} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h2 id={`${id}-dialog-title`} className="text-[15px] leading-tight font-semibold">
                  {picked.s.title}
                </h2>
                <p className="mt-0.5 text-[12px] text-app-muted">{days[picked.s.day].long}</p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="grid h-11 w-11 place-items-center rounded-md text-app-muted hover:bg-app-sky"
              >
                ✕
              </button>
            </div>
            <dl className="space-y-2 text-[13px]">
              {(
                [
                  ["Time", `${hhmm(picked.s.from)} – ${hhmm(picked.s.to)}`],
                  ["Calendar", picked.cal.name],
                  ["Participants", `${picked.s.booked}/${picked.s.max}`],
                  ["Instructor", picked.s.staff],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="flex gap-2.5">
                  <dt className="w-24 shrink-0 text-app-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex flex-wrap gap-2">
              <AppBadge tone={picked.s.status === "Active" ? "success" : "info"}>{picked.s.status}</AppBadge>
              {picked.s.flag ? <AppBadge tone="warning">{picked.s.flag}</AppBadge> : null}
            </div>
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
