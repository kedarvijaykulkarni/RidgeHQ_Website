import { CallLine } from "@/components/site/CallLinks";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CommissionSavings } from "@/components/home/CommissionSavings";
import { HomeConditions, HomeCopilot, HomeDemo, HomeGear, HomeLog, HomePlanner, HomeRegister } from "@/components/home/HomeDemo";
import { IndustryTabs } from "@/components/home/IndustryTabs";
import { YouTubeEmbed } from "@/components/marketing/YouTubeEmbed";
import { StructuredData } from "@/components/seo/StructuredData";
import { ArrowLink, Bullets, ConfirmedAction, Eyebrow, FaqSection, FinalCta, Photo, Story } from "@/components/site/blocks";
import { AppBadge } from "@/components/widgets/app";
import { generalFaqs } from "@/lib/config/faq";
import { homeTitle, pageMeta } from "@/lib/config/seo";
import { homeVideo } from "@/lib/config/videos";
import { softwareApplicationJsonLd } from "@/lib/softwareApplicationJsonLd";
import { videoObjectJsonLd } from "@/lib/videoObjectJsonLd";
import { webPageJsonLd } from "@/lib/webPageJsonLd";

const description =
  "Activity booking software that runs the whole day: sessions, staff, gear, boats, payments and weather on one plan. 0% commission on direct bookings.";

export const metadata: Metadata = pageMeta({ path: "/", title: homeTitle, description });

const INTEGRATIONS = [
  ["Booking widget", "Your website"],
  ["Anthropic · OpenAI · Ollama", "Copilot models"],
  ["Claude & ChatGPT", "MCP"],
  ["Stormglass", "Marine weather"],
  ["Email delivery", "Confirmations"],
  ["iCal feed", "Calendars"],
] as const;

const FACTS = [
  ["Design Partner pilot", "Now onboarding"],
  ["Industries", "12 activity verticals"],
  ["Integrations", `${INTEGRATIONS.length} live today`],
  ["Security", "Data isolated per business"],
] as const;

