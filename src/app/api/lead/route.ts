import { NextRequest, NextResponse } from "next/server";
import { checkLead, isBot, submitLeadToZoho, type SubmitResult } from "@/lib/zoho/submitLead";

const MAX_BODY_BYTES = 32 * 1024;

/**
 * Lead form submission. The form posts here; this route forwards the lead to
 * Zoho and answers with what Zoho did, so a rejected lead is shown to the
 * visitor instead of sending them to /thank-you.
 *
 * fetch() callers (Accept: application/json) get JSON. A plain form post
 * (no JavaScript) gets a 303 to /thank-you, or back to the form page with
 * `?lead=failed`.
 */
export async function POST(request: NextRequest) {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) return reply(request, wantsJson, 413, { ok: false, error: "too_large" });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, wantsJson, 400, { ok: false, error: "invalid" });
  }

  const entries = [...form.entries()];
  // Bots that fill the honeypot get the same answer as people, and nothing is sent.
  if (isBot(entries)) return reply(request, wantsJson, 200, { ok: true });

  const check = checkLead(entries);
  if (!check.ok) return reply(request, wantsJson, 400, { ok: false, error: "invalid", fields: check.invalid });

  const returnUrl = new URL("/thank-you", siteOrigin(request)).toString();
  const result: SubmitResult = await submitLeadToZoho(check.fields, returnUrl);
  if (result === "accepted") return reply(request, wantsJson, 200, { ok: true });

  // No personal data in the log: only what happened.
  console.warn(`[lead] Zoho submission ${result}`);
  return reply(request, wantsJson, result === "unreachable" ? 504 : 502, { ok: false, error: result });
}

type Payload = { ok: true } | { ok: false; error: string; fields?: string[] };

function reply(request: NextRequest, wantsJson: boolean, status: number, payload: Payload) {
  if (wantsJson) return NextResponse.json(payload, { status, headers: { "cache-control": "no-store" } });
  // Relative Location: the browser resolves it against the page's own host.
  const location = payload.ok ? "/thank-you" : backToForm(request.headers.get("referer"), siteOrigin(request));
  return new NextResponse(null, { status: 303, headers: { location, "cache-control": "no-store" } });
}

/** The public origin the visitor used (Vercel and proxies set x-forwarded-*). */
function siteOrigin(request: NextRequest): string {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? request.nextUrl.host;
  const proto = (request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "")).split(",")[0];
  return `${proto}://${host.split(",")[0].trim()}`;
}

/** The path the form was on (same origin only), marked as failed. */
function backToForm(referer: string | null, origin: string): string {
  let path = "/contact";
  if (referer) {
    try {
      const r = new URL(referer);
      if (r.origin === origin) path = r.pathname;
    } catch {
      // keep /contact
    }
  }
  return `${path}?lead=failed#lead-form`;
}
