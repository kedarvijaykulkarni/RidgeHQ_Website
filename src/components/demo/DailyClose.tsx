"use client";

// Interactive Daily Close. Loaded by DemoIsland only when the widget is near
// the viewport or the visitor reaches for it; until then the same markup is
// server-rendered by DailyCloseView without any JS.
import * as React from "react";
import type { DailyCloseFixture } from "@/lib/config/demos/daily-close";
import { cashVariance, dailyCloseTotals, formatMoney } from "@/components/demo/daily-close-model";
import { DailyCloseView, type DailyCloseTab } from "@/components/demo/DailyCloseView";
import type { Restore } from "@/components/demo/DemoIsland";

export function DailyClose({
  data,
  idPrefix,
  restore,
}: {
  data: DailyCloseFixture;
  idPrefix: string;
  /** Input values typed into the static markup before this code loaded. */
  restore?: Restore;
}) {
  const expected = dailyCloseTotals(data).expected;
  const [tab, setTab] = React.useState<DailyCloseTab>("origin");
  const [counted, setCounted] = React.useState(restore?.[`${idPrefix}-counted`] ?? expected.toFixed(2));
  const [closed, setClosed] = React.useState<{ diff: number } | null>(null);
  const [status, setStatus] = React.useState("");
  const doneRef = React.useRef<HTMLParagraphElement>(null);

  React.useEffect(() => {
    if (closed) doneRef.current?.focus();
  }, [closed]);

  // WAI-ARIA tabs: arrows and Home/End move selection and focus.
  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const order: DailyCloseTab[] = ["origin", "method"];
    const i = order.indexOf(tab);
    let next: DailyCloseTab | null = null;
    if (e.key === "ArrowRight") next = order[(i + 1) % order.length];
    else if (e.key === "ArrowLeft") next = order[(i - 1 + order.length) % order.length];
    else if (e.key === "Home") next = order[0];
    else if (e.key === "End") next = order[order.length - 1];
    if (!next) return;
    e.preventDefault();
    setTab(next);
    document.getElementById(`${idPrefix}-tab-${next}`)?.focus();
  };

  const onClose = () => {
    const diff = cashVariance(counted, expected);
    if (diff === null) return;
    setClosed({ diff });
    setStatus(`Day closed. Cash difference ${formatMoney(diff, data.currency)}.`);
  };

  return (
    <DailyCloseView
      data={data}
      idPrefix={idPrefix}
      tab={tab}
      counted={counted}
      closed={closed}
      onTab={setTab}
      onTabKey={onTabKey}
      onCounted={setCounted}
      onClose={onClose}
      doneRef={doneRef}
      status={status}
    />
  );
}
