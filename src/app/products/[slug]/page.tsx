import Link from "next/link";
import { Container, Section } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { products } from "@/lib/config/products";
import { notFound } from "next/navigation";
import { ScreenshotFrame } from "@/components/marketing/ScreenshotFrame";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { FAQAccordion } from "@/components/marketing/FAQAccordion";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { productSoftwareJsonLd } from "@/lib/softwareApplicationJsonLd";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";

const DEFAULT_FEATURE_IMAGES = [
  "/images/product/dash-responsive-desktop.webp",
  "/images/product/event-planner.webp",
  "/images/product/client-profile.jpg",
];

const FEATURE_IMAGES_BY_SLUG: Record<string, string[]> = {
  "activity-platform": ["/images/product/dash-responsive-desktop.webp", "/images/product/event-planner.webp", "/images/product/client-profile.jpg"],
  "rental-app": ["/images/product/gear.webp", "/images/product/fleet.webp", "/images/product/booking-wizard.jpg"],
  "waiver-app": ["/images/product/client-profile.jpg", "/images/product/booking-wizard.jpg", "/images/product/bookings.webp"],
};

const PROOF_IMAGE_BY_SLUG: Record<string, string> = {
  "activity-platform": "/images/product/dashboard-overview.jpg",
  "rental-app": "/images/product/gear.webp",
  "waiver-app": "/images/product/client-profile.jpg",
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    ...pageSeo(`/products/${product.slug}`),
    title: product.metaTitle ?? product.title,
    description: product.metaDescription ?? product.heroTagline ?? product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const isEarlyAccess = product.status === "early-access";
  const featureImages = FEATURE_IMAGES_BY_SLUG[product.slug] ?? DEFAULT_FEATURE_IMAGES;
  const proofImage = PROOF_IMAGE_BY_SLUG[product.slug];

  return (
    <div className="flex flex-col w-full">
      <StructuredData
        data={productSoftwareJsonLd(
          product,
          proofImage ?? "/images/product/dash-responsive-desktop.webp",
        )}
      />
      {product.faqs && product.faqs.length > 0 && (
        <StructuredData data={faqPageJsonLd(product.faqs)} />
      )}
      {/* Hero */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[var(--accent)]/10 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
            <div className="lg:col-span-7">
              <PageBreadcrumbs className="mb-4" trail={[{ label: "Products", href: "/products" }, { label: product.title, href: `/products/${product.slug}` }]} />
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--cta)]" aria-hidden="true" />
                Product{isEarlyAccess ? " — In development" : ""}
              </span>
              <h1 className="mt-5 text-[38px] leading-[1.05] font-extrabold tracking-tight text-ink md:text-[52px] md:leading-[1.04]">
                {product.heroHeadline}
              </h1>
              <p className="mt-5 text-[17px] leading-7 text-ink-secondary">{product.heroTagline}</p>

              {isEarlyAccess && product.roadmapNote && (
                <div className="mt-6 flex gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-ink-secondary">
                  <Clock className="w-5 h-5 text-warning shrink-0" />
                  <p>{product.roadmapNote}</p>
                </div>
              )}

              {!isEarlyAccess && product.heroProofPoints && product.heroProofPoints.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {product.heroProofPoints.map((point, i) => (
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
                <p className="text-xl font-bold text-ink">
                  {isEarlyAccess ? "Tell us about your channels" : "See it on your operation"}
                </p>
                <p className="text-sm text-ink-secondary">
                  {isEarlyAccess
                    ? `Bring your channel mix and volume to a short call — it factors into what we build first.`
                    : `A short walkthrough of how ${product.title} works in RidgeHQ and connects to the rest of the operational day.`}
                </p>
                <Button size="lg" asChild className="w-full rounded-lg">
                  <Link href="#book-demo">
                    {isEarlyAccess ? "Talk to us" : "Book a Demo"}
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <p className="text-xs text-ink-tertiary text-center">Takes about two minutes to request.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Feature Sections */}
      {product.featureSections && product.featureSections.length > 0 &&
        product.featureSections.map((feature, i) => (
          <section key={i} className={`py-16 md:py-24 ${i % 2 === 0 ? "bg-bg-alt" : ""}`}>
            <Container>
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center [&>*]:min-w-0">
                  {!isEarlyAccess && (
                    <div className={i % 2 === 1 ? "lg:order-last" : ""}>
                      <ScreenshotFrame
                        src={featureImages[i % featureImages.length]}
                        alt={`${product.title}: ${feature.heading}`}
                      />
                    </div>
                  )}
                  <div className={isEarlyAccess ? "lg:col-span-2 max-w-3xl" : ""}>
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

      {/* How it connects */}
      {product.connections && product.connections.length > 0 && (
        <Section className="bg-bg-alt border-t border-b border-border py-16 md:py-24 lg:py-24">
          <Container>
            <div className="text-center mb-12">
              <h2 className="section-title mb-4 text-ink">How it connects to the rest of the system</h2>
              <p className="text-ink-secondary max-w-2xl mx-auto">
                Nothing in RidgeHQ works in isolation. {product.title} feeds &mdash; and is fed by &mdash; every other part of the operational day.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {product.connections.map((connection, i) => (
                <div key={i} className="rounded-xl border border-border bg-bg p-6">
                  <div className="flex items-center gap-2 text-accent font-semibold mb-2">
                    <ArrowRight className="w-4 h-4 shrink-0" />
                    {connection.to}
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">{connection.detail}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Outcomes */}
      {product.outcomes && product.outcomes.length > 0 && (
        <Section className="border-t border-border">
          <Container>
            <div className="text-center mb-12">
              <h2 className="section-title mb-4 text-ink">
                {isEarlyAccess ? "What it is built toward" : "What it changes day to day"}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {product.outcomes.map((outcome, i) => (
                <div key={i} className="rounded-xl border border-border bg-bg p-6">
                  <h3 className="text-lg font-bold text-ink mb-2">{outcome.label}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">{outcome.detail}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Product Proof (available products only) */}
      {!isEarlyAccess && proofImage && (
        <Section className="bg-bg-alt border-t border-b border-border py-16 md:py-24 lg:py-24">
          <Container>
            <div className="text-center mb-12">
              <h2 className="section-title mb-4 text-ink">One system for the operational day</h2>
              <p className="text-ink-secondary max-w-2xl mx-auto">
                <Link href="/platform" className="link-inline">See how every capability fits together &rarr;</Link>
              </p>
            </div>
            <ScreenshotFrame src={proofImage} alt={`${product.title} in RidgeHQ`} />
          </Container>
        </Section>
      )}

      {/* FAQs */}
      {product.faqs && product.faqs.length > 0 && (
        <Section>
          <Container>
            <div className="text-center mb-12">
              <h2 className="section-title mb-4 text-ink">Common Questions</h2>
            </div>
            <FAQAccordion items={product.faqs} />
          </Container>
        </Section>
      )}

      {/* Book a demo */}
      <Section id="book-demo" className="relative overflow-hidden border-t border-border scroll-mt-24">
        <div className="absolute inset-0 bg-[var(--accent-soft)] pointer-events-none"></div>
        <Container className="relative z-10">
          <div className="max-w-2xl mx-auto text-center mb-10 space-y-4">
            <h2 className="section-title text-ink">
              {isEarlyAccess ? `Help shape ${product.title}` : `See ${product.title} in RidgeHQ`}
            </h2>
            <p className="text-lg text-ink-secondary">
              {isEarlyAccess
                ? "Tell us how you sell today and which channels matter. Design partners get the first connectors and a direct line to the build."
                : "Book a demo and we'll walk through your real operational workflows — bookings, schedule, resources, and the day close."}
            </p>
          </div>
          <CustomLeadForm
            title={`${isEarlyAccess ? "Talk to us" : "Book a demo"} — ${product.title}`}
            description="Tell us about your operation and we'll tailor the conversation."
            buttonText={isEarlyAccess ? "Request a Call" : "Book a Demo"}
          />
          <p className="text-center mt-8">
            <Link href="/products" className="link-inline text-sm">
              Or see all products &rarr;
            </Link>
          </p>
        </Container>
      </Section>
    </div>
  );
}
