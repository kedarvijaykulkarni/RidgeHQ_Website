import type { PageContent } from "@/content/types";

export const automation: PageContent = {
  path: "/platform/automation",
  meta: {
    title: "Activity Business Automation, Job by Job",
    description: "What RidgeHQ does automatically today, what the AI Copilot proposes behind a confirm, and what stays a one-click action for your team."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Automation",
      href: "/platform/automation"
    }
  ],
  hero: {
    eyebrow: "Platform · Automation",
    title: "Automation you can name, line by line.",
    lead: "Some things run on their own. Some the Copilot proposes and waits for your confirm. Some stay a single click for your team. Here is which is which, with nothing rounded up.",
    accent: "name, line by line.",
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  sections: [
    {
      id: "conditions",
      step: "01 — Conditions → action",
      title: "The flag is automatic. The stop is your setting. The message is one click.",
      body: "Forecasts are checked against the limits you set per activity and any session outside them is flagged. If you turn it on, new bookings stop for that session; existing guests hear from you in one message.",
      bullets: [
        "Booking stop is off by default",
        "No forecast data means no block",
        "Marine data from Stormglass, per spot"
      ],
      photo: {
        src: "PLATFORM-AUTOMATION-P1.webp",
        alt: "A surf coach steadies a beginner's board as she stands up on a small wave."
      },
      tone: "soft"
    },
    {
      id: "no-ghost-bookings-no",
      step: "02 — Money & waivers",
      title: "No ghost bookings, no unsigned guests.",
      body: "An online checkout holds its seats for 15 minutes. Pay, and the order confirms, the email goes out and a reminder follows the day before. Walk away, and the seats return to every channel on their own.",
      bullets: [
        "Waiver signed per participant at checkout",
        "Deposits with the balance tracked on the order",
        "Cancellations and price changes issue credit notes"
      ],
      links: [
        {
          label: "POS & payments",
          href: "/platform/payments"
        }
      ]
    },
    {
      id: "what-runs-and-when",
      step: "Built-in jobs",
      title: "What runs, and when.",
      body: "These run for every business on RidgeHQ. You set the inputs: limits, opening hours, the morning brief hour and email templates.",
      tone: "soft"
    },
    {
      id: "ai",
      step: "AI with brakes",
      title: "The Copilot proposes. The risk level decides how hard it asks.",
      accent: "The risk level decides how hard it asks.",
      body: "Reads and suggestions run straight away. Medium-risk changes wait for a confirm, and the reversible ones, like moving a session, can be undone for an hour. Money-moving actions get a red confirm, because they can't be undone.",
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
    },
    {
      id: "not-yet",
      title: "What isn't automated yet.",
      body: "So you can plan around it, rather than find out in season.",
      cards: [
        {
          title: "A custom rule or workflow builder",
          body: "Jobs are built in. You set their limits, hours and templates, not new triggers."
        },
        {
          title: "SMS and WhatsApp messages",
          body: "Confirmations, reminders and session messages go by email."
        },
        {
          title: "No-show risk reminders",
          body: "Confirmed bookings made more than a day ahead, with a buyer email, get a reminder about 24 hours before the start; there is no extra nudge for likely no-shows yet."
        },
        {
          title: "OTA and marketplace sync",
          body: "Booking origin is tracked today; connectors are being built with design partners. [Channel Manager](/products/channel-manager)"
        },
        {
          title: "Accounting export",
          body: "Reports and fee statements are available in RidgeHQ and as CSV today."
        },
        {
          title: "PADI / SSI sync",
          body: "Certifications are recorded and verified by your staff in RidgeHQ today."
        }
      ]
    }
  ],
  faqTitle: "Questions about automation",
  faqs: [
    {
      question: "Will RidgeHQ cancel or move sessions on its own when the weather turns?",
      answer: "No. It flags sessions outside your limits and, if you switched it on, stops new bookings for them. Moving or cancelling is your decision; the Copilot can propose a move, and it runs only when you confirm."
    },
    {
      question: "Can I edit the emails customers receive?",
      answer: "Yes. Confirmation, cancellation and reminder emails have editable templates with a preview and a test send. Failed deliveries are listed and can be resent."
    },
    {
      question: "What exactly can be undone?",
      answer: "Reversible AI actions, such as moving or cancelling a session, assigning or unassigning people, or moving a rental or room block, can be undone within an hour. Refunds, new bookings and cancelled bookings can't; they're logged and need a high-risk confirm. A maintenance hold on gear has no undo either: mark the unit returned to bring it back."
    },
    {
      question: "Do the automatic jobs cost extra?",
      answer: "No. Scheduled jobs like reminders and the morning brief are part of the platform."
    }
  ],
  cta: {
    title: "Walk through your week, job by job.",
    body: "A live demo: we'll set your limits, brief hour and email templates with you.",
    outcome: {
      rows: [
        {
          text: "Unpaid checkout released · 2 seats back",
          tag: "Hold",
          tone: "neutral"
        },
        {
          text: "Reminder email · 7 participants",
          tag: "Sent",
          tone: "success"
        }
      ]
    },
    secondary: {
      label: "Back to Automate",
      href: "/platform/automate"
    }
  },
  updated: "2026-12-19"
};