function KeyFacts({ className }: { className: string }) {
  return (
    <ul className={`${className} flex-wrap gap-2 text-xs font-medium text-ink-2`} aria-label="Key facts">
      {[
        ["text-ok-text", "0% direct booking commission"],
        ["text-accent", "AI asks before risky changes"],
        ["text-accent-2", "Works with Claude & ChatGPT (MCP)"],
      ].map(([tone, label]) => (
        <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5">
          <span className={tone} aria-hidden="true">
            ●
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <HomeDemo>
      <StructuredData data={webPageJsonLd({ path: "/", name: homeTitle, description })} />
      <StructuredData data={softwareApplicationJsonLd()} />
      <StructuredData data={videoObjectJsonLd(homeVideo)} />

      <section className="relative overflow-hidden pt-10 pb-14 md:pt-20 md:pb-20">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-rh relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <Eyebrow>Activity booking &amp; scheduling software</Eyebrow>
            <h1 className="mt-5 text-[38px] leading-[1.05] font-extrabold md:text-[56px] md:leading-[1.04]">
              Boats, gear, staff and weather. <span className="text-gradient">One plan for the day.</span>
            </h1>
            <p className="mt-5 text-[17px] leading-7 text-ink-2">
              RidgeHQ connects every booking to the session your team works from, the kit it needs and the conditions on the
              water, so you stop being the API between five tools.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/book-demo" className="btn-cta tap">
                Book a Demo <span aria-hidden="true">→</span>
              </Link>
              <Link href="/design-partners" className="btn-ghost tap">
                Become a design partner
              </Link>
            </div>
            <p className="mt-3 text-sm text-ink-3">A live demo, set up with your own activities and gear.</p>
            <CallLine className="mt-1" />
            <KeyFacts className="mt-6 hidden sm:flex" />
          </div>
          <div className="lg:col-span-7">
            <HomePlanner />
            <KeyFacts className="mt-6 flex sm:hidden" />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-bg py-6" aria-label="Facts">
        <dl className="container-rh grid grid-cols-2 gap-x-6 gap-y-4 text-sm md:grid-cols-4">
          {FACTS.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs tracking-wider text-ink-3 uppercase">{k}</dt>
              <dd className="mt-0.5 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pt-20 pb-4 text-center md:pt-24">
        <div className="container-rh">
          <h2 className="section-title">
            Your operation is connected.
            <br className="hidden sm:block" /> Your tools aren&rsquo;t.
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[17px] leading-7 text-ink-2">
            When bookings, the front desk, schedules, gear and reporting behave like separate businesses, you spend the day
            copying between them. RidgeHQ is activity management software with one operational core, in three parts.
          </p>
        </div>
      </section>

      <Story
        step="01 — Manage"
        title="Every kit set, boat and instructor on one board."
        body="Gear is tracked by unit and size, so a booking reserves the actual BCD, not a number in a spreadsheet. Anything out for service leaves availability until it's back."
        bullets={[
          "Unit-level gear with sizes and service dates",
          "Boats, pools and rooms as bookable resources",
          "Instructor overlaps refused before they happen",
        ]}
        link={{ href: "/platform/manage", label: "Explore Manage" }}
        visual={
          <div className="relative">
            <Photo
              src="HOME-P1.webp"
              alt="An instructor takes a numbered BCD off the kit room rack before the morning dives."
              className="aspect-[16/7]"
            />
            <div className="relative -mt-8 sm:mx-4">
              <HomeGear />
            </div>
          </div>
        }
      />

      <Story
        flip
        step="02 — Sell"
        title="Desk and website sell from the same seats."
        body="A walk-in at the counter and a guest on your website draw from one availability count, so the boat never oversells. Direct bookings carry no platform commission."
        bullets={[
          "POS basket with dives, rentals and retail on one ticket",
          "Booking widget on your own site, synced live",
          "Daily close with revenue by origin",
        ]}
        link={{ href: "/platform/sell", label: "Explore Sell" }}
        visual={<HomeRegister />}
      />

      <Story
        className="bg-soft py-14 md:py-20"
        step="03 — Automate"
        title="The routine runs itself. You approve what matters."
        body="Confirmations, waivers and manifests come from the same booking data. Conditions checks flag sessions before your team does, and the Copilot proposes the fix."
        bullets={[
          "Online orders confirm on successful payment",
          "Per-participant digital waivers, built in",
          "Manifests from confirmed divers, certs and sizes",
        ]}
        link={{ href: "/platform/automate", label: "Explore Automate" }}
        visual={
          <div>
            <Photo src="HOME-P3.webp" alt="An instructor checks a phone on the dive boat deck while divers kit up at sunset." />
            <p className="mt-4 text-right">
              <span className="demo-badge">Demo data</span>
            </p>
            <ul data-theme="light" className="mt-2 space-y-2 text-[13px] text-app-text" aria-label="Automation results, demo data">
              {(
                [
                  ["success", "Done", "Order #1043 confirmed on payment"],
                  ["info", "Sent", "Waiver link to 4 participants"],
                  ["warning", "Flag", "Sunset dive: wind 16 kn > 15 kn limit"],
                ] as const
              ).map(([tone, label, text]) => (
                <li key={label} className="flex items-center gap-3 rounded-lg border border-app-border bg-white px-3 py-2.5">
                  <AppBadge tone={tone}>{label}</AppBadge>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section id="ai" className="relative overflow-hidden bg-obsidian py-20 text-white md:py-[120px]" aria-labelledby="ai-title">
        <div
          className="pointer-events-none absolute -top-40 left-1/3 h-[480px] w-[480px] rounded-full bg-accent-2/30 blur-[120px]"
          aria-hidden="true"
        />
        <div className="container-rh relative">
          <div className="max-w-[720px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
              <span aria-hidden="true">✦</span> AI Operations
            </span>
            <h2 id="ai-title" className="section-title mt-5">
              AI that works inside the operation, <span className="text-white/60">and waits for your yes.</span>
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-white/70">
              The Copilot reads the live day: bookings, gear, staff and conditions. It proposes actions. Medium- and high-risk
              actions wait for your confirm, and every action is logged.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-12 [&>*]:min-w-0">
            <HomeCopilot className="lg:col-span-7" />
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="card-dark p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold">Your assistant, over MCP</h3>
                  <span className="demo-badge-dark text-white/70">Demo data</span>
                </div>
                <div className="mt-4 space-y-2 rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-[12px] leading-5 [overflow-wrap:anywhere]">
                  <p>
                    <span className="text-white/60">You:</span> How many divers on tonight&rsquo;s boat?
                  </p>
                  <p className="text-indigo-300">→ list_today_sessions()</p>
                  <p className="text-indigo-300">→ check_availability(session=&quot;Night Dive&quot;)</p>
                  <p>
                    <span className="text-white/60">Assistant:</span> 9 divers on the Night Dive; 1 seat left.
                  </p>
                </div>
                <p className="mt-3 text-[13px] leading-6 text-white/70">
                  Works with Claude, ChatGPT and Claude Code. The token carries a staff role, can be revoked, and comes with the
                  Grow and Scale plans.{" "}
                  <Link href="/docs" className="font-semibold text-white underline underline-offset-4">
                    MCP guide
                  </Link>
                </p>
              </div>
              <HomeLog />
              <div className="card-dark overflow-hidden">
                <YouTubeEmbed video={homeVideo} />
                <div className="p-4">
                  <h3 className="font-semibold">See the Copilot run a dive center&rsquo;s schedule</h3>
                  <p className="mt-1 text-sm text-white/70">One-minute video · every change confirmed</p>
                </div>
              </div>
            </div>
          </div>
          <Link
            href="/ai-copilot"
            className="mt-8 inline-flex min-h-11 items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            Everything the Copilot can do <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-24" aria-labelledby="conditions-title">
        <Image src="/images/photos/HOME-P4.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div
          className="absolute inset-0 bg-bg/90 lg:bg-transparent lg:bg-linear-to-r lg:from-bg/0 lg:via-bg/85 lg:via-55% lg:to-bg"
          aria-hidden="true"
        />
        <div className="container-rh relative grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="lg:order-2 lg:col-span-5">
            <Eyebrow>Conditions-aware scheduling</Eyebrow>
            <h2 id="conditions-title" className="section-title mt-4">
              Plan with the sea in view.
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-ink-2">
              Tide, wind and swell sit next to your schedule. Set your own limits per activity, and any session outside them is
              flagged before the boat leaves the pier.
            </p>
            <Bullets items={["Thresholds per activity: wind, swell, tide", "You decide: confirm, move or reschedule"]} />
            <ArrowLink href="/integrations">Stormglass integration</ArrowLink>
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <HomeConditions />
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" aria-labelledby="ind-title">
        <div className="container-rh">
          <h2 id="ind-title" className="section-title max-w-[640px]">
            Built for the way your day actually runs.
          </h2>
          <p className="mt-3 max-w-[640px] text-ink-2">
            Twelve activity verticals, each with its own workflow from booking to close.{" "}
            <Link href="/solutions" className="link">
              See all industries
            </Link>
          </p>
          <IndustryTabs />
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="calc-title">
        <div className="container-rh grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <Eyebrow>Pricing</Eyebrow>
            <h2 id="calc-title" className="section-title mt-4">
              <span className="num">0%</span> commission on your direct bookings.
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-ink-2">
              A predictable subscription, and no cut of the bookings your own marketing earns. See what a per-booking fee would
              cost you in a year.
            </p>
            <div className="mt-4 flex flex-col items-start">
              <ArrowLink href="/pricing" className="">
                See plans and pricing
              </ArrowLink>
              <ArrowLink href="/compare" className="">
                How commission platforms compare
              </ArrowLink>
            </div>
          </div>
          <CommissionSavings />
        </div>
      </section>

      <section className="border-y border-line bg-soft py-14" aria-labelledby="int-title">
        <div className="container-rh">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="int-title" className="text-2xl font-bold">
              Connected to the tools you already run
            </h2>
            <ArrowLink href="/integrations" className="">
              All integrations
            </ArrowLink>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {INTEGRATIONS.map(([name, kind]) => (
              <li key={name} className="card p-4">
                <p className="text-sm font-semibold">{name}</p>
                <p className="mt-0.5 text-xs text-ink-3">{kind}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-ink-3">
            <span className="text-ok-text" aria-hidden="true">
              ●
            </span>{" "}
            Live today. For online payments, ask us which gateways your country can use. PADI/SSI and accounting export are planned.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="open-title">
        <div className="container-rh">
          <h2 id="open-title" className="section-title max-w-[620px]">
            Built in the open, with operators.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["/design-partners", "◎", "Design Partner pilot", "Shape the roadmap with your own season.", "Apply to the pilot"],
              ["/security", "⛨", "Security by default", "Each business's data isolated at the database level.", "Security"],
            ].map(([href, icon, title, body, cta]) => (
              <Link key={href} href={href} className="card flex flex-col p-6 transition hover:border-accent/40">
                <span className="text-2xl text-accent" aria-hidden="true">
                  {icon}
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-ink-2">{body}</p>
                <span className="mt-auto pt-5 text-sm font-semibold text-accent">{cta} →</span>
              </Link>
            ))}
            <Link href="/book-demo" className="card flex flex-col p-6 transition hover:border-accent/40">
              <div className="flex items-center gap-4">
                <Photo src="HOME-P8.webp" alt="Kedar Vijay Kulkarni, founder of RidgeHQ" className="h-20 w-20 shrink-0" sizes="80px" />
                <div>
                  <h3 className="font-semibold">Onboarding with the founder</h3>
                  <p className="mt-1 text-sm text-ink-2">Set up alongside you, not a ticket queue.</p>
                </div>
              </div>
              <span className="mt-auto pt-5 text-sm font-semibold text-accent">Book a Demo →</span>
            </Link>
          </div>
        </div>
      </section>

      <FaqSection title="Questions operators ask" faqs={generalFaqs} />

      <FinalCta
        title="See your own day in RidgeHQ."
        body="A live demo, set up with your activities, your boats and your gear."
        aside={<ConfirmedAction tool="reschedule_session" outcome="Moved to Sun 16:00." />}
      />
    </HomeDemo>
  );
}
