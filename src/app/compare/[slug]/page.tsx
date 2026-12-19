import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CTASection } from "@/components/marketing/CTASection";
import { pageSeo } from "@/lib/config/seo";
import { comparisons } from "@/lib/config/comparisons";
import { ComparisonTable } from "@/components/marketing/comparisons/ComparisonTable";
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
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24">
        <div className="container-rh grid gap-4 lg:grid-cols-2">
          <article className="card p-6 md:p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-ok" aria-hidden />
              What this category does well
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
            <h3 className="text-lg font-bold text-ink">Who should choose this category</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{comparison.whoShouldChooseCategory}</p>
          </article>
          <article className="card p-6 ring-2 ring-accent">
            <h3 className="text-lg font-bold text-ink">Who should choose RidgeHQ</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{comparison.whoShouldChooseRidgeHq}</p>
          </article>
        </div>
      </section>

      <CTASection
        headline="See the difference on your own numbers"
        description="Book a demo and we'll walk through your real booking volume, gateway costs, and current tools — not a hypothetical."
      />
    </div>
  );
}
