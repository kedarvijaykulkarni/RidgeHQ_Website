import { Container } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { ScreenshotFrame } from "@/components/marketing/ScreenshotFrame";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

// Homepage hero (prototype layout: copy left, product right, faint grid).
// A server component: no entrance animation, so the h1 paints at once (LCP).
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)] pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[var(--accent)]/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
        <div className="lg:col-span-5">
          <span className="eyebrow font-mono tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--cta)]" aria-hidden="true" />
            THE ACTIVITY BUSINESS OS
          </span>

          <h1 className="mt-5 text-[38px] leading-[1.05] font-extrabold tracking-tight text-[var(--ink)] md:text-[56px] md:leading-[1.04]">
            Run your entire activity business from <span className="text-gradient-accent">one HQ</span>.
          </h1>

          <p className="mt-5 text-[17px] leading-7 text-[var(--ink-secondary)]">
            RidgeHQ connects bookings, schedules, staff, customers, gear, rentals, trips, payments and daily operations in one live system &mdash; with an AI copilot built around the work.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button size="lg" className="h-12 rounded-lg px-6" asChild>
              <Link href="/book-demo">Book a Demo <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 rounded-lg bg-[var(--bg)] px-6" asChild>
              <Link href="/design-partners">Join the Design Partner Program <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1 text-[var(--ink-tertiary)] group-hover:text-[var(--accent)]" /></Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ScreenshotFrame
            src="/images/product/event-planner.webp"
            alt="RidgeHQ event planner showing a day's sessions, staff, and resources on one timeline"
            priority
            sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, (min-width: 640px) 92vw, 100vw"
          />
        </div>
      </Container>
    </section>
  );
}
