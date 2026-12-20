import type { PageContent } from "@/content/types";

export const analytics: PageContent = {
  path: "/platform/analytics",
  meta: {
    title: "Reporting & Analytics for Activity Businesses",
    description: "Revenue by origin, daily close, customer history and season statistics, read from the same orders and sessions your team works with."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Analytics",
      href: "/platform/analytics"
    }
  ],
  hero: {
    eyebrow: "Analytics & reports",
    title: "The numbers you ask for, from the orders you already have.",
    lead: "Today's sessions, revenue by channel, the daily close and who keeps coming back. RidgeHQ reads them from the same bookings, payments and sessions your team runs, so nobody builds a spreadsheet on Sunday night.",
    accent: "from the orders you already have.",
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  sections: [
    {
      id: "five-report-areas-one",
      title: "Five report areas, one ledger",
      tone: "soft",
      cards: [
        {
          title: "Sales",
          body: "Revenue by date and origin, top products, daily close."
        },
        {
          title: "Register",
          body: "Opens, closes and cash differences per counter."
        },
        {
          title: "Fees",
          body: "Staff fees from sessions taught, with statements as CSV."
        },
        {
          title: "Financials",
          body: "Expenses, net profit, margin and a 12-month view."
        },
        {
          title: "Operations",
          body: "Sessions, participant-days and activity mix. No money figures."
        }
      ]
    },
    {
      id: "every-guests-history-on",
      step: "01 — Customers",
      title: "Every guest's history on one record.",
      body: "Bookings, sizes, waivers, credit and notes stay on the customer, not in a coach's memory. When Anna rebooks, the desk sees her credit and her lifejacket size before she finishes her sentence.",
      bullets: [
        "Booking history with order numbers",
        "Stored sizes and waiver status",
        "Credit from cancellations, ready to use"
      ],
      photo: {
        src: "PLATFORM-ANALYTICS-P1.webp",
        alt: "Two sailing school staff look at the day's numbers on a tablet in the office."
      }
    },
    {
      id: "see-which-channel-brings",
      step: "02 — Sales",
      title: "See which channel brings the money in.",
      body: "Daily income for the month, revenue split by origin (desk, website, partners) and your top products. Every figure traces back to an order, in your own currency.",
      bullets: [
        "Revenue by origin: POS, Online, Partner",
        "Other currencies reported separately",
        "Revenue report exports to CSV"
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
      id: "share-how-busy-you",
      step: "03 — Operations",
      title: "Share how busy you were, without sharing revenue.",
      body: "Operational statistics count sessions, participant-days, returning customers and when the week actually peaks. There are no money figures in this view, so it's safe to put on the staff-room screen.",
      bullets: [
        "Activity by day and hour",
        "Activity mix and vessel utilisation",
        "Presets: this month, this year, last 12 months"
      ],
      links: [
        {
          label: "Scheduling",
          href: "/platform/scheduling"
        }
      ]
    },
    {
      id: "one-close-per-trading",
      step: "04 — Daily close",
      title: "One close per trading day, checked against the drawer.",
      body: "Cash, desk card and online takings, refunds and credit notes for the day, with a variance check before you lock it. Anna's weather credit shows up here as the credit note it is.",
      bullets: [
        "Expected versus counted cash",
        "Credit notes, never rewritten orders",
        "CSV export today; accounting export planned"
      ],
      tone: "soft"
    },
    {
      id: "ask-the-report-a",
      step: "AI Copilot",
      title: "Ask the report a question. Get the number and where it came from.",
      accent: "Get the number and where it came from.",
      body: "The Copilot reads the same reports you do, with your role's permissions. These questions only read data, so nothing needs confirming. Medium- and high-risk changes still wait for your yes.",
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
      tone: "dark"
    }
  ],
  faqTitle: "Questions about reporting",
  faqs: [
    {
      question: "Can RidgeHQ show profit, not just revenue?",
      answer: "Yes. Record expenses (including recurring ones) and the Financials view shows revenue from captured payments, expenses, net profit, margin and a 12-month trend."
    },
    {
      question: "Can we share performance numbers with staff without showing revenue?",
      answer: "Yes. The operational statistics view contains no money figures, and a role setting controls who can see revenue anywhere else, including the dashboard tiles."
    },
    {
      question: "Can we export reports to our accountant?",
      answer: "The revenue report, daily closes and fee statements export as CSV today. A direct export to accounting software is planned, not built."
    },
    {
      question: "Do you report utilisation per unit of gear?",
      answer: "Per-vessel utilisation is reported for boats. Per-unit utilisation for smaller gear isn't reported yet."
    },
    {
      question: "What about mixed currencies?",
      answer: "Figures are reported in your business's own currency, and amounts in other currencies are listed separately rather than mixed into the totals."
    }
  ],
  cta: {
    title: "See your own month in the reports.",
    body: "A live demo with your products and a realistic month of bookings.",
    outcome: {
      rows: [
        {
          text: "Takings today",
          tag: "£1,845",
          tone: "success"
        },
        {
          text: "Outstanding balance",
          tag: "£640",
          tone: "warning"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
