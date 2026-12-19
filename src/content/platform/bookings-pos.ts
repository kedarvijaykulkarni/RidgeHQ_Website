import type { PageContent } from "@/content/types";

export const bookingsPos: PageContent = {
  path: "/platform/bookings-pos",
  meta: {
    title: "Online Booking System for Activity Businesses",
    description: "An online booking system for your own website that sells from the same live availability as your desk. Deposits, waivers per participant, 0% commission."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Online booking & POS",
      href: "/platform/bookings-pos"
    }
  ],
  hero: {
    eyebrow: "Online booking",
    title: "A checkout on your own site, sold from the same seats as your desk.",
    lead: "Guests pick a session, add every participant, sign their own waiver and pay a deposit or in full. The booking lands on the day plan the moment the payment succeeds.",
    accent: "sold from the same seats as your desk.",
    chips: [
      "0% commission on direct bookings",
      "Confirmed only after payment",
      "One waiver per participant"
    ],
    secondary: {
      label: "See plans and pricing",
      href: "/pricing"
    }
  },
  facts: [
    [
      "Commission",
      "0% on direct bookings"
    ],
    [
      "Payment",
      "Deposit or in full"
    ],
    [
      "Confirmation",
      "Only after payment succeeds"
    ],
    [
      "Waivers",
      "Signed at checkout"
    ]
  ],
  sections: [
    {
      id: "a-booking-form-that",
      title: "A booking form that doesn't know your day is a second job.",
      body: "When the website sells from its own calendar, someone copies every booking into the schedule, chases the waiver and checks the boat isn't oversold. RidgeHQ's widget sells from the live plan, so there's nothing to copy.",
      tone: "soft",
      cards: [
        {
          title: "Sessions & group lessons",
          body: "Seats counted against the session on your plan."
        },
        {
          title: "Multi-day courses",
          body: "Every day of the course in one booking."
        },
        {
          title: "Packages",
          body: "Rooms, gear and sessions sold as one product."
        },
        {
          title: "Rentals by unit",
          body: "A real unit in the right size, not a headcount."
        }
      ]
    },
    {
      id: "an-online-booking-is",
      step: "01 — Checkout",
      title: "An online booking is already on the plan.",
      body: "The order arrives with its participants, answers and payment, marked Online, on the same Bookings list as your desk sales. Finish the checkout above and watch it appear here.",
      bullets: [
        "Every order carries its origin: Online, POS or Partner",
        "Participants and their answers sit on the booking",
        "A failed payment never holds a confirmed seat"
      ],
      links: [
        {
          label: "Everything in Sell",
          href: "/platform/sell"
        }
      ],
      photo: {
        src: "PLATFORM-ONLINE-BOOKING-P1.webp",
        alt: "A guest books a surf lesson on her phone at a café above the beach."
      }
    },
    {
      id: "take-a-deposit-keep",
      step: "02 — Deposits & commission",
      title: "Take a deposit. Keep the whole booking.",
      body: "Charge a deposit or the full price at checkout. The balance stays on the order until it's settled. RidgeHQ takes no cut of the bookings your own marketing brings in.",
      bullets: [
        "Deposit or full payment per checkout",
        "Promo codes apply to the amount actually charged",
        "You pay your gateway's fee and a flat subscription"
      ],
      links: [
        {
          label: "See plans and pricing",
          href: "/pricing"
        },
        {
          label: "How commission platforms compare",
          href: "/compare"
        }
      ]
    },
    {
      id: "paste-it-into-your",
      step: "03 — Embed",
      title: "Paste it into your site. Decide where it may run.",
      body: "Embed the checkout on your own website with a snippet. An allow-list of domains controls where your checkout is allowed to appear, so nobody else can frame it.",
      bullets: [
        "One snippet per business",
        "Domain allow-list in Settings",
        "Your checkout, not a marketplace listing"
      ],
      links: [
        {
          label: "Booking widget embed",
          href: "/integrations"
        }
      ],
      tone: "soft"
    },
    {
      id: "each-rider-signs-their",
      step: "04 — Forms & waivers",
      title: "Each rider signs their own waiver before the beach.",
      body: "Waiver, medical and your own questions are collected per participant during checkout. Questions can appear only when an earlier answer needs them. The coach sees who is ready on the booking.",
      bullets: [
        "Typed e-signature per participant",
        "Conditional medical questions",
        "Included in the platform, no per-signature fee"
      ],
      links: [
        {
          label: "Waiver App",
          href: "/products/waiver-app"
        }
      ],
      photo: {
        src: "PLATFORM-ONLINE-BOOKING-P2.webp",
        alt: "A surf coach briefs a group of eight students on the sand before their lesson."
      }
    },
    {
      id: "the-desk-and-the",
      step: "One availability",
      title: "The desk and the widget count the same seats.",
      body: "Sell two places at the counter and the widget shows it straight away. When the last place goes, both channels stop selling.",
      tone: "soft"
    }
  ],
  faqTitle: "Questions about online booking",
  faqs: [
    {
      question: "Do you charge a commission on online bookings?",
      answer: "No. Direct bookings through your own website carry 0% platform commission. You pay your payment provider's normal fee and a flat monthly subscription."
    },
    {
      question: "Which payment gateways work with the widget?",
      answer: "A payment provider connected to your business takes the card payment, and RidgeHQ records it on the order it settles. Ask us on the demo which provider fits your country and currency."
    },
    {
      question: "What if a guest's payment fails?",
      answer: "The order isn't confirmed until the payment succeeds. A failed attempt is recorded and the guest can retry; the booking isn't counted as confirmed in the meantime."
    },
    {
      question: "Can we take a deposit instead of the full price?",
      answer: "Yes. Take a deposit at checkout and the balance is scheduled and tracked against the order until it's settled."
    },
    {
      question: "What happens if a paid booking changes?",
      answer: "The original order stays as issued and the change produces a credit note, so your revenue records still reconcile. See [POS & payments](/platform/payments)."
    }
  ],
  cta: {
    title: "See the widget with your own lessons in it.",
    body: "A live demo, set up with your sessions, prices and waiver.",
    outcome: {
      rows: [
        {
          text: "Payment succeeded · order confirmed",
          tag: "€0.00 commission",
          tone: "success"
        }
      ],
      note: "Online orders confirm only after the payment succeeds."
    }
  },
  updated: "2026-12-19"
};
