import Link from "next/link";
import { ReactNode } from "react";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { CTASection } from "@/components/marketing/CTASection";
import { ToolRelatedSolutions } from "@/components/marketing/tools/ToolRelatedSolutions";

interface CalculatorPageShellProps {
  slug: string;
  title: string;
  intro: string;
  calculator: ReactNode;
  whyHeading?: string;
  whyBody: ReactNode;
  ctaHeadline: string;
  ctaDescription: string;
  ctaPrimaryText?: string;
  ctaPrimaryHref?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
}

/**
 * Shared layout for /tools/[slug] calculator pages — hero, the calculator
 * itself, a "why this happens" explainer, a stage-appropriate CTA, and a
 * link back to the calculator index. Extracted after the first two
 * calculators (No-Show Cost, Admin Time Cost) so each new one doesn't
 * repeat ~90 lines of identical structure.
 */
export function CalculatorPageShell({
  slug,
  title,
  intro,
  calculator,
  whyHeading = "Why this happens",
  whyBody,
  ctaHeadline,
  ctaDescription,
  ctaPrimaryText = "Book a Demo",
  ctaPrimaryHref = "/book-demo",
  ctaSecondaryText,
  ctaSecondaryHref,
}: CalculatorPageShellProps) {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        size="md"
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "Tools", href: "/tools" }, { label: title, href: `/tools/${slug}` }]} />}
        title={title}
        lead={<p>{intro}</p>}
      />

      <section className="pb-16 md:pb-24">
        <div className="container-rh">{calculator}</div>
      </section>

      <section className="bg-soft py-16 md:py-20">
        <div className="container-rh">
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-2">
            <h2 className="text-xl font-bold text-ink">{whyHeading}</h2>
            {whyBody}
          </div>
        </div>
      </section>

      <ToolRelatedSolutions slug={slug} />

      <CTASection
        headline={ctaHeadline}
        description={ctaDescription}
        primaryCtaText={ctaPrimaryText}
        primaryCtaHref={ctaPrimaryHref}
        secondaryCtaText={ctaSecondaryText}
        secondaryCtaHref={ctaSecondaryHref}
      />

      <section className="pb-16">
        <div className="container-rh">
          <p className="text-center text-sm text-ink-3">
            <Link href="/tools" className="link-inline">
              See all calculators &rarr;
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
