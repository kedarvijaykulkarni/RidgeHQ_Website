import type { ReactNode } from "react";

/**
 * The prototype's conversion hero (book-demo / design-partners): promise on
 * the left (sticky on desktop), the lead form card on the right.
 */
export function LeadPageHero({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  children,
  form,
}: {
  /** The page's own <PageBreadcrumbs> (visual trail + JSON-LD). */
  breadcrumbs: ReactNode;
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
  form: ReactNode;
}) {
  return (
    // No overflow clipping on the section itself: it would become the sticky
    // column's scroll container. The decoration is clipped in its own layer.
    <section className="relative pb-14 pt-10 md:pb-20 md:pt-16" aria-labelledby="lead-h1">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="grid-texture absolute inset-0" />
        <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="container-rh relative grid items-start gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          {breadcrumbs}
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 id="lead-h1" className="mt-5 text-[38px] font-extrabold leading-[1.05] md:text-[52px] md:leading-[1.04]">
            {title}
          </h1>
          <div className="mt-5 text-[17px] leading-7 text-ink-2">{lead}</div>
          {children}
        </div>
        <div className="lg:col-span-7">{form}</div>
      </div>
    </section>
  );
}
