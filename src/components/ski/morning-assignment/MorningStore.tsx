"use client";

// Ski chapter 2 demo state (the prototype's RH.createStore): the Martin private
// (time, instructor), the selected board cell and the logs. The 09:30 timeline
// tab, the assignment board, the Copilot confirm card and the logs all read it.
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { announce } from "@/components/kit/rh";

export type StaffId = "lea" | "sofia" | "tom";

export const STAFF: Record<StaffId, { name: string; langs: string[]; rate: number }> = {
  lea: { name: "Léa D.", langs: ["FR", "EN"], rate: 40 },
  sofia: { name: "Sofia B.", langs: ["IT", "EN"], rate: 40 },
  tom: { name: "Tom R.", langs: ["EN", "DE"], rate: 38 },
};
export const STAFF_IDS = Object.keys(STAFF) as StaffId[];

export interface FixedSession {
  id: string;
  title: string;
  from: number;
  to: number;
  staff: StaffId;
  booked: number;
  max: number;
}

/** Fixed sessions (already assigned). */
export const FIXED: FixedSession[] = [
  { id: "k2", title: "Kids Group · Level 2", from: 9.5, to: 12, staff: "lea", booked: 8, max: 8 },
  { id: "a1", title: "Adult Ski Group · Level 1", from: 9.5, to: 12, staff: "sofia", booked: 6, max: 8 },
  { id: "k1", title: "Kids Group · Level 1", from: 13.5, to: 16, staff: "tom", booked: 5, max: 8 },
];

export const hhmm = (h: number) =>
  String(Math.floor(h)).padStart(2, "0") + ":" + String(Math.round((h % 1) * 60)).padStart(2, "0");

export function clashFor(staffId: StaffId, from: number, to: number) {
  return FIXED.find((s) => s.staff === staffId && s.from < to && from < s.to);
}

export interface MorningState {
  privFrom: number;
  privTo: number;
  privStaff: StaffId | null;
  pick: StaffId;
}

export interface LogEntry {
  key: number;
  text: string;
  kind: "ai" | "staff";
  /** Shows an Undo button (the confirmed reschedule row) until it is used. */
  undo?: boolean;
}

export const INITIAL: MorningState = { privFrom: 9.5, privTo: 12.5, privStaff: null, pick: "lea" };

export function detailText(state: MorningState, id: StaffId) {
  const c = clashFor(id, state.privFrom, state.privTo);
  const s = STAFF[id];
  if (c) return `Overlaps ${hhmm(c.from)}–${hhmm(c.to)} ${c.title}. Assign is not available.`;
  return `Free ${hhmm(state.privFrom)}–${hhmm(state.privTo)}. Languages ${s.langs.join(" and ")}${
    s.langs.includes("FR") ? ", matches the French request" : ", the family asked for French"
  }.`;
}

interface MorningStore {
  state: MorningState;
  logs: LogEntry[];
  clash: (id: StaffId) => FixedSession | undefined;
  pickStaff: (id: StaffId) => void;
  assign: (id: StaffId) => void;
  reschedule: () => void;
  undoReschedule: (key: number) => void;
}

const Ctx = createContext<MorningStore | null>(null);

export function useMorningStore(): MorningStore {
  const v = useContext(Ctx);
  if (!v) throw new Error("useMorningStore must be used inside <MorningStoreProvider>");
  return v;
}

export function MorningStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MorningState>(INITIAL);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const nextKey = useRef(1);
  // Assignment held before the reschedule, so Undo can restore it.
  const staffBefore = useRef<StaffId | null>(null);

  const clash = useCallback((id: StaffId) => clashFor(id, state.privFrom, state.privTo), [state.privFrom, state.privTo]);

  const value = useMemo<MorningStore>(() => {
    const logRow = (text: string, kind: LogEntry["kind"], undo = false) => {
      const entry: LogEntry = { key: nextKey.current++, text, kind, undo };
      setLogs((l) => [entry, ...l]);
    };
    return {
      state,
      logs,
      clash,
      pickStaff: (id) => {
        setState((s) => ({ ...s, pick: id }));
        announce(`${STAFF[id].name} selected. ${detailText(state, id)}`);
      },
      assign: (id) => {
        if (clash(id)) return;
        setState((s) => ({ ...s, privStaff: id }));
        logRow(`Marc (Desk Manager) assigned ${STAFF[id].name} to Private · 3 h`, "staff");
        announce(`${STAFF[id].name} assigned to the private at ${hhmm(state.privFrom)}.`);
      },
      reschedule: () => {
        staffBefore.current = state.privStaff;
        setState((s) => ({
          privFrom: 12.5,
          privTo: 15.5,
          privStaff: s.privStaff && clashFor(s.privStaff, 12.5, 15.5) ? null : s.privStaff,
          pick: "lea",
        }));
        logRow("reschedule_session · Private · 3 h → 12:30–15:30 · confirmed by Marc", "ai", true);
      },
      undoReschedule: (k) => {
        setLogs((l) => l.map((e) => (e.key === k ? { ...e, undo: false } : e)));
        setState((s) => ({
          ...s,
          privFrom: 9.5,
          privTo: 12.5,
          // Keep a later pick if it still fits 09:30; otherwise restore the earlier one.
          privStaff: s.privStaff && !clashFor(s.privStaff, 9.5, 12.5) ? s.privStaff : staffBefore.current,
        }));
        logRow("Undo · reschedule_session reversed · Private back at 09:30", "staff");
        announce("Undone. The private is back at 09:30.");
      },
    };
  }, [state, logs, clash]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
