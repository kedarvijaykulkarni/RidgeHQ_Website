"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import Script from "next/script";
import { phone } from "@/lib/config/site";
import { SOURCE_FIELD, type LeadSource } from "@/lib/zoho/leadSource";

const SEND_FAILED =
  "We couldn't send your details just now. Please try again in a few minutes, or email contact@ridgehq.app.";

// Zoho may have saved the lead, so don't invite a second copy straight away.
const UNCONFIRMED = `We couldn't confirm that your details reached us. Before sending them again, please email contact@ridgehq.app or call ${phone.display} to check.`;

const ERROR_TEXT: Record<string, string> = {
  unconfirmed: UNCONFIRMED,
  too_large: "Your message is too long to send. Please shorten it and try again.",
  too_many: "Too many messages were sent from your connection. Please wait ten minutes, or email contact@ridgehq.app.",
};

/** Longer than the server's own ten-second wait for Zoho. */
const SEND_TIMEOUT_MS = 20_000;

const FIELD_LABELS: Record<string, string> = {
  "First Name": "First Name",
  "Last Name": "Last Name",
  Email: "Work Email",
  Phone: "Phone Number",
  Company: "Company Name",
  Website: "Website",
  "Address - City": "City",
  "Address - Country / Region": "Country / Region",
  Description: "Tell us about your operation",
};

interface Field {
  id: string;
  name: string;
  label: string;
  kind: "text" | "email" | "tel" | "url" | "select" | "textarea";
  required?: boolean;
  max?: number;
  autoComplete?: string;
  wide?: boolean;
}

// Same ids, Zoho names, labels and limits as before; only the layout changed.
const CONTACT_FIELDS: Field[] = [
  { id: "First_Name", name: "First Name", label: "First Name", kind: "text", max: 40, autoComplete: "given-name" },
  { id: "Last_Name", name: "Last Name", label: "Last Name", kind: "text", required: true, max: 80, autoComplete: "family-name" },
  { id: "Email", name: "Email", label: "Work Email", kind: "email", required: true, max: 100, autoComplete: "email" },
  { id: "Phone", name: "Phone", label: "Phone Number", kind: "tel", max: 30, autoComplete: "tel" },
  { id: "Company", name: "Company", label: "Company Name", kind: "text", required: true, max: 200, autoComplete: "organization", wide: true },
  { id: "Website", name: "Website", label: "Website", kind: "url", max: 255, autoComplete: "url", wide: true },
];

const LOCATION_FIELDS: Field[] = [
  { id: "Address_-_City", name: "Address - City", label: "City", kind: "text", required: true, max: 255, autoComplete: "address-level2" },
  { id: "Address_-_Country_/_Region", name: "Address - Country / Region", label: "Country / Region", kind: "select", required: true },
  { id: "Description", name: "Description", label: "Tell us about your operation and challenges", kind: "textarea", max: 5000, wide: true },
];

const COUNTRIES = ["United States", "United Kingdom", "Canada", "Australia", "New Zealand", "Other"];

const INPUT =
  "mt-1 min-h-11 w-full rounded-lg border border-line-strong bg-bg px-3 text-base text-ink placeholder:text-ink-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";

interface CustomLeadFormProps {
  title?: string;
  description?: string;
  buttonText?: string;
  /** Starting text for the message box, so a lead shows which page it came from. The visitor can edit it. */
  defaultMessage?: string;
  /** Which form this is, so the lead says what the visitor asked for. */
  source?: LeadSource;
}

