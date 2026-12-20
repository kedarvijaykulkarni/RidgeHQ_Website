import type { PageContent } from "@/content/types";

export const sell: PageContent = {
  path: "/platform/sell",
  meta: {
    title: "Activity Booking & POS Software",
    description: "Sell at the desk, on your own website and through partners from one live availability, with 0% commission on direct bookings."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Sell",
      href: "/platform/sell"
    }
  ],
  hero: {
    eyebrow: "Platform · Sell",
    title: "Every sale, one seat count. Wherever it's sold.",
    lead: "The counter, your website and your partners write to the same availability and the same order. A seat sold at the desk is gone online the same second, and nothing is typed in twice.",
    accent: "Wherever it's sold.",
    chips: [
      "0% direct booking commission",
      "Online orders confirm after payment",
      "Credit notes, not silent edits"
    ],
    secondary: {
      label: "Explore online booking",
      href: "/platform/bookings-pos"
    }
  },
  facts: [
    [
      "Direct bookings",
      "0% platform commission"
    ],
    [
      "Online payments",
      "Recorded on the order"
    ],
    [
      "Unpaid checkouts",
      "Seats freed after 15 min"
    ],
    [
      "OTA channel manager",
      "In development"
    ]
  ],
  sections: [
    {
      id: "whats-in-sell",
      title: "What's in Sell",
      body: "Every way a booking comes in, written to one order model, so the schedule, the gear and the books all see the same sale.",
      cards: [
        {
          title: "Online booking",
          body: "A checkout on your own site, with waivers per participant, deposits and promo codes on the charged total.",
          link: {
            label: "Online booking",
            href: "/platform/bookings-pos"
          }
        },
        {
          title: "POS & payments",
          body: "Register with sessions, rentals and retail on one ticket, daily close, invoices and credit notes.",
          link: {
            label: "POS & payments",
            href: "/platform/payments"
          }
        },
        {
          title: "Agents & channels",
          body: "Partner bookings with commission rules and statements. External channel connectors are in development.",
          link: {
            label: "Agents & channels",
            href: "/platform/agents-channels"
          }
        }
      ],
      note: "The Copilot can create a booking for you too: it is a high-risk action, so it runs only after you confirm. [AI Copilot](/ai-copilot)"
    },
    {
      id: "your-checkout-on-your",
      step: "01 — Online booking",
      title: "Your checkout, on your site, on your terms.",
      body: "Guests book against live capacity, each participant signs their own waiver, and you choose deposit or full payment. The order only confirms once the payment succeeds.",
      bullets: [
        "Per-participant waiver and questions at checkout",
        "Deposit now, balance tracked on the order",
        "Embed only on the domains you allow"
      ],
      links: [
        {
          label: "Explore online booking",
          href: "/platform/bookings-pos"
        }
      ],
      photo: {
        src: "PLATFORM-SELL-P2.webp",
        alt: "A surf coach pushes a student into a small wave during an improver lesson."
      },
      tone: "soft"
    },
    {
      id: "a-counter-that-closes",
      step: "02 — Front desk",
      title: "A counter that closes the day for you.",
      body: "Lessons, hire and retail go on one ticket. Every order keeps its origin, so the daily close shows what came from the website, the counter and partners, and a cancellation or price change on a paid order issues a credit note.",
      bullets: [
        "Register open and close with cash reconciliation",
        "Revenue by origin: direct, walk-in, partner",
        "Paid orders stay immutable"
      ],
      links: [
        {
          label: "POS & payments",
          href: "/platform/payments"
        }
      ],
      photo: {
        src: "PLATFORM-SELL-P1.webp",
        alt: "A customer pays by card at the surf school counter, with boards and wetsuits racked behind."
      }
    },
    {
      id: "hotels-and-agents-sell",
      step: "03 — Agents & partners",
      title: "Hotels and agents sell from the same seats.",
      body: "When a partner sends a guest, your team records the booking with that partner attached. Commission is worked out from your rules, and the partner's statement builds itself.",
      bullets: [
        "Commission groups and rules per product",
        "Customer pays you, or the partner settles",
        "Partner invoices per currency"
      ],
      links: [
        {
          label: "Explore agents & channels",
          href: "/platform/agents-channels"
        }
      ],
      tone: "soft"
    },
    {
      id: "0-commission-on-your",
      step: "Pricing",
      title: "0% commission on your direct bookings.",
      body: "A flat subscription, and no cut of the bookings your own marketing earns. You pay your payment provider's normal fees and nothing per booking to us.",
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
      id: "sell-is-one-of",
      title: "Sell is one of three parts.",
      body: "Every sale lands on the plan your team runs and the routine that runs itself.",
      cards: [
        {
          title: "Schedule, staff and gear on one board",
          label: "01 — Manage",
          body: "Sessions, instructors, boats, kit and conditions.",
          link: {
            label: "Explore Manage",
            href: "/platform/manage"
          }
        },
        {
          title: "You are here",
          label: "02 — Sell",
          body: "Desk, website, partners and payments."
        },
        {
          title: "The routine runs; you approve what matters",
          label: "03 — Automate",
          body: "Confirmations, reminders, reports and the Copilot.",
          link: {
            label: "Explore Automate",
            href: "/platform/automate"
          }
        }
      ],
      tone: "soft"
    }
  ],
  faqTitle: "Questions about Sell",
  faqs: [
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% platform commission. You pay your payment provider's normal fee and a flat monthly subscription."
    },
    {
      question: "Can the website and the desk sell the same session?",
      answer: "Yes. Both draw from the same live availability, so a seat sold at the counter is unavailable online straight away, and the other way round."
    },
    {
      question: "What happens if an online payment fails?",
      answer: "The order isn't confirmed until the payment succeeds. An unpaid checkout holds its seats for 15 minutes and then releases them, so nobody keeps a place they never paid for."
    },
    {
      question: "Can partners book online through their own link?",
      answer: "Not today. Your team records partner bookings with the partner attached, and RidgeHQ calculates the commission and builds the statement. Public checkout never assigns a booking to a partner."
    },
    {
      question: "Can I sell on OTAs and marketplaces through RidgeHQ?",
      answer: "Not yet. The channel manager is in development: booking origin and external references are already stored on every order, and connectors are being built with design partners. [Channel Manager](/products/channel-manager)"
    }
  ],
  cta: {
    title: "See your own checkout in RidgeHQ.",
    body: "A live demo with your products, your prices and your counter.",
    outcome: {
      rows: [
        {
          text: "Sync · Seats 6 → 4 left on every channel",
          tone: "info"
        },
        {
          text: "Platform commission",
          tag: "€0.00",
          tone: "success"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
