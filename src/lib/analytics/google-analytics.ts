// Google Analytics 4 helpers. Safe to import from client components only —
// every exported function is a no-op (never throws) when GA is unconfigured,
// outside production, or running on localhost. See docs/GOOGLE_ANALYTICS.md.

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

export function isLocalhost(): boolean {
  if (typeof window === "undefined") return false;

  const hostname = window.location.hostname;

  return hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".local");
}

export function isGoogleAnalyticsEnabled(): boolean {
  if (!GA_MEASUREMENT_ID) return false;
  if (process.env.NODE_ENV !== "production") return false;
  if (typeof window !== "undefined" && isLocalhost()) return false;

  return true;
}

// Campaign parameters Google Analytics needs. Everything else in a query string
// is dropped, because a visitor or a link can put personal data there.
const CAMPAIGN = /^(utm_[a-z_]+|gclid|gbraid|wbraid|dclid|srsltid)$/;

/** A URL without its hash, sign-in part and any query parameter that isn't a campaign one. */
export function safeUrl(url: string): string {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      // A key can be repeated. Plain campaign names only: no @, + or leftover % encoding.
      if (!CAMPAIGN.test(key) || u.searchParams.getAll(key).some((v) => !/^[\p{L}\p{M}\p{N}_ .~|-]*$/u.test(v))) u.searchParams.delete(key);
    }
    return u.origin + u.pathname + u.search;
  } catch {
    return "";
  }
}

let previousPage: string | null = null;

/**
 * Sets the page fields for every event that follows, the landing page view
 * included: cleaned URLs, and the previous page as the referrer.
 */
export function setPage(): void {
  const page = safeUrl(window.location.href);
  window.gtag?.("set", {
    page_path: window.location.pathname,
    page_location: page,
    page_referrer: previousPage ?? safeUrl(document.referrer),
  });
  previousPage = page;
}

export function pageview(): void {
  if (!isGoogleAnalyticsEnabled()) return;
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;

  setPage();
  window.gtag("event", "page_view", { page_title: document.title });
}

export function event(action: string, params?: Record<string, string | number | boolean>): void {
  if (!isGoogleAnalyticsEnabled()) return;
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;

  window.gtag("event", action, params);
}
