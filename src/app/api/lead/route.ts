import { NextRequest, NextResponse } from "next/server";
import { checkLead, isBot, submitLeadToZoho, withSource, type SubmitResult } from "@/lib/zoho/submitLead";
import { SOURCE_FIELD } from "@/lib/zoho/leadSource";
import { allowLead } from "@/lib/zoho/leadLimit";
import { siteUrl } from "@/lib/config/site";

// Every field at its limit in a three-byte script, percent-encoded, is about 55 KB.
const MAX_BODY_BYTES = 64 * 1024;

/**
 * Lead form submission. The form posts here; this route forwards the lead to
 * Zoho and answers with what Zoho did, so a rejected lead is shown to the
 * visitor instead of sending them to /thank-you.
 *
 * fetch() callers (Accept: application/json) get JSON. A plain form post
 * (no JavaScript) gets a 303 to /thank-you, or back to the form page at
 * `?lead=failed#lead-failed` (or `unconfirmed`), where CSS :target shows the notice.
 */
export async function POST(request: NextRequest) {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  // Only our own pages may submit: browsers send Origin on every POST.
  if (!fromOurSite(request)) return reply(request, wantsJson, 403, { ok: false, error: "forbidden" });

  const mediaType = (request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/x-www-form-urlencoded") {
    return reply(request, wantsJson, 415, { ok: false, error: "invalid" });
  }
  const text = await readCapped(request, MAX_BODY_BYTES);
  if (text === null) return reply(request, wantsJson, 413, { ok: false, error: "too_large" });
  const form = new URLSearchParams(text);

  const entries = [...form.entries()];
  // Bots that fill the honeypot get the same answer as people, and nothing is sent.
  if (isBot(entries)) return reply(request, wantsJson, 200, { ok: true });

  const check = checkLead(entries);
  if (!check.ok) return reply(request, wantsJson, 400, { ok: false, error: "invalid", fields: check.invalid });

  if (!allowLead(clientIp(request))) return reply(request, wantsJson, 429, { ok: false, error: "too_many" });

  const returnUrl = new URL("/thank-you", siteOrigin(request)).toString();
  const result: SubmitResult = await submitLeadToZoho(withSource(check.fields, form.get(SOURCE_FIELD)), returnUrl);
  if (result === "accepted") return reply(request, wantsJson, 200, { ok: true });

  // No personal data in the log: only what happened.
  console.warn(`[lead] Zoho submission ${result}`);
  return reply(request, wantsJson, result === "rejected" ? 502 : 504, { ok: false, error: result });
}

type Payload = { ok: true } | { ok: false; error: string; fields?: string[] };

function reply(request: NextRequest, wantsJson: boolean, status: number, payload: Payload) {
  if (wantsJson) return NextResponse.json(payload, { status, headers: { "cache-control": "no-store" } });
  // Relative Location: the browser resolves it against the page's own host.
  const location = payload.ok ? "/thank-you" : backToForm(request.headers.get("referer"), siteOrigin(request), payload.error === "unconfirmed" ? "unconfirmed" : "failed");
  return new NextResponse(null, { status: 303, headers: { location, "cache-control": "no-store" } });
}

/** The visitor's address as Vercel reports it, or null when nothing is in front of the app. */
function clientIp(request: NextRequest): string | null {
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? null;
}

/**
 * The public origin the visitor used, if it is one of ours. Proxy headers are
 * only trusted when they name an allowed origin; anything else falls back to
 * the canonical site URL, so a forged header cannot pick Zoho's returnURL.
 */
function siteOrigin(request: NextRequest): string {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? request.nextUrl.host)
    .split(",")[0]
    .trim();
  const proto = (request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", ""))
    .split(",")[0]
    .trim();
  const candidate = `${proto}://${host}`;
  return allowedOrigins().has(candidate) || isLoopback(candidate) ? candidate : siteUrl;
}

/** The post came from a page on an allowed origin (Origin, else Referer). */
function fromOurSite(request: NextRequest): boolean {
  let source = request.headers.get("origin");
  if (!source || source === "null") {
    try {
      source = new URL(request.headers.get("referer") ?? "").origin;
    } catch {
      return false;
    }
  }
  return source === siteOrigin(request) || allowedOrigins().has(source) || isLoopback(source);
}

function allowedOrigins(): Set<string> {
  const vercel = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL];
  return new Set([siteUrl, ...vercel.filter(Boolean).map((h) => `https://${h}`)]);
}

function isLoopback(origin: string): boolean {
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

/** The request body as text, or null if it is larger than `max` bytes. */
async function readCapped(request: NextRequest, max: number): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

/** The path the form was on (same origin only), marked with what happened. */
function backToForm(referer: string | null, origin: string, outcome: "failed" | "unconfirmed"): string {
  let path = "/contact";
  if (referer) {
    try {
      const r = new URL(referer);
      // A single leading slash only: "//host/..." would be a cross-origin redirect.
      if (r.origin === origin && /^\/(?!\/)/.test(r.pathname)) path = r.pathname;
    } catch {
      // keep /contact
    }
  }
  return `${path}?lead=${outcome}#lead-${outcome}`;
}
