// Daily Close widget markup, shared by the server-rendered static version
// (no JS needed, no layout shift) and the interactive client version.
// No hooks here: handlers are optional props, present only when interactive.
import type * as React from "react";
import type { DailyCloseFixture, Method, Origin } from "@/lib/config/demos/daily-close";
import {
  METHOD_LABELS,
  ORIGIN_LABELS,
  cashVariance,
  dailyCloseTotals,
  formatMoney,
} from "@/components/demo/daily-close-model";
import { DemoFrame } from "@/components/demo/DemoFrame";

export type DailyCloseTab = "origin" | "method";

const ORIGIN_BADGE: Record<Origin, string> = {
  Online: "app-badge app-badge-info",
  POS: "app-badge app-badge-neutral",
  Partner: "app-badge app-badge-ai",
};

export interface DailyCloseViewProps {
  data: DailyCloseFixture;
  idPrefix: string;
  tab: DailyCloseTab;
  counted: string;
  closed: { diff: number } | null;
  onTab?: (tab: DailyCloseTab) => void;
  onTabKey?: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  onCounted?: (value: string) => void;
  onClose?: () => void;
  doneRef?: React.Ref<HTMLParagraphElement>;
  status?: string;
}

export function DailyCloseView({
  data,
  idPrefix: id,
  tab,
  counted,
  closed,
  onTab,
  onTabKey,
  onCounted,
  onClose,
  doneRef,
  status = "",
}: DailyCloseViewProps) {
  const t = dailyCloseTotals(data);
  const m = (n: number) => formatMoney(n, data.currency);
  const diff = cashVariance(counted, t.expected);

  const row = (label: React.ReactNode, value: number, strong = false, key?: string) => (
    <tr key={key} className={strong ? "bg-app-bg" : undefined}>
      <th scope="row" className={`px-3 py-2 text-left ${strong ? "font-semibold" : "font-normal text-app-muted"}`}>
        {label}
      </th>
      <td className={`px-3 py-2 text-right font-mono ${strong ? "font-semibold" : ""}`}>{m(value)}</td>
    </tr>
  );

  const tabButton = (key: DailyCloseTab, label: string) => {
    const on = tab === key;
    return (
      <button
        type="button"
        role="tab"
        id={`${id}-tab-${key}`}
        aria-controls={`${id}-panel-${key}`}
        aria-selected={on}
        tabIndex={on ? 0 : -1}
        onClick={onTab ? () => onTab(key) : undefined}
        onKeyDown={onTabKey}
        className={`min-h-11 flex-1 rounded-md px-3 text-[13px] font-medium ${
          on ? "bg-white text-app-text shadow-sm" : "text-app-muted"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <DemoFrame id={id} title={data.title} meta={data.meta}>
      <div className="rounded-xl border border-app-border bg-white">
        <div className="p-2">
          <div role="tablist" aria-label="Revenue breakdown" className="flex gap-1 rounded-lg bg-app-bg p-1">
            {tabButton("origin", "By origin")}
            {tabButton("method", "By method")}
          </div>
        </div>
        <div role="tabpanel" id={`${id}-panel-origin`} aria-labelledby={`${id}-tab-origin`} tabIndex={0} hidden={tab !== "origin"}>
          <table className="w-full text-[13px]">
            <caption className="sr-only">Revenue by origin, {data.date}</caption>
            <tbody className="divide-y divide-app-border border-t border-app-border">
              {(Object.keys(ORIGIN_LABELS) as Origin[]).map((k) => (
                <tr key={k}>
                  <th scope="row" className="px-3 py-2 text-left font-normal">
                    <span className={ORIGIN_BADGE[k]}>{k}</span>{" "}
                    <span className="text-app-muted">{ORIGIN_LABELS[k]}</span>
                  </th>
                  <td className="px-3 py-2 text-right font-mono">{m(t.byOrigin[k])}</td>
                </tr>
              ))}
              {row("Takings", t.takings, true, "takings")}
            </tbody>
          </table>
        </div>
        <div role="tabpanel" id={`${id}-panel-method`} aria-labelledby={`${id}-tab-method`} tabIndex={0} hidden={tab !== "method"}>
          <table className="w-full text-[13px]">
            <caption className="sr-only">Takings by payment method, {data.date}</caption>
            <tbody className="divide-y divide-app-border border-t border-app-border">
              {(Object.keys(METHOD_LABELS) as Method[]).map((k) => row(METHOD_LABELS[k], t.byMethod[k], false, k))}
              {row("Takings", t.takings, true, "takings")}
            </tbody>
          </table>
        </div>
        <table className="w-full text-[13px]">
          <caption className="sr-only">Adjustments and net</caption>
          <tbody className="divide-y divide-app-border border-t border-app-border">
            {row("Refunds", -data.refunds, false, "refunds")}
            {row(
              <>
                Credit notes{" "}
                <span className="font-mono text-[11px]">{data.creditNotes.map((c) => c.no).join(", ")}</span>
              </>,
              -t.creditNotes,
              false,
              "cn",
            )}
            {row("Net after adjustments", t.net, true, "net")}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg bg-white p-2.5 ring-1 ring-app-border">
          <p className="text-[11px] text-app-muted">Partner commissions owed</p>
          <p className="font-mono text-[13px] font-semibold">{m(t.commission)}</p>
        </div>
        <div className="rounded-lg bg-st-success/10 p-2.5 ring-1 ring-st-success/30">
          <p className="text-[11px] text-st-success-text">Platform commission</p>
          <p className="font-mono text-[13px] font-semibold text-st-success-text">{m(0)}</p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-app-border bg-white p-3">
        {closed ? (
          <p
            ref={doneRef}
            tabIndex={-1}
            className="flex flex-wrap items-center gap-2 text-[13px] text-st-success-text"
          >
            <span className="app-badge app-badge-success">Closed</span>
            Day closed by {data.closedBy} at {data.closedAt}. Cash difference{" "}
            <span className="font-mono">{m(closed.diff)}</span>.
          </p>
        ) : (
          <>
            <label htmlFor={`${id}-counted`} className="text-[13px] font-medium">
              Counted cash in the drawer ({data.currency})
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                id={`${id}-counted`}
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                {...(onCounted
                  ? { value: counted, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onCounted(e.target.value) }
                  : { defaultValue: counted })}
                aria-describedby={`${id}-exp-line ${id}-var`}
                className="min-h-11 w-36 rounded-md border border-app-border bg-white px-3 font-mono text-[13px] text-app-text"
              />
              <span id={`${id}-exp-line`} className="text-[12px] text-app-muted">
                Expected <span className="font-mono">{m(t.expected)}</span> (float {m(data.float)} + cash)
              </span>
              <span id={`${id}-var`}>
                {diff === null ? (
                  <span className="app-badge app-badge-warning">Enter the counted amount</span>
                ) : diff === 0 ? (
                  <span className="app-badge app-badge-success">Matches</span>
                ) : (
                  <span className="app-badge app-badge-warning">
                    {diff < 0 ? "Short" : "Over"} {m(Math.abs(diff))}
                  </span>
                )}
              </span>
            </div>
            <button
              type="button"
              id={`${id}-close`}
              onClick={onClose}
              disabled={diff === null}
              className="app-btn app-btn-primary mt-3 min-h-11 w-full text-sm disabled:opacity-60"
            >
              Simulate close day
            </button>
          </>
        )}
      </div>
      <p role="status" className="sr-only">
        {status}
      </p>
    </DemoFrame>
  );
}