export function CustomLeadForm({
  title = "Apply for the Design Partner Program",
  description = "Fill out the details below and our founding team will be in touch shortly.",
  buttonText = "Apply to Partner Program",
  defaultMessage,
  source,
}: CustomLeadFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  // Synchronous latch: state updates are async, so two fast submits could both pass a state check.
  const sending = useRef(false);

  // A visitor who leaves while the form is sending stays where they went.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // The form posts to our own /api/lead, which forwards the lead to Zoho and
  // reports whether Zoho accepted it. Only an accepted lead goes to /thank-you;
  // anything else is shown here and the visitor's answers stay in the form.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");
    setErrorText("");
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { accept: "application/json" },
        body: new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>),
        signal: abort.signal,
      });
      const data = (await res.json().catch((err) => {
        if (abort.signal.aborted) throw err;
        return {};
      })) as { ok?: boolean; error?: string; fields?: string[] };
      if (res.ok && data.ok) {
        // Leave the latch closed: the visitor is on their way to /thank-you.
        if (mounted.current) router.push("/thank-you");
        return;
      }
      setErrorText(
        data.fields?.length
          ? `Please check: ${data.fields.map((f) => FIELD_LABELS[f] ?? f).join(", ")}.`
          : // A gateway error without our own JSON says nothing about the lead.
            (ERROR_TEXT[data.error ?? (res.ok || res.status >= 500 ? "unconfirmed" : "")] ?? SEND_FAILED),
      );
    } catch {
      setErrorText(abort.signal.aborted ? UNCONFIRMED : SEND_FAILED);
    } finally {
      window.clearTimeout(timer);
    }
    sending.current = false;
    setStatus("error");
  };

  const field = (f: Field) => (
    <div key={f.id} className={f.wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={f.id} className="text-[13px] font-medium text-ink">
        {f.label}
        {f.required ? (
          <>
            {" "}
            <span className="text-st-danger-text" aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </>
        ) : null}
      </label>
      {f.kind === "textarea" ? (
        <textarea id={f.id} name={f.name} rows={4} maxLength={f.max} defaultValue={defaultMessage} className={`${INPUT} min-h-28 resize-y py-2.5`} />
      ) : f.kind === "select" ? (
        <div className="relative">
          <select id={f.id} name={f.name} required={f.required} defaultValue="" className={`${INPUT} appearance-none pr-10`}>
            <option value="" disabled>
              Select a country
            </option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 text-ink-secondary" aria-hidden />
        </div>
      ) : (
        <input
          type={f.kind}
          id={f.id}
          name={f.name}
          required={f.required}
          maxLength={f.max}
          autoComplete={f.autoComplete}
          className={INPUT}
        />
      )}
    </div>
  );

  return (
    <div id="lead-form" className="card scroll-mt-24 mx-auto w-full max-w-2xl overflow-hidden shadow-[0_30px_60px_-30px_rgb(11_13_18_/_0.35)]">
      <div className="border-b border-line px-5 py-4 md:px-6">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        <p className="mt-1 text-sm text-ink-2">{description}</p>
      </div>

      <form
        action="/api/lead"
        name="WebToLeads1393031000000539006"
        method="POST"
        acceptCharset="UTF-8"
        onSubmit={handleSubmit}
        aria-describedby={status === "error" ? "lead-error" : undefined}
      >
        {/* Zoho's fixed form identifiers are added on the server (src/lib/zoho/submitLead.ts). */}
        <input type="hidden" name="zc_gad" id="zc_gad" value="" />
        <input type="hidden" name="aG9uZXlwb3Q" value="" />
        {source ? <input type="hidden" name={SOURCE_FIELD} value={source} /> : null}

        <div className="grid gap-4 px-5 pt-5 sm:grid-cols-2 md:px-6">{CONTACT_FIELDS.map(field)}</div>

        <div className="mt-6 border-t border-line px-5 pt-5 md:px-6">
          <h3 className="text-sm font-semibold text-ink">Location &amp; Additional Info</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">{LOCATION_FIELDS.map(field)}</div>
        </div>

        <div className="mt-6 space-y-3 px-5 md:px-6">
          {/* A plain (no-JavaScript) post that failed comes back to one of these;
              :target shows the notice without any script. Hidden, it is not exposed. */}
          {(
            [
              ["lead-failed", `${SEND_FAILED} Your browser's Back button should bring your answers back.`],
              ["lead-unconfirmed", UNCONFIRMED],
            ] as const
          ).map(([id, text]) => (
            <p
              key={id}
              id={id}
              role="alert"
              // Focusable, so the fragment moves focus here and screen readers read it.
              tabIndex={-1}
              className="hidden target:block rounded-lg border border-st-danger/30 bg-st-danger/10 px-4 py-3 text-sm text-ink"
            >
              {text}
            </p>
          ))}

          {status === "error" && errorText && (
            <p id="lead-error" role="alert" className="rounded-lg border border-st-danger/30 bg-st-danger/10 px-4 py-3 text-sm text-ink">
              {errorText}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line bg-soft px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p className="text-[13px] text-ink-2">
            <span className="text-st-danger-text" aria-hidden="true">*</span> Required
          </p>
          <button type="submit" className="btn-cta tap disabled:opacity-60" disabled={status === "sending"} aria-busy={status === "sending"}>
            {status === "sending" ? "Sending…" : buttonText}
          </button>
        </div>

        {/* Hidden script provided by Zoho for analytics tracking */}
        <Script id="wf_anal" src="https://crm.zohopublic.in/crm/WebFormAnalyticsServeServlet?rid=c7120b2db8ee43406699ace10f963ad5bb05861117b2f38ef0ae11a94d3d0c24b8fe44ffea890b2b587b8363ac8d39c4gid8c879a9148b8fe4e059f35909b4d142fa4b4803ccaac99ca58c38e711ad8ac0fgid417d9aa65b89f410d958123e91b6662b8e1a1b834030e38c8aa0dee05b863a22gid2471e9066d7492a379267e925112c34658bdb9c5107d521264ad82f24dccae51&tw=fcbb2e14e03fbb9578729c8cf7c05a7c66e997c6cd39399843dba456cf8010db&version=v2" strategy="afterInteractive" />
      </form>
    </div>
  );
}
