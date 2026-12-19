import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { marketingConfig } from "@/lib/config/marketing";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { pageSeo } from "@/lib/config/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import { softwareOfferJsonLd } from "@/lib/softwareApplicationJsonLd";

export const metadata = {
  ...pageSeo("/pricing"),
  title: "Pricing & SaaS Plans",
  description: "Predictable monthly SaaS subscription for the RidgeHQ software app with 0% platform commission on direct website bookings.",
};

export default function PricingPage() {
  const isPilot = marketingConfig.pricingMode === 'pilot';

  const plan = isPilot ? "Founding Operator Pilot" : "Standard Plan";

  return (
    <div className="flex w-full flex-col">
      <StructuredData data={softwareOfferJsonLd()} />
      <section className="relative pb-10 pt-10 md:pb-14 md:pt-16" aria-labelledby="pricing-h1">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="grid-texture absolute inset-0" />
        </div>
        <div className="container-rh relative">
          <PageBreadcrumbs className="mb-6" trail={[{ label: "Pricing", href: "/pricing" }]} />
          <div className="max-w-[760px]">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true" />
              Predictable Pricing
            </span>
            <h1 id="pricing-h1" className="mt-5 text-[38px] font-extrabold leading-[1.05] md:text-[56px] md:leading-[1.04]">
              Transparent subscription. Zero direct booking fees.
            </h1>
            <p className="mt-5 text-[17px] leading-7 text-ink-2">
              We charge {marketingConfig.commissionRateDirectBookings} platform commission on your direct website bookings. You only pay your standard payment gateway fees (like Stripe) and our predictable monthly subscription.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24" aria-labelledby="plan-title">
        <div className="container-rh grid items-start gap-10 lg:grid-cols-12 [&>*]:min-w-0">
          <article className="card p-6 ring-2 ring-accent shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-8 lg:col-span-7">
            <h2 id="plan-title" className="text-2xl font-bold">
              {plan}
            </h2>
            <p className="mt-3 text-ink-2">
              {isPilot
                ? "We are currently accepting a limited number of operators into our private paid pilot program."
                : "Everything you need to run your daily operations from one connected platform."}
            </p>
            <ul className="mt-6 space-y-3 text-[15px]">
              {[
                "Full access to the Activity Business OS",
                `${marketingConfig.commissionRateDirectBookings} platform commission on direct bookings`,
                "Integrated AI Copilot",
                "Direct founder onboarding and support",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-2">
              Want to run RidgeHQ from Claude, ChatGPT, or Claude Code too? See{" "}
              <Link href="/docs" className="link-inline">
                how to connect an AI assistant
              </Link>
              .
            </p>
            <Link href="/book-demo" className="btn-cta tap mt-8 w-full">
              {isPilot ? "Request Pilot Pricing" : "Get Started"}
            </Link>
          </article>

          <div className="lg:col-span-5 lg:pt-4">
            <h2 className="section-title">Why we do this</h2>
            <p className="mt-4 leading-relaxed text-ink-2">
              Many platforms promise low monthly fees but take 1.5% to 3% of your gross revenue for every online booking. When your business scales, your software cost skyrockets.
            </p>
            <p className="mt-4 leading-relaxed text-ink-2">
              We believe you shouldn&rsquo;t be penalized for your own marketing success. RidgeHQ connects your operations with a predictable SaaS subscription, leaving your revenue margins intact.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" aria-labelledby="enquiry-title">
        <div className="container-rh">
          <h2 id="enquiry-title" className="section-title text-center">
            Pricing Enquiry
          </h2>
          <div className="mt-10">
            <CustomLeadForm
              title="Pricing Enquiry"
              description="Get a tailored quote based on your operational volume."
              buttonText="Request Pricing"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
