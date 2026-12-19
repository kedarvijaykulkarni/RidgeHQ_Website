import Link from "next/link";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { pageSeo } from "@/lib/config/seo";
import { caseStudies } from "@/lib/config/case-studies";
import { CTASection } from "@/components/marketing/CTASection";

export const metadata = {
  ...pageSeo("/case-studies"),
  title: "Case Studies",
  description:
    "Real results from RidgeHQ design partners — published as they happen, never fabricated. Currently onboarding our first Founding Operator Pilot partners.",
  // Noindex only while there's nothing real to show — once a design-partner
  // outcome is added to caseStudies, this flips on with no further code
  // change needed (see sitemap.ts, which is conditional the same way).
  robots: caseStudies.length === 0 ? { index: false, follow: true } : { index: true, follow: true },
};

export default function CaseStudiesIndexPage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Case Studies", href: "/case-studies" }]} />}
        title="Case Studies"
        lead={
          <p>
            Real operational results from RidgeHQ design partners — published only once they exist,
            with the partner&rsquo;s consent, never hypothetical.
          </p>
        }
      />

      <section className="pb-16 md:pb-24">
        <div className="container-rh">
          {caseStudies.length === 0 ? (
            <div className="card max-w-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-ink">In progress</h2>
              <p className="mt-4 text-ink-2">
                We&rsquo;re currently onboarding our Founding Operator Pilot partners. Real case studies
                will be published here as design partners have results worth sharing — we don&rsquo;t
                publish placeholder or illustrative stories in their place.
              </p>
            </div>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2">
              {caseStudies.map((cs) => (
                <li key={cs.slug}>
                  <Link href={`/case-studies/${cs.slug}`} className="card group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lg md:p-8">
                    <h2 className="text-xl font-bold text-ink transition-colors group-hover:text-accent">{cs.businessType}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{cs.problem}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CTASection
        headline="Become a design partner"
        description="Help shape RidgeHQ's roadmap and be one of the first real results published here."
        primaryCtaText="Join the Design Partner Program"
        primaryCtaHref="/design-partners"
      />
    </div>
  );
}
