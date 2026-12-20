import type { DailyCloseFixture, Method, Origin } from "@/lib/config/demos/daily-close";

export const ORIGIN_LABELS: Record<Origin, string> = {
  Online: "Website",
  POS: "Walk-in (POS)",
  Partner: "Partner bookings",
};
export const METHOD_LABELS: Record<Method, string> = {
  cash: "Cash",
  card: "Card (desk)",
  online: "Card (online)",
};

export interface DailyCloseTotals {
  byOrigin: Record<Origin, number>;
  byMethod: Record<Method, number>;
  takings: number;
  creditNotes: number;
  net: number;
  commission: number;
  /** Cash that should be in the drawer: opening float + cash takings. */
  expected: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function dailyCloseTotals(d: DailyCloseFixture): DailyCloseTotals {
  const byOrigin: Record<Origin, number> = { Online: 0, POS: 0, Partner: 0 };
  const byMethod: Record<Method, number> = { cash: 0, card: 0, online: 0 };
  let commission = 0;
  for (const o of d.orders) {
    if (o.status === "Cancelled") continue;
    byOrigin[o.origin] += o.paid;
    byMethod[o.method] += o.paid;
    commission += o.commission ?? 0;
  }
  const takings = round2(byMethod.cash + byMethod.card + byMethod.online);
  const creditNotes = round2(d.creditNotes.reduce((a, c) => a + c.amount, 0));
  return {
    byOrigin,
    byMethod,
    takings,
    creditNotes,
    net: round2(takings - d.refunds - creditNotes),
    commission: round2(commission),
    expected: round2(d.float + byMethod.cash),
  };
}

/** Counted minus expected, rounded to cents; null unless `counted` is an amount of 0 or more in whole cents. */
export function cashVariance(counted: string, expected: number): number | null {
  return /^(\d+(\.\d{1,2})?|\.\d{1,2})$/.test(counted.trim()) ? round2(Number(counted) - expected) : null;
}

export function formatMoney(n: number, currency: string): string {
  const v = round2(n);
  const s = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(v));
  return v < 0 ? `−${s}` : s;
}
