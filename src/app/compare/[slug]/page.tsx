import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CTASection } from "@/components/marketing/CTASection";
import { pageSeo } from "@/lib/config/seo";
import { comparisons } from "@/lib/config/comparisons";
import { ComparisonTable } from "@/components/marketing/comparisons/ComparisonTable";
import { CommissionCalculator } from "@/components/marketing/pricing/CommissionCalculator";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = comparisons.find((c) => c.slug === slug);
  if (!comparison) return {};

  return {
    ...pageSeo(`/compare/${comparison.slug}`),
    title: comparison.title,
    description: comparison.metaDescription,
  };
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = comparisons.find((c) => c.slug === slug);

  if (!comparison) {
    notFound();
  }

  const { vendor } = comparison;

  return (
    <div className="flex w-full flex-col">
      <PageHero
        size="md"
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Compare", href: "/compare" }, { label: comparison.title, href: `/compare/${comparison.slug}` }]} />}
        title={comparison.heroHeadline}
        lead={<p>{comparison.heroTagline}</p>}
      >
        <p className="mt-4 text-xs text-ink-3">Last updated {comparison.lastUpdated}.</p>
      </PageHero>

      <section className="pb-16 md:pb-24">
        <div className="container-rh">
          <ComparisonTable rows={comparison.rows} categoryLabel={comparison.categoryLabel} />
          {vendor ? (
            <p className="mt-4 text-sm text-ink-2">
              The {vendor.name} column says only what its own public pages said on {vendor.checkedOn}. See the{" "}
              <a href="#sources" className="link-inline">
                sources
              </a>
              .
            </p>
          ) : null}
        </div>
      </section>

      {vendor?.percentFee ? (
        <section className="border-t border-line py-16 md:py-24" aria-labelledby="numbers-title">
          <div className="container-rh grid items-center gap-12 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-5">
              <h2 id="numbers-title" className="section-title">
                Price it on your numbers
              </h2>
              <p className="section-lead mt-4">
                The fee is set to {vendor.percentFee.rate}%, the rate {vendor.name} publishes for paying on recorded revenue. It
                doesn&rsquo;t cover {vendor.percentFee.otherOptions}, or any setup fee. With low bookings a percentage can be the
                cheaper choice, and the result will say so.
              </p>
            </div>
            <div className="lg:col-span-7">
              <CommissionCalculator defaultFee={vendor.percentFee.rate} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-soft py-16 md:py-24">
        <div className="container-rh grid gap-4 lg:grid-cols-2">
          <article className="card p-6 md:p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-ok" aria-hidden />
              {vendor ? `What ${vendor.name} does well` : "What this category does well"}
            </h2>
            <p className="mt-3 leading-relaxed text-ink-2">{comparison.categoryStrengths}</p>
          </article>
          <article className="card p-6 md:p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
              <AlertTriangle className="h-5 w-5 shrink-0 text-warning" aria-hidden />
              Where RidgeHQ currently falls short
            </h2>
            <p className="mt-3 leading-relaxed text-ink-2">{comparison.ridgehqLimitations}</p>
            {comparison.relatedToolSlug && (
              <Link href={`/tools/${comparison.relatedToolSlug}`} className="link-inline mt-4 inline-block text-sm">
                Check your own numbers: {comparison.relatedToolTitle} &rarr;
              </Link>
            )}
          </article>
          <article className="card p-6">
            <h3 className="text-lg font-bold text-ink">{vendor ? `Who should choose ${vendor.name}` : "Who should choose this category"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{comparison.whoShouldChooseCategory}</p>
          </article>
          <article className="card p-6 ring-2 ring-accent">
            <h3 className="text-lg font-bold text-ink">Who should choose RidgeHQ</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{comparison.whoShouldChooseRidgeHq}</p>
          </article>
        </div>
      </section>

      {vendor ? (
        <section id="sources" className="scroll-mt-24 py-16 md:py-20" aria-labelledby="sources-title">
          <div className="container-rh">
            <div className="max-w-3xl">
              <h2 id="sources-title" className="text-2xl font-bold">
                Sources
              </h2>
              <p className="mt-3 text-ink-2">
                {vendor.name}&rsquo;s public pages, read on {vendor.checkedOn}. Prices and features change, so check with them before
                you decide.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2">
                {vendor.sources.map((src) => (
                  <li key={src.url} className="break-words">
                    <a href={src.url} rel="noopener noreferrer nofollow" target="_blank" className="link-inline">
                      {src.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-2">
                {vendor.name} is a product of its own company, which isn&rsquo;t connected with RidgeHQ. Spotted something out of
                date?{" "}
                <Link href="/contact" className="link-inline">
                  Tell us
                </Link>{" "}
                and we&rsquo;ll correct it.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <CTASection
        headline="See the difference on your own numbers"
        description="Book a demo and we'll walk through your real booking volume, gateway costs, and current tools — not a hypothetical."
      />
    </div>
  );
}
