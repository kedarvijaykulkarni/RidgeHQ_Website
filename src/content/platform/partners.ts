import type { PageContent } from "@/content/types";

export const partners: PageContent = {
  path: "/platform/partners",
  meta: {
    title: "Partner Commission Tracking Software",
    description: "Track hotel, agent and reseller bookings with commission groups, statements and invoices that build from real orders."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Partners",
      href: "/platform/partners"
    }
  ],
  hero: {
    eyebrow: "Partners & commission",
    title: "The hotel desk sells your dives. The commission adds itself up.",
    lead: "Hotels, travel desks and agencies get a partner profile and a commission group. Attach a partner to a booking and RidgeHQ tracks what you owe them, what they owe you, and the invoice for the period.",
    accent: "The commission adds itself up.",
    chips: [
      "Percentage or net-price rules",
      "Customer pays you, or partner settles",
      "Never sums currencies"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  facts: [
    [
      "Rule types",
      "Percentage · Net price"
    ],
    [
      "Payment",
      "2 responsibilities"
    ],
    [
      "Invoices",
      "One per currency"
    ],
    [
      "Copilot",
      "2 read-only tools"
    ]
  ],
  sections: [
    {
      id: "detail",
      step: "01 — One partner, both directions of money",
      title: "What you owe them. What they owe you. Kept apart.",
      body: "Commission owed to the partner comes from confirmed orders attributed to them. When a partner settles, their guests pay nothing at checkout and the order total shows as owed by the partner, reconciled through partner invoices.",
      bullets: [
        "Booking summary email to the partner, on or off",
        "Every partner booking, one click from its order",
        "Invoices are drafted, sent, paid or voided"
      ]
    },
    {
      id: "groups",
      step: "02 — Commission groups",
      title: "Ten percent on fun dives, a net price on courses.",
      body: "A commission group holds one rule per product: a percentage, or a net price you keep. Put every hotel in \"Hotels\" and change their deal in one place.",
      bullets: [
        "Rules per product, edited or deleted any time",
        "Net-price values in your currency",
        "Partner profiles and groups are managed by Managers"
      ],
      tone: "soft"
    },
    {
      id: "attach",
      photo: { src: "PLATFORM-PARTNERS-P1.webp", alt: "A travel-desk agent phones in a booking from the pier." },
      step: "03 — On the booking",
      title: "One optional field on the booking form.",
      body: "When the travel desk phones in a guest, staff pick the partner while booking. The order carries the partner from then on, so commission and settlement follow without a spreadsheet.",
      links: [
        {
          label: "Agents & channels",
          href: "/platform/agents-channels"
        }
      ]
    },
    {
      id: "copilot",
      step: "Ask about partners",
      title: "\"What do we owe the liveaboard agency?\" Per currency, never added together.",
      accent: "Per currency, never added together.",
      body: "The Copilot lists partners with their codes, groups and payment arrangements, and sums commission from confirmed orders. Both tools are reads. Medium- and high-risk actions wait for your confirm.",
      tone: "dark"
    },
    {
      id: "partners-are-one-channel",
      photo: { src: "PLATFORM-PARTNERS-P2.webp", alt: "A resort receptionist hands a printed booking slip across the counter." },
      title: "Partners are one channel among several",
      body: "Your website widget, the front desk and partner bookings all sell from the same availability.",
      links: [
        {
          label: "Agents & channels",
          href: "/platform/agents-channels"
        },
        {
          label: "Channel Manager",
          href: "/products/channel-manager"
        },
        {
          label: "Online booking",
          href: "/platform/bookings-pos"
        },
        {
          label: "POS & payments",
          href: "/platform/payments"
        }
      ],
      tone: "soft"
    }
  ],
  faqTitle: "Questions about partners",
  faqs: [
    {
      question: "What's the difference between the two payment options?",
      answer: "\"Customer pays school\" is a normal checkout. \"Partner settles\" confirms the booking without collecting payment; the partner remits the order total separately, and it shows as owed by the partner until reconciled through partner invoices."
    },
    {
      question: "We sell in more than one currency. What happens?",
      answer: "Commission is shown per currency and never summed across currencies. A partner invoice covers one currency; choose \"All currencies\" to create one invoice each."
    },
    {
      question: "Can a partner log in and book?",
      answer: "Partner bookings are recorded by your staff, with the partner chosen on the booking form. Bookings from your public booking page are never attributed to a partner. Partners can receive a booking summary email if you switch it on for them."
    },
    {
      question: "What happens when we stop working with a partner?",
      answer: "Deactivate them. RidgeHQ first checks for open orders (draft, pending or confirmed) and asks you to resolve or reassign them, so nothing is left hanging. The profile, past bookings and invoices stay."
    }
  ],
  cta: {
    title: "Bring your partner deals with you.",
    body: "A live demo with your hotels, agents and their commission rules.",
    outcome: {
      rows: [
        {
          text: "Commission owed to partner",
          tag: "฿6,540.00",
          tone: "neutral"
        },
        {
          text: "PI2026-0006",
          tag: "Paid",
          tone: "success"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
