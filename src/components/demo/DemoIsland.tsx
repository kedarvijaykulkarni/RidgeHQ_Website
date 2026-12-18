"use client";

// Loads a widget's interactive code only on visibility or intent (plan §7:
// an explicit import(), not next/dynamic, which would still hydrate on load).
// Until then the server-rendered static markup passed as `children` is shown,
// so the page works without JS and nothing shifts when the widget upgrades.
//
// Nothing the visitor does in the meantime is lost: static and interactive
// markup share element ids, so on upgrade the island hands over input values
// (`restore`), the focused element and a click that triggered the load.
import * as React from "react";
import type { DailyCloseFixture } from "@/lib/config/demos/daily-close";

export type Restore = Record<string, string>;

type Widgets = {
  dailyClose: { data: DailyCloseFixture; idPrefix: string; restore?: Restore };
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
  const [loaded, setLoaded] = React.useState<{ Comp: React.ComponentType<Widgets[K]>; restore: Restore } | null>(null);
  const started = React.useRef(false);
  const pendingFocus = React.useRef<string | null>(null);
  const pendingClick = React.useRef<string | null>(null);

  // A pointer press in progress holds the swap until the press ends, so the
  // click lands on the static button (and is recorded) instead of on an
  // element that was replaced under the pointer.
  const pressing = React.useRef(false);
  const waiting = React.useRef<React.ComponentType<Widgets[K]> | null>(null);

  const swap = React.useCallback((Comp: React.ComponentType<Widgets[K]>) => {
    const root = ref.current;
    const restore: Restore = {};
    root?.querySelectorAll<HTMLInputElement>("input[id]").forEach((el) => {
      restore[el.id] = el.value;
    });
    const active = document.activeElement;
    if (active && active.id && root?.contains(active)) pendingFocus.current = active.id;
    setLoaded({ Comp, restore });
  }, []);

  const load = React.useCallback(() => {
    if (started.current) return;
    started.current = true;
    loaders[widget]().then((Comp) => {
      if (pressing.current) waiting.current = Comp;
      else swap(Comp);
    });
  }, [widget, swap]);

  const onPointerDownCapture = () => {
    if (loaded) return;
    pressing.current = true;
    const release = () => {
      document.removeEventListener("pointerup", release, true);
      document.removeEventListener("pointercancel", release, true);
      // After the click that follows pointerup has been dispatched.
      setTimeout(() => {
        pressing.current = false;
        if (waiting.current) {
          const Comp = waiting.current;
          waiting.current = null;
          swap(Comp);
        }
      }, 0);
    };
    document.addEventListener("pointerup", release, true);
    document.addEventListener("pointercancel", release, true);
    load();
  };

  // A click on the static markup starts the load and is replayed on the
  // interactive twin (same id) once it has mounted.
  const onClickCapture = (e: React.MouseEvent) => {
    if (loaded) return;
    const target = (e.target as HTMLElement).closest<HTMLElement>("button[id]");
    if (target) pendingClick.current = target.id;
    load();
  };

  React.useEffect(() => {
    const el = ref.current;
    // Without IntersectionObserver, wait for intent (pointer, focus, click).
    if (!el || typeof IntersectionObserver === "undefined") return;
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

  React.useEffect(() => {
    if (!loaded) return;
    if (pendingFocus.current) document.getElementById(pendingFocus.current)?.focus();
    if (pendingClick.current) document.getElementById(pendingClick.current)?.click();
    pendingFocus.current = null;
    pendingClick.current = null;
  }, [loaded]);

  return (
    <div
      ref={ref}
      onPointerEnter={load}
      onPointerDownCapture={onPointerDownCapture}
      onFocusCapture={load}
      onClickCapture={onClickCapture}
    >
      {loaded ? <loaded.Comp {...props} restore={loaded.restore} /> : children}
    </div>
  );
}
