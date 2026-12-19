import type { ReactNode } from "react";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";

/**
 * The prototype's conversion hero (book-demo / design-partners): promise on
 * the left (sticky on desktop), the lead form card on the right.
 */
export function LeadPageHero({
  crumb,
  eyebrow,
  title,
  lead,
  children,
  form,
}: {
  crumb: { label: string; href: string };
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
  form: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-10 md:pb-20 md:pt-16" aria-labelledby="lead-h1">
      <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="container-rh relative grid items-start gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <PageBreadcrumbs className="mb-6" trail={[crumb]} />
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
