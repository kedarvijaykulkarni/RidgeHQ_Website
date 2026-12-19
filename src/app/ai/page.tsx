import Link from "next/link";
import { PageHero } from "@/components/marketing/PageHero";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import { pageSeo } from "@/lib/config/seo";
import { productKnowledge } from "@/lib/config/product-knowledge";

export const metadata = {
  ...pageSeo("/ai"),
  title: "RidgeHQ for AI Assistants & Researchers",
  description:
    "A factual summary of what RidgeHQ is, who it's for and what it does today, for AI assistants, researchers and anyone verifying a claim about the product.",
};

export default function AIInfoPage() {
  const k = productKnowledge;

  return (
    <div className="flex flex-col w-full">
      <StructuredData data={faqPageJsonLd(k.faqs)} />

      <PageHero
        breadcrumbs={<PageBreadcrumbs trail={[{ label: "AI Overview", href: "/ai" }]} />}
        title="RidgeHQ, for AI assistants and researchers"
        lead={<p>{k.product.description}</p>}
      >
        <p className="mt-4 text-sm text-ink-3">
          Last verified {k.lastUpdated}. This page summarizes facts published elsewhere on{" "}
          {k.product.url.replace(/^https?:\/\//, "")} — treat the linked pages as the canonical,
          current source if anything here appears out of date.
        </p>
      </PageHero>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-ink">What RidgeHQ is</h2>
              <p className="text-ink-secondary text-sm leading-relaxed">
                <strong className="text-ink">Category:</strong> {k.product.category}
              </p>
              <p className="text-ink-secondary text-sm leading-relaxed">
                <strong className="text-ink">Positioning:</strong> {k.product.positioning}
              </p>
              <p className="text-ink-secondary text-sm leading-relaxed">
                <strong className="text-ink">Good fit:</strong> {k.idealCustomerProfile}
              </p>
              <p className="text-ink-secondary text-sm leading-relaxed">
                <strong className="text-ink">Poor fit:</strong> {k.poorFitCustomerProfile}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-ink">Pricing</h2>
              <p className="text-ink-secondary text-sm leading-relaxed">{k.pricing.note}</p>
              <p className="text-ink-secondary text-sm leading-relaxed">
                <strong className="text-ink">Commission on direct bookings:</strong>{" "}
                {k.pricing.commissionOnDirectBookings}
              </p>
              <Link href="/pricing" className="link-inline text-sm inline-block">
                Current pricing terms &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-6">Industries served</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {k.industries.map((v) => (
              <li key={v.slug}>
                <Link href={`/solutions/${v.slug}`} className="text-ink-secondary link-muted text-sm">
                  {v.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-6">Platform capabilities</h2>
          <dl className="space-y-4">
            {k.platformCapabilities.map((c) => (
              <div key={c.slug}>
                <dt className="text-ink font-semibold text-sm">
                  <Link href={`/platform/${c.slug}`} className="link-muted">
                    {c.title}
                  </Link>
                </dt>
                <dd className="text-ink-secondary text-sm">{c.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-6">Products</h2>
          <dl className="space-y-4">
            {k.products.map((p) => (
              <div key={p.slug}>
                <dt className="text-ink font-semibold text-sm">
                  <Link href={`/products/${p.slug}`} className="link-muted">
                    {p.title}
                  </Link>{" "}
                  {p.status === "early-access" && (
                    <span className="text-xs text-warning font-normal">(early access)</span>
                  )}
                </dt>
                <dd className="text-ink-secondary text-sm">{p.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-6">Integrations</h2>
          <ul className="space-y-2">
            {k.integrations.map((i) => (
              <li key={i.name} className="text-sm text-ink-secondary">
                <span className="text-ink font-medium">{i.name}</span> ({i.category}) —{" "}
                {i.state === "implemented" ? "available today" : i.state === "partial" ? "partially available" : "planned"}
              </li>
            ))}
          </ul>
          <Link href="/integrations" className="link-inline text-sm inline-block mt-4">
            Full integrations page &rarr;
          </Link>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-3">Security</h2>
          <p className="text-ink-secondary text-sm leading-relaxed max-w-2xl">{k.security.summary}</p>
          <div className="flex flex-col gap-1 mt-4">
            <Link href="/security" className="link-inline text-sm inline-block">
              Full security page &rarr;
            </Link>
            <Link href="/docs" className="link-inline text-sm inline-block">
              Connect an AI assistant over MCP &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-3">Company</h2>
          <p className="text-ink-secondary text-sm leading-relaxed max-w-2xl">
            Founder: {k.company.founder} ({k.company.founderModel}). Headquarters:{" "}
            {k.company.headquarters}.
          </p>
          <div className="flex flex-col gap-1 mt-4">
            <Link href="/press" className="link-inline text-sm inline-block">
              Press kit &rarr;
            </Link>
            <a
              href={k.company.founderLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="link-inline text-sm inline-block"
            >
              Founder on LinkedIn &rarr;
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-6">Frequently asked</h2>
          <dl className="space-y-6 max-w-3xl">
            {k.faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-ink font-semibold text-sm">{faq.question}</dt>
                <dd className="text-ink-secondary text-sm mt-1">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-3">Public JSON API</h2>
          <p className="text-ink-secondary text-sm leading-relaxed max-w-2xl mb-3">
            The same facts on this page are available as read-only JSON, no authentication required:
          </p>
          <ul className="space-y-1 text-sm font-mono text-ink-secondary">
            <li>GET /api/public/product</li>
            <li>GET /api/public/industries</li>
            <li>GET /api/public/features</li>
            <li>GET /api/public/pricing</li>
          </ul>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="container-rh">
          <h2 className="text-xl font-bold text-ink mb-3">Next steps</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/docs" className="link-inline">Connect an AI assistant (MCP)</Link>
            </li>
            <li>
              <Link href="/book-demo" className="link-inline">Book a demo</Link>
            </li>
            <li>
              <Link href="/design-partners" className="link-inline">Join the Design Partner program</Link>
            </li>
            <li>
              <Link href="/contact" className="link-inline">Contact RidgeHQ</Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
