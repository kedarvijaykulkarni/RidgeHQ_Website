import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone } from "lucide-react"
import { phone } from "@/lib/config/site"
import { SocialLinks, companyLinks } from "./SocialLinks"
import { footerNav } from "@/lib/config/navigation"

export function Footer() {
  return (
    <footer className="border-t border-line bg-soft pt-14 pb-24">
      <div className="container-rh">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-sm md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" aria-label="RidgeHQ home" className="tap flex w-fit items-center gap-2.5 font-bold tracking-tight">
              <Image src="/images/logo/ridgehq-logo-128x128.png" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" />
              RidgeHQ
            </Link>
            <p className="mt-2 max-w-xs text-ink-3">The operating system for activity businesses.</p>
            <a href={phone.href} className="tap mt-2 flex w-fit items-center gap-2 font-semibold hover:text-accent">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {phone.display}
            </a>
            <p className="text-xs text-ink-3">Our AI assistant answers.</p>
            <SocialLinks links={companyLinks} className="mt-3 -ml-3" />
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={`${col.title} links`}>
              <h2 className="font-semibold">{col.title}</h2>
              <ul className="mt-2 text-ink-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-11 items-center hover:text-ink lg:min-h-8">
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-12 border-t border-line pt-6 text-xs text-ink-3">
          &copy; {new Date().getFullYear()} RidgeHQ. Product screens on this site use fictional demo data.
        </p>
      </div>
    </footer>
  )
}
