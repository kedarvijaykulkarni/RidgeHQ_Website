import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";
import { MorningStoreProvider } from "@/components/ski/morning-assignment/MorningStore";
import { MorningMoments } from "@/components/ski/morning-assignment/MorningMoments";
import { CapacityCalculator } from "@/components/ski/morning-assignment/CapacityCalculator";
import { AssignmentBoard } from "@/components/ski/morning-assignment/AssignmentBoard";
import { CopilotConfirm } from "@/components/ski/morning-assignment/CopilotConfirm";
import { AuditLog } from "@/components/ski/morning-assignment/AuditLog";
import { MorningChecklist } from "@/components/ski/morning-assignment/MorningChecklist";

const PATH = "/solutions/ski-schools/morning-assignment";

export const metadata = {
  ...pageSeo(PATH),
  title: "Ski School Morning Assignment: One Board",
  description:
    "Ski school playbook, chapter 2: run the 07:30–09:30 assignment from one board: levels on the roster, languages on profiles, overlapping assignments refused.",
};

const faqs = [
  {
    question: "Does RidgeHQ match instructors to students automatically?",
    answer:
      "No. RidgeHQ shows each student's level on the roster, keeps each instructor's languages on their profile, and refuses overlapping assignments. Choosing which instructor takes which group stays with your ski school director.",
  },
  {
    question: "What happens if I assign an instructor who is already teaching?",
    answer:
      "The assignment is refused. The planner checks every instructor assignment against their other sessions, so one person can't be in two places at once.",
  },
  {
    question: "Can instructors keep their own languages up to date?",
    answer:
      "Yes. Invited staff sign in and update their own phone, bio and languages from a self-service profile. Role, pay and access stay manager-controlled.",
  },
  {
    question: "Can it handle multi-day courses?",
    answer:
      "Yes. Courses are sold with dated variants, their sessions sit across the week in the planner, attendance is tracked, and completion is recorded per student.",
  },
  {
    question: "How are instructor fees handled?",
    answer:
      "Fee groups hold per-session, per-hour or commission rates per activity. RidgeHQ calculates each instructor's fees from the sessions they were assigned and flags any session missing a rate.",
  },
  {
    question: "What can the AI Copilot actually do here?",
    answer:
      "It reads your day (sessions, bookings, staff) and answers questions about it. It can carry out actions such as rescheduling a session, each behind a confirm step, and reversible scheduling actions can be undone.",
  },
];

const APP_CARD =
  "overflow-hidden rounded-xl border border-app-border bg-app-bg text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]";

const roster: [string, number, boolean][] = [
  ["Noah M.", 7, true],
  ["Emma K.", 8, true],
  ["Luca B.", 6, false],
  ["Mia S.", 9, true],
  ["Leon W.", 7, true],
  ["Chloé R.", 8, false],
  ["Arthur P.", 7, true],
  ["Ines T.", 8, true],
];

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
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

const TOOLS = ["list_today_sessions", "get_staff_member", "search_customers"];

