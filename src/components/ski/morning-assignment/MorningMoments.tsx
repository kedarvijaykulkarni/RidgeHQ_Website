"use client";

// Widget A: the 07:30–09:30 planner moments (tabs). The 09:30 tab reads the
// shared store, so it reflects the Copilot reschedule and the board assignment.
import { BADGE } from "@/components/kit/rh";
import { useTabs } from "@/components/kit/useTabs";
import { STAFF, hhmm, useMorningStore, type MorningState } from "./MorningStore";

interface Moment {
  time: string;
  lead: string;
  note: string;
  k2: number;
  a1: number;
  snow: number;
  live?: boolean;
}

const MOMENTS: Moment[] = [
  { time: "07:30", lead: "Board check.", note: "Three groups are assigned. The Martin private, booked online at 22:14, has no instructor.", k2: 7, a1: 5, snow: 2 },
  { time: "08:00", lead: "First walk-ins.", note: "A family registers with the QR code while queuing; the desk sells them a place in Adult Ski Group · Level 1.", k2: 7, a1: 6, snow: 2 },
  { time: "08:45", lead: "Desk rush.", note: "Kids Group · Level 2 sells its last place. The website shows it full at the same moment.", k2: 8, a1: 6, snow: 4 },
  { time: "09:00", lead: "Rosters out.", note: "Instructors open their rosters on their phones. Two waivers in Kids Group · Level 2 still need a signature.", k2: 8, a1: 6, snow: 4 },
  { time: "09:30", lead: "Groups leave.", note: "Everyone is at the Médran meeting point with an instructor, or the private is planned for later.", k2: 8, a1: 6, snow: 4, live: true },
];

const IDS = ["0", "1", "2", "3", "4"] as const;

const TAB_CLASS =
  "-mb-px min-h-11 whitespace-nowrap border-b-2 border-transparent px-3 font-mono text-[12px] text-app-muted hover:text-app-text data-[active]:border-app-primary data-[active]:font-semibold data-[active]:text-app-primary";

function rows(m: Moment, p: MorningState) {
  const priv =
    m.live && p.privStaff ? (
      <span className={BADGE.success}>{STAFF[p.privStaff].name}</span>
    ) : m.live && p.privFrom !== 9.5 ? (
      <span className={BADGE.info}>Planned, unassigned</span>
    ) : (
      <span className={BADGE.warning}>No instructor</span>
    );
  return [
    { t: "Kids Group · Level 2", time: "09:30", c: `${m.k2}/8`, st: <span className={BADGE.neutral}>Léa D.</span> },
    { t: "Adult Ski Group · Level 1", time: "09:30", c: `${m.a1}/8`, st: <span className={BADGE.neutral}>Sofia B.</span> },
    { t: "Adult Snowboard Beginners", time: "09:30", c: `${m.snow}/8`, st: <span className={BADGE.neutral}>Jonas K.</span> },
    { t: "Private · 3 h", time: hhmm(p.privFrom), c: "2/2", st: priv },
  ];
}

export function MorningMoments() {
  const { state } = useMorningStore();
  const tabs = useTabs(IDS, "0", "tl");

  return (
    <div
      data-theme="light" className="overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] lg:col-span-8"
      aria-labelledby="tl-title"
    >
      <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
        <h3 id="tl-title" className="text-sm font-semibold">
          Planner · by instructor · Sat 19 Dec
        </h3>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-app-muted sm:inline">Europe/Zurich</span>
          <span className="demo-badge">Demo data</span>
        </div>
      </div>
      <div className="relative overflow-x-auto border-b border-app-border bg-white px-2">
        <div className="flex min-w-max gap-1" role="tablist" aria-label="Morning moments" id="tl-tabs">
          {IDS.map((id, i) => (
            <button key={id} {...tabs.tabProps(id)} className={TAB_CLASS}>
              {MOMENTS[i].time}
            </button>
          ))}
        </div>
      </div>
      {IDS.map((id, i) => {
        const m = MOMENTS[i];
        return (
          <div key={id} {...tabs.panelProps(id)} className="p-3">
            <p className="px-1 pb-2 text-[13px]">
              <strong>{m.lead}</strong> {m.note}
            </p>
            <ul className="divide-y divide-app-border overflow-hidden rounded-xl border border-app-border bg-white">
              {rows(m, state).map((r) => (
                <li key={r.t} className="flex items-center gap-3 px-3 py-2">
                  <span className="w-12 shrink-0 font-mono text-[12px] text-app-muted">{r.time}</span>
                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{r.t}</span>
                  <span className="hidden font-mono text-[11px] text-app-muted sm:inline">{r.c}</span>
                  {r.st}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
