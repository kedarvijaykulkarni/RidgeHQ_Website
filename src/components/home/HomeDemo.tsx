"use client";

// The homepage's demo story. One record (the Sunset Fun Dive) drives every
// widget: confirming the Copilot's move changes the planner, the conditions
// panel, the register and the log together.
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { announce } from "@/components/kit/rh";
import { ActivityLog, CopilotPanel, type CopilotAction, type LogEntry } from "@/components/widgets/Copilot";
import { ConditionsPanel } from "@/components/widgets/ConditionsPanel";
import { EventPlanner, type PlannerCalendar } from "@/components/widgets/EventPlanner";
import { GearInventory, type GearRepair, type GearUnit } from "@/components/widgets/GearInventory";
import { RegisterSync } from "@/components/widgets/RegisterSync";
import { AppBadge } from "@/components/widgets/app";

const SATURDAY = 1;
const SUNDAY = 2;
const DAYS = [
  { short: "Fri 18 Dec", long: "Friday, 18 Dec 2026" },
  { short: "Sat 19 Dec", long: "Saturday, 19 Dec 2026" },
  { short: "Sun 20 Dec", long: "Sunday, 20 Dec 2026" },
];
const SUNSET_MAX = 12;
const baht = (n: number) => `฿${n.toLocaleString("en-US", { minimumFractionDigits: n === 0 ? 2 : 0 })}`;
const tide = (h: number) => 1 - 0.6 * Math.cos((2 * Math.PI * (h - 7.8)) / 13.14);

function useHomeState() {
  const [sunsetDay, setSunsetDay] = useState(SATURDAY);
  const [gearBlocked, setGearBlocked] = useState(false);
  const [paid, setPaid] = useState(false);
  const [undone, setUndone] = useState<Record<string, number>>({});
  const [log, setLog] = useState<(Omit<LogEntry, "onUndo"> & { undoable?: boolean })[]>([
    { id: "mcp", time: "08:12", who: "MCP", text: "“Ops-Claude” ran list_today_sessions" },
    { id: "open", time: "07:55", who: "Staff", text: "Nok (Manager) opened the register" },
  ]);
  return useMemo(
    () => ({
      sunsetDay,
      gearBlocked,
      paid,
      undone,
      booked: paid ? 8 : 6,
      log: log.map((e): LogEntry => ({
        ...e,
        onUndo: e.undoable
          ? () => {
              setSunsetDay(SATURDAY);
              setUndone((u) => ({ ...u, [e.id]: (u[e.id] ?? 0) + 1 }));
              setLog((l) => [
                { id: `undo-${l.length}`, time: "10:42", who: "Staff", text: "Undo · reschedule_session reversed · Sunset Fun Dive back on Sat 19 Dec" },
                // The move can be confirmed again, so the old entry gives up its id.
                ...l.map((x) => ({ ...x, id: x.id === e.id ? `${x.id}-${l.length}` : x.id, undoable: false })),
              ]);
              announce("Undone. Sunset Fun Dive is back on Saturday 16:00.");
            }
          : undefined,
      })),
      pay: () => {
        setPaid(true);
        announce("Payment simulated. Sunset Fun Dive now has 4 seats left on every channel.");
      },
      confirm: (id: string) => {
        if (id === "gear") {
          setGearBlocked(true);
          setLog((l) => [{ id, time: "10:41", who: "AI", text: "block_gear_for_maintenance · Reg #R-188 · confirmed by Nok" }, ...l]);
        } else {
          setSunsetDay(SUNDAY);
          setLog((l) => [
            { id, time: "10:41", who: "AI", text: "reschedule_session · Sunset Fun Dive → Sun 20 Dec 16:00 · confirmed by Nok", undoable: true },
            ...l,
          ]);
        }
      },
    }),
    [sunsetDay, gearBlocked, paid, undone, log],
  );
}

const HomeContext = createContext<ReturnType<typeof useHomeState> | null>(null);
function useHome() {
  const value = useContext(HomeContext);
  if (!value) throw new Error("Home widgets need <HomeDemo>");
  return value;
}
export function HomeDemo({ children }: { children: ReactNode }) {
  return <HomeContext.Provider value={useHomeState()}>{children}</HomeContext.Provider>;
}

