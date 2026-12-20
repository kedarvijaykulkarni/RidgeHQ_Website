import type { PageContent } from "@/content/types";

export const payments: PageContent = {
  path: "/platform/payments",
  meta: {
    title: "Activity POS, Payments & Daily Close",
    description: "Front-desk POS, online payments, deposits, credit notes and a daily close that all read the same orders. 0% commission on direct bookings."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Payments",
      href: "/platform/payments"
    }
  ],
  hero: {
    eyebrow: "POS & payments",
    title: "Every payment on the order it settles. A close that adds up.",
    lead: "The front desk, your website and partner sales write to the same orders. Card, cash and online payments land on those orders, so the daily close, the credit notes and the reports agree with each other.",
    accent: "A close that adds up.",
    chips: [
      "0% commission on direct bookings",
      "Paid orders never rewritten"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  facts: [
    [
      "Online payments",
      "On the order they settle"
    ],
    [
      "Daily close",
      "Counted against expected cash"
    ],
    [
      "Paid orders",
      "Credit notes on cancellation"
    ],
    [
      "Accounting export",
      "Planned · CSV today"
    ]
  ],
  sections: [
    {
      id: "lessons-hire-and-retail",
      step: "01 — Front desk",
      title: "Lessons, hire and retail on one ticket.",
      body: "The register sells walk-ins, gear hire and the sunglasses by the till in one basket, against the same seats your website sells. Card or cash, the ticket is issued on the spot.",
      bullets: [
        "Register open and close per counter",
        "Booking tickets and receipts on the spot",
        "Every sale counted in today's close"
      ],
      photo: {
        src: "PLATFORM-PAYMENTS-P1.webp",
        alt: "A customer pays by card at a windsurf centre counter with sails racked behind."
      }
    },
    {
      id: "a-deposit-online-the",
      step: "02 — Deposits & balances",
      title: "A deposit online. The balance stays on the order.",
      body: "Guests pay a deposit or in full at checkout. The order is confirmed only when the payment succeeds, and the remaining balance is tracked until the desk collects it.",
      bullets: [
        "No confirmed seat without a successful payment",
        "Outstanding balance on the dashboard",
        "Invoices with the due balance, printable as PDF"
      ],
      links: [
        {
          label: "Online booking widget",
          href: "/platform/bookings-pos"
        }
      ],
      photo: {
        src: "PLATFORM-PAYMENTS-P2.webp",
        alt: "A guest checks his booking confirmation on his phone by the lake."
      },
      tone: "soft"
    },
    {
      id: "a-paid-order-is",
      step: "03 — Changes",
      title: "A paid order is never rewritten.",
      body: "Once an order is paid, a cancellation or a change to the price produces a credit note against it. Moving a guest to another session at the same price is logged without one. The original stays exactly as issued, so anyone checking later sees what was sold and every adjustment since.",
      bullets: [
        "Append-only history per booking",
        "Credit notes in their own Bookings view",
        "Cancellations and refunds are Manager actions"
      ]
    },
    {
      id: "close-the-day-with",
      step: "04 — Daily close",
      title: "Close the day with a variance check, not a guess.",
      body: "Takings by method come straight from the day's orders. Count the drawer, see the difference against expected cash, then close.",
      bullets: [
        "Cash, desk card and online payments kept apart",
        "Refunds and credit notes on the same sheet",
        "Export the close as CSV"
      ],
      links: [
        {
          label: "Analytics & reports",
          href: "/platform/analytics"
        }
      ],
      tone: "soft"
    },
    {
      id: "ask-why-the-drawer",
      step: "AI Copilot",
      title: "Ask why the drawer is short. Approve any refund yourself.",
      accent: "Approve any refund yourself.",
      body: "The Copilot reads the day's orders and logs to explain a number. Money-moving actions are high risk: they wait for an explicit confirm, and a refund can't be undone.",
      links: [
        {
          label: "MCP guide",
          href: "/docs"
        },
        {
          label: "Everything the Copilot can do",
          href: "/ai-copilot"
        }
      ],
      tone: "dark",
      note: "Refunds stay in RidgeHQ. An outside assistant such as Claude or ChatGPT can read your bookings over MCP, but it has no refund tool."
    },
    {
      id: "payment-and-finance-connections",
      title: "Payment and finance connections, by status",
      links: [
        {
          label: "All integrations",
          href: "/integrations"
        }
      ],
      cards: [
        {
          title: "Online card payments",
          body: "Taken through your payment provider at checkout and recorded against the order they settle."
        },
        {
          title: "Desk payments",
          body: "Cash and card at the counter are recorded on the register and counted in the daily close."
        },
        {
          title: "Accounting export",
          body: "Planned, not built yet. Today: reports and fee statements in RidgeHQ and as CSV."
        }
      ]
    }
  ],
  faqTitle: "Questions about payments",
  faqs: [
    {
      question: "How are online card payments taken?",
      answer: "Through a payment provider connected to your business, and each payment is recorded against the order it settles. Ask us on the demo which provider fits your country and currency. Direct bookings carry 0% RidgeHQ commission; you pay the provider's normal processing fees."
    },
    {
      question: "What happens if an online payment fails?",
      answer: "The order isn't confirmed until the payment succeeds. A failed attempt is recorded and the customer can retry; the booking isn't counted as confirmed in the meantime."
    },
    {
      question: "Why can't we just edit a paid order?",
      answer: "Because the original amount is what your close, your commissions and your reports were built on. RidgeHQ keeps the paid order immutable and records a change to the money as a credit note, so every number can be traced back."
    },
    {
      question: "Can we export to our accounting software?",
      answer: "An accounting export is planned, not built. Today you get the reports, the daily close and fee statements inside RidgeHQ, and CSV exports your accountant can import."
    },
    {
      question: "Can we report in a currency other than euros?",
      answer: "Yes. Figures are reported in your business's own currency, and amounts in other currencies are reported separately rather than mixed into the totals."
    },
    {
      question: "Can the AI Copilot refund a customer?",
      answer: "It can propose one. A refund is a high-risk action: it only runs after a person with the right role confirms it, it's logged, and it isn't reversible by design."
    }
  ],
  cta: {
    title: "See your own close in RidgeHQ.",
    body: "A live demo with your products, your register and a real day's mix of desk and online sales.",
    outcome: {
      rows: [
        {
          text: "Day closed · cash difference €0.00",
          tag: "Export CSV",
          tone: "success"
        }
      ],
      note: "Takings, refunds and credit notes from the same orders."
    },
    secondary: {
      label: "Online booking",
      href: "/platform/bookings-pos"
    }
  },
  updated: "2026-12-19"
};
