// Building blocks of the new marketing design. Server components.
import { CallLine } from "@/components/site/CallLinks";
import Link from "next/link";
import { RichText } from "./RichText";
import Image from "next/image";
import type { ReactNode } from "react";
import { StructuredData } from "@/components/seo/StructuredData";
import { faqPageJsonLd } from "@/lib/faqPageJsonLd";
import type { FAQ } from "@/lib/config/faq";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Bullets({ items, check = false, className = "mt-6" }: { items: ReactNode[]; check?: boolean; className?: string }) {
  return (
    <ul className={`${className} space-y-3 text-[15px] text-ink-2`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          {check ? (
            <span className="text-ok-text" aria-hidden="true">
              ✓
            </span>
          ) : (
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ArrowLink({ href, children, className = "mt-6" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link ${className} inline-flex min-h-11 items-center gap-1`}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Photo in a rounded slot; the parent sets the aspect ratio or height through className. */
export function Photo({
  src,
  alt,
  className = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`photo-slot bg-soft ${className}`}>
      <Image src={`/images/photos/${src}`} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </figure>
  );
}

/** Text beside a widget or photo. `flip` puts the visual on the left from lg up. */
export function Story({
  id,
  step,
  title,
  body,
  bullets,
  link,
  visual,
  flip = false,
  as: Heading = "h3",
  className = "py-14 md:py-20",
}: {
  id?: string;
  step?: ReactNode;
  title: ReactNode;
  body: ReactNode;
  bullets?: ReactNode[];
  link?: { href: string; label: string };
  visual: ReactNode;
  flip?: boolean;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <section id={id} className={className}>
      <div className="container-rh grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
        <div className={flip ? "lg:order-2" : ""}>
          {step ? <p className="num text-sm font-semibold text-accent">{step}</p> : null}
          <Heading className="mt-3 text-[28px] leading-tight font-bold md:text-[36px]">{title}</Heading>
          <p className="mt-4 text-[17px] leading-7 text-ink-2">{body}</p>
          {bullets ? <Bullets items={bullets} /> : null}
          {link ? <ArrowLink href={link.href}>{link.label}</ArrowLink> : null}
        </div>
        <div className={flip ? "lg:order-1" : ""}>{visual}</div>
      </div>
    </section>
  );
}

/** Questions on the page and their FAQPage JSON-LD, from one list so they can't differ. */
export function FaqSection({ title, faqs, intro }: { title: string; faqs: FAQ[]; intro?: ReactNode }) {
  return (
    <section className="bg-soft py-16 md:py-24" aria-labelledby="faq-title">
      <StructuredData data={faqPageJsonLd(faqs)} />
      <div className="container-rh grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 id="faq-title" className="section-title">
              {title}
            </h2>
            <p className="mt-3 text-ink-2">
              {intro ?? (
                <>
                  Anything else?{" "}
                  <Link href="/contact" className="link">
                    Talk to us
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.question} className="group py-5" open={i === 0}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="text-xl text-ink-3 transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-ink-2">
                <RichText text={f.answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Closing panel on every page. */
export function FinalCta({
  title,
  body,
  aside,
  primary = { href: "/book-demo", label: "Book a Demo" },
  secondary = { href: "/design-partners", label: "Become a design partner" },
}: {
  title: string;
  body: string;
  aside?: ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section id="book-demo" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="cta-title">
      <div className="container-rh">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-2xl bg-obsidian p-8 text-white md:p-12 lg:grid-cols-12">
          <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-accent/30 blur-[100px]" aria-hidden="true" />
          <div className={`relative ${aside ? "lg:col-span-6" : "lg:col-span-8"}`}>
            <h2 id="cta-title" className="section-title text-white">
              {title}
            </h2>
            <p className="mt-4 text-white/70">{body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={primary.href} data-ga-event="cta_primary_click" className="btn-cta tap">
                {primary.label}
              </Link>
              <Link href={secondary.href} data-ga-event="cta_secondary_click" className="btn-ghost-dark tap">
                {secondary.label}
              </Link>
            </div>
            <CallLine dark className="mt-4" />
          </div>
          {aside ? <div className="relative lg:col-span-6">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}

/** A finished Copilot action, as it looks in the app. Static. */
export function ConfirmedAction({ tool, outcome }: { tool: string; outcome: string }) {
  return (
    <div data-theme="light" className="rounded-xl border border-app-border bg-white p-4 text-app-text">
      <p className="mb-3 flex items-center justify-between gap-3 text-[13px] font-semibold">
        Copilot <span className="demo-badge">Demo data</span>
      </p>
      <div className="flex items-center justify-between gap-3 rounded-md bg-st-success/10 px-3 py-2.5 text-[13px] text-st-success-text">
        <span className="min-w-0 [overflow-wrap:anywhere]">
          ✓ <code>{tool}</code> done. {outcome}
        </span>
        <span className="font-medium text-app-teal-700" aria-hidden="true">
          Undo
        </span>
      </div>
      <p className="mt-3 text-[12px] text-app-muted">Medium- and high-risk actions wait for your confirm. Every action is logged.</p>
    </div>
  );
}