export function HomePlanner() {
  const { sunsetDay, booked } = useHome();
  const calendars: PlannerCalendar[] = [
    { name: "Fun Dives", color: "#1565d8", sessions: [{ id: "fun", title: "Fun Dive - Morning", day: SATURDAY, from: 9, to: 11, booked: 4, max: 8, staff: "Carlos Ruiz", status: "Scheduled" }] },
    {
      name: "Boat Dives",
      color: "#f97316",
      sessions: [
        { id: "sunset", title: "Sunset Fun Dive", day: sunsetDay, from: 16, to: 18, booked, max: SUNSET_MAX, staff: "Mai Suzuki", status: "Scheduled", flag: sunsetDay === SATURDAY ? "Wind 16 kn" : undefined },
        { id: "night", title: "Night Dive - Twins", day: SATURDAY, from: 19, to: 21, booked: 9, max: 10, staff: "Carlos Ruiz", status: "Scheduled" },
      ],
    },
    { name: "Dive Courses", color: "#b5179e", sessions: [{ id: "ow", title: "Open Water Course", day: SATURDAY, from: 8, to: 12, booked: 3, max: 6, staff: "Mai Suzuki", status: "Active" }] },
    { name: "Try Diving", color: "#f5a524", sessions: [{ id: "dsd", title: "Discover Scuba Diving", day: SATURDAY, from: 12, to: 15, booked: 6, max: 6, staff: "Nok Chai", status: "Scheduled" }] },
    { name: "Snorkelling", color: "#16a34a", sessions: [{ id: "snk", title: "Snorkel Tour - Afternoon", day: SATURDAY, from: 14, to: 16, booked: 9, max: 14, staff: "Arun P.", status: "Scheduled" }] },
  ];
  return (
    <EventPlanner
      id="planner"
      business="Demo Dive Co."
      clock="19 Dec, 10:40"
      zone="Bangkok"
      days={DAYS}
      today={SATURDAY}
      now={10.67}
      calendars={calendars}
      conditions="0.9 m · 11 kn NE · high tide 14:22"
      tidePeak={14.37}
    />
  );
}

const UNITS: GearUnit[] = [
  { name: "Reg Apeks #R-188", size: "—", nextCheck: "14 Dec 2026", due: "overdue", state: "Available" },
  { name: "BCD Aqualung #B-114", size: "M", nextCheck: "02 Nov 2027", state: "Reserved" },
  { name: "BCD Aqualung #B-131", size: "XL", nextCheck: "28 Oct 2027", state: "Available" },
  { name: "Wetsuit 3mm #W-044", size: "L", nextCheck: "26 Dec 2026", due: "soon", state: "Available" },
  { name: "Tank 12L #T-031", size: "—", nextCheck: "03 Mar 2027", state: "Reserved" },
];
const REPAIRS: GearRepair[] = [
  { name: "Reg Apeks #R-176", reason: "At service centre", back: "22 Dec 2026" },
  { name: "Tank 12L #T-019", reason: "Hydro test", back: "05 Jan 2027" },
];

export function HomeGear() {
  const { gearBlocked } = useHome();
  const units = gearBlocked ? UNITS.map((u) => (u.due === "overdue" ? { ...u, due: undefined, state: "Maintenance" as const } : u)) : UNITS;
  const repairs = gearBlocked ? [{ name: "Reg Apeks #R-188", reason: "Annual service", back: "22 Dec 2026" }, ...REPAIRS] : REPAIRS;
  return <GearInventory id="gear-board" units={units} repairs={repairs} />;
}

export function HomeRegister() {
  const { sunsetDay, booked, paid, pay } = useHome();
  const day = DAYS[sunsetDay].short;
  return (
    <RegisterSync
      id="register"
      money={baht}
      site="demodiveco.com"
      lines={[
        { name: "Sunset Fun Dive", detail: `2 × ฿1,800 · ${day} 16:00`, amount: 3600, color: "#f97316" },
        { name: "Torch rental", detail: "1 × ฿200 · Rental", amount: 200, color: "#7c3aed" },
      ]}
      session="Sunset Fun Dive · Twins"
      when={`${day} · 16:00 – 18:00`}
      seatsLeft={SUNSET_MAX - booked}
      seatsSold={2}
      paid={paid}
      onPay={pay}
    />
  );
}

