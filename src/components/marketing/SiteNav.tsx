"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/marketing/ThemeToggle";
import { mainNav } from "@/lib/config/navigation";
import { phone } from "@/lib/config/site";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function DesktopNav() {
  const pathname = usePathname() ?? "/";
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center text-sm font-medium text-ink-2">
        {mainNav.map((n) => (
          <li key={n.href}>
            <Link
              href={n.href}
              aria-current={isActive(pathname, n.href) ? "page" : undefined}
              className="tap inline-flex items-center rounded-md px-3 hover:bg-soft hover:text-ink aria-[current=page]:text-ink"
            >
              {n.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Menu button and panel below the lg breakpoint. Closes on navigation, Escape and outside clicks. */
export function MobileNav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (pathname !== renderedPath) {
    setRenderedPath(pathname);
    setOpen(false);
  }
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="lg:hidden"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        className="tap inline-flex items-center justify-center rounded-lg text-ink hover:bg-soft"
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>
      <nav
        id="mobile-nav-panel"
        aria-label="Main"
        hidden={!open}
        data-ga-location="mobile_nav"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-line bg-bg px-5 py-4 shadow-lg"
      >
        <ul className="text-base font-medium">
          {[...mainNav, { title: "AI Copilot", href: "/ai-copilot" }, { title: "Blog", href: "/blog" }, { title: "Design Partners", href: "/design-partners" }, { title: "Contact", href: "/contact" }].map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(pathname, n.href) ? "page" : undefined}
                className="tap flex items-center rounded-md px-3 hover:bg-soft aria-[current=page]:text-accent"
              >
                {n.title}
              </Link>
            </li>
          ))}
        </ul>
        <a href={phone.href} className="tap flex items-center gap-2 rounded-md px-3 font-medium hover:bg-soft">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {phone.display}
        </a>
        <div className="mt-2 flex items-center justify-between border-t border-line px-3 pt-2 sm:hidden">
          <span className="text-sm text-ink-2">Light or dark</span>
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
