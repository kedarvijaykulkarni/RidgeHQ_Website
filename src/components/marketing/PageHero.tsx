import type { ReactNode } from "react";

/**
 * The prototype's text hero for long-form pages: grid texture, the page's
 * own breadcrumbs, optional eyebrow, a 38/52px h1 and a lead.
 */
export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  children,
  size = "lg",
}: {
  /** The page's own <PageBreadcrumbs> (visual trail + JSON-LD). */
  breadcrumbs: ReactNode;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  /** "md" for article-style pages with long headlines. */
  size?: "lg" | "md";
}) {
  const h1 =
    size === "lg"
      ? "text-[38px] font-extrabold leading-[1.05] md:text-[52px] md:leading-[1.04]"
      : "text-[32px] font-extrabold leading-[1.1] md:text-[44px] md:leading-[1.08]";
  return (
    <section className="relative pb-12 pt-10 md:pb-16 md:pt-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="grid-texture absolute inset-0" />
      </div>
      <div className="container-rh relative">
        {breadcrumbs}
        <div className="mt-6 max-w-[820px]">
          {eyebrow ? (
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden="true" />
              {eyebrow}
            </span>
          ) : null}
          <h1 className={`${eyebrow ? "mt-5 " : ""}${h1}`}>{title}</h1>
          {lead ? <div className="mt-5 text-[17px] leading-7 text-ink-2 md:text-lg">{lead}</div> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
