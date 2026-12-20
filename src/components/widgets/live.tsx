"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { AssignBoard, type AssignSession } from "./Boards";
import { EventPlanner, type EventPlannerProps } from "./EventPlanner";
import { GearInventory, type GearRepair, type GearUnit } from "./GearInventory";
import { SeatSync } from "./Sales";

// One story per page: confirming a Copilot action also moves the session on the
// planner and takes the unit off the gear board.

const Story = createContext<{ done: Record<string, boolean>; set: (id: string, done: boolean) => void } | null>(null);

/** The page's story, or null when a widget stands on its own. */
export const useStory = () => useContext(Story);

export function StoryScope({ children }: { children: ReactNode }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const value = useMemo(() => ({ done, set: (id: string, d: boolean) => setDone((s) => ({ ...s, [id]: d })) }), [done]);
  return <Story.Provider value={value}>{children}</Story.Provider>;
}

export interface SessionMove {
  /** Copilot action that moves it. */
  action: string;
  session: string;
  day: number;
  from: number;
  to: number;
}

export function LivePlanner({ move, ...planner }: EventPlannerProps & { move?: SessionMove }) {
  const moved = useStory()?.done[move?.action ?? ""];
  const calendars =
    move && moved
      ? planner.calendars.map((c) => ({
          ...c,
          sessions: c.sessions.map((s) => (s.id === move.session ? { ...s, day: move.day, from: move.from, to: move.to, flag: undefined } : s)),
        }))
      : planner.calendars;
  return <EventPlanner {...planner} calendars={calendars} />;
}

export function LiveGear({
  id,
  title,
  units,
  repairs,
  block,
}: {
  id: string;
  title?: string;
  units: GearUnit[];
  repairs: GearRepair[];
  /** Copilot action that takes a unit out of service. */
  block?: { action: string; unit: string; reason: string; back: string };
}) {
  const done = useStory()?.done ?? {};
  // `out:<unit>` is set when the page's rental counter hands a unit over.
  const stock = units.map((u) => (done[`out:${u.name}`] ? { ...u, state: "Reserved" as const } : u));
  if (!block || !done[block.action]) return <GearInventory id={id} title={title} units={stock} repairs={repairs} />;
  return (
    <GearInventory
      id={id}
      title={title}
      units={stock.map((u) => (u.name === block.unit ? { ...u, state: "Maintenance" as const, due: undefined } : u))}
      repairs={[...repairs, { name: block.unit, reason: block.reason, back: block.back }]}
    />
  );
}

/** Assignment board whose open session moves once the Copilot's reschedule is confirmed. */
export function LiveAssign({
  move,
  sessions,
  ...board
}: Omit<Parameters<typeof AssignBoard>[0], "sessions"> & { sessions: AssignSession[]; move: { action: string; from: number; to: number } }) {
  const moved = Boolean(useStory()?.done[move.action]);
  // A new key clears an earlier pick or refusal that was about the old time.
  return <AssignBoard key={String(moved)} {...board} sessions={moved ? sessions.map((s) => (s.staff ? s : { ...s, from: move.from, to: move.to })) : sessions} />;
}

/** Seat counter that gets places back once the Copilot's cancellation is confirmed. */
export function LiveSeats({ free, ...seats }: Parameters<typeof SeatSync>[0] & { free: { action: string; seats: number } }) {
  const freed = Boolean(useStory()?.done[free.action]);
  return <SeatSync key={String(freed)} {...seats} booked={freed ? seats.booked - free.seats : seats.booked} />;
}
