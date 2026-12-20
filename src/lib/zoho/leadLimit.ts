/**
 * A small brake on repeated lead submissions from one address. It lives in the
 * memory of one server instance, so it slows a script down but is no substitute
 * for a firewall rule in front of the site.
 */
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 10;
const MAX_ADDRESSES = 5_000;

const seen = new Map<string, { count: number; until: number }>();

/** False once an address has sent too many leads in the window. */
export function allowLead(ip: string | null, now = Date.now()): boolean {
  if (!ip) return true;
  const entry = seen.get(ip);
  if (entry && entry.until > now) return ++entry.count <= MAX_PER_WINDOW;
  if (seen.size >= MAX_ADDRESSES) {
    for (const [key, e] of seen) if (e.until <= now) seen.delete(key);
    if (seen.size >= MAX_ADDRESSES) seen.clear();
  }
  seen.set(ip, { count: 1, until: now + WINDOW_MS });
  return true;
}
