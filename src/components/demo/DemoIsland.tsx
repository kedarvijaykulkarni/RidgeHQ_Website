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

const REPLAY_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]);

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
  // Keyboard commands pressed on the static markup, replayed in order on the
  // interactive twin (e.g. arrow keys on a tab before the code arrived).
  const pendingKeys = React.useRef<{ id: string; key: string }[]>([]);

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

  const onKeyDownCapture = (e: React.KeyboardEvent) => {
    if (loaded || !REPLAY_KEYS.has(e.key)) return;
    const target = e.target as HTMLElement;
    if (target.id) pendingKeys.current.push({ id: target.id, key: e.key });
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
    // Before the upgrade focus can't move inside the static markup, so every
    // queued key was pressed on one element. Focus has just been handed to its
    // twin; each key goes to whatever holds focus when it is replayed, as if
    // pressed now (a key may move focus, e.g. roving tabs).
    for (const { id, key } of pendingKeys.current) {
      const target = ref.current?.contains(document.activeElement)
        ? document.activeElement
        : document.getElementById(id);
      target?.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    }
    pendingFocus.current = null;
    pendingClick.current = null;
    pendingKeys.current = [];
  }, [loaded]);

  return (
    <div
      ref={ref}
      onPointerEnter={load}
      onPointerDownCapture={onPointerDownCapture}
      onFocusCapture={load}
      onClickCapture={onClickCapture}
      onKeyDownCapture={onKeyDownCapture}
    >
      {loaded ? <loaded.Comp {...props} restore={loaded.restore} /> : children}
    </div>
  );
}
