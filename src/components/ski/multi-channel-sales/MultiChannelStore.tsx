"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { announce } from "@/components/kit/rh";

/* Ski chapter 1 demo. One store (the prototype's RH.createStore):
   - snow: Adult Snowboard Beginners 09:30 (desk + website draw from it)
   - k1: Kids Group · Level 1 13:30 (desk, website, partner; website visibility toggled by the Copilot)
   - partnerSold: the demo partner booking (adds a statement row) */

export interface Session {
  booked: number;
  max: number;
}

export interface SyncEvent {
  from: number;
  origin: string;
  time: string;
}

export interface MultiChannelState {
  snow: Session;
  k1: Session & { visible: boolean };
  partnerSold: boolean;
  lastSync: SyncEvent | null;
}

export const INITIAL_STATE: MultiChannelState = {
  snow: { booked: 2, max: 8 },
  k1: { booked: 5, max: 8, visible: false },
  partnerSold: false,
  lastSync: null,
};

interface Store {
  state: MultiChannelState;
  sellSnow: (n: number, origin: string) => void;
  sellPartner: () => void;
  setVisible: (visible: boolean) => void;
}

const StoreContext = createContext<Store | null>(null);

export function useMultiChannel(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useMultiChannel must be used inside <MultiChannelStore>");
  return store;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Owns the state shared by the desk/website sync, the availability widget and the Copilot confirm. */
export function MultiChannelStore({ children, initial = INITIAL_STATE }: { children: ReactNode; initial?: MultiChannelState }) {
  const [state, setState] = useState<MultiChannelState>(initial);
  const clock = useRef(8 * 60 + 46);

  function tick() {
    clock.current += 1;
    return `${pad(Math.floor(clock.current / 60))}:${pad(clock.current % 60)}`;
  }

  function sellSnow(n: number, origin: string) {
    const s = state.snow;
    const from = s.max - s.booked;
    if (from < n) return;
    setState((prev) => ({ ...prev, snow: { ...s, booked: s.booked + n }, lastSync: { from, origin, time: tick() } }));
    const left = from - n;
    announce(
      left === 0
        ? "Sold. Adult Snowboard Beginners is now sold out on every channel."
        : `Sold. ${left} seats left on every channel.`,
    );
  }

  function sellPartner() {
    if (state.partnerSold) return;
    setState((prev) => ({ ...prev, partnerSold: true, k1: { ...prev.k1, booked: prev.k1.booked + 1 } }));
    announce("Partner booking recorded. 2 places left on every channel, CHF 9.50 commission added to the statement.");
  }

  function setVisible(visible: boolean) {
    setState((prev) => ({ ...prev, k1: { ...prev.k1, visible } }));
  }

  return (
    <StoreContext.Provider value={{ state, sellSnow, sellPartner, setVisible }}>{children}</StoreContext.Provider>
  );
}
