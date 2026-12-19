import Link from "next/link";
import { Container, Section } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { verticals } from "@/lib/config/verticals";
import { notFound } from "next/navigation";
import { ScreenshotFrame } from "@/components/marketing/ScreenshotFrame";
import { ChevronRight } from "lucide-react";
import { FAQAccordion } from "@/components/marketing/FAQAccordion";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";
import { useCases } from "@/lib/config/use-cases";
import { tools } from "@/lib/config/tools";
import { comparisonsForVertical } from "@/lib/config/comparisons";
import { platformCapabilities } from "@/lib/config/platform";
import { postsForIndustry } from "@/lib/config/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { SkiPlaybookChapters } from "@/components/marketing/SkiPlaybookChapters";

const DEFAULT_FEATURE_IMAGES = [
  "/images/product/bookings.webp",
  "/images/product/event-planner.webp",
  "/images/product/client-profile.jpg",
];

// Per-vertical screenshot sets for the three feature sections
// (order: "sell every seat" / "day-of operations" / "the admin runs itself").
const FEATURE_IMAGES_BY_SLUG: Record<string, string[]> = {
  "dive-centers": ["/images/product/bookings.webp", "/images/product/event-planner.webp", "/images/product/client-profile.jpg"],
  "surf-schools": ["/images/product/bookings.webp", "/images/product/event-planner.webp", "/images/product/client-profile.jpg"],
  "kitesurf-schools": ["/images/product/bookings.webp", "/images/product/event-planner.webp", "/images/product/client-profile.jpg"],
  "sailing-schools": ["/images/product/bookings.webp", "/images/product/fleet.webp", "/images/product/client-profile.jpg"],
  "windsurf-schools": ["/images/product/booking-wizard.jpg", "/images/product/gear.webp", "/images/product/client-profile.jpg"],
  "outdoor-whitewater": ["/images/product/bookings.webp", "/images/product/event-planner.webp", "/images/product/client-profile.jpg"],
  "ski-schools": ["/images/product/bookings.webp", "/images/product/event-planner.webp", "/images/product/staff.webp"],
  "dive-resorts": ["/images/product/bookings.webp", "/images/product/accommodation-calendar.jpg", "/images/product/reports-sales.jpg"],
  "surf-camps": ["/images/product/bookings.webp", "/images/product/accommodation-calendar.jpg", "/images/product/client-profile.jpg"],
  "kayak-rental-tours": ["/images/product/bookings.webp", "/images/product/gear.webp", "/images/product/client-profile.jpg"],
  "bike-rental-tours": ["/images/product/bookings.webp", "/images/product/fleet.webp", "/images/product/client-profile.jpg"],
  "boat-rental-courses": ["/images/product/bookings.webp", "/images/product/fleet.webp", "/images/product/client-profile.jpg"],
};

const PROOF_IMAGE_BY_SLUG: Record<string, string> = {
  "dive-resorts": "/images/product/accommodation-calendar.jpg",
  "surf-camps": "/images/product/accommodation-calendar.jpg",
  "sailing-schools": "/images/product/fleet.webp",
  "boat-rental-courses": "/images/product/fleet.webp",
  "bike-rental-tours": "/images/product/fleet.webp",
};

