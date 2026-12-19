import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";
import { MultiChannelStore } from "@/components/ski/multi-channel-sales/MultiChannelStore";
import { LadderTabs } from "@/components/ski/multi-channel-sales/LadderTabs";
import { SyncWidget } from "@/components/ski/multi-channel-sales/SyncWidget";
import { AvailabilityWidget } from "@/components/ski/multi-channel-sales/AvailabilityWidget";
import { CopilotConfirm } from "@/components/ski/multi-channel-sales/CopilotConfirm";
import { CommissionCalc } from "@/components/ski/multi-channel-sales/CommissionCalc";
import { SellChecklist } from "@/components/ski/multi-channel-sales/SellChecklist";

const PATH = "/solutions/ski-schools/multi-channel-sales";

export const metadata = {
  ...pageSeo(PATH),
  title: "Ski School Multi-Channel Sales",
  description:
    "Sell lessons on your website, at the desk, by phone and through partner hotels from one live availability, with 0% commission on direct bookings.",
};

const faqs = [
  {
    question: "Can the desk oversell a group the website already filled?",
    answer:
      "No. The booking widget, the front-desk register, phone bookings and partner bookings all write to the same sessions, so every channel sees the same places left.",
  },
  {
    question: "Do you charge commission on our bookings?",
    answer:
      "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a flat subscription.",
  },
  {
    question: "How do partner and agent commissions work?",
    answer:
      "You set commission groups and rules per product. RidgeHQ calculates the commission owed on each partner order, summarises it per partner and generates partner invoices for settlement.",
  },
  {
    question: "Can we sell on online marketplaces and OTAs?",
    answer:
      "Not yet. The Channel Manager is in development: booking origin, external references and per-business channel credentials already exist in the data model, and connectors are being built one channel at a time with design partners. See its status.",
  },
  {
    question: "What happens to the money when a paid booking changes?",
    answer:
      "The paid order is never silently rewritten. A change or cancellation produces a credit note against it, so your daily close and your accounts still reconcile.",
  },
  {
    question: "Does it sell lift passes?",
    answer:
      "No. RidgeHQ runs your lessons, courses, rentals and retail. Lift tickets stay with the resort's own system.",
  },
];

/* After-hours chart: static demo counts per hour, 00–23. */
// Demo data, sized so the caption holds: hours 18:00–08:00 are 107 of 261 orders (41%), peak 20:00–23:00.
const HOURS = [3, 1, 0, 0, 0, 1, 2, 5, 12, 15, 17, 16, 15, 14, 14, 16, 18, 17, 12, 15, 19, 22, 18, 9];
const MAX_H = Math.max(...HOURS);

const APP_SHADOW = "shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]";

function CopilotIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 8V4H8" />
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
    </svg>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </li>
  );
}

const CHANNEL_COSTS: [string, string | null, string][] = [
  ["Front desk", "0%", "Staff time"],
  ["Phone", "0%", "Staff time"],
  ["Your website", "0%", "Your own marketing"],
  ["Partner hotels", "0%", "The commission you agree with them"],
  ["Marketplaces", null, "Their commission, per their contract"],
];

const FAQ_SUMMARY = "flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold";

function FaqIcon() {
  return (
    <span className="faq-icon text-xl text-ink-3 transition" aria-hidden="true">
      +
    </span>
  );
}

const CHAPTER_CARD = "card flex min-h-11 h-full flex-col p-4 transition hover:-translate-y-0.5 hover:shadow-lg";

