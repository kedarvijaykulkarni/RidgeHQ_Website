"use client";

// Shared record for the playbook demo (the prototype's RH.createStore): the
// Martin family's Private · 3 h. The 08:10 moment in the day timeline and the
// Copilot confirm card both read and write it.
import { createContext, useContext, useState, type ReactNode } from "react";

export interface PrivateSession {
  privateFrom: string;
  privateTo: string;
  moved: boolean;
}

export const INITIAL_PRIVATE: PrivateSession = { privateFrom: "09:30", privateTo: "12:30", moved: false };

const Ctx = createContext<{ state: PrivateSession; set: (s: PrivateSession) => void } | null>(null);

export function PlaybookProvider({ children }: { children: ReactNode }) {
  const [state, set] = useState<PrivateSession>(INITIAL_PRIVATE);
  return <Ctx.Provider value={{ state, set }}>{children}</Ctx.Provider>;
}

export function usePlaybook() {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePlaybook must be used inside <PlaybookProvider>");
  return v;
}
