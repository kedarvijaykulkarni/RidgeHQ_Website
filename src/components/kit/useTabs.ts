"use client";

import { useRef, useState, type KeyboardEvent } from "react";

/**
 * WAI-ARIA tabs with roving tabindex and Arrow/Home/End keys, matching the
 * prototype's RH.tabs(). Usage:
 *   const t = useTabs(["a", "b"], "a", "my-tabs");
 *   <div role="tablist" aria-label="…">{ids.map(id => <button {...t.tabProps(id)}>…</button>)}</div>
 *   <div {...t.panelProps("a")}>…</div>   // or one shared panel keyed on t.active
 */
export function useTabs<T extends string>(ids: readonly T[], initial: T, prefix: string) {
  const [active, setActive] = useState<T>(initial);
  const refs = useRef(new Map<T, HTMLButtonElement | null>());

  function select(id: T, focus = false) {
    setActive(id);
    if (focus) refs.current.get(id)?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: T | null = null;
    if (e.key === "ArrowRight") next = ids[(index + 1) % ids.length];
    if (e.key === "ArrowLeft") next = ids[(index - 1 + ids.length) % ids.length];
    if (e.key === "Home") next = ids[0];
    if (e.key === "End") next = ids[ids.length - 1];
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  }

  const tabId = (id: T) => `${prefix}-tab-${id}`;
  const panelId = (id: T) => `${prefix}-panel-${id}`;

  return {
    active,
    select,
    tabId,
    panelId,
    tabProps: (id: T) => {
      const index = ids.indexOf(id);
      const on = id === active;
      return {
        ref: (el: HTMLButtonElement | null) => {
          refs.current.set(id, el);
        },
        id: tabId(id),
        type: "button" as const,
        role: "tab" as const,
        "aria-selected": on,
        "aria-controls": panelId(id),
        tabIndex: on ? 0 : -1,
        "data-active": on ? "" : undefined,
        onClick: () => select(id),
        onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => onKeyDown(e, index),
      };
    },
    panelProps: (id: T) => ({
      id: panelId(id),
      role: "tabpanel" as const,
      "aria-labelledby": tabId(id),
      tabIndex: 0,
      hidden: id !== active,
    }),
  };
}
