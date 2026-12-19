import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";
import { NoShowsProvider } from "@/components/ski/no-shows/NoShowsState";
import { Calculator, CopilotConfirm, HeroFigure, PrintButton, ResellDesk } from "@/components/ski/no-shows/NoShowsWidgets";
import { TimelineTabs } from "@/components/ski/no-shows/TimelineTabs";

const PATH = "/solutions/ski-schools/no-shows";

export const metadata = {
  ...pageSeo(PATH),
  title: "Ski School No-Shows: What an Empty Place Costs",
  description:
    "Ski school playbook, chapter 3: what no-shows cost a ski school, and how payment up front, reminders and resale keep group places filled.",
};

const faqs = [
  {
    question: "Does RidgeHQ send reminders before a lesson?",
    answer: "Yes, by email. Confirmed orders get a reminder about 24 hours before their session. SMS reminders are not available today.",
  },
  {
    question: "Can we take payment or a deposit at booking?",
    answer: "Yes. The booking widget takes a deposit or full payment, and online orders confirm only once the payment succeeds.",
  },
  {
    question: "How do cancellation policies work?",
    answer:
      "A policy has tiers by hours of notice, each with a refund percentage, an optional admin fee, and whether rescheduling is allowed. You attach policies to products.",
  },
  {
    question: "What happens to the money when a family cancels?",
    answer: "The paid order is never silently rewritten. A cancellation produces a credit note against it, so your daily close and your accounts still reconcile.",
  },
  {
    question: "Does RidgeHQ predict which families won't show?",
    answer: "No. RidgeHQ doesn't score no-show risk today. It helps by taking payment up front, sending reminders, and putting freed places straight back on sale.",
  },
  {
    question: "Can an AI assistant cancel bookings for us?",
    answer: "The in-app Copilot can, for managers, and only after an explicit confirmation. Assistants connected over MCP cannot create or cancel bookings or refund payments.",
  },
];

const SHADOW = "shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]";

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </li>
  );
}

function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="text-ok" aria-hidden="true">☐</span>
      {children}
    </li>
  );
}

function CopilotIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 8V4H8" />
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
    </svg>
  );
}

const CHECKLIST: { title: string; items: string[] }[] = [
  {
    title: "Before the season",
    items: [
      "Write a cancellation policy with clear notice tiers",
      "Decide: deposit or full payment for groups",
      "Ask for the level only where the class needs it",
      "One availability for desk, website and agents",
    ],
  },
  {
    title: "The day before",
    items: [
      "Reminder out to every confirmed booking",
      "Unsigned waivers chased or captured at the desk",
      "Cancellations processed straight away, not at close",
      "Freed places checked as back on sale",
    ],
  },
  {
    title: "On the morning",
    items: [
      "Desk sells walk-ins into freed group places first",
      "Rosters printed with levels",
      "Attendance marked at the meeting point",
      "Absences noted on the booking for next season",
    ],
  },
];

const DEEPER = [
  { href: "/tools/no-show-cost-calculator", label: "No-show cost calculator" },
  { href: "/tools/cancellation-cost-calculator", label: "Cancellation cost calculator" },
  { href: "/platform/bookings-pos", label: "Online booking" },
  { href: "/solutions/ski-schools", label: "Ski school software" },
];

