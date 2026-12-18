"use client";

// Loads a widget's interactive code only on visibility or intent (plan §7:
// an explicit import(), not next/dynamic, which would still hydrate on load).
// Until then the server-rendered static markup passed as `children` is shown,
// so the page works without JS and nothing shifts when the widget upgrades.
import * as React from "react";
import type { DailyCloseFixture } from "@/lib/config/demos/daily-close";

type Widgets = {
  dailyClose: { data: DailyCloseFixture; idPrefix: string };
};

const loaders: { [K in keyof Widgets]: () => Promise<React.ComponentType<Widgets[K]>> } = {
  dailyClose: () => import("@/components/demo/DailyClose").then((m) => m.DailyClose),
};

export function DemoIsland<K extends keyof Widgets>({
  widget,
  props,
  children,
}: {
  widget: K;
  props: Widgets[K];
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [Comp, setComp] = React.useState<React.ComponentType<Widgets[K]> | null>(null);
  const started = React.useRef(false);

  // Static and interactive markup share element ids, so focus taken by the
  // static version (keyboard intent) is handed to its interactive twin.
  const pendingFocus = React.useRef<string | null>(null);

  const load = React.useCallback(() => {
    if (started.current) return;
    started.current = true;
    loaders[widget]().then((C) => {
      const active = document.activeElement;
      if (active && active.id && ref.current?.contains(active)) pendingFocus.current = active.id;
      setComp(() => C);
    });
  }, [widget]);

  React.useEffect(() => {
    if (!Comp || !pendingFocus.current) return;
    document.getElementById(pendingFocus.current)?.focus();
    pendingFocus.current = null;
  }, [Comp]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      load();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  return (
    <div ref={ref} onPointerEnter={load} onFocusCapture={load}>
      {Comp ? <Comp {...props} /> : children}
    </div>
  );
}
