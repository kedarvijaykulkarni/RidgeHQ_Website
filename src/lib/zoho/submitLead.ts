/**
 * Server-side Zoho Web-to-Lead submission with an observable result.
 *
 * Before this, the browser posted straight to Zoho into a hidden iframe and
 * treated the iframe's `load` as success, so a rejected lead still sent the
 * visitor to /thank-you. Here the server posts the same fields to the same
 * Zoho form and reads Zoho's answer (see zohoResult).
 */

import { LEAD_SOURCES, type LeadSource } from "./leadSource";

export const ZOHO_WEB_TO_LEAD_URL = "https://crm.zoho.in/crm/WebToLeadForm";

/** The form's fixed Zoho identifiers (public: they were in the page HTML). */
const ZOHO_HIDDEN_FIELDS: Record<string, string> = {
  xnQsjsdp: "db4f7ed1a29d2e065e821b81d6801e52bd1a825dd7de961eeafb258d3989e52d",
  xmIwtLD:
    "687ea5a725558af84ea06c41f64bfc4b7757697f2eb2c40487e84815b088a7b7c6716a8f0d06407139300ac23667d58b",
  actionType: "TGVhZHM=",
};

/** Zoho's honeypot field: real visitors never fill it. */
export const HONEYPOT_FIELD = "aG9uZXlwb3Q";

interface FieldRule {
  max: number;
  required?: boolean;
  email?: boolean;
}