export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <StructuredData data={faqPageJsonLd(faqs)} />
      <NoShowsProvider>
        {/* 01 CHAPTER HERO */}
        <section className="relative overflow-hidden pt-10 pb-14 md:pt-20 md:pb-20">
          <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="container-rh relative grid items-center gap-10 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-7">
              <PageBreadcrumbs
                trail={[
                  { label: "Solutions", href: "/solutions" },
                  { label: "Ski Schools", href: "/solutions/ski-schools" },
                  { label: "No-shows", href: PATH },
                ]}
              />
              <span className="eyebrow mt-5">
                <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true" />
                Ski school playbook · Chapter 3
              </span>
              <h1 className="mt-5 max-w-[760px] text-[38px] font-extrabold leading-[1.05] md:text-[54px] md:leading-[1.04]">
                An empty place in a running group <span className="text-gradient">is revenue you never get back.</span>
              </h1>
              <p className="mt-5 max-w-[620px] text-[17px] leading-7 text-ink-2">
                The instructor is paid, the group runs, and the place stays empty. This chapter shows what that costs, and the three habits that keep places filled: paid up front, reminded the day before, resold when someone drops out.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/book-demo" className="btn-cta tap">
                  Book a Demo
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
                <a href="#calculator" className="btn-ghost tap">Run your numbers</a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <figure className="relative photo-slot aspect-[3/2] bg-gradient-to-br from-[#e4ecf3] via-[#cbd9e6] to-[#8aa4bf]" data-photo="SKI-NOSHOWS-P1">
                <Image
                  src="/images/photos/SKI-NOSHOWS-P1.webp"
                  alt="An instructor with a Level 2 sign lines up a kids group at the meeting point, one place empty."
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </figure>
              <div className={`card relative mx-4 -mt-10 p-5 ${SHADOW}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[13px] text-ink-2">Places lost to no-shows in a season</p>
                  <span className="demo-badge">Example inputs</span>
                </div>
                <HeroFigure />
                <p className="mt-2 text-[12px] text-ink-3">Example inputs for illustration, not RidgeHQ or customer data. Change them in the calculator below.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 INTERACTIVE CORE */}
        <section className="bg-soft py-16 md:py-24" aria-labelledby="timeline-title">
          <div className="container-rh">
            <div className="max-w-[680px]">
              <h2 id="timeline-title" className="section-title">One family, one booking, five moments.</h2>
              <p className="section-lead">Follow a Kids Group · Level 2 booking from the evening it was made to the morning of the lesson. Each step is a screen your team already has.</p>
            </div>
            <TimelineTabs />
            <Calculator />
          </div>
        </section>

        {/* 03 HOW RIDGEHQ DOES IT */}
        <section className="py-16 md:py-24" aria-labelledby="how-title">
          <div className="container-rh">
            <h2 id="how-title" className="section-title max-w-[680px]">How RidgeHQ keeps the place filled.</h2>

            <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
              <div>
                <p className="num text-sm font-semibold text-accent">01 — Commit</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight">Paid up front, with a policy people saw.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">Online orders confirm only when the payment succeeds, as a deposit or in full. Cancellation policies set refunds by notice period, and a reminder email goes out about a day before the session.</p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>Refund tiers by hours of notice</Bullet>
                  <Bullet>Optional admin fee and &quot;reschedule allowed&quot; per tier</Bullet>
                  <Bullet>Reminder email for confirmed orders, about 24 h before</Bullet>
                </ul>
              </div>
              <div data-theme="light" className={`overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text ${SHADOW}`} aria-labelledby="policy-title">
                <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
                  <h4 id="policy-title" className="text-sm font-semibold">Settings · Cancellation policies</h4>
                  <span className="demo-badge">Demo data</span>
                </div>
                <div className="p-3">
                  <div className="relative overflow-x-auto rounded-xl border border-app-border bg-white" role="region" aria-label="Policy tiers" tabIndex={0}>
                    <p className="border-b border-app-border px-3 py-2 text-[13px] font-semibold">
                      Winter groups <span className="ml-1 app-badge app-badge-neutral">Used by 6 products</span>
                    </p>
                    <table className="w-full min-w-[400px] text-[12px]">
                      <thead className="border-b border-app-border text-left font-mono text-[11px] text-app-muted">
                        <tr>
                          <th scope="col" className="px-3 py-2 font-medium">Notice</th>
                          <th scope="col" className="px-3 py-2 font-medium">Refund</th>
                          <th scope="col" className="px-3 py-2 font-medium">Admin fee</th>
                          <th scope="col" className="px-3 py-2 font-medium">Reschedule</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-app-border">
                        <tr>
                          <th scope="row" className="px-3 py-2 text-left font-mono font-medium">≥ 72 h</th>
                          <td className="px-3 py-2 font-mono">100%</td>
                          <td className="px-3 py-2 font-mono">0%</td>
                          <td className="px-3 py-2"><span className="app-badge app-badge-success">Allowed</span></td>
                        </tr>
                        <tr>
                          <th scope="row" className="px-3 py-2 text-left font-mono font-medium">≥ 24 h</th>
                          <td className="px-3 py-2 font-mono">50%</td>
                          <td className="px-3 py-2 font-mono">0%</td>
                          <td className="px-3 py-2"><span className="app-badge app-badge-success">Allowed</span></td>
                        </tr>
                        <tr>
                          <th scope="row" className="px-3 py-2 text-left font-mono font-medium">&lt; 24 h</th>
                          <td className="px-3 py-2 font-mono">0%</td>
                          <td className="px-3 py-2 font-mono">—</td>
                          <td className="px-3 py-2"><span className="app-badge app-badge-neutral">No</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-2 text-[12px] text-app-muted">Shown to the buyer at checkout. Applied when a booking is cancelled.</p>
                </div>
              </div>
            </div>

            <div className="mt-20 grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
              <div className="lg:order-2">
                <p className="num text-sm font-semibold text-accent">02 — Resell</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight">A cancelled place goes straight back on sale.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">Cancelling a booking frees its places on the session, and the desk and your website sell from that same count. The paid order gets a credit note, so nothing is rewritten.</p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>One availability for desk, website and agents</Bullet>
                  <Bullet>Credit notes instead of edited orders</Bullet>
                  <Bullet>0% platform commission on direct resales</Bullet>
                </ul>
                <Link href="/solutions/ski-schools/multi-channel-sales" className="link mt-6 inline-block">Multi-channel sales chapter →</Link>
              </div>
              <div data-theme="light" className={`lg:order-1 overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text ${SHADOW}`} aria-labelledby="resell-title">
                <div className="flex items-center justify-between border-b border-app-border bg-white px-4 py-2.5">
                  <h4 id="resell-title" className="text-sm font-semibold">Kids Group · Level 2 · Sat 19 Dec 09:30</h4>
                  <span className="demo-badge">Demo data</span>
                </div>
                <ResellDesk />
              </div>
            </div>
          </div>
        </section>

        {/* 04 AI ANGLE */}
        <section id="ai" className="relative overflow-hidden bg-obsidian py-20 text-white md:py-[120px]" aria-labelledby="ai-title">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent-2/20 blur-[120px]" aria-hidden="true" />
          <div className="container-rh relative grid gap-10 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">✦ AI Operations</span>
              <h2 id="ai-title" className="section-title mt-5">
                A phone call at 18:05. <span className="text-white/60">The place is back on sale by 18:06.</span>
              </h2>
              <p className="mt-4 text-[17px] leading-7 text-white/70">Ask the Copilot to cancel a booking and it finds the order, shows what will happen, and waits. Cancelling is a high-risk action: managers only, always confirmed, and never available to assistants over MCP.</p>
              <div className="card-dark mt-8 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold">Over MCP</h3>
                  <span className="demo-badge-dark">Demo data</span>
                </div>
                <div className="mt-3 space-y-2 text-[12px]">
                  <p className="text-white/85"><span className="text-white/60">You:</span> Any places on Sunday{"'"}s Level 2 group?</p>
                  <p className="num rounded bg-white/5 px-2 py-1 text-[11px] text-[#93c5fd] [overflow-wrap:anywhere]">→ check_availability(session=&quot;Kids Group · Level 2&quot;)</p>
                  <p className="text-white/85"><span className="text-white/60">Assistant:</span> Sold out for Sunday. I can{"'"}t cancel bookings from here; ask in RidgeHQ.</p>
                </div>
                <p className="mt-3 text-[12px] text-white/60">
                  Token scope: Staff role · Revocable · <Link href="/docs" className="text-white/85 underline underline-offset-2 hover:text-white">MCP guide</Link>
                </p>
              </div>
            </div>
            <article id="copilot" data-theme="light" className="overflow-hidden rounded-xl border border-white/10 bg-white text-app-text lg:col-span-7" aria-labelledby="copilot-title">
              <header className="flex items-center gap-2 border-b border-app-border px-4 py-3">
                <CopilotIcon className="h-5 w-5 shrink-0 text-app-primary" />
                <h3 id="copilot-title" className="font-semibold">Copilot</h3>
                <span className="demo-badge ml-auto">Demo data</span>
              </header>
              <div className="space-y-4 px-4 py-4">
                <div className="flex justify-end">
                  <p className="max-w-[85%] rounded-lg bg-app-primary px-3 py-2 text-sm text-white">
                    <span className="sr-only">You asked: </span>Mrs Moreau just called: cancel tomorrow{"'"}s Kids Group for Emma and Louis.
                  </p>
                </div>
                <div className="flex gap-2">
                  <CopilotIcon className="mt-1 h-5 w-5 shrink-0 text-app-primary" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <ul className="space-y-2" aria-label="Tools the Copilot ran">
                      <li className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]">
                        search_customers<span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                        <span className="ml-auto text-st-success-text" aria-label="completed">✓</span>
                      </li>
                      <li className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]">
                        check_availability<span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                        <span className="ml-auto text-st-success-text" aria-label="completed">✓</span>
                      </li>
                    </ul>
                    <p className="rounded-lg bg-app-sky px-3 py-2 text-sm leading-relaxed">
                      <span className="sr-only">Copilot answered: </span>Found order #SK-2291 (Emma and Louis, Kids Group · Level 2, Sat 09:30, paid CHF 190). Notice is under 24 h, so your Winter groups policy gives no refund. Cancelling frees 2 places on the session.
                    </p>
                  </div>
                </div>
                <CopilotConfirm />
              </div>
              <footer className="border-t border-app-border p-3" aria-hidden="true">
                <div className="flex items-end gap-2">
                  <div className="flex-1 rounded-md border border-app-border px-3 py-2 text-[13px] text-app-muted">Ask the copilot… (preview)</div>
                  <span className="grid h-9 w-9 place-items-center rounded-md bg-app-teal-700 text-white">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m22 2-7 20-4-9-9-4z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </span>
                </div>
              </footer>
            </article>
          </div>
        </section>
      </NoShowsProvider>

      {/* 05 CHECKLIST */}
      <section className="py-16 md:py-24" aria-labelledby="check-title">
        <div className="container-rh">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[640px]">
              <h2 id="check-title" className="section-title">The no-show checklist.</h2>
              <p className="section-lead">Print it for the desk. None of it needs special software, though it is easier when it runs on one system.</p>
            </div>
            <PrintButton />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {CHECKLIST.map((card) => (
              <div key={card.title} className="card p-6">
                <p className="num text-xs font-semibold text-accent">{card.title}</p>
                <ul className="mt-4 space-y-3 text-[15px] text-ink-2">
                  {card.items.map((item) => (
                    <Check key={item}>{item}</Check>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 FAQ */}
      <section className="bg-soft py-16 md:py-24" aria-labelledby="faq-title">
        <div className="container-rh grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 id="faq-title" className="section-title">No-show questions</h2>
              <p className="mt-3 text-ink-2">
                Anything else? <Link href="/contact" className="link">Talk to us</Link>.
              </p>
            </div>
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((f, i) => (
              <details key={f.question} className="group py-5" open={i === 0 ? true : undefined}>
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold">
                  {f.question}
                  <span className="faq-icon text-xl text-ink-3 transition" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-ink-2">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 07 GO DEEPER + CHAPTER NAV */}
      <section className="border-b border-line py-14" aria-labelledby="deeper-title">
        <div className="container-rh">
          <h2 id="deeper-title" className="text-lg font-bold">Go deeper</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-1 text-[15px] sm:grid-cols-2 lg:grid-cols-4">
            {DEEPER.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className="flex min-h-11 items-center gap-2 font-semibold hover:text-accent">
                  {d.label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link href="/solutions/ski-schools/morning-assignment" className="card group flex min-h-11 flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-3">← Previous · Chapter 2</span>
              <span className="mt-1 font-semibold">Morning assignment</span>
            </Link>
            <Link href="/solutions/ski-schools/ai-ready" className="card group flex min-h-11 flex-col p-5 text-right transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-3">Next · Chapter 4 →</span>
              <span className="mt-1 font-semibold">AI-ready</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 08 CTA */}
      <section className="py-16 md:py-24">
        <div className="container-rh">
          <div className="relative grid items-center gap-10 overflow-hidden rounded-2xl bg-obsidian p-8 text-white md:p-12 lg:grid-cols-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/30 blur-[100px]" aria-hidden="true" />
            <div className="relative lg:col-span-7">
              <h2 className="section-title">20 minutes on your own numbers.</h2>
              <p className="mt-4 text-white/70">Bring last season{"'"}s bookings. We{"'"}ll set up your groups, your policy and your desk, and look at where places go empty.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book-demo" className="btn-cta tap">Book a Demo</Link>
                <Link href="/pricing" className="btn-ghost-dark tap">See pilot pricing</Link>
              </div>
            </div>
            <div className="relative lg:col-span-5" aria-hidden="true">
              <div data-theme="light" className="rounded-xl border border-white/10 bg-white p-4 text-app-text">
                <div className="flex items-center justify-between gap-3 rounded-md bg-st-success/10 px-3 py-2.5 text-[13px] text-st-success-text">
                  <span>Kids Group · Level 2: place resold at the desk.</span>
                  <span className="font-mono">CHF 0.00 fee</span>
                </div>
                <p className="mt-3 text-[12px] text-app-muted">Direct booking · platform commission CHF 0.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
