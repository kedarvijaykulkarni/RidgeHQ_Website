import Link from "next/link";
import Image from "next/image";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";
import { PlaybookProvider } from "@/components/ski/playbook/PlaybookStore";
import { DayTimeline } from "@/components/ski/playbook/DayTimeline";
import { CopilotConfirm } from "@/components/ski/playbook/CopilotConfirm";
import { NoShowCalc } from "@/components/ski/playbook/NoShowCalc";
import { PreSeasonChecklist } from "@/components/ski/playbook/PreSeasonChecklist";

const PATH = "/solutions/ski-schools/playbook";

export const metadata = {
  ...pageSeo(PATH),
  title: "Ski School Season Playbook",
  description:
    "A four-chapter playbook for ski school directors: sell on every channel, run the 08:45 rush, keep no-show revenue and get your school ready for AI assistants.",
};

const faqs = [
  {
    question: "Does RidgeHQ match instructors to students automatically?",
    answer:
      "No. RidgeHQ shows each student's level on the roster, keeps each instructor's languages on their profile, and refuses overlapping assignments. Choosing which instructor takes which group stays with your ski school director.",
  },
  {
    question: "Can we require a level for a lesson?",
    answer:
      "Yes. A product can require a minimum skill level. The booking form then asks for the student's level, online and at the desk, and the roster shows it.",
  },
  {
    question: "Can it handle multi-day courses?",
    answer:
      "Yes. Courses are sold with dated variants, their sessions sit across the week in the planner, attendance is tracked, and completion is recorded per student.",
  },
  {
    question: "Does it sell lift passes?",
    answer: "No. RidgeHQ runs your lessons, courses, rentals and retail. Lift tickets stay with the resort's own system.",
  },
  {
    question: "How are instructor fees handled?",
    answer:
      "Fee groups hold per-session, per-hour or commission rates per activity. RidgeHQ calculates each instructor's fees from the sessions they were assigned and flags any session missing a rate.",
  },
  {
    question: "Do you charge commission on our bookings?",
    answer:
      "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a flat subscription.",
  },
];

const CHAPTERS = [
  {
    href: "/solutions/ski-schools/multi-channel-sales",
    num: "01 — Sell",
    title: "Every channel, one availability",
    body: "Website, desk, phone and partner hotels sell the same places. The desk never sells a seat the website already sold.",
    chip: "Adult Snowboard Beginners · seats 6 → 4 on every channel",
    more: "Read chapter 1 →",
  },
  {
    href: "/solutions/ski-schools/morning-assignment",
    num: "02 — Run",
    title: "The morning assignment",
    body: "Groups, levels, languages and instructors on one board. An overlapping assignment is refused before it reaches the slope.",
    chip: "Léa D. · overlaps 09:30–12:00 Kids Group · Level 2",
    more: "Read chapter 2 →",
  },
  {
    href: "/solutions/ski-schools/no-shows",
    num: "03 — Keep",
    title: "No-shows and late changes",
    body: "Deposits at booking, waivers before the lesson, and a credit note instead of a rewritten order when plans change.",
    chip: "Order #2187 · change recorded as credit note",
    more: "Read chapter 3 →",
  },
  {
    href: "/solutions/ski-schools/ai-ready",
    num: "04 — Be found by AI",
    title: "Is your ski school AI-ready?",
    body: "A five-station self-check, and what an assistant can do with your live data once you connect it, with your confirm on every change.",
    chip: "MCP · list_today_sessions · read-only, no confirm needed",
    more: "Read chapter 4 →",
  },
];

const NAV = [
  { href: "/solutions/ski-schools/multi-channel-sales", num: "01 — Sell", label: "Multi-channel sales" },
  { href: "/solutions/ski-schools/morning-assignment", num: "02 — Run", label: "Morning assignment" },
  { href: "/solutions/ski-schools/no-shows", num: "03 — Keep", label: "No-shows" },
  { href: "/solutions/ski-schools/ai-ready", num: "04 — Be found", label: "AI-ready" },
];

function Dot() {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>;
}

function BotIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 8V4H8" />
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
    </svg>
  );
}

