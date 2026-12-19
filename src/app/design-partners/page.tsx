import { LeadPageHero } from "@/components/marketing/LeadPageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { PageFaq } from "@/components/marketing/PageFaq";
import { designPartnerPilot, formatEur } from "@/lib/config/plans";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/design-partners"),
  title: "Design Partner Program",
  description: "Join RidgeHQ's Founding Operator Pilot: founder-led onboarding, data migration help, regular feedback calls and early influence over the workflows you use.",
};

// Programme terms from the Brain vault's public-page-source-brief.md §5 and
// business-context.md; the price is DECISIONS.md #166, from plans.ts.
const steps = [
  { title: "Apply", detail: "Tell us about your operation below — what you run, how many staff and bookings, and the tools you use today." },
  { title: "Talk it through", detail: "A conversation with the founder about where your day goes wrong and whether RidgeHQ is a fit right now. If it isn't, we'll say so." },
  { title: "Set up together", detail: "Founder-led onboarding: your activities, staff, gear, and customers set up with you, with help bringing existing data across." },
  { title: "Shape the product", detail: "Regular feedback calls while you run real days on RidgeHQ. What you find becomes the roadmap." },
];

const faqs = [
  {
    question: "Who is the Design Partner Program for?",
    answer:
      "Owner-operated and growing activity businesses that need more than a booking button — typically with staff to schedule, gear to rent or allocate, waivers or certifications to track, and partners or agents who send bookings. Dive centers and watersports operators are the first focus.",
  },
  {
    question: "What do design partners get?",
    answer:
      "Founder-led onboarding, help migrating your existing data, regular feedback calls, early pricing access, and a direct line into what gets built next.",
  },
  {
    question: "What do you expect from a design partner?",
    answer:
      "Running real operational days on RidgeHQ and giving structured, honest feedback about what works and what doesn't. That feedback is the point of the programme.",
  },
  {
    question: "How much does it cost?",
    answer:
      `${formatEur(designPartnerPilot.monthlyPrice)} a month for ${designPartnerPilot.days} days with Grow features, then ${formatEur(designPartnerPilot.thenMonthlyPrice)} a month. Both prices are agreed before you start, and founder onboarding is included.`,
  },
  {
    question: "Is RidgeHQ only for dive centers?",
    answer:
      "No. Dive centers are the first focus, but RidgeHQ also runs surf, kite, sailing, and windsurf schools, ski schools, outdoor and whitewater operators, resorts, camps, and rental and tour businesses.",
  },
];

const BULLET = "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent";

export default function DesignPartnersPage() {
  return (
    <div className="flex w-full flex-col">
      <LeadPageHero
        breadcrumbs={<PageBreadcrumbs className="mb-6" trail={[{ label: "Design Partners", href: "/design-partners" }]} />}
        eyebrow="Founding Operator Pilot"
        title="Design Partner Program"
        lead={
          <p>
            RidgeHQ runs bookings, scheduling, staff, gear, and payments for dive centers, surf schools, and other activity businesses in one system. We&rsquo;re onboarding a small group of operators before the broad launch and working with each one directly &mdash; apply below.
          </p>
        }
        form={<CustomLeadForm />}
      >
        <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-ink-3">What to expect</h2>
        <ul className="mt-3 space-y-2 text-[15px] text-ink-2">
          {["Founder-led onboarding", "Help migrating your existing data", "Regular feedback calls and early influence over the roadmap", "Early pricing access"].map((t) => (
            <li key={t} className="flex gap-3">
              <span className={BULLET} aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-ink-3">Who we&rsquo;re looking for</h2>
        <ul className="mt-3 space-y-2 text-[15px] text-ink-2">
          {[
            "Operators with real scheduling, staff, and gear coordination to do",
            "Willing to provide structured, honest feedback",
            "Open to trying AI Copilot workflows, with confirmation on every change",
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <span className={BULLET} aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </LeadPageHero>

      <section className="bg-soft py-16 md:py-24" aria-labelledby="why-title">
        <div className="container-rh">
          <div className="max-w-[760px]">
            <h2 id="why-title" className="section-title">
              Why a design partner programme
            </h2>
            <p className="section-lead mt-4">
              Activity businesses lose hours every week being the link between a booking widget, a
              spreadsheet, a whiteboard, and a group chat. RidgeHQ is built to remove that work &mdash; and
              the fastest way to get it right is to build it alongside operators running real days, rather
              than guessing from the outside. A small group means every partner works with the founder
              directly.
            </p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.title} className="card p-6">
                <p className="num text-sm font-semibold text-accent">Step {i + 1}</p>
                <h3 className="mt-2 font-semibold">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{st.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PageFaq faqs={faqs} className="border-t border-border" />
    </div>
  );
}