/** The visitor-facing fields, by their Zoho names, with the form's limits. */
export const LEAD_FIELDS: Record<string, FieldRule> = {
  "First Name": { max: 40 },
  "Last Name": { max: 80, required: true },
  Email: { max: 100, required: true, email: true },
  Phone: { max: 30 },
  Company: { max: 200, required: true },
  Website: { max: 255 },
  "Address - City": { max: 255, required: true },
  "Address - Country / Region": { max: 100, required: true },
  Description: { max: 5000 },
  zc_gad: { max: 500 },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type LeadInput = Record<string, string>;

export type LeadCheck =
  | { ok: true; fields: LeadInput }
  | { ok: false; invalid: string[] };

/** Keep only known fields, trim them and check them against the form's rules. */
export function checkLead(input: Iterable<[string, unknown]>): LeadCheck {
  const raw = new Map<string, string>();
  for (const [k, v] of input) if (typeof v === "string") raw.set(k, v);

  const fields: LeadInput = {};
  const invalid: string[] = [];
  for (const [name, rule] of Object.entries(LEAD_FIELDS)) {
    // A plain form post sends line breaks as CRLF, which would count twice.
    const value = (raw.get(name) ?? "").replace(/\r\n?/g, "\n").trim();
    const missing = value === "" || value === "-None-";
    if (rule.required && missing) invalid.push(name);
    else if (value.length > rule.max) invalid.push(name);
    else if (rule.email && !missing && !EMAIL.test(value)) invalid.push(name);
    else if (!missing) fields[name] = value;
    // Like the old browser post, a blank optional field is still sent, empty.
    else if (raw.has(name)) fields[name] = "";
  }
  return invalid.length ? { ok: false, invalid } : { ok: true, fields };
}

/** Puts the form's name above the visitor's message, so sales can see what was asked for. */
export function withSource(fields: LeadInput, source: string | null): LeadInput {
  if (!source || !Object.hasOwn(LEAD_SOURCES, source)) return fields;
  const line = `[Website: ${LEAD_SOURCES[source as LeadSource]}]`;
  return { ...fields, Description: fields.Description ? `${line}\n${fields.Description}` : line };
}

/** True when the honeypot was filled, which only bots do. */
export function isBot(input: Iterable<[string, unknown]>): boolean {
  for (const [k, v] of input) if (k === HONEYPOT_FIELD && typeof v === "string" && v !== "") return true;
  return false;
}

/** Zoho's own confirmation page, shown when it doesn't redirect to `returnURL`. */
const ZOHO_THANKS = /thank you for submitting your response/i;

/** location = …, location.href = … or location.replace(…): a quoted URL, or the name of a variable. */
const REDIRECT = /\blocation(?:\.href)?\s*(?:=(?!=)|\.(?:replace|assign)\s*\()\s*(?:["'](https?:\/\/[^\s"'<>]+)|([\w$]+))/g;

/** Where a page's scripts send the visitor. */
function scriptTargets(script: string): string[] {
  const strings = new Map([...script.matchAll(/([\w$]+)\s*=\s*["'](https?:\/\/[^\s"'<>]+)/g)].map((m) => [m[1], m[2]]));
  return [...script.matchAll(REDIRECT)].map((m) => m[1] ?? strings.get(m[2]) ?? "");
}

/** A script tag that holds data (JSON, a template) and never runs. */
const DATA_SCRIPT = /^<script\b[^>]*\btype\s*=\s*["']?(?!module\b|(?:text|application)\/(?:java|ecma)script\b)[^"'\s>]/i;

/**
 * What Zoho did with the lead. Accepted: it sends the visitor on to
 * `returnUrl` (HTTP redirect, or a page that redirects in script/meta), or it
 * shows its own thank-you page, which it does when the domain isn't on the
 * form's allowed list. A URL that is merely printed in the page proves
 * nothing: an error page can echo the form's hidden fields. Any other page is
 * "unconfirmed", because the lead may or may not have been saved.
 */
export function zohoResult(res: { status: number; location: string | null; body: string }, returnUrl: string): SubmitResult {
  // A relative Location points at Zoho itself, never at our site.
  if (res.status >= 300 && res.status < 400) return sameTarget(res.location, returnUrl, ZOHO_WEB_TO_LEAD_URL) ? "accepted" : "rejected";
  if (res.status >= 200 && res.status < 300) {
    if (ZOHO_THANKS.test(res.body)) return "accepted";
    const scripts = (res.body.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) ?? []).filter((t) => /\blocation\b/.test(t) && !DATA_SCRIPT.test(t));
    const refresh = (res.body.match(/<meta\b[^>]*>/gi) ?? []).filter((t) => /http-equiv\s*=\s*["']?refresh/i.test(t));
    // Only where the page actually goes, not every URL it mentions.
    const urls = [
      ...scriptTargets(scripts.join("\n").replace(/\\\//g, "/")),
      ...(refresh.join("\n").match(/https?:\/\/[^\s"'<>]+/g) ?? []),
    ];
    return urls.some((u) => sameTarget(u.replace(/&amp;/g, "&"), returnUrl, ZOHO_WEB_TO_LEAD_URL)) ? "accepted" : "unconfirmed";
  }
  return "rejected";
}

/** Same origin and path as the return URL (query and hash may differ). */
function sameTarget(url: string | null, returnUrl: string, base: string): boolean {
  if (!url) return false;
  try {
    const a = new URL(url, base);
    const b = new URL(returnUrl);
    return a.origin === b.origin && a.pathname === b.pathname;
  } catch {
    return false;
  }
}

/** `unconfirmed`: the lead was sent, but Zoho's answer doesn't say whether it was saved. */
export type SubmitResult = "accepted" | "rejected" | "unreachable" | "unconfirmed";

/** Post the lead to Zoho and report what Zoho did with it. */
export async function submitLeadToZoho(
  fields: LeadInput,
  returnUrl: string,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  const body = new URLSearchParams({ ...ZOHO_HIDDEN_FIELDS, ...fields, returnURL: returnUrl, [HONEYPOT_FIELD]: "" });
  let res: Response;
  try {
    res = await fetchImpl(ZOHO_WEB_TO_LEAD_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: body.toString(),
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (e) {
    // On a timeout the lead may already have been saved; a failed connection sent nothing.
    return (e as { name?: string } | null)?.name === "TimeoutError" ? "unconfirmed" : "unreachable";
  }
  const location = res.headers.get("location");
  let text = "";
  if (res.status >= 200 && res.status < 300) {
    try {
      text = await res.text();
    } catch {
      // The answer was cut off: we don't know what Zoho decided.
      return "unconfirmed";
    }
  }
  return zohoResult({ status: res.status, location, body: text }, returnUrl);
}
