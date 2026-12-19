import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { DesktopNav, MobileNav } from "@/components/marketing/SiteNav"
import { ThemeToggle } from "@/components/marketing/ThemeToggle"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      {/* First focusable element on every page; inside <header> so ClickTracker tags it "header". */}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="container-rh">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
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
            <DesktopNav />
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="hidden sm:block">
              <ThemeToggle />
            </span>
            <Link
              href="/design-partners"
              className="tap hidden items-center rounded-md px-3 text-sm font-medium text-ink-2 hover:bg-soft hover:text-ink xl:inline-flex"
            >
              Design Partners
            </Link>
            <Link href="/book-demo" className="btn-cta tap px-3.5 whitespace-nowrap sm:px-5">
              Book a Demo
            </Link>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
