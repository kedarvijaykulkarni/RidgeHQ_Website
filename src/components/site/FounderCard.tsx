import Image from "next/image";
import { SocialLinks, companyLinks, founderLinks } from "@/components/marketing/SocialLinks";

/** Who runs the demo. The introduction stays closed, so the demo button leads. */
export function FounderCard() {
  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center gap-4">
        <Image
          src="/images/photos/BOOK-DEMO-P1.webp"
          alt="Portrait of Kedar Vijay Kulkarni, founder of RidgeHQ"
          width={160}
          height={160}
          sizes="80px"
          className="h-20 w-20 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h3 className="text-lg font-bold">Kedar Vijay Kulkarni</h3>
          <p className="text-sm text-ink-2">Founder of RidgeHQ. Runs your demo.</p>
          <SocialLinks links={founderLinks} className="-ml-3" />
        </div>
      </div>
      <a href="#lead-form" className="btn-cta tap mt-5 w-full justify-center">
        Request your demo <span aria-hidden="true">→</span>
      </a>
      <details className="group mt-4 border-t border-line">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 pt-3 font-semibold [&::-webkit-details-marker]:hidden">
          Meet Kedar
          <span className="text-xl text-ink-3 transition group-open:rotate-45" aria-hidden="true">
            +
          </span>
        </summary>
        <div className="space-y-3 pt-2 text-[15px] leading-6 text-ink-2">
          <p>
            Kedar is a software engineer with more than 20 years of experience, based in Thane, Mumbai, India. That includes booking software for watersports and travel, payment systems, and AI tools in daily use.
          </p>
          <p>
            Kedar builds and runs RidgeHQ alone, with AI coding assistants. On the call you can ask why something works the way it does, or why it isn&apos;t there yet, and get the answer from the person who decided it.
          </p>
          <div>
            <p className="text-sm font-semibold text-ink">Follow RidgeHQ</p>
            <SocialLinks links={companyLinks} className="-ml-3" />
          </div>
        </div>
      </details>
    </div>
  );
}
