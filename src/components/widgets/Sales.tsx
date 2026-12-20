"use client";

import { useState } from "react";
import { announce } from "@/components/kit/rh";
import { AppBadge, AppWindow, RegisterOpen } from "./app";

/** Symbol before the amount, two decimals only when needed. */
export function money(symbol: string, n: number) {
  const digits = Number.isInteger(n) ? 0 : 2;
  return `${symbol}${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export interface SyncChannel {
  /** e.g. "Front desk", "Website", "Partner: Hotel Mar". */
  name: string;
  /** Seats one simulated sale takes. */
  seats: number;
  button: string;
  /** Partner commission in percent, shown after the sale. */
  commission?: number;
}

/** Several channels selling the same seats: every sale lowers one shared count. */
export function SeatSync({
  id,
  title,
  session,
  when,
  price,
  symbol,
  max,
  booked: start,
  channels,
  soon,
  footer,
}: {
  id: string;
  title: string;
  session: string;
  when: string;
  price: number;
  symbol: string;
  max: number;
  booked: number;
  channels: SyncChannel[];
  /** A channel that is in development. */
  soon?: string;
  footer?: string;
}) {
  const [sales, setSales] = useState<{ channel: SyncChannel; left: number }[]>([]);
  const left = max - start - sales.reduce((n, s) => n + s.channel.seats, 0);

  function sell(channel: SyncChannel) {
    const now = left - channel.seats;
    setSales((s) => [{ channel, left: now }, ...s]);
    announce(`${channel.name}: ${channel.seats} sold. ${now} left on every channel.`);
  }

  return (
    <AppWindow
      id={id}
      title={title}
      status={<RegisterOpen />}
      footer={footer ?? <span className="flex items-center justify-between">Direct booking · Platform commission <AppBadge tone="success">{money(symbol, 0)}</AppBadge></span>}
    >
      <div className="rounded-xl border border-app-border bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[14px] font-semibold">{session}</p>
            <p className="font-mono text-[11px] text-app-muted">
              {when} · {money(symbol, price)}
            </p>
          </div>
          <p className="font-mono text-[12px] text-app-muted">
            {max - left} / {max} booked
          </p>
        </div>
        <span className="mt-3 block h-2 overflow-hidden rounded-full bg-app-bg" aria-hidden="true">
          <span className="block h-full rounded-full bg-app-primary transition-[width]" style={{ width: `${((max - left) / max) * 100}%` }} />
        </span>
        <ul className="mt-3 divide-y divide-app-border text-[13px]">
          {channels.map((c) => (
            <li key={c.name} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span className="flex items-center gap-2">
                {c.name}
                <AppBadge tone={left === 0 ? "danger" : left <= 4 ? "warning" : "success"}>{left === 0 ? "Sold out" : `${left} left`}</AppBadge>
              </span>
              <button
                type="button"
                disabled={left < c.seats}
                onClick={() => sell(c)}
                className="app-btn app-btn-secondary min-h-11 px-3 text-[12px] disabled:opacity-50"
              >
                {c.button}
              </button>
            </li>
          ))}
          {soon ? (
            <li className="flex min-h-11 items-center justify-between gap-2 py-2 text-app-muted">
              {soon}
              <AppBadge tone="neutral">In development</AppBadge>
            </li>
          ) : null}
        </ul>
      </div>
      <div className="mt-3 rounded-xl border border-app-border bg-white p-3 text-[13px]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[12px] font-semibold text-app-muted">Sync events</p>
          {sales.length ? (
            <button type="button" onClick={() => setSales([])} className="-my-2 min-h-11 px-2 text-[12px] font-medium text-app-primary underline underline-offset-2">
              Reset
            </button>
          ) : null}
        </div>
        {sales.length ? (
          <ul className="mt-1 space-y-1">
            {sales.slice(0, 3).map((s, i) => (
              <li key={sales.length - i}>
                {s.channel.name}: {s.channel.seats} × {money(symbol, price)} · {s.left} left everywhere
                {s.channel.commission ? ` · commission ${s.channel.commission}% = ${money(symbol, (s.channel.seats * price * s.channel.commission) / 100)}` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-app-muted">No sales yet in this demo. Sell a seat on any channel.</p>
        )}
      </div>
    </AppWindow>
  );
}

export interface AddOn {
  name: string;
  price: number;
  /** "must" add-ons are always included. */
  mode: "on" | "off" | "must";
}

/** Season price plus add-ons, as the booking widget works it out. */
export function PriceBuilder({
  id,
  title,
  symbol,
  product,
  seasons,
  choiceLabel,
  totalLabel,
  addOns,
  footer,
}: {
  id: string;
  title: string;
  symbol: string;
  product: string;
  seasons: { label: string; price: number }[];
  /** Heading of the price choice, e.g. "Arrival". */
  choiceLabel: string;
  totalLabel: string;
  addOns: AddOn[];
  footer?: string;
}) {
  const [season, setSeason] = useState(0);
  const [on, setOn] = useState(() => addOns.map((a) => a.mode !== "off"));
  const total = seasons[season].price + addOns.reduce((n, a, i) => n + (on[i] ? a.price : 0), 0);
  return (
    <AppWindow id={id} title={title} footer={footer}>
      <div className="rounded-xl border border-app-border bg-white p-4 text-[13px]">
        <p className="text-[15px] font-semibold">{product}</p>
        <fieldset className="mt-3">
          <legend className="text-[12px] font-semibold text-app-muted">{choiceLabel}</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {seasons.map((s, i) => (
              <label key={s.label} className="flex min-h-11 items-center gap-2 rounded-md border border-app-border px-3 has-checked:border-app-primary has-checked:bg-app-sky">
                <input type="radio" name={`${id}-season`} checked={season === i} onChange={() => setSeason(i)} className="accent-app-primary" />
                {s.label} · {money(symbol, s.price)}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-3">
          <legend className="text-[12px] font-semibold text-app-muted">Add-ons</legend>
          {addOns.map((a, i) => (
            <label key={a.name} className="flex min-h-11 items-center justify-between gap-3 border-b border-app-border last:border-b-0">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={on[i]}
                  disabled={a.mode === "must"}
                  onChange={() => setOn((v) => v.map((x, j) => (j === i ? !x : x)))}
                  className="h-4 w-4 accent-app-primary"
                />
                {a.name}
              </span>
              <span className="font-mono">{a.mode === "must" ? (a.price ? `Required · +${money(symbol, a.price)}` : "Included") : `+${money(symbol, a.price)}`}</span>
            </label>
          ))}
        </fieldset>
        <p className="mt-3 flex justify-between text-[15px] font-semibold" aria-live="polite">
          <span>{totalLabel}</span>
          <span className="font-mono">{money(symbol, total)}</span>
        </p>
      </div>
    </AppWindow>
  );
}
