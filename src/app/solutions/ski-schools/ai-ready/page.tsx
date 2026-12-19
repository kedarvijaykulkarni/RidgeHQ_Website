import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";
import { AnswerCheck } from "@/components/ski/ai-ready/AnswerCheck";
import { Stations } from "@/components/ski/ai-ready/Stations";
import { CopilotAndLogs } from "@/components/ski/ai-ready/CopilotAndLogs";
import { McpToken } from "@/components/ski/ai-ready/McpToken";
import { FactsChecklist } from "@/components/ski/ai-ready/FactsChecklist";

const PATH = "/solutions/ski-schools/ai-ready";

export const metadata = {
  ...pageSeo(PATH),
  // Prototype title "Is Your Ski School AI-Ready? A Five-Station Self-Check" is
  // 68 characters with the layout suffix; shortened with its own words.
  title: "Is Your Ski School AI-Ready? A Self-Check",
  description:
    "Ski school playbook, chapter 4: check what AI assistants say about your school, score five stations of AI readiness, and see AI that waits for your confirm.",
};

const faqs = [
  {
    question: "Will RidgeHQ make AI assistants recommend my school?",
    answer:
      "No, and no one can promise that. Assistants build answers from what's public. RidgeHQ helps with the part you control: live places that guests can book on your own website, from one record of your day.",
  },
  {
    question: "What can the AI Copilot actually do?",
    answer:
      "It reads your day (sessions, bookings, conditions) and answers questions about it. It can carry out actions such as rescheduling a session or moving a participant, each behind a confirm step, and reversible scheduling actions can be undone. Creating or cancelling a booking and refunding a payment are limited to managers and always need explicit confirmation.",
  },
  {
    question: "Can I use RidgeHQ from Claude, ChatGPT or Claude Code?",
    answer:
      "Yes. RidgeHQ supports MCP, so you can connect your own assistant to your account and ask for today's brief, bookings or availability, with everyday scheduling changes confirmed before they run. It requires the Grow or Scale plan; see the MCP guide.",
  },
  {
    question: "Can instructors see revenue through the Copilot?",
    answer:
      "Only if you allow it. A per-business setting decides which roles may see money figures, and it applies to reports, dashboards and Copilot answers alike.",
  },
  {
    question: "Which AI models does the Copilot use?",
    answer: "The Copilot runs on Anthropic, OpenAI or Ollama models.",
  },
];

const Arrow = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Bullet = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-3">
    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
    {children}
  </li>
);

const FaqIcon = () => (
  <span className="faq-icon text-xl text-ink-3 transition" aria-hidden="true">
    +
  </span>
);

const chapterCard = "card flex min-h-11 h-full flex-col p-4 transition hover:-translate-y-0.5 hover:shadow-lg";