export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <StructuredData data={faqPageJsonLd(faqs)} />

      {/* 01 Chapter hero */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-20 md:pb-20" aria-labelledby="hero-title">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-rh relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
          <div className="lg:col-span-6">
            <PageBreadcrumbs
              className="text-[13px]"
              trail={[
                { label: "Solutions", href: "/solutions" },
                { label: "Ski Schools", href: "/solutions/ski-schools" },
                { label: "Multi-channel sales", href: PATH },
              ]}
            />
            <span className="eyebrow mt-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true" />
              Ski Playbook · Chapter 1 · Sell
            </span>
            <h1 id="hero-title" className="mt-5 max-w-[760px] text-[38px] font-extrabold leading-[1.05] md:text-[54px] md:leading-[1.04]">
              Sell every channel <span className="text-gradient">from one availability.</span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-7 text-ink-2">
              Families book at 22:00 from the chalet. Walk-ins queue at 08:45. Hotel concierges call in groups. When all of
              them sell the same sessions, the desk never sells a place the website already sold, and nobody re-keys a
              booking.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/book-demo" className="btn-cta tap">
                Book a Demo
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/solutions/ski-schools/morning-assignment" className="btn-ghost tap">
                Next: chapter 2
              </Link>
            </div>
            <p className="mt-3 text-sm text-ink-3">20 minutes on your own numbers.</p>

            <div className="mt-8 flex max-w-[540px] items-end gap-5 border-t border-line pt-6">
              <p className="num text-[44px] font-bold leading-none text-ink md:text-[56px]">CHF 0</p>
              <div>
                <p className="text-[15px] font-semibold">Platform commission on a direct booking</p>
                <p className="mt-1 text-[12px] text-ink-3">Source: RidgeHQ pricing. Payment provider fees apply on any platform.</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <figure
              className="relative photo-slot aspect-[3/2] bg-gradient-to-br from-[#3b4a63] via-[#7a6a5a] to-[#e2b98a]"
              data-photo="SKI-MULTICHANNEL-P1"
            >
              <Image
                src="/images/photos/SKI-MULTICHANNEL-P1.webp"
                alt="Parents book ski lessons on a laptop in their chalet the evening before."
                className="absolute inset-0 h-full w-full object-cover"
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
                priority
              />
            </figure>
            <div
              data-theme="light" className={`relative -mt-12 ml-4 w-[min(330px,calc(100%-2rem))] overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text ${APP_SHADOW} sm:ml-8`}
              aria-labelledby="hero-chip-title"
            >
              <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-3 py-2">
                <h2 id="hero-chip-title" className="text-[13px] font-semibold">
                  New order · Fri 22:14
                </h2>
                <span className="demo-badge">Demo data</span>
              </div>
              <div className="space-y-1.5 p-3 text-[12px]">
                <p className="flex justify-between gap-2">
                  <span className="font-medium">Private · 3 h · Sat 09:30</span>
                  <span className="font-mono">CHF 285</span>
                </p>
                <p className="flex flex-wrap items-center gap-1.5">
                  <span className="app-badge app-badge-info">Website</span>
                  <span className="app-badge app-badge-success">Paid deposit</span>
                  <span className="font-mono text-[11px] text-app-muted">#2191</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Interactive core: channel ladder, channel costs, sales by channel */}
      <section className="bg-soft py-16 md:py-24" aria-labelledby="ladder-title">
        <div className="container-rh">
          <div className="max-w-[700px]">
            <span className="eyebrow bg-bg">The channel ladder</span>
            <h2 id="ladder-title" className="section-title mt-4">
              Six ways a ski lesson gets sold.
            </h2>
            <p className="section-lead">
              Climb the ladder one rung at a time. Each rung shows where the sale lands in RidgeHQ, and whether that channel
              is live today.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="card overflow-hidden lg:col-span-7">
              <LadderTabs />
            </div>

            <div className="card p-6 lg:col-span-5">
              <h3 className="font-semibold">What each channel costs you</h3>
              <p className="mt-1 text-[13px] text-ink-3">
                RidgeHQ&apos;s side only. Your payment provider&apos;s fee applies to card payments on every channel.
              </p>
              <div className="relative mt-4 overflow-x-auto" role="region" aria-label="Channel costs" tabIndex={0}>
                <table className="w-full min-w-[320px] text-[13px]">
                  <thead className="border-b border-line text-left text-[11px] uppercase tracking-wider text-ink-3">
                    <tr>
                      <th scope="col" className="py-2 pr-3 font-medium">
                        Channel
                      </th>
                      <th scope="col" className="py-2 pr-3 font-medium">
                        RidgeHQ commission
                      </th>
                      <th scope="col" className="py-2 font-medium">
                        Other cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {CHANNEL_COSTS.map(([channel, commission, other]) => (
                      <tr key={channel}>
                        <th scope="row" className="py-2.5 pr-3 text-left font-medium">
                          {channel}
                        </th>
                        {commission ? (
                          <td className="num py-2.5 pr-3">{commission}</td>
                        ) : (
                          <td className="py-2.5 pr-3 text-ink-3">n/a yet</td>
                        )}
                        <td className="py-2.5 text-ink-2">{other}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 rounded-lg bg-ok/10 p-3 text-[13px] text-ok-text">
                The cheapest place you will ever sell a lesson is your own website. That is the rung worth climbing first.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-12 [&>*]:min-w-0">
            <div
              data-theme="light" className={`overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text ${APP_SHADOW} lg:col-span-8`}
              aria-labelledby="report-title"
            >
              <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
                <div>
                  <h3 id="report-title" className="text-sm font-semibold">
                    Reports · Sales by channel
                  </h3>
                  <p className="text-[11px] text-app-muted">Last 4 weeks · Demo Ski School</p>
                </div>
                <span className="demo-badge">Demo data</span>
              </div>
              <div className="p-3">
                <dl className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-app-border bg-white p-3">
                    <dt className="text-[11px] text-app-muted">Website</dt>
                    <dd className="num mt-1 text-lg font-semibold">CHF 41,280</dd>
                    <dd className="num text-[11px] text-app-muted">52% of revenue</dd>
                  </div>
                  <div className="rounded-xl border border-app-border bg-white p-3">
                    <dt className="text-[11px] text-app-muted">Desk &amp; phone</dt>
                    <dd className="num mt-1 text-lg font-semibold">CHF 30,160</dd>
                    <dd className="num text-[11px] text-app-muted">38% of revenue</dd>
                  </div>
                  <div className="rounded-xl border border-app-border bg-white p-3">
                    <dt className="text-[11px] text-app-muted">Partners</dt>
                    <dd className="num mt-1 text-lg font-semibold">CHF 7,940</dd>
                    <dd className="num text-[11px] text-app-muted">10% of revenue</dd>
                  </div>
                </dl>
                <div className="mt-2 rounded-xl border border-app-border bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold">Website orders by hour placed</p>
                    <p className="flex items-center gap-3 text-[11px] text-app-muted">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-3 rounded-sm bg-app-primary" aria-hidden="true" />
                        Desk open
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-3 rounded-sm bg-[#7c3aed]" aria-hidden="true" />
                        Desk closed
                      </span>
                    </p>
                  </div>
                  <div
                    id="hours-chart"
                    className="mt-3 flex h-28 items-end gap-[3px]"
                    role="img"
                    aria-label="Website orders by hour placed over 4 weeks. 41 percent were placed while the desk was closed, with the peak between 20:00 and 23:00."
                  >
                    {HOURS.map((n, h) => {
                      const closed = h < 8 || h >= 18;
                      return (
                        <span
                          key={h}
                          className={`flex-1 rounded-t-sm ${closed ? "bg-[#7c3aed]" : "bg-app-primary"}`}
                          style={{ height: `${Math.max(2, (n / MAX_H) * 100)}%` }}
                        />
                      );
                    })}
                  </div>
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-app-muted" aria-hidden="true">
                    <span>00</span>
                    <span>06</span>
                    <span>12</span>
                    <span>18</span>
                    <span>23</span>
                  </div>
                  <p className="mt-3 text-[13px]">
                    <span className="app-badge app-badge-info mr-1">41%</span>of website orders arrived while the desk was
                    closed (18:00–08:00).
                  </p>
                </div>
              </div>
            </div>
            <figure
              className="relative photo-slot aspect-[4/3] bg-gradient-to-br from-[#e9e3d8] via-[#d9dfe6] to-[#a9b9c9] lg:col-span-4 lg:aspect-auto"
              data-photo="SKI-MULTICHANNEL-P2"
            >
              <Image
                src="/images/photos/SKI-MULTICHANNEL-P2.webp"
                alt="A hotel concierge books a ski lesson for guests waiting at reception."
                className="absolute inset-0 h-full w-full object-cover"
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, 100vw"
              />
            </figure>
          </div>
        </div>
      </section>

      <MultiChannelStore>
        {/* 03 How RidgeHQ does it: zig-zag ×3 */}
        <section className="py-16 md:py-24" aria-labelledby="how-title">
          <div className="container-rh">
            <h2 id="how-title" className="section-title max-w-[700px]">
              How one availability works on a Saturday.
            </h2>

            <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
              <div className="lg:col-span-5">
                <p className="num text-sm font-semibold text-accent">Desk and website</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">The desk and the website sell the same seats.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  Sell two places at the desk and the website shows two fewer, at once. Try both buttons: they draw from one
                  counter until the session is full.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>Lessons, rentals and retail on one basket</Bullet>
                  <Bullet>Live places on your own website</Bullet>
                  <Bullet>Every order carries its origin for reporting</Bullet>
                </ul>
                <Link href="/platform/bookings-pos" className="link mt-6 inline-block">
                  Online booking →
                </Link>
              </div>

              <div className="lg:col-span-7">
                <SyncWidget />
              </div>
            </div>

            <div className="mt-20 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
              <div className="lg:order-2 lg:col-span-5">
                <p className="num text-sm font-semibold text-accent">Partners</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">
                  Partner hotels book the same places, with the commission on the order.
                </h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  A concierge books a child into the afternoon group. The place comes off every channel, and the commission
                  you agreed is recorded for the month-end statement.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>Commission groups and rules per product</Bullet>
                  <Bullet>Partner summary and invoices for settlement</Bullet>
                  <Bullet>Marketplace connectors labelled as in development</Bullet>
                </ul>
                <Link href="/platform/partners" className="link mt-6 inline-block">
                  Agents &amp; channels →
                </Link>
              </div>

              <div className="lg:order-1 lg:col-span-7">
                <AvailabilityWidget />
              </div>
            </div>

            <div className="mt-20 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
              <div className="lg:col-span-5">
                <p className="num text-sm font-semibold text-accent">Commission kept</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">What a per-booking fee would cost over a year.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  Put in your direct bookings, your average lesson value and the fee a commission-based platform would charge
                  you. RidgeHQ is a flat subscription instead.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link href="/pricing" className="link">
                    See pricing →
                  </Link>
                  <Link href="/compare" className="link">
                    How platforms compare →
                  </Link>
                </div>
              </div>
              <CommissionCalc />
            </div>
          </div>
        </section>

        {/* 04 AI angle: the only obsidian band */}
        <section id="ai" className="relative overflow-hidden bg-obsidian py-20 text-white md:py-[120px]" aria-labelledby="ai-title">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent-2/20 blur-[120px]"
            aria-hidden="true"
          />
          <div className="container-rh relative grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
                ✦ AI for this chapter
              </span>
              <h2 id="ai-title" className="section-title mt-5">
                Ask how you sold. <span className="text-white/60">Fix what isn&apos;t on sale.</span>
              </h2>
              <p className="mt-4 text-[17px] leading-7 text-white/70">
                The Copilot reads revenue by channel and partner commissions, then spots a session with free places that your
                website isn&apos;t showing. Putting it on sale waits for your confirm.
              </p>
              <ul className="mt-6 space-y-2.5 text-[14px] text-white/75">
                <li className="flex gap-2">
                  <span className="text-[#86efac]" aria-hidden="true">
                    ✓
                  </span>
                  Revenue answers follow your role&apos;s money visibility
                </li>
                <li className="flex gap-2">
                  <span className="text-[#86efac]" aria-hidden="true">
                    ✓
                  </span>
                  Every change is confirmed and logged
                </li>
              </ul>
              <Link
                href="/ai-copilot"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Everything the Copilot can do →
              </Link>
            </div>

            <article
              data-theme="light" className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white text-app-text lg:col-span-7"
              aria-labelledby="copilot-title"
            >
              <header className="flex items-center gap-2 border-b border-app-border px-4 py-3">
                <CopilotIcon className="h-5 w-5 shrink-0 text-app-primary" />
                <h3 id="copilot-title" className="font-semibold">
                  Copilot
                </h3>
                <span className="demo-badge ml-auto">Demo data</span>
              </header>
              <div className="space-y-4 px-4 py-4">
                <div className="flex justify-end">
                  <p className="max-w-[85%] rounded-lg bg-app-primary px-3 py-2 text-sm text-white">
                    <span className="sr-only">Marc asked: </span>How did we sell over the last 4 weeks, by channel?
                  </p>
                </div>
                <div className="flex gap-2">
                  <CopilotIcon className="mt-1 h-5 w-5 shrink-0 text-app-primary" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <ul className="space-y-2" aria-label="Tools the Copilot ran">
                      {["summarize_revenue", "get_partner_commission_summary", "check_availability"].map((tool) => (
                        <li
                          key={tool}
                          className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]"
                        >
                          {tool}
                          <span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                          <span className="ml-auto text-st-success-text" aria-label="completed">
                            ✓
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="rounded-lg bg-app-sky px-3 py-2 text-sm leading-relaxed">
                      <span className="sr-only">Copilot answered: </span>Website 52% (CHF 41,280), desk and phone 38%, partners
                      10% with CHF 794 commission owed. One thing: today&apos;s 13:30 Kids Group · Level 1 has free places but
                      is hidden from your website.
                    </p>
                  </div>
                </div>
                <div className="sm:pl-7">
                  <CopilotConfirm />
                </div>
              </div>
            </article>
          </div>
        </section>
      </MultiChannelStore>

      {/* 05 Pre-season sell checklist */}
      <section className="py-16 md:py-24" aria-labelledby="check-title">
        <div className="container-rh">
          <SellChecklist />
        </div>
      </section>

      {/* 06 FAQ */}
      <section className="bg-soft py-16 md:py-24" aria-labelledby="faq-title">
        <div className="container-rh grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 id="faq-title" className="section-title">
                Questions about selling
              </h2>
              <p className="mt-3 text-ink-2">
                Anything else?{" "}
                <Link href="/contact" className="link">
                  Talk to us
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((faq, i) => (
              <details key={faq.question} className="group py-5" open={i === 0 ? true : undefined}>
                <summary className={FAQ_SUMMARY}>
                  {faq.question}
                  <FaqIcon />
                </summary>
                {faq.question === "Can we sell on online marketplaces and OTAs?" ? (
                  <p className="mt-3 text-ink-2">
                    Not yet. The Channel Manager is in development: booking origin, external references and per-business
                    channel credentials already exist in the data model, and connectors are being built one channel at a
                    time with design partners.{" "}
                    <Link href="/products/channel-manager" className="link">
                      See its status
                    </Link>
                    .
                  </p>
                ) : (
                  <p className="mt-3 text-ink-2">{faq.answer}</p>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Chapter nav, go deeper, final CTA */}
      <section className="py-16 md:py-24" aria-labelledby="cta-title">
        <div className="container-rh">
          <nav aria-label="Ski playbook chapters">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-3">Ski playbook</p>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <li>
                <Link href="/solutions/ski-schools/playbook" className={CHAPTER_CARD}>
                  <span className="num text-[12px] text-accent">Overview</span>
                  <span className="mt-1 text-[15px] font-semibold">Season playbook</span>
                </Link>
              </li>
              <li>
                <Link
                  href={PATH}
                  aria-current="page"
                  className="flex min-h-11 h-full flex-col rounded-xl border-2 border-ink bg-bg p-4"
                >
                  <span className="num text-[12px] text-ink-3">01 — Sell</span>
                  <span className="mt-1 text-[15px] font-semibold">Multi-channel sales</span>
                  <span className="mt-1 text-[12px] text-ink-3">You are here</span>
                </Link>
              </li>
              <li>
                <Link href="/solutions/ski-schools/morning-assignment" className={CHAPTER_CARD}>
                  <span className="num text-[12px] text-accent">02 — Run</span>
                  <span className="mt-1 text-[15px] font-semibold">Morning assignment</span>
                </Link>
              </li>
              <li>
                <Link href="/solutions/ski-schools/no-shows" className={CHAPTER_CARD}>
                  <span className="num text-[12px] text-accent">03 — Keep</span>
                  <span className="mt-1 text-[15px] font-semibold">No-shows</span>
                </Link>
              </li>
              <li>
                <Link href="/solutions/ski-schools/ai-ready" className={CHAPTER_CARD}>
                  <span className="num text-[12px] text-accent">04 — Be found</span>
                  <span className="mt-1 text-[15px] font-semibold">AI-ready</span>
                </Link>
              </li>
            </ol>
          </nav>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <span className="font-semibold text-ink-2">Go deeper:</span>
            <Link href="/solutions/ski-schools" className="link">
              Ski school software
            </Link>
            <Link href="/platform/bookings-pos" className="link">
              Sell
            </Link>
            <Link href="/platform/payments" className="link">
              Payments
            </Link>
            <Link href="/products/channel-manager" className="link">
              Channel Manager
            </Link>
            <Link href="/tools/no-show-cost-calculator" className="link">
              No-show calculator
            </Link>
          </p>

          <div className="relative mt-12 grid items-center gap-10 overflow-hidden rounded-2xl bg-obsidian p-8 text-white md:p-12 lg:grid-cols-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/30 blur-[100px]" aria-hidden="true" />
            <div className="relative lg:col-span-6">
              <h2 id="cta-title" className="section-title">
                20 minutes on your own numbers.
              </h2>
              <p className="mt-4 text-white/70">
                Bring your lesson list and your partner hotels. We&apos;ll show your desk and your website selling the same
                Saturday.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book-demo" className="btn-cta tap">
                  Book a Demo
                </Link>
                <Link href="/solutions/ski-schools/morning-assignment" className="btn-ghost-dark tap">
                  Next: chapter 2 →
                </Link>
              </div>
            </div>
            <div className="relative lg:col-span-6" aria-hidden="true">
              <div data-theme="light" className="rounded-xl border border-white/10 bg-white p-4 text-app-text">
                <p className="flex items-center justify-between gap-3 rounded-md bg-st-info/10 px-3 py-2.5 font-mono text-[12px] text-st-info-text">
                  <span>Adult Snowboard Beginners · seats 6 → 4</span>
                  <span>every channel</span>
                </p>
                <p className="mt-3 flex items-center justify-between text-[12px] text-app-muted">
                  <span>Direct booking · Platform commission</span>
                  <span className="font-mono text-st-success-text">CHF 0.00</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
