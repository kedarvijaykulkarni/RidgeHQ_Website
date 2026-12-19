import Image from "next/image";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { CTASection } from "@/components/marketing/CTASection";
import { PageFaq } from "@/components/marketing/PageFaq";
import { PageHero } from "@/components/marketing/PageHero";
import { CommissionCalculator } from "@/components/marketing/pricing/CommissionCalculator";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import type { FAQ } from "@/lib/config/faq";
import {
  designPartnerPilot,
  formatEur,
  oneTimeServices,
  planFeatureGroups,
  planPriceSummary,
  plans,
  type PlanCell,
} from "@/lib/config/plans";
import { pageSeo } from "@/lib/config/seo";
import { softwareOfferJsonLd } from "@/lib/softwareApplicationJsonLd";

export const metadata = {
  ...pageSeo("/pricing"),
  title: "Pricing: Starter, Grow & Scale Plans",
  description:
    "RidgeHQ pricing: Starter €49, Grow €89 and Scale €149 a month, with 0% platform commission on direct bookings. Every plan starts with a demo.",
};

const pilotTerms = `${formatEur(designPartnerPilot.monthlyPrice)} a month for ${designPartnerPilot.days} days with Grow features, then ${formatEur(designPartnerPilot.thenMonthlyPrice)} a month`;

const faqs: FAQ[] = [
  {
    question: "How much does RidgeHQ cost?",
    answer: `${planPriceSummary}, billed monthly in euros. Fees are exclusive of applicable taxes, and your payment processor's own fees are separate.`,
  },
  {
    question: "Do you take a commission on bookings?",
    answer:
      "No. RidgeHQ charges 0% platform commission on your direct website bookings, on every plan. If a partner or reseller brings you a booking, the commission you agreed with that partner still applies.",
  },
  {
    question: "Which plans include the AI Copilot?",
    answer:
      "Grow and Scale. Starter doesn't include the AI Copilot or connecting Claude and ChatGPT over MCP. Both plans have a monthly AI allowance, which we go through with you in the demo.",
  },
  {
    question: "Can I sign up without a demo?",
    answer:
      "No. Every plan is sold through a demo, so your account is set up with you. There is no self-service signup and no free plan.",
  },
  {
    question: "What is the Design Partner pilot?",
    answer: `A separate offer for a small group of operators who help shape the product: ${pilotTerms}. The later price is agreed before you start.`,
  },
  {
    question: "Can I cancel?",
    answer:
      "Yes, at any time. Cancellation takes effect at the end of the current billing period, and partial months aren't refunded except where the law requires it. The terms page has the full wording.",
  },
  {
    question: "Are there limits on each plan?",
    answer:
      "Yes. Plans differ in how many staff accounts, gear items, and boats or vehicles they cover. Tell us your numbers in the demo and we'll tell you which plan fits.",
  },
];

function Cell({ value }: { value: PlanCell }) {
  if (typeof value === "string") return <>{value}</>;
  const Icon = value ? Check : Minus;
  return (
    <>
      <Icon className={`h-5 w-5 ${value ? "text-ok" : "text-ink-3"}`} aria-hidden />
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </>
  );
}

