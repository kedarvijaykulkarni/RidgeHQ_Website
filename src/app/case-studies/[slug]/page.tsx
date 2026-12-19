import { notFound } from "next/navigation";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CTASection } from "@/components/marketing/CTASection";
import { StructuredData } from "@/components/seo/StructuredData";
import { pageSeo } from "@/lib/config/seo";
import { caseStudies } from "@/lib/config/case-studies";
import { platformCapabilities } from "@/lib/config/platform";
import Link from "next/link";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((cs) => cs.slug === slug);
  if (!caseStudy) return {};

  return {
    ...pageSeo(`/case-studies/${caseStudy.slug}`),
    title: `${caseStudy.businessType} Case Study`,
    description: caseStudy.problem,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((cs) => cs.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  const capabilities = platformCapabilities.filter((c) =>
    caseStudy.relevantCapabilities.includes(c.slug),
  );

  return (
    <div className="flex flex-col w-full">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${caseStudy.businessType} case study`,
          description: caseStudy.problem,
          datePublished: caseStudy.publishedAt,
        }}
      />
      <PageHero
        size="md"
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Case Studies", href: "/case-studies" }, { label: caseStudy.businessType, href: `/case-studies/${caseStudy.slug}` }]} />}
        title={caseStudy.businessType}
        lead={<p>{caseStudy.problem}</p>}
      />

      <section className="pb-16 md:pb-24">
        <div className="container-rh">
          <div className="max-w-3xl space-y-10 text-ink-2">
          {[
            ["Previous workflow", caseStudy.previousWorkflow],
            ["The operational challenge", caseStudy.operationalChallenge],
            ["Why RidgeHQ was evaluated", caseStudy.whyEvaluated],
            ["Implementation", caseStudy.implementation],
          ].map(([h, body]) => (
            <div key={h}>
              <h2 className="text-xl font-bold text-ink">{h}</h2>
              <p className="mt-3 leading-relaxed">{body}</p>
            </div>
          ))}
          <div className="card p-6 md:p-8">
            <h2 className="text-xl font-bold text-ink">Observed result</h2>
            <p className="mt-3 leading-relaxed">{caseStudy.observedResult}</p>
            {caseStudy.customerQuote && (
              <blockquote className="mt-4 border-l-2 border-accent pl-4 italic text-ink-2">
                &ldquo;{caseStudy.customerQuote}&rdquo;
              </blockquote>
            )}
          </div>
          {capabilities.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-ink">Relevant capabilities</h2>
              <div className="mt-3 flex flex-wrap gap-3">
                {capabilities.map((c) => (
                  <Link key={c.slug} href={`/platform/${c.slug}`} className="chip-link">
                    {c.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
          </div>
        </div>
      </section>

      <CTASection
        headline="See if RidgeHQ fits your operation the same way"
        description="Book a demo and we'll walk through your own bookings, staff, and gear."
      />
    </div>
  );
}
