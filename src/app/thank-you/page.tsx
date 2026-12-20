import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { CallLine } from "@/components/site/CallLinks";

export const metadata = {
  title: "Thank You",
  description: "We've received your inquiry.",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-[70vh] items-center py-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="grid-texture absolute inset-0" />
      </div>
      <div className="container-rh relative">
        <div className="card mx-auto max-w-xl p-8 text-center shadow-[0_24px_50px_-28px_rgb(11_13_18_/_0.35)] md:p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/15">
            <CheckCircle2 className="h-8 w-8 text-accent" aria-hidden />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Request Received</h1>
          <p className="mt-4 text-lg text-ink-2">
            Thank you for reaching out to RidgeHQ. A member of our founding team will review your details and get back to you shortly.
          </p>
          <CallLine className="mt-4" />
          <div className="pt-6">
            <Link href="/" className="btn-ghost tap">
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
