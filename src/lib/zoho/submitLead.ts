/**
 * Server-side Zoho Web-to-Lead submission with an observable result.
 *
 * Before this, the browser posted straight to Zoho into a hidden iframe and
 * treated the iframe's `load` as success, so a rejected lead still sent the
 * visitor to /thank-you. Here the server posts the same fields to the same
 * Zoho form and reads Zoho's answer. Zoho sends an accepted lead on to the
 * form's `returnURL`; anything else is treated as a rejection.
 */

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
    const value = (raw.get(name) ?? "").trim();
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

/** True when the honeypot was filled, which only bots do. */
export function isBot(input: Iterable<[string, unknown]>): boolean {
  for (const [k, v] of input) if (k === HONEYPOT_FIELD && typeof v === "string" && v !== "") return true;
  return false;
}

/**
 * Zoho accepted the lead when it sends the visitor on to `returnUrl`: either
 * an HTTP redirect to it, or a page that redirects to it in script/meta.
 */
export function zohoAccepted(res: { status: number; location: string | null; body: string }, returnUrl: string): boolean {
  // A relative Location points at Zoho itself, never at our site.
  if (res.status >= 300 && res.status < 400) return sameTarget(res.location, returnUrl, ZOHO_WEB_TO_LEAD_URL);
  if (res.status >= 200 && res.status < 300) {
    // Every quoted URL in the page that points at the return URL counts.
    const urls = res.body.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
    return urls.some((u) => sameTarget(u.replace(/&amp;/g, "&"), returnUrl, ZOHO_WEB_TO_LEAD_URL));
  }
  return false;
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

export type SubmitResult = "accepted" | "rejected" | "unreachable";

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
  } catch {
    return "unreachable";
  }
  const location = res.headers.get("location");
  let text = "";
  if (res.status >= 200 && res.status < 300) {
    try {
      text = await res.text();
    } catch {
      // The answer was cut off: we don't know what Zoho decided.
      return "unreachable";
    }
  }
  return zohoAccepted({ status: res.status, location, body: text }, returnUrl) ? "accepted" : "rejected";
}
