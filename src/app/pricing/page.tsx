import { Check, Minus } from "lucide-react";
import Link from "next/link";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { CommissionCalculator } from "@/components/marketing/pricing/CommissionCalculator";
import { CommissionStrip } from "@/components/marketing/pricing/CommissionStrip";
import { DesignPage } from "@/components/site/DesignPage";
import { StackTable } from "@/components/site/StackTable";
import { IndustryCopilot } from "@/components/widgets/IndustryCopilot";
import { pilotTerms, pricingPage } from "@/content/pricing";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";
import { formatEur, planFeatureGroups, plans, type PlanCell } from "@/lib/config/plans";
import { pageMeta } from "@/lib/config/seo";
import { softwareOfferJsonLd } from "@/lib/softwareApplicationJsonLd";

export const metadata = pageMeta({ path: pricingPage.path, ...pricingPage.meta });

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

function Plans() {
  return (
    <section id="plans" className="scroll-mt-20 pb-16 md:pb-24" aria-labelledby="plans-title">
      <div className="container-rh">
        <h2 id="plans-title" className="text-center text-[28px] leading-tight font-bold md:text-[36px]">
          Plans
        </h2>
        <p className="mt-3 text-center text-ink-2">Billed monthly in euros, excluding applicable taxes. Payment processor fees are separate.</p>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3 lg:items-stretch [&>*]:min-w-0">
          {plans.map((p) => (
            <li
              key={p.id}
              className={`card relative flex flex-col p-6 md:p-8 ${p.recommended ? "shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] ring-2 ring-accent lg:-translate-y-2" : ""}`}
            >
              {p.recommended ? <span className="absolute -top-3 left-6 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-bg">Recommended</span> : null}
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
                {p.id === "starter" ? (
                  <li className="flex gap-3">
                    <Minus className="mt-0.5 h-5 w-5 shrink-0 text-ink-3" aria-hidden />
                    <span>No AI Copilot or MCP</span>
                  </li>
                ) : null}
              </ul>
              <div className="mt-auto pt-8">
                <Link href="/book-demo" className={`${p.recommended ? "btn-cta" : "btn-ghost"} tap w-full`} aria-label={`Book a Demo for the ${p.name} plan`}>
                  Book a Demo
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <CommissionStrip />
        <div className="card mt-5 flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-[680px]">
            <h3 className="text-lg font-bold">Design Partner pilot</h3>
            <p className="mt-2 text-ink-2">{pilotTerms}. For a small group of operators who run real days on RidgeHQ and tell us what works.</p>
          </div>
          <Link href="/design-partners" className="btn-ghost tap shrink-0">
            About the pilot
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <DesignPage
      content={pricingPage}
      jsonLd={softwareOfferJsonLd()}
      intro={<Plans />}
      visuals={{
        commission: <CommissionCalculator />,
        ai: <IndustryCopilot demo={diveCentersDemo} />,
        compare: (
          <StackTable
            label="What Starter, Grow and Scale each include"
            narrowCells
            cellLabels={["Starter", "Grow", "Scale"]}
            head={[
              "Feature",
              ...plans.map((p) => (
                <span key={p.id}>
                  {p.name}
                  <span className="num block font-normal text-ink-2">{formatEur(p.monthlyPrice)} a month</span>
                </span>
              )),
            ]}
            groups={planFeatureGroups.map((g) => ({
              title: g.group,
              rows: g.rows.map((r) => ({ name: r.feature, cells: plans.map((p) => <Cell key={p.id} value={r.cells[p.id]} />) })),
            }))}
          />
        ),
      }}
    >
      <section className="bg-soft py-16 md:py-24" aria-labelledby="enquiry-title">
        <div className="container-rh">
          <h2 id="enquiry-title" className="section-title text-center">
            Not sure which plan fits?
          </h2>
          <div className="mt-10">
            <CustomLeadForm source="pricing" title="Pricing enquiry" description="Tell us about your operation and we'll say which plan fits." buttonText="Ask about pricing" />
          </div>
        </div>
      </section>
    </DesignPage>
  );
}
