"use client";

// Widget B: staff assignment board. Pick a cell for the Martin private to see
// the overlap, language and fee facts; Assign stays disabled while there's a clash.
import { useRef } from "react";
import { BADGE } from "@/components/kit/rh";
import { FIXED, STAFF, STAFF_IDS, hhmm, useMorningStore, type FixedSession, type StaffId } from "./MorningStore";

function Cell({ sessionStaff, staffId }: { sessionStaff: StaffId; staffId: StaffId }) {
  return sessionStaff === staffId ? (
    <span className={BADGE.success}>Assigned</span>
  ) : (
    <>
      <span className="text-app-muted" aria-hidden="true">
        ·
      </span>
      <span className="sr-only">Not assigned</span>
    </>
  );
}

function FixedRow({ s }: { s: FixedSession }) {
  return (
    <tr>
      <th scope="row" className="px-3 py-2 text-left">
        <span className="block text-[12px] font-semibold">{s.title}</span>
        <span className="font-mono text-[11px] text-app-muted">
          {`${hhmm(s.from)}–${hhmm(s.to)} · ${s.booked}/${s.max}`}
        </span>
      </th>
      {STAFF_IDS.map((id) => (
        <td key={id} className="px-2 py-2">
          <Cell sessionStaff={s.staff} staffId={id} />
        </td>
      ))}
    </tr>
  );
}

export function AssignmentBoard() {
  const { state: p, clash, pickStaff, assign } = useMorningStore();
  const assignRef = useRef<HTMLButtonElement>(null);

  const id = p.pick;
  const s = STAFF[id];
  const c = clash(id);
  const hours = p.privTo - p.privFrom;
  const done = p.privStaff === id;

  const privRow = (
    <tr className="bg-st-warning/5">
      <th scope="row" className="px-3 py-2 text-left">
        <span className="block text-[12px] font-semibold">Private · 3 h · Martin</span>
        <span className="font-mono text-[11px] text-app-muted">{`${hhmm(p.privFrom)}–${hhmm(p.privTo)} · 2/2 · asks FR`}</span>
      </th>
      {STAFF_IDS.map((sid) => {
        const cl = clash(sid);
        const fr = STAFF[sid].langs.includes("FR");
        const sel = p.pick === sid;
        const assigned = p.privStaff === sid;
        const label = assigned ? "Assigned" : cl ? "✗ Overlap" : fr ? "✓ Fit" : "✓ Free · no FR";
        const tone = assigned
          ? "border-st-success/40 bg-st-success/10 text-st-success-text"
          : cl
            ? "border-st-danger/30 bg-st-danger/10 text-st-danger-text"
            : fr
              ? "border-st-success/30 bg-white text-st-success-text"
              : "border-st-warning/30 bg-st-warning/10 text-st-warning-text";
        return (
          <td key={sid} className="px-2 py-2">
            <button
              type="button"
              data-pick={sid}
              aria-pressed={sel}
              aria-label={`${STAFF[sid].name} for Private 3 h: ${label.replace("✗ ", "").replace("✓ ", "")}`}
              className={`min-h-11 w-full rounded-md border px-2 text-left text-[11px] font-semibold ${tone} ${sel ? "ring-2 ring-app-primary ring-offset-1" : ""}`}
              onClick={() => pickStaff(sid)}
            >
              {label}
            </button>
          </td>
        );
      })}
    </tr>
  );

  return (
    <div
      data-theme="light" className="overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]"
      aria-labelledby="sb-title"
    >
      <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
        <h4 id="sb-title" className="text-sm font-semibold">
          Assignments · Sat 19 Dec
        </h4>
        <span className="demo-badge">Demo data</span>
      </div>
      <div className="p-3">
        <div
          className="relative overflow-x-auto rounded-xl border border-app-border bg-white"
          role="region"
          aria-label="Assignment board, sessions by instructor"
          tabIndex={0}
        >
          <table className="w-full min-w-[560px] text-[12px]">
            <thead className="border-b border-app-border">
              <tr>
                <th scope="col" className="px-3 py-2 text-left font-mono text-[11px] font-medium text-app-muted">
                  Session
                </th>
                {STAFF_IDS.map((sid) => (
                  <th key={sid} scope="col" className="px-2 py-2 text-left">
                    <span className="block text-[12px] font-semibold">{STAFF[sid].name}</span>
                    <span className="font-mono text-[10px] font-normal text-app-muted">{STAFF[sid].langs.join(" · ")}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody id="sb-rows" className="divide-y divide-app-border">
              <FixedRow s={FIXED[0]} />
              <FixedRow s={FIXED[1]} />
              {privRow}
              <FixedRow s={FIXED[2]} />
            </tbody>
          </table>
        </div>
        <div id="sb-detail" className="mt-2 rounded-xl border border-app-border bg-white p-3" aria-live="polite">
          <p className="text-[13px] font-semibold">{s.name} · Private · 3 h</p>
          <ul className="mt-2 space-y-1 text-[12px]">
            <li className="flex gap-2">
              {c ? (
                <>
                  <span className={BADGE.danger}>Overlap</span>
                  <span>{`Overlaps ${hhmm(c.from)}–${hhmm(c.to)} ${c.title}`}</span>
                </>
              ) : (
                <>
                  <span className={BADGE.success}>No overlap</span>
                  <span>{`Free ${hhmm(p.privFrom)}–${hhmm(p.privTo)}`}</span>
                </>
              )}
            </li>
            <li className="flex gap-2">
              {s.langs.includes("FR") ? (
                <>
                  <span className={BADGE.success}>Language</span>
                  <span>{`${s.langs.join(" · ")} on profile, matches the note`}</span>
                </>
              ) : (
                <>
                  <span className={BADGE.warning}>Language</span>
                  <span>{`${s.langs.join(" · ")} on profile; the note asks for French`}</span>
                </>
              )}
            </li>
            <li className="flex gap-2">
              <span className={BADGE.neutral}>Fee</span>
              <span className="font-mono">{`CHF ${s.rate} × ${hours} h = CHF ${s.rate * hours} (rule: per hour)`}</span>
            </li>
          </ul>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-app-muted">
              {c
                ? "Clear the overlap first, for example by moving the private."
                : done
                  ? "Assigned. Shown on the planner by instructor."
                  : "Your call: the board only shows the facts."}
            </span>
            <button
              ref={assignRef}
              type="button"
              id="assign-btn"
              className="app-btn app-btn-primary min-h-11 px-4 text-[13px] disabled:cursor-not-allowed disabled:bg-app-border disabled:text-app-muted"
              disabled={!!c || done}
              onClick={() => {
                assign(id);
                assignRef.current?.focus();
              }}
            >
              {done ? "Assigned ✓" : "Assign " + s.name}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
