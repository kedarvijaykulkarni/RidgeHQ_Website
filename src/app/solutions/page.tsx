import { Container, Section } from "@/components/ui/Layout";
import { VerticalCard } from "@/components/marketing/VerticalCard";
import { verticals } from "@/lib/config/verticals";
import { CTASection } from "@/components/marketing/CTASection";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { pageSeo } from "@/lib/config/seo";

export const metadata = {
  ...pageSeo("/solutions"),
  title: { absolute: "Built For — Industries RidgeHQ Runs" },
  description: "How RidgeHQ fits dive centers, surf and kite schools, sailing and windsurf schools, ski schools, outdoor operators, resorts, camps, and rental/tour operators.",
};

export default function SolutionsIndexPage() {
  return (
    <div className="flex flex-col w-full">
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-16">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <PageBreadcrumbs className="mb-8 justify-center" trail={[{ label: "Solutions", href: "/solutions" }]} />
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-[38px] leading-[1.05] font-extrabold tracking-tight text-ink md:text-[52px] md:leading-[1.04]">Built for how your operation runs.</h1>
            <p className="mt-5 text-[17px] leading-7 text-ink-secondary md:text-lg">
              One operational model, mapped to the constraints of your industry. Find the workflows that match your day.
            </p>
          </div>
        </Container>
      </section>
      
      <Section className="pt-0">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verticals.map(v => (
              <VerticalCard key={v.id} vertical={v} headingLevel="h2" />
            ))}
          </div>
        </Container>
      </Section>
      
      <CTASection headline="Don't see your specific industry?" description="RidgeHQ is built to handle complex combinations of time, people, and resources. Let's discuss your operational needs." />
    </div>
  );
}