function Check() {
  return (
    <span className="text-[#86efac]" aria-hidden="true">
      ✓
    </span>
  );
}

export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <StructuredData data={faqPageJsonLd(faqs)} />

      {/* 01 Chapter hero */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-20 md:pb-20" aria-labelledby="hero-title">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true"></div>
        <div className="container-rh relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
          <div className="lg:col-span-6">
            <PageBreadcrumbs
              className="text-[13px] text-ink-3"
              trail={[
                { label: "Solutions", href: "/solutions" },
                { label: "Ski Schools", href: "/solutions/ski-schools" },
                { label: "Season playbook", href: PATH },
              ]}
            />
            <span className="eyebrow mt-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true"></span>Ski Playbook · Overview
            </span>
            <h1 id="hero-title" className="mt-5 max-w-[760px] text-[38px] font-extrabold leading-[1.05] md:text-[54px] md:leading-[1.04]">
              The ski school season, <span className="text-gradient">in four chapters.</span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-7 text-ink-2">
              Sell on every channel without double-selling a place. Run the 08:45 rush from one board. Keep the revenue a no-show takes.
              Make sure an AI assistant gives the right answer about your school. Each chapter follows one Saturday at a demo school in
              Verbier.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/book-demo" className="btn-cta tap">
                Book a Demo
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/solutions/ski-schools/multi-channel-sales" className="btn-ghost tap">
                Start chapter 1
              </Link>
            </div>
            <p className="mt-3 text-sm text-ink-3">20 minutes on your own numbers: your lessons, your instructors, your season.</p>

            <div className="mt-8 flex max-w-[520px] items-end gap-5 border-t border-line pt-6">
              <p className="num text-[56px] font-bold leading-none text-ink">0%</p>
              <div>
                <p className="text-[15px] font-semibold">RidgeHQ commission on direct bookings</p>
                <p className="mt-1 text-[12px] text-ink-3">
                  Source: RidgeHQ pricing. You pay your payment provider{"'"}s normal fee and a flat subscription.
                </p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <figure
              className="relative photo-slot aspect-[3/2] bg-gradient-to-b from-[#dfe9f3] via-[#c9d7e6] to-[#8aa4bf]"
              data-photo="SKI-PLAYBOOK-P1"
            >
              <Image
                src="/images/photos/SKI-PLAYBOOK-P1.webp"
                alt="Ski instructors with level signs gather families at the morning meeting point."
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <div
              data-theme="light" className="relative -mt-12 ml-4 w-[min(320px,calc(100%-2rem))] overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] sm:ml-8"
              aria-labelledby="hero-chip-title"
            >
              <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-3 py-2">
                <h2 id="hero-chip-title" className="text-[13px] font-semibold">
                  Today · Médran meeting point
                </h2>
                <span className="demo-badge">Demo data</span>
              </div>
              <div className="p-2">
                <div className="relative overflow-hidden rounded-md border border-app-border bg-white py-2 pl-3.5 pr-2.5">
                  <span className="absolute inset-y-0 left-0 w-1.5 bg-[#1565d8]" aria-hidden="true"></span>
                  <p className="flex justify-between gap-2 text-[13px] font-semibold">
                    <span className="truncate">Kids Group · Level 2</span>
                    <span className="font-mono text-[11px] font-normal text-app-muted">09:30</span>
                  </p>
                  <p className="font-mono text-[11px] text-app-muted">7/8 booked · Léa D. · FR/EN</p>
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-app-border" aria-hidden="true">
                    <span className="block h-full w-[87%] bg-st-warning"></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Chapter index */}
      <section className="bg-soft py-16 md:py-24" aria-labelledby="chapters-title">
        <div className="container-rh">
          <div className="max-w-[680px]">
            <span className="eyebrow bg-bg">The route through the season</span>
            <h2 id="chapters-title" className="section-title mt-4">
              Four chapters, one Saturday in Verbier.
            </h2>
            <p className="section-lead">
              Every chapter uses the same demo school, the same sessions and the same instructors, so you can follow one booking from the
              website to the meeting point and the daily close.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-12 [&>*]:min-w-0">
            <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {CHAPTERS.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="card group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
                    <p className="num text-sm font-semibold text-accent">{c.num}</p>
                    <h3 className="mt-3 text-xl font-bold">{c.title}</h3>
                    <p className="mt-2 text-[15px] text-ink-2">{c.body}</p>
                    <p className="mt-4 rounded-lg border border-line bg-soft px-3 py-2 font-mono text-[12px] text-ink-2">{c.chip}</p>
                    <span className="link mt-auto pt-5 text-sm">{c.more}</span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-4 lg:col-span-4">
              <figure
                className="relative photo-slot aspect-[4/3] bg-gradient-to-br from-[#e9e3d8] via-[#d9dfe6] to-[#a9b9c9]"
                data-photo="SKI-PLAYBOOK-P2"
              >
                <Image
                  src="/images/photos/SKI-PLAYBOOK-P2.webp"
                  alt="The ski school desk manager takes a phone booking while families queue at the counter."
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </figure>
              <div className="card p-6">
                <h3 className="font-semibold">Who this playbook is for</h3>
                <ul className="mt-4 space-y-3 text-[14px] text-ink-2">
                  <li className="flex gap-3">
                    <Dot />
                    <span>
                      <strong className="font-semibold text-ink">School size:</strong> a desk, a meeting point and a team of instructors,
                      from a handful to a full winter roster
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Dot />
                    <span>
                      <strong className="font-semibold text-ink">Season:</strong> read it in September to November, before the first holiday
                      week
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Dot />
                    <span>
                      <strong className="font-semibold text-ink">Channels:</strong> your website, the desk, the phone and partner hotels
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections 03 and 04 share one record: the day timeline and the Copilot confirm card. */}
      <PlaybookProvider>
        {/* 03 How RidgeHQ does it */}
        <section className="py-16 md:py-24" aria-labelledby="how-title">
          <div className="container-rh">
            <h2 id="how-title" className="section-title max-w-[680px]">
              One Saturday, from the booking after close to the daily close.
            </h2>

            <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
              <div className="lg:col-span-5">
                <p className="num text-sm font-semibold text-accent">A day in the life</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">Five moments where the day usually breaks.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  A family books a private at 22:14. By 07:30 it needs an instructor who speaks French. By 08:45 the desk is selling the same
                  sessions to walk-ins. Step through the day: the record stays the same everywhere.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <li className="flex gap-3">
                    <Dot />
                    Online bookings land on the session the desk sells from
                  </li>
                  <li className="flex gap-3">
                    <Dot />
                    Each instructor{"'"}s languages sit on their profile
                  </li>
                  <li className="flex gap-3">
                    <Dot />
                    The register closes with revenue by origin
                  </li>
                </ul>
                <Link href="/use-cases/instructor-scheduling" className="link mt-6 inline-block">
                  Instructor scheduling →
                </Link>
              </div>

              <div className="lg:col-span-7">
                <DayTimeline />
              </div>
            </div>

            <div className="mt-20 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
              <div className="lg:order-2 lg:col-span-5">
                <p className="num text-sm font-semibold text-accent">Run the numbers</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">What an empty place costs over a season.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  A pupil who doesn{"'"}t turn up still blocks a place you could have sold at the desk. Put in your own numbers. The formula
                  is shown, nothing is hidden.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <li className="flex gap-3">
                    <Dot />
                    Deposits or full payment at booking
                  </li>
                  <li className="flex gap-3">
                    <Dot />
                    Waivers signed before the lesson, per pupil
                  </li>
                  <li className="flex gap-3">
                    <Dot />
                    Changes recorded as credit notes
                  </li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link href="/solutions/ski-schools/no-shows" className="link">
                    Chapter 3: no-shows →
                  </Link>
                  <Link href="/tools/no-show-cost-calculator" className="link">
                    Full calculator →
                  </Link>
                </div>
              </div>

              <NoShowCalc />
            </div>
          </div>
        </section>

        {/* 04 AI angle */}
        <section id="ai" className="relative overflow-hidden bg-obsidian py-20 text-white md:py-[120px]" aria-labelledby="ai-title">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent-2/20 blur-[120px]"
            aria-hidden="true"
          ></div>
          <div className="container-rh relative">
            <div className="max-w-[680px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
                ✦ AI in every chapter
              </span>
              <h2 id="ai-title" className="section-title mt-5">
                The Copilot reads the morning. <span className="text-white/60">Marc decides.</span>
              </h2>
              <p className="mt-4 text-[17px] leading-7 text-white/70">
                The Copilot sees the same sessions, bookings and staff as your desk. It finds the gap and proposes a fix. Nothing changes until
                someone with the right role confirms, and every action is logged.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-12 [&>*]:min-w-0">
              <article
                data-theme="light" className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white text-app-text lg:col-span-7"
                aria-labelledby="copilot-title"
              >
                <header className="flex items-center gap-2 border-b border-app-border px-4 py-3">
                  <BotIcon className="h-5 w-5 shrink-0 text-app-primary" />
                  <h3 id="copilot-title" className="font-semibold">
                    Copilot
                  </h3>
                  <span className="demo-badge ml-auto">Demo data</span>
                </header>
                <div className="flex-1 space-y-4 px-4 py-4">
                  <div className="flex justify-end">
                    <p className="max-w-[85%] rounded-lg bg-app-primary px-3 py-2 text-sm text-white">
                      <span className="sr-only">Marc asked: </span>What needs attention this morning?
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <BotIcon className="mt-1 h-5 w-5 shrink-0 text-app-primary" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <ul className="space-y-2" aria-label="Tools the Copilot ran">
                        <li className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]">
                          list_today_sessions<span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                          <span className="ml-auto text-st-success-text" aria-label="completed">
                            ✓
                          </span>
                        </li>
                        <li className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]">
                          get_staff_member<span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                          <span className="ml-auto text-st-success-text" aria-label="completed">
                            ✓
                          </span>
                        </li>
                      </ul>
                      <p className="rounded-lg bg-app-sky px-3 py-2 text-sm leading-relaxed">
                        <span className="sr-only">Copilot answered: </span>The 09:30 Private · 3 h for the Martin family has no instructor.
                        Their note asks for French. Léa D. is your French speaker, but she teaches Kids Group · Level 2 until 12:00. The note
                        says any time Saturday works, so I can move the private to 12:30. Assigning Léa stays with you.
                      </p>
                    </div>
                  </div>
                  <div className="sm:pl-7">
                    <CopilotConfirm />
                  </div>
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

              <div className="flex flex-col gap-4 lg:col-span-5">
                <article className="card-dark p-5" aria-labelledby="mcp-title">
                  <div className="flex items-center justify-between gap-3">
                    <h3 id="mcp-title" className="text-sm font-semibold">
                      Your own assistant, over MCP
                    </h3>
                    <span className="demo-badge-dark">Demo data</span>
                  </div>
                  <div className="mt-4 rounded-lg border border-white/10 bg-black/30">
                    <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-white/20"></span>
                      <span className="h-2 w-2 rounded-full bg-white/20"></span>
                      <span className="h-2 w-2 rounded-full bg-white/20"></span>
                      <span className="ml-2 text-[11px] text-white/60">Claude · ChatGPT · Claude Code</span>
                    </div>
                    <div className="space-y-2 p-3 text-[12px]">
                      <p className="text-white/85">
                        <span className="text-white/60">You:</span> Who{"'"}s at the Médran meeting point at 09:30?
                      </p>
                      <p className="num rounded bg-white/5 px-2 py-1 text-[11px] text-[#93c5fd] [overflow-wrap:anywhere]">
                        → list_today_sessions(date=&quot;2026-12-19&quot;)
                      </p>
                      <p className="text-white/85">
                        <span className="text-white/60">Assistant:</span> Kids Group · Level 2 with Léa D.: 7 of 8 places booked, 1 left.
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-[12px] text-white/60">
                    Token scope: Staff role · Revocable · Grow &amp; Scale plans ·{" "}
                    <Link href="/docs" className="text-white/85 underline underline-offset-2 hover:text-white">
                      MCP guide
                    </Link>
                  </p>
                </article>
                <article className="card-dark p-5" aria-labelledby="rules-title">
                  <h3 id="rules-title" className="text-sm font-semibold">
                    The rules the Copilot works under
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[13px] text-white/75">
                    <li className="flex gap-2">
                      <Check />
                      Same role permissions as the person asking
                    </li>
                    <li className="flex gap-2">
                      <Check />
                      Every change waits for a confirm, and is logged
                    </li>
                    <li className="flex gap-2">
                      <Check />
                      Booking, cancellation and refund actions are not available to outside assistants over MCP
                    </li>
                  </ul>
                </article>
              </div>
            </div>
            <Link
              href="/ai-copilot"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Everything the Copilot can do →
            </Link>
          </div>
        </section>
      </PlaybookProvider>

      {/* 05 Pre-season checklist */}
      <section className="py-16 md:py-24" aria-labelledby="check-title">
        <div className="container-rh">
          <PreSeasonChecklist />
        </div>
      </section>

      {/* 06 FAQ */}
      <section className="bg-soft py-16 md:py-24" aria-labelledby="faq-title">
        <div className="container-rh grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 id="faq-title" className="section-title">
                Questions ski school directors ask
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
            {faqs.map((f, i) => (
              <details key={f.question} className="group py-5" open={i === 0}>
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold">
                  {f.question}
                  <span className="faq-icon text-xl text-ink-3 transition" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-ink-2">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Chapter nav + go deeper + final CTA */}
      <section className="py-16 md:py-24" aria-labelledby="cta-title">
        <div className="container-rh">
          <nav aria-label="Ski playbook chapters">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-3">Ski playbook</p>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <li>
                <Link href={PATH} aria-current="page" className="flex min-h-11 h-full flex-col rounded-xl border-2 border-ink bg-bg p-4">
                  <span className="num text-[12px] text-ink-3">Overview</span>
                  <span className="mt-1 text-[15px] font-semibold">Season playbook</span>
                  <span className="mt-1 text-[12px] text-ink-3">You are here</span>
                </Link>
              </li>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="card flex min-h-11 h-full flex-col p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
                    <span className="num text-[12px] text-accent">{n.num}</span>
                    <span className="mt-1 text-[15px] font-semibold">{n.label}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <span className="font-semibold text-ink-2">Go deeper:</span>
            <Link href="/solutions/ski-schools" className="link">
              Ski school software
            </Link>
            <Link href="/platform/scheduling" className="link">
              Scheduling
            </Link>
            <Link href="/platform/bookings-pos" className="link">
              Online booking
            </Link>
            <Link href="/use-cases/instructor-scheduling" className="link">
              Instructor scheduling
            </Link>
            <Link href="/tools/no-show-cost-calculator" className="link">
              No-show calculator
            </Link>
          </p>

          <div className="relative mt-12 grid items-center gap-10 overflow-hidden rounded-2xl bg-obsidian p-8 text-white md:p-12 lg:grid-cols-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/30 blur-[100px]" aria-hidden="true"></div>
            <div className="relative lg:col-span-6">
              <h2 id="cta-title" className="section-title">
                20 minutes on your own numbers.
              </h2>
              <p className="mt-4 text-white/70">
                We set the demo up with your lessons, your meeting points and your instructors, then walk through your Saturday.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book-demo" className="btn-cta tap">
                  Book a Demo
                </Link>
                <Link href="/solutions/ski-schools/multi-channel-sales" className="btn-ghost-dark tap">
                  Next: chapter 1 →
                </Link>
              </div>
            </div>
            <div className="relative lg:col-span-6" aria-hidden="true">
              <div data-theme="light" className="rounded-xl border border-white/10 bg-white p-4 text-app-text">
                <div className="flex items-center justify-between gap-3 rounded-md bg-st-success/10 px-3 py-2.5 text-[13px] text-st-success-text">
                  <span>
                    ✓ <code>reschedule_session</code> done. Private moved to 12:30.
                  </span>
                  <span className="font-medium text-app-primary">Undo</span>
                </div>
                <p className="mt-3 text-[12px] text-app-muted">Medium- and high-risk actions wait for your confirm. Every action is logged.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
