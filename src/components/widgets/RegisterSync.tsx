import { AppBadge, AppWindow, RegisterOpen } from "./app";

export interface BasketLine {
  name: string;
  detail: string;
  amount: number;
  color: string;
}

/** Counter basket beside the website's booking widget: one sale, one seat count. */
export function RegisterSync({
  id,
  lines,
  money,
  site,
  session,
  when,
  seatsLeft,
  seatsSold,
  paid,
  onPay,
}: {
  id: string;
  lines: BasketLine[];
  money: (n: number) => string;
  site: string;
  session: string;
  when: string;
  seatsLeft: number;
  seatsSold: number;
  paid: boolean;
  onPay: () => void;
}) {
  const total = money(lines.reduce((sum, l) => sum + l.amount, 0));
  return (
    <AppWindow
      id={id}
      title="Register · Counter 1"
      status={<RegisterOpen />}
      footer={
        <span className="flex items-center justify-between">
          Direct booking · Platform commission
          <AppBadge tone="success" className="font-mono">{money(0)}</AppBadge>
        </span>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-app-border bg-white p-3">
          <p className="text-xs font-semibold text-app-muted">Basket</p>
          <ul>
            {lines.map((l) => (
              <li key={l.name} className="relative mt-2 overflow-hidden rounded-md border border-app-border py-2 pr-2.5 pl-3.5">
                <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: l.color }} aria-hidden="true" />
                <span className="flex justify-between gap-2 text-[13px] font-medium">
                  <span>{l.name}</span>
                  <span className="font-mono">{money(l.amount)}</span>
                </span>
                <span className="block font-mono text-[11px] text-app-muted">{l.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-app-border pt-2.5 text-sm font-semibold">
            <span>Total</span>
            <span className="font-mono">{total}</span>
          </p>
          <button type="button" onClick={onPay} disabled={paid} className="app-btn app-btn-primary mt-3 min-h-11 w-full text-sm disabled:opacity-70">
            {paid ? `Paid ✓ · ${total}` : `Simulate payment · ${total}`}
          </button>
        </div>
        <div className="rounded-xl border border-app-border bg-white p-3">
          <p className="text-xs font-semibold text-app-muted">{site} · booking widget</p>
          <div className="mt-2 rounded-md border border-app-border p-2.5">
            <p className="text-[13px] font-medium">{session}</p>
            <p className="font-mono text-[11px] text-app-muted">{when}</p>
            <p className="mt-2">
              <AppBadge tone={seatsLeft <= 4 ? "warning" : "success"}>{seatsLeft} seats left</AppBadge>
            </p>
          </div>
          {paid ? (
            <div className="mt-2 rounded-md border border-st-info/20 bg-st-info/10 p-2.5 text-st-info-text">
              <p className="text-[11px] font-semibold">Seats updated</p>
              <p className="mt-0.5 font-mono text-[12px]">
                {seatsLeft + seatsSold} → {seatsLeft} left on every channel
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </AppWindow>
  );
}
