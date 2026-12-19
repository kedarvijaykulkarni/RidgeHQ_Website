import { LeadPageHero } from "@/components/marketing/LeadPageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { PageFaq } from "@/components/marketing/PageFaq";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/book-demo"),
  title: "Book a RidgeHQ Demo for Your Operation",
  description: "Book a walkthrough of RidgeHQ mapped to how your activity business runs: bookings, the weekly planner, staff, gear, waivers and payments, before you commit.",
};

const covers = [
  { title: "Your booking flow", detail: "How a booking made on your website, at the desk, or by an agent lands on one order and one session, with deposits, promo codes, and waivers attached." },
  { title: "The day plan", detail: "The weekly planner by activity, staff, and trip, with overlap checks on instructor assignments and weather and tide for your spots." },
  { title: "Gear and customers", detail: "Gear tracked by unit and size, maintenance that takes kit out of service, and customer profiles with certifications and sizes." },
  { title: "Money and reporting", detail: "Payments against orders, the daily close, revenue by origin, partner commissions, and staff fees." },
  { title: "The AI Copilot", detail: "Asking about today in plain language, and making a scheduling change that waits for your confirmation." },
  { title: "What it doesn't do yet", detail: "An honest look at the gaps that matter for your operation, so there are no surprises later." },
];

const faqs = [
  {
    question: "What should I have ready for the demo?",
    answer:
      "A rough picture of a typical week: the activities you run, how many staff and boats or vehicles you schedule, the gear you rent, and the tools you use today. That lets us show the parts of RidgeHQ that matter to you.",
  },
  {
    question: "Who runs the demo?",
    answer:
      "The founder. RidgeHQ is founder-led, so you talk to the person who builds the product and can answer detailed questions about how it works.",
  },
  {
    question: "Will you show it with our own data?",
    answer:
      "The demo uses example data shaped like your kind of operation. Bringing in your own data — such as your customer list from CSV — is part of onboarding if you go ahead.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "RidgeHQ is currently onboarding operators through a paid Founding Operator Pilot rather than open self-service sign-up. The pricing page has the current terms.",
  },
];

export default function BookDemoPage() {
  return (
    <div className="flex w-full flex-col">
      <LeadPageHero
        breadcrumbs={<PageBreadcrumbs className="mb-6" trail={[{ label: "Book a Demo", href: "/book-demo" }]} />}
        eyebrow="Founder-led"
        title="Book a Demo"
        lead={
          <p>
            See how RidgeHQ can connect your bookings, schedule, gear, and team. Let us know a bit about your operation so we can tailor the conversation.
          </p>
        }
        form={
          <CustomLeadForm
            title="Book a Demo"
            description="See RidgeHQ in action and discover how it fits your operation."
            buttonText="Request Demo"
          />
        }
      />

      <section className="bg-soft py-16 md:py-24" aria-labelledby="covers-title">
        <div className="container-rh">
          <div className="max-w-[680px]">
            <h2 id="covers-title" className="section-title">
              What the demo covers
            </h2>
            <p className="section-lead mt-4">
              A demo is a working session, not a slide deck. We walk through RidgeHQ against the way your
              business actually runs a day, and focus on the parts where you lose the most time today.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {covers.map((c) => (
              <li key={c.title} className="card p-6">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageFaq faqs={faqs} className="border-t border-border" />
    </div>
  );
}
