import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Layout"
import { NavMenu } from "@/components/marketing/NavMenu"
import { MobileNav } from "@/components/marketing/MobileNav"
import { ThemeToggle } from "@/components/marketing/ThemeToggle"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      {/* First focusable element on every page; inside <header> so ClickTracker tags it "header". */}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <Link href="/" aria-label="RidgeHQ home" className="flex min-h-11 items-center gap-2.5 rounded-md">
              <Image
                src="/images/logo/ridgehq-logo-128x128.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg"
                priority
              />
              <span className="text-[17px] font-bold tracking-tight text-[var(--ink)]">
                Ridge<span className="text-gradient-accent">HQ</span>
              </span>
            </Link>
            <NavMenu />
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-alt)] hover:text-[var(--ink)] sm:inline-flex"
            >
              Contact
            </Link>
            <Button className="hidden h-11 rounded-lg px-5 sm:inline-flex" asChild>
              <Link href="/book-demo">Book a Demo</Link>
            </Button>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  )
}
