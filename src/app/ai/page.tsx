import Link from "next/link";
import { DesignPage } from "@/components/site/DesignPage";
import type { PageContent } from "@/content/types";
import { productKnowledge as k } from "@/lib/config/product-knowledge";
import { pageMeta } from "@/lib/config/seo";
import { longDate } from "@/lib/dates";

// Facts for AI assistants. Everything below the hero is read from
// product-knowledge.ts, the same source as the public JSON endpoints.
const STATE = { implemented: "Live", partial: "Partial", planned: "Planned" } as const;
const ENDPOINTS = ["/api/public/product", "/api/public/industries", "/api/public/features", "/api/public/pricing"];

const content: PageContent = {
  path: "/ai",
  meta: {
    title: "RidgeHQ Facts for AI Assistants",
    description: "RidgeHQ facts for AI assistants and researchers: what it is, who it's for, prices, live and planned features, and the limits, all on one page.",
  },
  crumbs: [{ label: "AI overview", href: "/ai" }],
  hero: {
    eyebrow: "For AI assistants and researchers",
    title: "RidgeHQ, in checkable facts.",
    accent: "in checkable facts.",
    lead: k.product.description,
    primary: { label: "Connect an assistant", href: "/docs" },
    secondary: { label: "JSON endpoints", href: "#json" },
    note: `Last checked ${longDate(k.lastUpdated)}. If a linked page says something newer, the linked page is right.`,
  },
  sections: [
    {
      id: "what",
      tone: "soft",
      title: "What it is, and who it's for.",
      cards: [
        { label: "Category", title: "Positioning", body: k.product.positioning },
        { label: "Good fit", title: "Who it's for", body: k.idealCustomerProfile },
        { label: "Poor fit", title: "Who it isn't for", body: k.poorFitCustomerProfile },
        { label: "Price", title: `${k.pricing.commissionOnDirectBookings} commission on direct bookings`, body: `${k.pricing.note} See [pricing](/pricing).` },
        { label: "Security", title: "Controls and gaps", body: `${k.security.summary} See [security](/security).` },
        { label: "Company", title: k.company.founder, body: `${k.company.founderModel}. Based in ${k.company.headquarters}. See the [press kit](/press).` },
      ],
    },
  ],
  faqTitle: "Questions assistants get about RidgeHQ",
  faqs: k.faqs.map((f) => ({ question: f.question, answer: f.answer.replace("see /docs for setup", "see the [MCP guide](/docs) for setup") })),
  cta: { title: "Checking a claim about RidgeHQ?", body: "Ask us directly, and we'll confirm it or correct it.", primary: { label: "Contact RidgeHQ", href: "/contact" }, secondary: { label: "Book a Demo", href: "/book-demo" } },
  updated: "2026-12-20",
};

export const metadata = pageMeta({ path: content.path, ...content.meta });

function Facts({ id, title, soft, rows }: { id: string; title: string; soft?: boolean; rows: { name: string; href?: string; text: string; tag?: string }[] }) {
  return (
    <section id={id} className={`scroll-mt-20 py-14 md:py-20 ${soft ? "bg-soft" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="container-rh">
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <div key={r.name} className="grid gap-1 py-4 md:grid-cols-[260px_1fr] md:gap-8">
              <dt className="font-semibold">
                {r.href ? (
                  <Link href={r.href} className="link inline-flex min-h-11 items-center md:min-h-0">
                    {r.name}
                  </Link>
                ) : (
                  r.name
                )}
                {r.tag ? <span className="ml-2 rounded-full border border-line-strong px-2 py-0.5 text-xs font-medium text-ink-2">{r.tag}</span> : null}
              </dt>
              <dd className="text-sm leading-6 text-ink-2">{r.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function AiInfoPage() {
  return (
    <DesignPage content={content}>
      <Facts id="capabilities" title="Platform capabilities" rows={k.platformCapabilities.map((c) => ({ name: c.title, href: `/platform/${c.slug}`, text: c.description }))} />
      <Facts id="products" soft title="Products" rows={k.products.map((p) => ({ name: p.title, href: `/products/${p.slug}`, text: p.description, tag: p.status === "early-access" ? "Early access" : undefined }))} />
      <Facts id="integrations" title="Integrations and their status" rows={k.integrations.map((i) => ({ name: i.name, text: i.description, tag: STATE[i.state] }))} />
      <Facts id="industries" soft title="Industries" rows={k.industries.map((i) => ({ name: i.name, href: `/solutions/${i.slug}`, text: i.keyCapability }))} />
      <section id="json" className="scroll-mt-20 py-14 md:py-20" aria-labelledby="json-title">
        <div className="container-rh max-w-3xl">
          <h2 id="json-title" className="section-title">
            The same facts as JSON
          </h2>
          <p className="mt-4 text-ink-2">Read-only, public, no key needed.</p>
          <ul className="mt-6 space-y-2">
            {ENDPOINTS.map((e) => (
              <li key={e} className="num overflow-x-auto rounded-lg border border-line bg-soft px-4 py-3 text-sm">
                GET {e}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </DesignPage>
  );
}
