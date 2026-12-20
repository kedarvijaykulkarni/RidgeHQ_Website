// Demo fixture for the Daily Close widget (/platform/payments).
// Fictional business and numbers; the widget shows a "Demo data" badge.
// Mirrors the app's register close (apps/web CloseRegisterModal: counted cash
// vs expected cash = opening float + cash takings) and Reports > revenue by origin.

export type Origin = "Online" | "POS" | "Partner";
export type Method = "cash" | "card" | "online";

export interface DemoOrder {
  no: string;
  origin: Origin;
  status: "Confirmed" | "Pending" | "Cancelled";
  /** Amount taken today. */
  paid: number;
  method: Method;
  /** Partner commission owed on this order. */
  commission?: number;
}

export interface DailyCloseFixture {
  title: string;
  meta: string;
  date: string;
  currency: string;
  orders: DemoOrder[];
  creditNotes: { no: string; amount: number }[];
  refunds: number;
  float: number;
  closedBy: string;
  closedAt: string;
}

export const dailyCloseDemo: DailyCloseFixture = {
  title: "Reports · Daily Close",
  meta: "Demo Surf Co. · Sat 19 Dec 2026 · EUR",
  date: "19 Dec 2026",
  currency: "EUR",
  orders: [
    { no: "ORD-2026-0057", origin: "Online", status: "Confirmed", paid: 13.5, method: "online" },
    { no: "ORD-2026-0056", origin: "Partner", status: "Confirmed", paid: 90, method: "card", commission: 9 },
    { no: "ORD-2026-0055", origin: "POS", status: "Confirmed", paid: 57, method: "cash" },
    { no: "ORD-2026-0054", origin: "Online", status: "Confirmed", paid: 90, method: "online" },
    { no: "ORD-2026-0053", origin: "Online", status: "Pending", paid: 0, method: "online" },
  ],
  creditNotes: [{ no: "CN-1006", amount: 20 }],
  refunds: 0,
  float: 100,
  closedBy: "Marta",
  closedAt: "19:05",
};
