import type { PageContent } from "@/content/types";

export const automate: PageContent = {
  path: "/platform/automate",
  meta: {
    title: "Booking Automation for Activity Businesses",
    description: "Confirmations, reminders, the morning brief and conditions flags run on their own. The AI Copilot proposes changes and waits for your confirm."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Automate",
      href: "/platform/automate"
    }
  ],
  hero: {
    eyebrow: "Platform · Automate",
    title: "The routine runs itself. You approve what matters.",
    lead: "Confirmations, reminders and the morning brief go out on their own. When the forecast or the plan changes, the Copilot proposes the fix, and changes like moving a session or refunding a booking wait for your confirm.",
    tone: "dark",
    accent: "You approve what matters.",
    chips: [
      "Confirm on medium and high risk",
      "Every action logged",
      "Claude & ChatGPT over MCP"
    ],
    secondary: {
      label: "What runs automatically",
      href: "/platform/automation"
    }
  },
  facts: [
    [
      "Medium & high-risk AI",
      "Waits for your confirm"
    ],
    [
      "Undo window",
      "1 hour, reversible actions"
    ],
    [
      "Copilot models",
      "Anthropic · OpenAI · Ollama"
    ],
    [
      "AI plans",
      "Grow & Scale"
    ]
  ],
  sections: [
    {
      id: "whats-in-automate",
      title: "What's in Automate",
      body: "Three layers, each with a clear owner: jobs that run on a schedule, numbers that add up on their own, and an assistant that proposes and waits.",
      cards: [
        {
          title: "Automation",
          body: "What runs on its own today, what the Copilot proposes, and what stays a one-click action for your team.",
          link: {
            label: "Automation",
            href: "/platform/automation"
          }
        },
        {
          title: "Analytics & reports",
          body: "Daily close, revenue by origin, P&L, staff fees and season statistics from one ledger.",
          link: {
            label: "Analytics",
            href: "/platform/analytics"
          }
        },
        {
          title: "AI Copilot & MCP",
          body: "Ask about the live day, get proposals with a risk level, and confirm before anything changes.",
          link: {
            label: "AI Copilot",
            href: "/ai-copilot"
          }
        }
      ]
    },
    {
      id: "the-morning-starts-with",
      step: "01 — Runs on its own",
      title: "The morning starts with a brief, not a hunt.",
      body: "At the hour you choose, RidgeHQ checks the day and lists what needs a decision. Confirmations, reminders and released checkout holds have already gone out overnight.",
      bullets: [
        "Confirmation email when an order confirms",
        "Reminder email about 24 hours before a booked session",
        "Overdue gear and fleet service flagged daily"
      ],
      links: [
        {
          label: "The full list of automatic jobs",
          href: "/platform/automation"
        }
      ],
      tone: "soft"
    },
    {
      id: "when-the-levante-picks",
      step: "02 — Conditions → action",
      title: "When the Levante picks up, everyone hears the same thing.",
      body: "Forecast wind is checked against the range you set for each activity, and the session is flagged. One message reaches every confirmed student on it, straight from the planner.",
      bullets: [
        "Limits per activity: wind range, direction, swell",
        "Optional stop on new bookings when outside limits",
        "The preview shows exactly who will get it"
      ],
      photo: {
        src: "PLATFORM-AUTOMATE-P1.webp",
        alt: "A wind flag stands straight out beside the kite school hut on a gusty morning."
      }
    },
    {
      id: "signed-before-the-kite",
      step: "03 — Waivers",
      title: "Signed before the kite comes out of the bag.",
      body: "Online bookings collect each participant's waiver at checkout. Walk-ins sign at the hut. The booking shows who is done, so the instructor isn't chasing paper on the beach.",
      bullets: [
        "One waiver per participant, not per booking",
        "Conditional questions on Grow and Scale",
        "Included in the platform, not metered"
      ],
      links: [
        {
          label: "Waiver App",
          href: "/products/waiver-app"
        }
      ],
      photo: {
        src: "PLATFORM-AUTOMATE-P2.webp",
        alt: "A walk-in student signs his waiver on a tablet at the kite school hut."
      },
      tone: "soft"
    },
    {
      id: "ask-from-the-assistant",
      step: "04 — Connect your AI",
      title: "Ask from the assistant you already use.",
      body: "Connect Claude or ChatGPT to your account over MCP. The token carries a staff role and follows the same confirm rules as the built-in Copilot, and you can revoke it at any time. It can't create or cancel a booking or refund money.",
      bullets: [
        "Revocable token with a staff role",
        "The Copilot's scheduling and lookup tools, without the money ones",
        "Grow and Scale plans"
      ],
      links: [
        {
          label: "MCP guide",
          href: "/docs"
        }
      ]
    },
    {
      id: "automation-you-can-read",
      step: "Brakes built in",
      title: "Automation you can read back.",
      body: "Every AI and staff action leaves a row. Reversible changes can be undone for an hour; money-moving ones can't be undone, so they ask the hardest.",
      cards: [
        {
          title: "Works within the role",
          body: "The Copilot and MCP tokens act with a staff role's permissions, checked on the server. They can't do what that role can't."
        },
        {
          title: "Confirm on medium and high risk",
          body: "Moving a session asks first. Creating, cancelling or refunding a booking asks with a red, high-risk confirm."
        },
        {
          title: "Audit and undo",
          body: "Reschedules, participant moves and rental or room block moves can be undone within an hour. Undo writes a new row; history is never deleted."
        }
      ],
      tone: "soft"
    },
    {
      id: "automate-is-one-of",
      title: "Automate is one of three parts.",
      body: "It works because the schedule, the gear and the sales are already one system.",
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
          title: "Desk, website and partners on one availability",
          label: "02 — Sell",
          body: "POS, online booking, payments and partner commissions.",
          link: {
            label: "Explore Sell",
            href: "/platform/sell"
          }
        },
        {
          title: "You are here",
          label: "03 — Automate",
          body: "Automatic jobs, reports, the Copilot and MCP."
        }
      ]
    }
  ],
  faqTitle: "Questions about Automate",
  faqs: [
    {
      question: "Can the AI change things without asking?",
      answer: "Reads and low-risk suggestions run straight away. Anything medium or high risk, such as moving a session or creating, cancelling or refunding a booking, waits for your explicit confirm. Every action is logged."
    },
    {
      question: "Can every AI action be undone?",
      answer: "No, and we say so. Reschedules, participant moves and rental or room block moves can be undone within an hour. Money-moving actions like refunds can't be reversed from a snapshot, so they need a high-risk confirm instead."
    },
    {
      question: "Is there a workflow builder for custom rules?",
      answer: "Not today. The automatic jobs are built in (confirmations, reminders, released checkout holds, overnight register close, maintenance and service alerts, the morning brief), and you set the limits and hours they use."
    },
    {
      question: "Do you send SMS or WhatsApp messages?",
      answer: "Not today. Confirmations, reminders and messages to a session's participants go out by email from RidgeHQ."
    },
    {
      question: "Which plans include the Copilot and MCP?",
      answer: "Grow and Scale. [See plans and pricing](/pricing) for what each plan includes."
    }
  ],
  cta: {
    title: "See what would run on its own at your school.",
    body: "A live demo with your products, your spots and your limits.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. Moved to Sun 10:00.",
          tag: "Undo",
          tone: "success"
        }
      ],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged."
    }
  },
  updated: "2026-12-19"
};
