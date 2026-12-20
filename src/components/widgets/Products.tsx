"use client";

import { useState } from "react";
import { announce } from "@/components/kit/rh";
import { AppBadge, AppWindow, RegisterOpen } from "./app";
import { useStory } from "./live";
import { money } from "./Sales";

const CHOICE =
  "flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-app-border bg-white px-3 text-[13px] has-[:checked]:border-app-primary has-[:checked]:bg-app-primary/5 has-[:checked]:font-medium has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-app-bg has-[:disabled]:text-app-muted has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-app-primary";

export interface RentalUnit {
  name: string;
  size: string;
  /** Why it can't be hired; empty when it can. */
  blocked?: string;
}

/** Hire at the counter: size, then the actual unit, add-ons, deposit or full payment. */
export function RentalCounter({
  id,
  meta,
  product,
  hint,
  price,
  deposit,
  symbol,
  units,
  out,
  back,
  addOns,
}: {
  id: string;
  meta: string;
  product: string;
  hint: string;
  price: number;
  deposit: number;
  symbol: string;
  units: RentalUnit[];
  out: string;
  back: string;
  addOns: { name: string; price: number; must?: boolean }[];
}) {
  const sizes = [...new Set(units.map((u) => u.size))];
  const story = useStory();
  const [hired, setHired] = useState<string[]>([]);
  // A unit handed over here can't be hired again until it is back.
  const stock = units.map((u) => (hired.includes(u.name) ? { ...u, blocked: `Out until ${back.split(" ").at(-1)}` } : u));
  const firstFree = (size: string) => stock.find((u) => u.size === size && !u.blocked)?.name ?? "";
  const [size, setSize] = useState(sizes[Math.min(2, sizes.length - 1)]);
  const [unit, setUnit] = useState(() => firstFree(sizes[Math.min(2, sizes.length - 1)]));
  const [extras, setExtras] = useState<string[]>(addOns.filter((a) => !a.must).map((a) => a.name));
  const [full, setFull] = useState(true);
  const [paid, setPaid] = useState("");
  const total = price + addOns.reduce((n, a) => n + (a.must || extras.includes(a.name) ? a.price : 0), 0);
  const due = full ? total : deposit;

  return (
    <AppWindow id={id} title="Register · Rental counter" meta={meta} status={<RegisterOpen />}>
      <div className="space-y-4 rounded-xl border border-app-border bg-white p-4 text-[13px]">
        <fieldset disabled={Boolean(paid)}>
          <legend className="font-semibold">
            {product} · {money(symbol, price)}
          </legend>
          <p className="mt-1 text-app-muted">{hint}</p>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {sizes.map((s) => (
              <label key={s} className={`${CHOICE} justify-center font-mono`}>
                <input
                  type="radio"
                  name={`${id}-size`}
                  className="sr-only"
                  checked={s === size}
                  onChange={() => {
                    setSize(s);
                    setUnit(firstFree(s));
                  }}
                />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset disabled={Boolean(paid)}>
          <legend className="text-xs font-semibold text-app-muted">Unit</legend>
          <div className="mt-2 grid gap-2">
            {stock
              .filter((u) => u.size === size)
              .map((u) => (
                <label key={u.name} className={`${CHOICE} justify-between`}>
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`${id}-unit`}
                      disabled={Boolean(u.blocked)}
                      checked={unit === u.name}
                      onChange={() => setUnit(u.name)}
                      className="accent-app-primary"
                    />
                    {u.name}
                  </span>
                  <AppBadge tone={u.blocked ? "warning" : "success"}>{u.blocked ?? "Available"}</AppBadge>
                </label>
              ))}
          </div>
        </fieldset>
        <dl className="grid grid-cols-2 gap-2">
          {[
            ["Out", out],
            ["Due back", back],
          ].map(([k, v]) => (
            <div key={k} className="rounded-md bg-app-bg p-2.5">
              <dt className="text-xs text-app-muted">{k}</dt>
              <dd className="font-mono text-[12px]">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="divide-y divide-app-border">
          {addOns.map((a) => (
            <li key={a.name}>
              <label className="flex min-h-11 items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={a.must || extras.includes(a.name)}
                    disabled={a.must || Boolean(paid)}
                    onChange={() => setExtras((l) => (l.includes(a.name) ? l.filter((x) => x !== a.name) : [...l, a.name]))}
                    className="h-4 w-4 accent-app-primary"
                  />
                  {a.name}
                  {a.must ? <AppBadge tone="info">Must</AppBadge> : null}
                </span>
                <span className="font-mono">{money(symbol, a.price)}</span>
              </label>
            </li>
          ))}
        </ul>
        <fieldset disabled={Boolean(paid)} className="grid grid-cols-2 gap-2 border-t border-app-border pt-3">
          <legend className="sr-only">How much to take now</legend>
          {[false, true].map((f) => (
            <label key={String(f)} className={`${CHOICE} justify-center`}>
              <input type="radio" name={`${id}-pay`} className="sr-only" checked={full === f} onChange={() => setFull(f)} />
              {f ? `Pay in full · ${money(symbol, total)}` : `Deposit · ${money(symbol, deposit)}`}
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          disabled={!unit || Boolean(paid)}
          onClick={() => {
            const done = `${unit} is out until ${back}. ${full ? "Paid in full." : `${money(symbol, total - deposit)} due on return.`}`;
            setPaid(done);
            setHired((l) => [...l, unit]);
            story?.set(`out:${unit}`, true);
            announce(done);
          }}
          className="app-btn app-btn-primary min-h-11 w-full text-sm disabled:opacity-70"
        >
          {paid ? `Paid ✓ · ${money(symbol, due)}` : `Simulate card payment · ${money(symbol, due)}`}
        </button>
        {paid ? (
          <p className="flex items-center justify-between gap-3 rounded-md bg-st-success/10 px-3 py-1 text-st-success-text">
            {paid}
            <button
              type="button"
              onClick={() => {
                setPaid("");
                const next = stock.find((u) => !u.blocked && u.size === size) ?? stock.find((u) => !u.blocked);
                setUnit(next?.name ?? "");
                if (next) setSize(next.size);
              }}
              className="min-h-11 shrink-0 font-medium underline underline-offset-2"
            >
              New hire
            </button>
          </p>
        ) : (
          <p className="text-xs text-app-muted">A deposit is part of the rental payment. No pre-authorised card hold.</p>
        )}
      </div>
    </AppWindow>
  );
}

export interface RosterPerson {
  name: string;
  detail: string;
  waiver: "valid" | "expiring" | "missing";
  medical: "valid" | "missing" | "check";
}

/** Waiver status per participant. The person in `signs` turns valid when the page's waiver form is signed. */
export function WaiverRoster({ id, title, meta, people, signs, formHref }: { id: string; title: string; meta: string; people: RosterPerson[]; signs: string; formHref: string }) {
  const story = useStory();
  const signed = Boolean(story?.done.waiver);
  const toCheck = Boolean(story?.done["waiver-check"]);
  const [sent, setSent] = useState<string[]>([]);
  const rows = people.map((p) => (p.name === signs && signed ? { ...p, detail: "signed just now", waiver: "valid" as const, medical: toCheck ? ("check" as const) : ("valid" as const) } : p));
  const unsigned = rows.filter((p) => p.waiver === "missing").length;
  const check = rows.filter((p) => p.medical === "check").length;
  return (
    <AppWindow
      id={id}
      title={title}
      meta={meta}
      footer={
        <span className="flex flex-wrap items-center justify-between gap-2" role="status">
          {rows.length - unsigned}/{rows.length} waivers valid
          <AppBadge tone={unsigned || check ? "warning" : "success"}>{unsigned ? `Not ready: ${unsigned} unsigned` : check ? `Not ready: ${check} medical to check` : "Ready to start"}</AppBadge>
        </span>
      }
    >
      <ul className="divide-y divide-app-border rounded-xl border border-app-border bg-white px-4 text-[13px]">
        {rows.map((p) => (
          <li key={p.name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5">
            <span>
              <span className="block font-medium">{p.name}</span>
              <span className="font-mono text-[11px] text-app-muted">{p.detail}</span>
            </span>
            <span className="flex flex-wrap items-center gap-1.5">
              <AppBadge tone={p.waiver === "valid" ? "success" : "warning"}>{{ valid: "Waiver valid", expiring: "Expires in 3 days", missing: "Not signed" }[p.waiver]}</AppBadge>
              <AppBadge tone={p.medical === "valid" ? "success" : "warning"}>{{ valid: "Medical valid", missing: "Medical missing", check: "Medical to check" }[p.medical]}</AppBadge>
              {p.name === signs && p.waiver === "missing" ? (
                <a href={formHref} className="inline-flex min-h-11 items-center px-1 text-xs font-medium text-app-primary underline underline-offset-2">
                  Sign as {p.name}
                </a>
              ) : null}
              {p.waiver === "expiring" ? (
                <button
                  type="button"
                  disabled={sent.includes(p.name)}
                  onClick={() => {
                    setSent((l) => [...l, p.name]);
                    announce(`Renewal link created for ${p.name}.`);
                  }}
                  className="app-btn app-btn-secondary min-h-11 px-3 text-xs disabled:opacity-70"
                >
                  {sent.includes(p.name) ? "Link created ✓" : "Simulate renewal link"}
                </button>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </AppWindow>
  );
}

export interface WaiverQuestion {
  id: string;
  text: string;
  /** Asked only when this answer is given. */
  followUp?: { when: "Yes" | "No"; id: string; text: string; /** This answer needs a look by staff before the start. */ flag?: "Yes" | "No" };
}

/** A participant's waiver: follow-up questions appear only when an earlier answer calls for them. */
export function WaiverForm({ id, title, person, questions }: { id: string; title: string; person: string; questions: WaiverQuestion[] }) {
  const story = useStory();
  const [answers, setAnswers] = useState<Record<string, "Yes" | "No">>({});
  const [name, setName] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [signed, setSigned] = useState(false);
  const shown = questions.flatMap((q) => (q.followUp && answers[q.id] === q.followUp.when ? [q, { ...q.followUp, sub: true }] : [q])) as { id: string; text: string; sub?: boolean }[];
  const flagged = questions.some((q) => q.followUp?.flag && answers[q.id] === q.followUp.when && answers[q.followUp.id] === q.followUp.flag);
  const ready = shown.every((q) => answers[q.id]) && name.trim().length > 1 && accepted;

  return (
    <div className="mx-auto max-w-sm rounded-[28px] bg-[#0a0b0f] p-2">
    <AppWindow id={id} title={title} meta={person}>
      <form
        className="space-y-4 rounded-xl border border-app-border bg-white p-4 text-[13px]"
        onSubmit={(e) => {
          e.preventDefault();
          if (!ready) return;
          setSigned(true);
          story?.set("waiver", true);
          story?.set("waiver-check", flagged);
          announce(flagged ? `Signed. The roster flags the medical answer of ${person} for a check.` : `Signed. ${person} now shows as valid on the roster.`);
        }}
      >
        <fieldset disabled={signed} className="space-y-4">
          <legend className="sr-only">Questions</legend>
          {shown.map((q) => (
            <fieldset key={q.id} className={q.sub ? "border-l-2 border-app-primary pl-3" : ""}>
              <legend className="font-medium">{q.text}</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["Yes", "No"] as const).map((a) => (
                  <label key={a} className={`${CHOICE} justify-center`}>
                    <input type="radio" name={`${id}-${q.id}`} className="sr-only" checked={answers[q.id] === a} onChange={() => setAnswers((v) => ({ ...v, [q.id]: a }))} />
                    {a}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div>
            <label htmlFor={`${id}-name`} className="font-medium">
              Type the full name to sign
            </label>
            <input
              id={`${id}-name`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={person}
              autoComplete="off"
              className="mt-1.5 min-h-11 w-full rounded-md border border-app-border px-3 text-base"
            />
          </div>
          <label className="flex min-h-11 items-center gap-2">
            <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="h-4 w-4 accent-app-primary" />I have read and accept the waiver.
          </label>
        </fieldset>
        <button type="submit" disabled={!ready || signed} className="app-btn app-btn-primary min-h-11 w-full text-sm disabled:opacity-60">
          {signed ? "Signed ✓" : "Simulate signing"}
        </button>
        {signed ? (
          <p className="flex items-center justify-between gap-3 text-st-success-text">
            {flagged ? "Signed. The roster above flags the medical answer for your team to check." : "The roster above now shows this person as valid."}
            <button
              type="button"
              onClick={() => {
                setSigned(false);
                setAnswers({});
                setName("");
                setAccepted(false);
                story?.set("waiver", false);
              }}
              className="min-h-11 shrink-0 font-medium underline underline-offset-2"
            >
              Reset
            </button>
          </p>
        ) : (
          <p className="text-xs text-app-muted">Answer every question, type a name and accept. Nothing is sent or stored.</p>
        )}
      </form>
    </AppWindow>
    </div>
  );
}