const chapterCard = "card flex min-h-11 h-full flex-col p-4 transition hover:-translate-y-0.5 hover:shadow-lg";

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
                { label: "Morning assignment", href: PATH },
              ]}
            />
            <span className="eyebrow mt-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true"></span>Ski Playbook · Chapter 2 · Run
            </span>
            <h1 id="hero-title" className="mt-5 max-w-[760px] text-[38px] font-extrabold leading-[1.05] md:text-[54px] md:leading-[1.04]">
              Two hours to match every group <span className="text-gradient">to the right instructor.</span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-7 text-ink-2">
              Between 07:30 and 09:30 the desk sells the last places, families ask for a language, and every group needs an
              instructor at the meeting point. RidgeHQ puts levels, languages and assignments on one board. Your director makes
              the calls.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/book-demo" className="btn-cta tap">
                Book a Demo
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href="/solutions/ski-schools/no-shows" className="btn-ghost tap">
                Next: chapter 3
              </Link>
            </div>
            <p className="mt-3 text-sm text-ink-3">20 minutes on your own numbers.</p>

            <div className="mt-8 flex max-w-[540px] items-end gap-5 border-t border-line pt-6">
              <p className="num text-[56px] font-bold leading-none text-ink">0</p>
              <div>
                <p className="text-[15px] font-semibold">Instructors booked in two places at once</p>
                <p className="mt-1 text-[12px] text-ink-3">How: the planner refuses any instructor assignment that overlaps another session.</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <figure
              className="relative photo-slot aspect-[3/2] bg-gradient-to-b from-[#cfdcea] via-[#e9eef4] to-[#b8c7d6]"
              data-photo="SKI-MORNING-P1"
            >
              <Image
                src="/images/photos/SKI-MORNING-P1.webp"
                alt="An instructor checks her roster on her phone as her group of children lines up at the meeting point."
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
                  Roster · Kids Group · Level 2
                </h2>
                <span className="demo-badge">Demo data</span>
              </div>
              <p className="flex items-center justify-between gap-2 px-3 py-2 text-[12px]">
                <span className="font-mono text-app-muted">09:30 · Médran · Léa D.</span>
                <span className="app-badge app-badge-success">8/8</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <MorningStoreProvider>
        {/* 02 Interactive core */}
        <section className="bg-soft py-16 md:py-24" aria-labelledby="board-title">
          <div className="container-rh">
            <div className="max-w-[700px]">
              <span className="eyebrow bg-bg">Saturday 19 December</span>
              <h2 id="board-title" className="section-title mt-4">
                Watch the board fill, from 07:30 to 09:30.
              </h2>
              <p className="section-lead">Five moments in the morning at the demo school. Step through them with the tabs or the arrow keys.</p>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12 [&>*]:min-w-0">
              <MorningMoments />
              <figure
                className="relative photo-slot aspect-[4/3] bg-gradient-to-br from-[#e9e3d8] via-[#d9dfe6] to-[#a9b9c9] lg:col-span-4 lg:aspect-auto"
                data-photo="SKI-MORNING-P2"
              >
                <Image
                  src="/images/photos/SKI-MORNING-P2.webp"
                  alt="The ski school director and an instructor plan the morning's groups on a tablet before opening."
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </figure>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-12 [&>*]:min-w-0">
              <CapacityCalculator />

              <div className="grid gap-4 lg:col-span-5">
                <div className="card p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">The board checks</p>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-ink-2">
                    {[
                      "Overlapping instructor assignments are refused",
                      "Each pupil's level is on the session roster",
                      "Each instructor's languages are on their profile",
                      "Sessions missing a fee rate are flagged",
                    ].map((t) => (
                      <li key={t} className="flex gap-2">
                        <span className="text-ok" aria-hidden="true">
                          ✓
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cta">You decide</p>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-ink-2">
                    {[
                      "Which instructor takes which group",
                      "Whether a language request outweighs a free slot",
                      "When to move a private to fit the day",
                    ].map((t) => (
                      <li key={t} className="flex gap-2">
                        <span aria-hidden="true">→</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[12px] text-ink-3">RidgeHQ does not match instructors to pupils automatically.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 How RidgeHQ does it */}
        <section className="py-16 md:py-24" aria-labelledby="how-title">
          <div className="container-rh">
            <h2 id="how-title" className="section-title max-w-[700px]">
              Assign with the facts in front of you.
            </h2>

            <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 [&>*]:min-w-0">
              <div className="lg:col-span-4">
                <p className="num text-sm font-semibold text-accent">Assignment board</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">See why someone can{"'"}t take a group.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  The Martin family{"'"}s private has no instructor. Pick a cell: the board shows the overlap, the languages and the
                  fee. <strong className="font-semibold text-ink">Assign</strong> stays greyed out while there{"'"}s a clash.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>Weekly planner by activity or by instructor</Bullet>
                  <Bullet>Overlap check on every assignment</Bullet>
                  <Bullet>Fees calculated from the sessions taught</Bullet>
                </ul>
                <Link href="/platform/scheduling" className="link mt-6 inline-block">
                  Scheduling →
                </Link>
              </div>

              <div className="lg:col-span-8">
                <AssignmentBoard />
              </div>
            </div>

            <div className="mt-20 grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
              <div className="lg:order-2 lg:col-span-5">
                <p className="num text-sm font-semibold text-accent">Rosters</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">
                  Every pupil{"'"}s level, on the roster Léa takes to the slope.
                </h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  Levels are asked at booking where the class requires them, online and at the desk. The roster shows each
                  pupil{"'"}s level and waiver, so nobody is placed from memory.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>Minimum level per lesson product</Bullet>
                  <Bullet>Printable session rosters</Bullet>
                  <Bullet>Attendance tracked across multi-day courses</Bullet>
                </ul>
                <Link href="/use-cases/instructor-scheduling" className="link mt-6 inline-block">
                  Instructor scheduling →
                </Link>
              </div>

              <div className="lg:order-1 lg:col-span-7">
                <div data-theme="light" className={APP_CARD} aria-labelledby="roster-title">
                  <div className="flex items-center justify-between gap-3 border-b border-app-border bg-white px-4 py-2.5">
                    <div>
                      <h4 id="roster-title" className="text-sm font-semibold">
                        Roster · Kids Group · Level 2
                      </h4>
                      <p className="font-mono text-[11px] text-app-muted">Sat 19 Dec · 09:30–12:00 · Médran · Léa D.</p>
                    </div>
                    <span className="demo-badge">Demo data</span>
                  </div>
                  <div className="p-3">
                    <div className="relative overflow-x-auto rounded-xl border border-app-border bg-white" role="region" aria-label="Session roster" tabIndex={0}>
                      <table className="w-full min-w-[440px] text-[13px]">
                        <thead className="border-b border-app-border text-left font-mono text-[11px] text-app-muted">
                          <tr>
                            <th scope="col" className="px-3 py-2 font-medium">
                              Pupil
                            </th>
                            <th scope="col" className="px-3 py-2 font-medium">
                              Age
                            </th>
                            <th scope="col" className="px-3 py-2 font-medium">
                              Level
                            </th>
                            <th scope="col" className="px-3 py-2 text-right font-medium">
                              Waiver
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-app-border">
                          {roster.map(([name, age, signed]) => (
                            <tr key={name}>
                              <th scope="row" className="px-3 py-2 text-left font-medium">
                                {name}
                              </th>
                              <td className="px-3 py-2 font-mono">{age}</td>
                              <td className="px-3 py-2">Level 2</td>
                              <td className="px-3 py-2 text-right">
                                {signed ? (
                                  <span className="app-badge app-badge-success">Signed</span>
                                ) : (
                                  <span className="app-badge app-badge-warning">Not signed</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-2 px-1 text-[12px] text-app-muted">8 of 8 booked · 2 waivers to sign at the meeting point.</p>
                  </div>
                </div>
              </div>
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
                ✦ AI for this chapter
              </span>
              <h2 id="ai-title" className="section-title mt-5">
                The Copilot finds the clash. <span className="text-white/60">Marc confirms the fix.</span>
              </h2>
              <p className="mt-4 text-[17px] leading-7 text-white/70">
                It reads the sessions, the staff profiles and the booking note. It proposes a move that frees the right instructor.
                Confirm it, and the assignment board above updates.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-12 [&>*]:min-w-0">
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
                      <span className="sr-only">Marc asked: </span>Who can take the Martin private?
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <CopilotIcon className="mt-1 h-5 w-5 shrink-0 text-app-primary" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <ul className="space-y-2" aria-label="Tools the Copilot ran">
                        {TOOLS.map((t) => (
                          <li
                            key={t}
                            className="flex items-center gap-1 rounded-md border border-app-border p-2 font-mono text-[11px] text-app-muted [overflow-wrap:anywhere]"
                          >
                            {t}
                            <span className="app-risk bg-st-neutral/10 text-st-neutral">read</span>
                            <span className="ml-auto text-st-success-text" aria-label="completed">
                              ✓
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="rounded-lg bg-app-sky px-3 py-2 text-sm leading-relaxed">
                        <span className="sr-only">Copilot answered: </span>At 09:30 only Tom R. is free, and he doesn{"'"}t speak
                        French, which the family asked for. Léa D. speaks French and is free after 12:00. Their note says any time
                        Saturday, so I can move the private to 12:30–15:30. The assignment stays with you.
                      </p>
                    </div>
                  </div>
                  <div className="sm:pl-7">
                    <CopilotConfirm />
                  </div>
                </div>
              </article>

              <article
                data-theme="light" className="overflow-hidden rounded-xl border border-white/10 bg-white text-app-text lg:col-span-5"
                aria-labelledby="logs-title"
              >
                <header className="flex items-center justify-between border-b border-app-border px-4 py-3">
                  <h3 id="logs-title" className="font-semibold">
                    Logs
                  </h3>
                  <span className="demo-badge">Demo data</span>
                </header>
                <AuditLog />
                <p className="border-t border-app-border px-4 py-2.5 text-[12px] text-app-muted">
                  Every AI and staff action is logged, with who confirmed it.
                </p>
              </article>
            </div>
            <Link
              href="/ai-copilot"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Everything the Copilot can do →
            </Link>
          </div>
        </section>
      </MorningStoreProvider>

      {/* 05 Morning checklist */}
      <section className="py-16 md:py-24" aria-labelledby="check-title">
        <MorningChecklist />
      </section>

      {/* 06 FAQ */}
      <section className="bg-soft py-16 md:py-24" aria-labelledby="faq-title">
        <div className="container-rh grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 id="faq-title" className="section-title">
                Questions about the morning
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
                <Link href="/solutions/ski-schools/playbook" className={chapterCard}>
                  <span className="num text-[12px] text-accent">Overview</span>
                  <span className="mt-1 text-[15px] font-semibold">Season playbook</span>
                </Link>
              </li>
              <li>
                <Link href="/solutions/ski-schools/multi-channel-sales" className={chapterCard}>
                  <span className="num text-[12px] text-accent">01 — Sell</span>
                  <span className="mt-1 text-[15px] font-semibold">Multi-channel sales</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/ski-schools/morning-assignment"
                  aria-current="page"
                  className="flex min-h-11 h-full flex-col rounded-xl border-2 border-ink bg-bg p-4"
                >
                  <span className="num text-[12px] text-ink-3">02 — Run</span>
                  <span className="mt-1 text-[15px] font-semibold">Morning assignment</span>
                  <span className="mt-1 text-[12px] text-ink-3">You are here</span>
                </Link>
              </li>
              <li>
                <Link href="/solutions/ski-schools/no-shows" className={chapterCard}>
                  <span className="num text-[12px] text-accent">03 — Keep</span>
                  <span className="mt-1 text-[15px] font-semibold">No-shows</span>
                </Link>
              </li>
              <li>
                <Link href="/solutions/ski-schools/ai-ready" className={chapterCard}>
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
            <Link href="/platform/scheduling" className="link">
              Scheduling
            </Link>
            <Link href="/platform/gear-rentals" className="link">
              Resources
            </Link>
            <Link href="/use-cases/instructor-scheduling" className="link">
              Instructor scheduling
            </Link>
            <Link href="/tools/instructor-utilization-calculator" className="link">
              Instructor utilization calculator
            </Link>
          </p>

          <div className="relative mt-12 grid items-center gap-10 overflow-hidden rounded-2xl bg-obsidian p-8 text-white md:p-12 lg:grid-cols-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/30 blur-[100px]" aria-hidden="true"></div>
            <div className="relative lg:col-span-6">
              <h2 id="cta-title" className="section-title">
                20 minutes on your own numbers.
              </h2>
              <p className="mt-4 text-white/70">
                Bring last Saturday{"'"}s groups and your instructor list. We{"'"}ll build the morning board with you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book-demo" className="btn-cta tap">
                  Book a Demo
                </Link>
                <Link href="/solutions/ski-schools/no-shows" className="btn-ghost-dark tap">
                  Next: chapter 3 →
                </Link>
              </div>
            </div>
            <div className="relative lg:col-span-6" aria-hidden="true">
              <div data-theme="light" className="rounded-xl border border-white/10 bg-white p-4 text-app-text">
                <p className="rounded-md bg-st-danger/10 px-3 py-2.5 text-[13px] text-st-danger-text">
                  Assignment refused: Léa D. overlaps 09:30–12:00 Kids Group · Level 2.
                </p>
                <p className="mt-3 text-[12px] text-app-muted">The board checks. Your director decides.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