export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <StructuredData data={faqPageJsonLd(faqs)} />

      {/* 01 CHAPTER HERO */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-20 md:pb-20" aria-labelledby="hero-title">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-rh relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
          <div className="lg:col-span-6">
            <PageBreadcrumbs
              className="text-[13px]"
              trail={[
                { label: "Solutions", href: "/solutions" },
                { label: "Ski Schools", href: "/solutions/ski-schools" },
                { label: "AI-ready", href: PATH },
              ]}
            />
            <span className="eyebrow mt-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true" />
              Ski Playbook · Chapter 4 · Be found by AI
            </span>
            <h1 id="hero-title" className="mt-5 max-w-[760px] text-[38px] font-extrabold leading-[1.05] md:text-[54px] md:leading-[1.04]">
              Is your ski school <span className="text-gradient">AI-ready?</span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-7 text-ink-2">
              When a parent asks an AI assistant which school in the resort teaches six-year-olds in English, the answer is built from what&apos;s public about you. And once AI works inside your own system, it should never change a booking without you. Check both in ten minutes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/book-demo" className="btn-cta tap">
                Book a Demo
                <Arrow />
              </Link>
              <a href="#self-check" className="btn-ghost tap">
                Start the self-check
              </a>
            </div>
            <p className="mt-3 text-sm text-ink-3">20 minutes on your own numbers.</p>

            <div className="mt-8 flex max-w-[540px] items-end gap-5 border-t border-line pt-6">
              <p className="num text-[56px] font-bold leading-none text-ink">0</p>
              <div>
                <p className="text-[15px] font-semibold">AI changes in RidgeHQ without a human confirm</p>
                <p className="mt-1 text-[12px] text-ink-3">
                  How: every Copilot write waits for a confirm and is logged. Booking, cancellation and refund actions are not available to outside assistants over MCP.
                </p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <figure className="relative photo-slot aspect-[3/2] bg-gradient-to-br from-[#c9d7e6] via-[#e8edf3] to-[#9fb3c8]" data-photo="SKI-AIREADY-P1">
              <Image
                src="/images/photos/SKI-AIREADY-P1.webp"
                alt="A father asks his phone about ski lessons on the resort's main street at dusk."
                fill
                priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <div
              data-theme="light" className="relative -mt-12 ml-4 w-[min(340px,calc(100%-2rem))] overflow-hidden rounded-xl border border-app-border bg-white text-app-text shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] sm:ml-8"
              aria-labelledby="hero-chip-title"
            >
              <div className="flex items-center justify-between gap-3 border-b border-app-border px-3 py-2">
                <h2 id="hero-chip-title" className="text-[13px] font-semibold">
                  Confirm action
                </h2>
                <span className="demo-badge">Demo data</span>
              </div>
              <p className="px-3 py-2 text-[12px]">
                <code className="rounded bg-app-bg px-1">reschedule_session</code>
                <span className="app-risk bg-st-warning/10 text-st-warning-text">medium</span>{" "}
                <span className="text-app-muted">· waiting for Marc</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 INTERACTIVE CORE */}
      <section id="self-check" className="bg-soft py-16 md:py-24" aria-labelledby="check-core-title">
        <div className="container-rh">
          <div className="max-w-[700px]">
            <span className="eyebrow bg-bg">Your ten-minute check</span>
            <h2 id="check-core-title" className="section-title mt-4">
              First, ask the assistants about yourself.
            </h2>
            <p className="section-lead">
              Open three AI assistants your guests might use, in a private window. Ask each the three questions below about your own school, and record what you get. Nothing is sent anywhere: this stays in your browser.
            </p>
          </div>

          <AnswerCheck />

          <div className="mt-4 grid gap-4 lg:grid-cols-12 [&>*]:min-w-0">
            <Stations />

            <div className="flex flex-col gap-4 lg:col-span-4">
              <figure className="relative photo-slot aspect-[4/3] bg-gradient-to-br from-[#e9e3d8] via-[#d9dfe6] to-[#a9b9c9]" data-photo="SKI-AIREADY-P2">
                <Image
                  src="/images/photos/SKI-AIREADY-P2.webp"
                  alt="The desk manager confirms a schedule change on a tablet as the morning groups head out."
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </figure>
              <div className="card p-6" aria-labelledby="moves-title">
                <h3 id="moves-title" className="font-semibold">
                  Three next moves
                </h3>
                <ol className="mt-4 space-y-4 text-[14px] text-ink-2">
                  <li className="flex gap-3">
                    <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cta/10 text-[12px] font-semibold text-cta">1</span>
                    <span>
                      <strong className="font-semibold text-ink">Fix the facts.</strong> Write any answer an assistant got wrong onto your own site, in plain sentences.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cta/10 text-[12px] font-semibold text-cta">2</span>
                    <span>
                      <strong className="font-semibold text-ink">Make it bookable.</strong> Put live places on your own website so an answer ends in a booking, not a phone call.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cta/10 text-[12px] font-semibold text-cta">3</span>
                    <span>
                      <strong className="font-semibold text-ink">Keep a human on changes.</strong> Choose AI tools that propose and log, and let your team confirm.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 HOW RIDGEHQ DOES IT */}
      <section className="py-16 md:py-24" aria-labelledby="how-title">
        <div className="container-rh">
          <h2 id="how-title" className="section-title max-w-[700px]">
            AI inside your operation, on your terms.
          </h2>

          <CopilotAndLogs
            copilotIntro={
              <>
                <p className="num text-sm font-semibold text-accent">The Copilot</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">It reads the morning and proposes. Nothing runs without a click.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  Marc asks what needs attention. The Copilot reads sessions and gear, finds a helmet past its check date and a private without a French-speaking instructor, and puts each fix behind its own confirm.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>Works within the asking user&apos;s role</Bullet>
                  <Bullet>Risk level shown on every proposed action</Bullet>
                  <Bullet>Runs on Anthropic, OpenAI or Ollama models</Bullet>
                </ul>
                <Link href="/ai-copilot" className="link mt-6 inline-block">
                  AI Copilot →
                </Link>
              </>
            }
            logsIntro={
              <>
                <p className="num text-sm font-semibold text-accent">The audit log</p>
                <h3 className="mt-3 text-[28px] font-bold leading-tight md:text-[36px]">Every AI action, with who confirmed it.</h3>
                <p className="mt-4 text-[17px] leading-7 text-ink-2">
                  Confirm a card above and it appears here. Reversible scheduling actions can be undone, and the undo is written as its own row, so history is never deleted.
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  <Bullet>Copilot, MCP and staff actions in one log</Bullet>
                  <Bullet>Undo where the action is reversible</Bullet>
                  <Bullet>Role setting decides who sees revenue in AI answers</Bullet>
                </ul>
                <Link href="/security" className="link mt-6 inline-block">
                  Security →
                </Link>
              </>
            }
          />
        </div>
      </section>

      {/* 04 AI ANGLE: MCP transcript + revocable token */}
      <section id="mcp" className="relative overflow-hidden bg-obsidian py-20 text-white md:py-[120px]" aria-labelledby="mcp-band-title">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent-2/20 blur-[120px]" aria-hidden="true" />
        <div className="container-rh relative grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">✦ Station 5 · MCP</span>
            <h2 id="mcp-band-title" className="section-title mt-5">
              Ask Claude or ChatGPT about your own day.
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-white/70">
              Connect your own assistant to your RidgeHQ account over MCP with a scoped token. It reads today&apos;s brief, bookings and availability. Revoke the token and the access stops.
            </p>
            <ul className="mt-6 space-y-2.5 text-[14px] text-white/75">
              {[
                "Scoped to a staff role, revocable at any time",
                "Everyday scheduling changes are confirmed before they run",
                "No booking, cancellation or refund actions over MCP",
                "Grow and Scale plans, with a RidgeHQ account",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-[#86efac]" aria-hidden="true">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/docs" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              MCP setup guide →
            </Link>
          </div>

          <McpToken />
        </div>
      </section>

      {/* 05 PUBLIC FACTS SHEET */}
      <section className="py-16 md:py-24" aria-labelledby="facts-title">
        <div className="container-rh">
          <FactsChecklist
            intro={
              <div className="max-w-[640px]">
                <span className="eyebrow">For your website</span>
                <h2 id="facts-title" className="section-title mt-4">
                  The facts every answer needs.
                </h2>
                <p className="section-lead">If a parent would ask it, write it on your own site in a plain sentence. Tick what&apos;s already there.</p>
              </div>
            }
          />
        </div>
      </section>

      {/* 06 FAQ */}
      <section className="bg-soft py-16 md:py-24" aria-labelledby="faq-title">
        <div className="container-rh grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 id="faq-title" className="section-title">
                Questions about AI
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
            <details className="group py-5" open>
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold">
                {faqs[0].question}
                <FaqIcon />
              </summary>
              <p className="mt-3 text-ink-2">{faqs[0].answer}</p>
            </details>
            <details className="group py-5">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold">
                {faqs[1].question}
                <FaqIcon />
              </summary>
              <p className="mt-3 text-ink-2">{faqs[1].answer}</p>
            </details>
            <details className="group py-5">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold">
                {faqs[2].question}
                <FaqIcon />
              </summary>
              <p className="mt-3 text-ink-2">
                Yes. RidgeHQ supports MCP, so you can connect your own assistant to your account and ask for today&apos;s brief, bookings or availability, with everyday scheduling changes confirmed before they run. It requires the Grow or Scale plan; see{" "}
                <Link href="/docs" className="link">
                  the MCP guide
                </Link>
                .
              </p>
            </details>
            <details className="group py-5">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold">
                {faqs[3].question}
                <FaqIcon />
              </summary>
              <p className="mt-3 text-ink-2">{faqs[3].answer}</p>
            </details>
            <details className="group py-5">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold">
                {faqs[4].question}
                <FaqIcon />
              </summary>
              <p className="mt-3 text-ink-2">{faqs[4].answer}</p>
            </details>
          </div>
        </div>
      </section>

      {/* 07 CHAPTER NAV + GO DEEPER + FINAL CTA */}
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
                <Link href="/solutions/ski-schools/morning-assignment" className={chapterCard}>
                  <span className="num text-[12px] text-accent">02 — Run</span>
                  <span className="mt-1 text-[15px] font-semibold">Morning assignment</span>
                </Link>
              </li>
              <li>
                <Link href="/solutions/ski-schools/no-shows" className={chapterCard}>
                  <span className="num text-[12px] text-accent">03 — Keep</span>
                  <span className="mt-1 text-[15px] font-semibold">No-shows</span>
                </Link>
              </li>
              <li>
                <Link href={PATH} aria-current="page" className="flex min-h-11 h-full flex-col rounded-xl border-2 border-ink bg-bg p-4">
                  <span className="num text-[12px] text-ink-3">04 — Be found</span>
                  <span className="mt-1 text-[15px] font-semibold">AI-ready</span>
                  <span className="mt-1 text-[12px] text-ink-3">You are here</span>
                </Link>
              </li>
            </ol>
          </nav>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <span className="font-semibold text-ink-2">Go deeper:</span>
            <Link href="/solutions/ski-schools" className="link">
              Ski school software
            </Link>
            <Link href="/ai-copilot" className="link">
              AI Copilot
            </Link>
            <Link href="/ai-copilot" className="link">
              Automate
            </Link>
            <Link href="/docs" className="link">
              MCP guide
            </Link>
            <Link href="/security" className="link">
              Security
            </Link>
          </p>

          <div className="relative mt-12 grid items-center gap-10 overflow-hidden rounded-2xl bg-obsidian p-8 text-white md:p-12 lg:grid-cols-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/30 blur-[100px]" aria-hidden="true" />
            <div className="relative lg:col-span-6">
              <h2 id="cta-title" className="section-title">
                20 minutes on your own numbers.
              </h2>
              <p className="mt-4 text-white/70">Bring your self-check score. We&apos;ll show the Copilot and MCP on a ski school day built from your lessons.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book-demo" className="btn-cta tap">
                  Book a Demo
                </Link>
                <Link href="/solutions/ski-schools/playbook" className="btn-ghost-dark tap">
                  Back to the playbook
                </Link>
              </div>
            </div>
            <div className="relative lg:col-span-6" aria-hidden="true">
              <div data-theme="light" className="rounded-xl border border-white/10 bg-white p-4 text-app-text">
                <div className="flex items-center justify-between gap-3 rounded-md bg-st-success/10 px-3 py-2.5 text-[13px] text-st-success-text">
                  <span>
                    ✓ <code>block_gear_for_maintenance</code> done. #KH-08 out until 22 Dec.
                  </span>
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