export default function PricingPage() {
  return (
    <div className="flex w-full flex-col">
      <StructuredData data={softwareOfferJsonLd()} />
      <PageHero
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Pricing", href: "/pricing" }]} />}
        eyebrow="Pricing"
        title="Simple pricing for real operators."
        lead={
          <p>
            Three flat monthly plans, with 0% platform commission on the bookings your own website makes. Every plan starts with a
            demo set up for your operation.
          </p>
        }
      />

      <section className="pb-16 md:pb-24" aria-labelledby="plans-title">
        <div className="container-rh">
          <h2 id="plans-title" className="sr-only">
            Plans
          </h2>
          <ul className="grid gap-5 lg:grid-cols-3 lg:items-stretch [&>*]:min-w-0">
            {plans.map((p) => (
              <li
                key={p.id}
                className={`card relative flex flex-col p-6 md:p-8 ${p.recommended ? "ring-2 ring-accent shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] lg:-translate-y-2" : ""}`}
              >
                {p.recommended ? (
                  <span className="absolute -top-3 left-6 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-bg">
                    Recommended
                  </span>
                ) : null}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-2">{p.audience}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="num text-4xl font-bold">{formatEur(p.monthlyPrice)}</span>
                  <span className="text-sm text-ink-2">a month</span>
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-ink-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-ok" aria-hidden />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link
                    href="/book-demo"
                    className={`${p.recommended ? "btn-cta" : "btn-ghost"} tap w-full`}
                    aria-label={`Book a Demo for the ${p.name} plan`}
                  >
                    Book a Demo
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-ink-2">
            Billed monthly in euros, excluding applicable taxes. Payment processor fees are separate.
          </p>

          <div className="card mt-10 flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-[680px]">
              <h3 className="text-lg font-bold">Design Partner pilot</h3>
              <p className="mt-2 text-ink-2">
                {pilotTerms}. For a small group of operators who run real days on RidgeHQ and tell us what works.
              </p>
            </div>
            <Link href="/design-partners" className="btn-ghost tap shrink-0">
              About the pilot
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" aria-labelledby="flat-title">
        <div className="container-rh grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <span className="eyebrow">What 0% means</span>
            <h2 id="flat-title" className="section-title mt-4">
              Your growth shouldn&rsquo;t raise your software bill.
            </h2>
            <p className="section-lead mt-4">
              A per-booking fee grows with every sale your own marketing earns. A flat plan doesn&rsquo;t. Put in your numbers and
              see the difference over a year, with the plan itself counted.
            </p>
            <figure className="relative mt-8 aspect-[3/2] overflow-hidden rounded-xl">
              <Image
                src="/images/photos/PRICING-P2.webp"
                alt="Divers kit up on the boat deck as the morning trip heads out."
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
          <div className="lg:col-span-7">
            <CommissionCalculator />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="compare-title">
        <div className="container-rh">
          <h2 id="compare-title" className="section-title">
            Compare every plan
          </h2>
          <div
            className="relative mt-8 overflow-x-auto rounded-xl border border-line bg-bg"
            role="region"
            aria-label="Plan comparison"
            tabIndex={0}
          >
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">What Starter, Grow and Scale each include</caption>
              <thead>
                <tr className="border-b border-line bg-soft">
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className="px-5 py-4 font-semibold">
                      {p.name}
                      <span className="num block font-normal text-ink-2">{formatEur(p.monthlyPrice)} a month</span>
                    </th>
                  ))}
                </tr>
              </thead>
              {planFeatureGroups.map((g) => (
                <tbody key={g.group} className="border-b border-line last:border-0">
                  <tr>
                    <th scope="rowgroup" colSpan={4} className="px-5 pb-2 pt-6 font-semibold text-accent">
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.feature} className="border-t border-line">
                      <th scope="row" className="px-5 py-3 font-medium">
                        {r.feature}
                      </th>
                      {plans.map((p) => (
                        <td key={p.id} className="px-5 py-3 text-ink-2">
                          <Cell value={r.cells[p.id]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>

          <h2 className="section-title mt-16">One-time services</h2>
          <p className="section-lead mt-4">Optional, and invoiced separately from your plan.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {oneTimeServices.map((s) => (
              <li key={s.name} className="card p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-bold">{s.name}</h3>
                  <span className="num text-xl font-bold">{formatEur(s.price)}</span>
                </div>
                <p className="mt-2 text-[15px] text-ink-2">{s.includes}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-2">Founder onboarding is included in the Design Partner pilot.</p>
        </div>
      </section>

      <PageFaq className="bg-soft" heading="Pricing questions" faqs={faqs} />

      <section className="py-16 md:py-24" aria-labelledby="enquiry-title">
        <div className="container-rh">
          <h2 id="enquiry-title" className="section-title text-center">
            Not sure which plan fits?
          </h2>
          <div className="mt-10">
            <CustomLeadForm
              title="Pricing Enquiry"
              description="Tell us about your operation and we'll say which plan fits."
              buttonText="Ask about pricing"
            />
          </div>
        </div>
      </section>

      <CTASection
        headline="Find the plan that fits your season."
        description="A demo set up with your activities, and a straight answer on which plan you need."
        secondaryCtaText="Become a design partner"
        secondaryCtaHref="/design-partners"
      />
    </div>
  );
}
