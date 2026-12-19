"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// One store for the page (the prototype's RH.createStore): the Copilot cancel
// frees places, the desk resells one, and the calculator drives the hero figure.

export interface CalcInputs {
  bookings: number;
  value: number;
  rate: number;
  weeks: number;
  resell: number;
}

export const CALC_DEFAULTS: CalcInputs = { bookings: 120, value: 95, rate: 6, weeks: 30, resell: 30 };

export const fmt = (n: number) => n.toLocaleString("en-US");
export const chf = (n: number) => "CHF " + Math.round(n).toLocaleString("en-US");

export function computeNoShows(i: CalcInputs) {
  const places = (i.bookings * i.weeks * i.rate) / 100;
  const cost = places * i.value;
  return { places, cost, back: (cost * i.resell) / 100 };
}

interface NoShowsStore {
  inputs: CalcInputs;
  setInput: (key: keyof CalcInputs, value: number) => void;
  cancelled: boolean;
  resold: boolean;
  setCancelled: () => void;
  setResold: () => void;
}

const Ctx = createContext<NoShowsStore | null>(null);

export function NoShowsProvider({ children }: { children: ReactNode }) {
  const [inputs, setInputs] = useState<CalcInputs>(CALC_DEFAULTS);
  const [cancelled, setC] = useState(false);
  const [resold, setR] = useState(false);
  const store: NoShowsStore = {
    inputs,
    setInput: (key, value) => setInputs((prev) => ({ ...prev, [key]: value })),
    cancelled,
    resold,
    setCancelled: () => setC(true),
    setResold: () => setR(true),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useNoShows(): NoShowsStore {
  const s = useContext(Ctx);
  if (!s) throw new Error("useNoShows must be used inside <NoShowsProvider>");
  return s;
}
