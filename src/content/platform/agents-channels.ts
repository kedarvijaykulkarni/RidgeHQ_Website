import type { PageContent } from "@/content/types";

export const agentsChannels: PageContent = {
  path: "/platform/agents-channels",
  meta: {
    title: "Agent & Partner Booking Software",
    description: "Record hotel and agent bookings against live availability, with commission rules, statements and invoices. OTA connectors are in development."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Agents & channels",
      href: "/platform/agents-channels"
    }
  ],
  hero: {
    eyebrow: "Agents & channels",
    title: "Hotels and agents sell your seats. The statement writes itself.",
    lead: "Partner bookings go on the same availability as your website and your counter. Commission comes from your rules, and each partner's statement and invoice build from real orders.",
    accent: "The statement writes itself.",
    chips: [
      "0% commission on direct bookings",
      "Partner commission is yours to set",
      "OTA connectors in development"
    ],
    secondary: {
      label: "Channel Manager (in development)",
      href: "/products/channel-manager"
    }
  },
  facts: [
    [
      "Partner bookings",
      "Live · Scale plan"
    ],
    [
      "Commission rules",
      "Per product, by group"
    ],
    [
      "Partner invoices",
      "Per currency"
    ],
    [
      "OTA channel manager",
      "In development"
    ]
  ],
  sections: [
    {
      id: "the-hotel-calls-your",
      step: "01 — Partner bookings",
      title: "The hotel calls, your desk books, the partner is attached.",
      body: "When a hotel or agent sends a guest, your team creates the booking with that partner selected. You decide per partner whether the guest pays you or the partner settles later.",
      bullets: [
        "Partner chosen on the booking, by your staff",
        "Optional booking summary email to the partner",
        "Public checkout never assigns a partner"
      ],
      photo: {
        src: "PLATFORM-AGENTS-P1.webp",
        alt: "A hotel receptionist phones through a dive booking for two guests at the front desk."
      }
    },
    {
      id: "both-directions-of-the",
      step: "02 — Commission & settlement",
      title: "Both directions of the money, per partner.",
      body: "Each partner page shows the commission you owe them and, for partner-settled bookings, what they owe you. Raise a partner invoice from those orders and mark it paid when the transfer lands.",
      bullets: [
        "Commission groups with rules per product",
        "One invoice per currency",
        "Partner revenue reported by origin"
      ],
      links: [
        {
          label: "POS & payments",
          href: "/platform/payments"
        }
      ],
      tone: "soft"
    },
    {
      id: "channel-connectors-are-being",
      step: "03 — OTA & marketplace channels",
      title: "Channel connectors are being built with operators, one at a time.",
      body: "You can't sell on external channels through RidgeHQ yet. The foundations are in place, and design partners decide which connector comes first.",
      links: [
        {
          label: "Tell us your channels",
          href: "/design-partners"
        },
        {
          label: "Channel Manager",
          href: "/products/channel-manager"
        }
      ],
      cards: [
        {
          label: "In place today",
          title: "The foundations",
          body: "Booking origin and an external reference on every order, channel credentials stored per business, and one availability for every direct channel."
        },
        {
          label: "In development",
          title: "The connectors",
          body: "Availability pushed to connected channels, external bookings imported onto the day plan, cancellations synced back, and net revenue per channel."
        }
      ]
    },
    {
      id: "ai",
      step: "Ask about partners",
      title: "\"What do we owe Hotel Mar Azul this month?\"",
      body: "The Copilot, or your own assistant over MCP, reads partners and commission summaries. Reads run straight away; changes with medium or high risk wait for your confirm.",
      links: [
        {
          label: "AI Copilot",
          href: "/ai-copilot"
        }
      ],
      tone: "dark"
    }
  ],
  faqTitle: "Questions about agents & channels",
  faqs: [
    {
      question: "Can partners book online with their own link or login?",
      answer: "Not today. Your team records partner bookings with the partner attached. Public checkout deliberately never assigns a booking to a partner, so nobody can claim commission by editing a link."
    },
    {
      question: "Does RidgeHQ take a cut of partner bookings?",
      answer: "No. The commission is between you and your partner; RidgeHQ only tracks it. Direct bookings carry 0% platform commission."
    },
    {
      question: "What if a partner collects the money themselves?",
      answer: "Set that partner to \"Partner settles\". Their bookings confirm without payment at checkout, and what they owe you is tracked and invoiced from those orders, one invoice per currency."
    },
    {
      question: "Which plan includes partners?",
      answer: "The Partners area is part of the Scale plan. [Pricing](/pricing)"
    },
    {
      question: "When can I sell on OTAs through RidgeHQ?",
      answer: "The channel manager is in development, with no date promised. Connectors are being built one channel at a time with design partners; tell us which channels you sell on and it shapes the order."
    }
  ],
  cta: {
    title: "Bring your partner list to a demo.",
    body: "A live demo with your hotels and agents, their commission rules and how they pay.",
    outcome: {
      rows: [
        {
          text: "Hotel Mar Azul · commission",
          tag: "฿2,700.00",
          tone: "neutral"
        },
        {
          text: "Direct bookings · platform commission",
          tag: "฿0.00",
          tone: "success"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