const ACTIONS: CopilotAction[] = [
  {
    id: "gear",
    tool: "block_gear_for_maintenance",
    risk: "medium",
    rows: [
      ["Unit", "Reg Apeks #R-188"],
      ["Reason", "Annual service overdue"],
      ["Until", "22 Dec 2026"],
    ],
    done: "Reg #R-188 is out of service until 22 Dec.",
  },
  {
    id: "move",
    tool: "reschedule_session",
    risk: "medium",
    rows: [
      ["Session", "Sunset Fun Dive"],
      ["From", "Sat 19 Dec 16:00"],
      ["To", "Sun 20 Dec 16:00"],
    ],
    done: "Sunset Fun Dive moved to Sun 20 Dec 16:00.",
  },
];

export function HomeCopilot({ className }: { className?: string }) {
  const { confirm, undone } = useHome();
  return (
    <CopilotPanel
      id="copilot"
      className={className}
      question="What needs attention today?"
      tools={["list_today_sessions", "list_gear_availability", "check_conditions"]}
      answer="Two things. Reg #R-188 passed its service date on 14 Dec but still shows as available. And the 16:00 Sunset Fun Dive is forecast at 16 kn, over your 15 kn boat limit. Sunday 16:00 looks calmer at 11 kn."
      actions={ACTIONS}
      onConfirm={confirm}
      undone={undone}
    />
  );
}

export function HomeLog({ className }: { className?: string }) {
  return <ActivityLog id="home-log" entries={useHome().log} className={className} />;
}

export function HomeConditions() {
  const { sunsetDay } = useHome();
  const onSaturday = sunsetDay === SATURDAY;
  const sessions = [
    { label: "OW", from: 8, to: 12, color: "#b5179e" },
    { label: "DSD", from: 12, to: 15, color: "#f5a524" },
    ...(onSaturday ? [{ label: "Sunset", from: 16, to: 18, color: "#f97316" }] : []),
    { label: "Night", from: 19, to: 21, color: "#f97316" },
  ];
  return (
    <ConditionsPanel
      id="conditions-demo"
      place="Koh Tao · Sat 19 Dec"
      summary={[
        ["Swell", "0.6–0.9 m · 7 s"],
        ["Water", "28.5 °C"],
        ["Tide", "L 07:48 · H 14:22"],
      ]}
      tide={tide}
      maxTide={2}
      low={{ hour: 7.8, label: "0.4 m" }}
      high={{ hour: 14.37, label: "1.6 m" }}
      description={`Tide rises from 0.4 metres at 07:48 to 1.6 metres at 14:22. Sessions: Open Water Course 08:00 to 12:00, Discover Scuba 12:00 to 15:00, ${onSaturday ? "Sunset Fun Dive 16:00 to 18:00, " : ""}Night Dive 19:00 to 21:00.`}
      sessions={sessions}
      wind={[
        ["09:00", 9],
        ["12:00", 12],
        ["15:00", 15],
        ["16:00", 16],
        ["18:00", 12],
      ]}
      flaggedHour={onSaturday ? "16:00" : undefined}
      rule={
        onSaturday ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-st-warning/40 bg-st-warning/5 px-3 py-2.5">
            <p className="text-[13px]">
              <AppBadge tone="warning" className="mr-1">Outside limits</AppBadge>
              Sunset Fun Dive 16:00: wind <span className="font-mono">16 kn</span> &gt; your <span className="font-mono">15 kn</span> boat limit
            </p>
            <a href="#confirm-move" className="app-btn app-btn-secondary min-h-11 px-3 text-xs">
              See the proposed fix
            </a>
          </div>
        ) : (
          <p className="flex flex-wrap items-center gap-2 rounded-lg border border-st-success/30 bg-st-success/10 px-3 py-2.5 text-[13px] text-st-success-text">
            <AppBadge tone="success">Resolved</AppBadge>
            No session left outside your limits on Saturday. Sunset Fun Dive now runs Sun 20 Dec 16:00, forecast 11 kn.
          </p>
        )
      }
    />
  );
}
