// React counterparts of the prototype's widget runtime (html/assets/rh-site.js),
// shared by the ported long-form pages. Client-only helpers: call them from
// event handlers or effects, never during render.

/** Badge class literals (full strings so Tailwind sees them). */
export const BADGE = {
  success: "app-badge app-badge-success",
  warning: "app-badge app-badge-warning",
  danger: "app-badge app-badge-danger",
  info: "app-badge app-badge-info",
  neutral: "app-badge app-badge-neutral",
  ai: "app-badge app-badge-ai",
} as const;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
}

let pending: number | undefined;

/** Announce one outcome per user action into a page-level polite live region. */
export function announce(message: string): void {
  if (typeof document === "undefined") return;
  let el = document.getElementById("rh-status");
  if (!el) {
    el = document.createElement("p");
    el.id = "rh-status";
    el.className = "sr-only";
    el.setAttribute("role", "status");
    document.body.append(el);
  }
  const region = el;
  const path = window.location.pathname;
  region.textContent = "";
  // One pending message at a time: a newer action replaces an older one, and
  // a message is dropped if the page changed before it was spoken.
  if (pending !== undefined) window.clearTimeout(pending);
  pending = window.setTimeout(() => {
    pending = undefined;
    if (window.location.pathname === path) region.textContent = message;
  }, 30);
}
