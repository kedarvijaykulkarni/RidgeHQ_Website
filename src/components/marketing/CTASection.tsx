import * as React from "react"
import { Container } from "@/components/ui/Layout"
import { Button } from "@/components/ui/Button"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

interface CTASectionProps {
  headline?: string
  description?: string
  primaryCtaText?: string
  primaryCtaHref?: string
  secondaryCtaText?: string
  secondaryCtaHref?: string
}

export function CTASection({
  headline = "Ready to connect your operation?",
  description = "Join the operators using RidgeHQ to manage their day from one unified platform.",
  primaryCtaText = "Book a Demo",
  primaryCtaHref = "/book-demo",
  secondaryCtaText = "Explore the Platform",
  secondaryCtaHref = "/platform"
}: CTASectionProps) {
  // Prototype closing panel: an obsidian card, dark in both themes.
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-obsidian px-6 py-12 text-center text-white md:px-12 md:py-16">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--accent)]/30 blur-[100px]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="section-title tracking-tight">{headline}</h2>
            <p className="text-lg text-white/70">{description}</p>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <Button size="lg" className="h-12 rounded-lg px-6" asChild>
                <Link href={primaryCtaHref} data-ga-event="cta_primary_click">
                  {primaryCtaText}
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              {secondaryCtaText && secondaryCtaHref && (
                <Link href={secondaryCtaHref} data-ga-event="cta_secondary_click" className="btn-ghost-dark group h-12 px-6 text-base">
                  {secondaryCtaText}
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
