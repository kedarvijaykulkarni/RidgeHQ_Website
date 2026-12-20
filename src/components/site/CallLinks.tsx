import { Phone } from "lucide-react";
import { phone } from "@/lib/config/site";

/**
 * Phone button in the bottom right corner of every page. An icon until it is
 * hovered or focused, then the text slides out. The text is always in the
 * page, so a screen reader hears the number either way. A touch screen has no
 * hover, so there the button always says that an AI assistant answers. On a
 * phone or a touch screen it steps aside on pages with a form, where it would cover the fields;
 * those pages show the number beside the form or under the closing buttons.
 */
export function FloatingCall() {
  return (
    <aside aria-label="Call RidgeHQ">
      <a
        href={phone.href}
        data-ga-location="floating_call"
        className="group fixed right-4 bottom-4 z-40 flex h-14 items-center rounded-full bg-ink text-bg shadow-[0_12px_30px_-8px_rgb(11_13_18_/_0.5)] ring-1 ring-bg/20 sm:right-6 sm:bottom-6 max-sm:[body:has(#lead-form)_&]:hidden [@media(hover:none)]:[body:has(#lead-form)_&]:hidden print:hidden"
      >
        <span className="grid h-14 w-14 shrink-0 place-items-center">
          <Phone className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="hidden pr-5 text-xs leading-4 font-semibold [@media(hover:none)]:block">
          Call our <br />
          AI assistant
        </span>
        <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] motion-reduce:transition-none">
          <span className="overflow-hidden whitespace-nowrap">
            <span className="block pr-6 text-sm leading-5 font-semibold">Call us to book a demo</span>{" "}
            <span className="block pr-6 text-xs leading-4">{phone.display} · AI assistant answers</span>
          </span>
        </span>
      </a>
    </aside>
  );
}

/** One line with the number, under a page's main buttons. */
export function CallLine({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <p className={`text-sm ${dark ? "text-white/70" : "text-ink-2"} ${className}`}>
      Rather talk?{" "}
      <a
        href={phone.href}
        className={`inline-flex min-h-11 items-center gap-1.5 font-semibold whitespace-nowrap underline underline-offset-4 ${dark ? "text-white decoration-white/40 hover:decoration-white" : "text-ink decoration-line-strong hover:decoration-ink"}`}
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        {phone.display}
      </a>{" "}
      Our AI assistant answers.
    </p>
  );
}

/** The number as a card, beside a form. */
export function CallCard() {
  return (
    <a href={phone.href} className="card mt-8 flex items-center gap-4 p-4 transition hover:border-accent/40 sm:p-5">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
        <Phone className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-ink-2">Rather talk? Call us</span>{" "}
        <span className="block text-lg font-bold">{phone.display}</span>{" "}
        <span className="block text-sm text-ink-2">Our AI assistant answers questions and sets a time for a demo or a callback.</span>
      </span>
    </a>
  );
}