export async function generateStaticParams() {
  return verticals.map((v) => ({
    slug: v.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const vertical = verticals.find((v) => v.slug === resolvedParams.slug);
  if (!vertical) return {};

  return {
    ...pageSeo(`/solutions/${vertical.slug}`),
    title: vertical.seoTitle,
    description: vertical.metaDescription,
  };
}

export default async function VerticalPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const vertical = verticals.find((v) => v.slug === resolvedParams.slug);
  
  if (!vertical) {
    notFound();
  }

  const featureImages = FEATURE_IMAGES_BY_SLUG[vertical.slug] ?? DEFAULT_FEATURE_IMAGES;
  const proofImage = PROOF_IMAGE_BY_SLUG[vertical.slug] ?? "/images/product/dash-responsive-desktop.webp";
  const relatedTools = tools.filter((t) => t.relatedVerticalSlugs.includes(vertical.slug));
  const relatedCapabilities = platformCapabilities.filter((c) =>
    vertical.relatedPlatformSlugs.includes(c.slug)
  );

  return (
    <div className="flex flex-col w-full">
      {vertical.faqs && vertical.faqs.length > 0 && (
        <StructuredData data={faqPageJsonLd(vertical.faqs)} />
      )}
      {/* Vertical Hero */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[var(--accent)]/10 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
            <div className="lg:col-span-7">
              <PageBreadcrumbs className="mb-4" trail={[{ label: "Solutions", href: "/solutions" }, { label: vertical.name, href: `/solutions/${vertical.slug}` }]} />
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--cta)]" aria-hidden="true" />
                {vertical.searchKeyword}
              </span>
              <h1 className="mt-5 text-[38px] leading-[1.05] font-extrabold tracking-tight text-ink md:text-[52px] md:leading-[1.04]">
                {vertical.heroHeadline}
              </h1>
              <p className="mt-5 text-[17px] leading-7 text-ink-secondary">
                {vertical.heroDescription}
              </p>
              {vertical.heroProofPoints && vertical.heroProofPoints.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {vertical.heroProofPoints.map((point, i) => (
                    <li
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-xs font-medium text-ink-secondary"
                    >
                      <span className="text-ok" aria-hidden="true">&#9679;</span>
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="lg:col-span-5">
              <div className="space-y-5 rounded-xl border border-border bg-bg p-8 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]">
                {/* A label, not a heading: it sits before the page's first <h2>. */}
                <p className="text-xl font-bold text-ink">See it on your operation</p>
                <p className="text-sm text-ink-secondary">
                  A short walkthrough of RidgeHQ mapped to how {vertical.name.toLowerCase()} actually run the day &mdash; bookings, schedule, resources, and the close.
                </p>
                <Button size="lg" asChild className="w-full rounded-lg">
                  <Link href="#book-demo">
                    Book a Demo
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <p className="text-xs text-ink-tertiary text-center">Takes about two minutes to request.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Specific Pain & Capability */}
      <Section className="border-t border-border bg-bg-alt py-16 md:py-24 lg:py-24">
        <Container>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              <h2 className="text-[28px] leading-tight font-bold text-ink md:text-[36px]">The operational reality</h2>
              <p className="text-[17px] leading-7 text-ink-secondary">
                {vertical.painPoint}
              </p>
              
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="text-xl font-bold text-ink mb-4">What your day has to balance</h3>
                <ul className="space-y-3">
                  {vertical.constraints.map((constraint, i) => (
                    <li key={i} className="flex gap-3 text-[15px] text-ink-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {constraint}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="rounded-xl border border-border border-l-4 border-l-accent bg-bg p-8 shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)]">
              <h3 className="text-xl font-bold mb-3 text-ink">How RidgeHQ helps</h3>
              <p className="text-accent font-medium text-lg mb-6">{vertical.keyCapability}</p>
              
              <div className="space-y-6">
                <h4 className="font-semibold text-ink">From booking to day close:</h4>
                <div className="space-y-4">
                  {vertical.workflow && vertical.workflow.length > 0
                    ? vertical.workflow.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="w-6 h-6 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center shrink-0 text-sm font-bold">
                            {i + 1}
                          </div>
                          <p className="text-sm text-ink-secondary">
                            <span className="font-semibold text-ink">{step.title}.</span>{" "}
                            {step.detail}
                          </p>
                        </div>
                      ))
                    : vertical.representativeFlow.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="w-6 h-6 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center shrink-0 text-sm font-bold">
                            {i + 1}
                          </div>
                          <p className="text-sm text-ink-secondary">{step}</p>
                        </div>
                      ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      
      {/* Feature Sections */}
      {vertical.featureSections && vertical.featureSections.length > 0 &&
        vertical.featureSections.map((feature, i) => (
          <section key={i} className={`py-16 md:py-24 ${i % 2 === 1 ? "bg-bg-alt" : ""}`}>
            <Container>
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center [&>*]:min-w-0">
                  <div className={i % 2 === 1 ? "lg:order-last" : ""}>
                    <ScreenshotFrame
                      src={featureImages[i % featureImages.length]}
                      alt={`${vertical.name}: ${feature.heading}`}
                    />
                  </div>
                  <div>
                    <h2 className="text-[28px] leading-tight font-bold text-ink md:text-[36px]">{feature.heading}</h2>
                    <p className="mt-4 text-[17px] leading-7 text-ink-secondary">{feature.body}</p>
                    <ul className="mt-6 space-y-3 text-[15px] text-ink-secondary">
                      {feature.points.map((point, j) => (
                        <li key={j} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
            </Container>
          </section>
        ))}

      {/* Outcomes */}
      {vertical.outcomes && vertical.outcomes.length > 0 && (
        <Section className="bg-bg-alt border-t border-b border-border py-16 md:py-24 lg:py-24">
          <Container>
            <div className="text-center mb-12">
              <h2 className="section-title mb-4 text-ink">What changes when the operation is connected</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {vertical.outcomes.map((outcome, i) => (
                <div key={i} className="rounded-xl border border-border bg-bg p-6">
                  <h3 className="text-lg font-bold text-ink mb-2">{outcome.label}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">{outcome.detail}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Product Proof */}
      <Section className="border-t border-border">
        <Container>
          <div className="text-center mb-12">
            <h2 className="section-title mb-4 text-ink">Built around the work</h2>
            <p className="text-ink-secondary max-w-2xl mx-auto">Stop acting as the manual API between your booking engine and your team.</p>
          </div>
          <ScreenshotFrame src={proofImage} alt={`${vertical.name} operations in RidgeHQ`} />
        </Container>
      </Section>
      
      {vertical.slug === "ski-schools" && <SkiPlaybookChapters />}

      {/* FAQs */}
      {vertical.faqs && vertical.faqs.length > 0 && (
        <Section>
          <Container>
            <div className="text-center mb-12">
              <h2 className="section-title mb-4 text-ink">Common Questions</h2>
              <p className="text-ink-secondary max-w-2xl mx-auto">How RidgeHQ handles {vertical.name.toLowerCase()} edge cases.</p>
            </div>
            <FAQAccordion items={vertical.faqs} />
          </Container>
        </Section>
      )}

      {/* Guides: blog posts about this industry, so every industry page links to its posts */}
      {postsForIndustry(vertical.slug).length > 0 && (
        <Section className="border-t border-border">
          <Container>
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-ink">Guides for {vertical.name.toLowerCase()}</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {postsForIndustry(vertical.slug).slice(0, 6).map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Related platform capabilities */}
      {relatedCapabilities.length > 0 && (
        <Section className="border-t border-border">
          <Container>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-ink">Platform capabilities behind this</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {relatedCapabilities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/platform/${c.slug}`}
                  className="chip-link"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Related operational problems */}
      {useCases.filter((u) => u.relatedVerticalSlugs.includes(vertical.slug)).length > 0 && (
        <Section className="border-t border-border">
          <Container>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-ink">Related operational problems</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {useCases
                .filter((u) => u.relatedVerticalSlugs.includes(vertical.slug))
                .map((u) => (
                  <Link
                    key={u.slug}
                    href={`/use-cases/${u.slug}`}
                    className="chip-link"
                  >
                    {u.title}
                  </Link>
                ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Run the numbers: calculators, pricing, and comparisons */}
      <Section className="border-t border-border">
        <Container>
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl font-bold text-ink">Run the numbers for your {vertical.name.toLowerCase()}</h2>
            <p className="text-ink-secondary">Free calculators with the formulas shown, plus how RidgeHQ is priced and how it compares.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {relatedTools.map((t) => (
              <Link key={t.slug} href={`/tools/${t.slug}`} className="chip-link">
                {t.title}
              </Link>
            ))}
            <Link href="/pricing" className="chip-link">
              Pricing
            </Link>
            {comparisonsForVertical(vertical.slug).map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className="chip-link">
                {c.title}
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Book a demo */}
      <Section id="book-demo" className="relative overflow-hidden border-t border-border scroll-mt-24">
        <div className="absolute inset-0 bg-[var(--accent-soft)] pointer-events-none"></div>
        <Container className="relative z-10">
          <div className="max-w-2xl mx-auto text-center mb-10 space-y-4">
            <h2 className="section-title text-ink">See RidgeHQ for {vertical.name.toLowerCase()}</h2>
            <p className="text-lg text-ink-secondary">
              Book a demo and we&apos;ll walk through your real operational workflows &mdash; bookings, schedule, resources, and the day close.
            </p>
          </div>
          <CustomLeadForm
            title={`Book a demo — ${vertical.name}`}
            description="Tell us about your operation and we'll tailor the walkthrough."
            buttonText="Book a Demo"
          />
          <p className="text-center mt-8">
            <Link href="/platform" className="link-inline text-sm">
              Or explore the platform &rarr;
            </Link>
          </p>
        </Container>
      </Section>
    </div>
  );
}
