import type { PageContent } from "@/content/types";

export const surfCamps: PageContent = {
  path: "/solutions/surf-camps",
  meta: {
    title: "Surf Camp Booking Software: Beds & Lessons",
    description: "Surf camp booking software: one order holds the bed, the board and the airport transfer, with lessons planned on the tide. Deposits online."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Surf Camps",
      href: "/solutions/surf-camps"
    }
  ],
  hero: {
    eyebrow: "Surf camp booking software",
    title: "From packages to daily schedules, one flow.",
    lead: "Surf camp booking software that keeps beds, daily lessons, gear and guest prep together. RidgeHQ sells week stays as packages with add-ons, collects deposits, captures guest details up front and runs the daily roster without spreadsheets.",
    accent: "one flow.",
    chips: [
      "0% direct booking commission",
      "Bed, gear and add-ons on one order",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "SURF-CAMPS-P1.webp",
      alt: "A surf coach leads camp guests with softboards to the beach at sunrise."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Now onboarding"
    ],
    [
      "Built for",
      "Surf camps and retreats"
    ],
    [
      "Direct bookings",
      "0% platform commission"
    ],
    [
      "Onboarding",
      "Founder-led setup"
    ]
  ],
  sections: [
    {
      id: "reality",
      step: "The operational reality",
      title: "Every changeover day is a fire drill.",
      body: "A surf camp week has many moving parts per guest: a bed, an airport pickup, a lesson group at their level and a note for the kitchen. Here is what changes when they share one order.",
      pairs: [
        {
          before: "Bed, pickup, lesson group and kitchen note live in four sheets.",
          after: "One package order carries the bed, the rental gear and the add-ons."
        },
        {
          before: "Allergy details turn up on arrival day.",
          after: "Conditional waiver questions ask for details only when a guest answers yes."
        },
        {
          before: "Next week’s lessons are rebuilt by hand.",
          after: "Clone a week of sessions forward; the room calendar shows who arrives and leaves."
        }
      ],
      photo: {
        src: "SURF-CAMPS-P2.webp",
        alt: "The camp host walks guests through the day’s plan over breakfast."
      },
      tone: "soft"
    },
    {
      id: "s1",
      step: "01 — A whole week in one package",
      title: "Bed, board and transfer on one order.",
      body: "A camp product bundles accommodation and rental components and carries add-ons such as an airport transfer. Guests book it through your own widget with a deposit, and every part lands on one order.",
      bullets: [
        "Camp products bundling accommodation and rental components",
        "Optional or mandatory add-ons, such as a transfer",
        "Deposit or full payment through your own booking widget"
      ],
      links: [
        {
          label: "Explore specialized products",
          href: "/platform/specialized-products"
        }
      ]
    },
    {
      id: "s2",
      step: "02 — Changeover without the fire drill",
      title: "Rooms and lessons change over together.",
      body: "Lessons sit in the planner; the room calendar shows who arrives and leaves. Both read the same orders, so Sunday’s intake lines up with Monday’s first lesson.",
      bullets: [
        "Clone a week of sessions forward for the next intake",
        "Overlap checks on instructor assignments",
        "Email everyone booked on a session from the planner"
      ],
      cards: [
        {
          title: "Demo Surf Camp",
          body: ""
        }
      ],
      links: [
        {
          label: "Explore scheduling",
          href: "/platform/scheduling"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — Lessons on the right tide",
      title: "Every lesson checked against the tide and swell.",
      body: "Tide, swell and wind for your break sit beside each lesson, against limits you set per activity. A first-timer group on the wrong tide is flagged before anyone leaves the camp.",
      bullets: [
        "Tide, swell and wind for your break on each lesson",
        "Per-activity limits, so first-timers get their own",
        "You decide: run it, move it, or ask the Copilot"
      ],
      links: [
        {
          label: "Stormglass integration",
          href: "/integrations"
        }
      ],
      photo: {
        src: "SURF-CAMPS-P3.webp",
        alt: "A coach reviews surf footage with guests around a laptop."
      },
      tone: "soft"
    },
    {
      id: "flow",
      step: "Booking to close",
      title: "From the booking to the end of the week.",
      body: "Six steps on one order. The bed, the lesson roster and the final balance read the same record.",
      steps: [
        {
          title: "Book the week",
          body: "A guest books a camp package online with any add-ons and pays a deposit.",
          badge: "Online · deposit US$300"
        },
        {
          title: "Hold the bed",
          body: "The package’s accommodation is reserved on the room calendar.",
          badge: "Frangipani · bed 1"
        },
        {
          title: "Collect details",
          body: "Waiver, health questions and sizes are captured before arrival.",
          badge: "Waiver valid"
        },
        {
          title: "Plan lessons",
          body: "The week’s lessons sit in the planner with tide and swell context.",
          badge: "5 lessons · Batu Bolong"
        },
        {
          title: "Run changeover",
          body: "The room calendar and rosters show who arrives and leaves.",
          badge: "3 out · 4 in · Sun"
        },
        {
          title: "Close the week",
          body: "Balances settle and revenue lands in reporting.",
          badge: "Balance US$670 settled"
        }
      ],
      photo: {
        src: "SURF-CAMPS-P4.webp",
        alt: "A tidy dorm room with numbered bunk beds and a board against the wall."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "A Copilot that reads the week, not just the day, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads the room calendar, the guest answers, the lessons and the tide. It proposes the fix. Medium- and high-risk actions wait for a manager to confirm, and every action is logged.",
      links: [
        {
          label: "Everything the Copilot can do",
          href: "/ai-copilot"
        }
      ],
      tone: "dark"
    },
    {
      id: "numbers",
      step: "Run the numbers",
      title: "What do empty beds and missed lessons cost a camp?",
      body: "Free calculators built for activity businesses. Every input is yours to change, and the formula is shown.",
      links: [
        {
          label: "No-show cost calculator",
          href: "/tools/no-show-cost-calculator"
        },
        {
          label: "Revenue leakage calculator",
          href: "/tools/revenue-leakage-calculator"
        },
        {
          label: "Instructor utilization calculator",
          href: "/tools/instructor-utilization-calculator"
        },
        {
          label: "Capacity utilization calculator",
          href: "/tools/capacity-utilization-calculator"
        },
        {
          label: "Guides for surf camps on the blog",
          href: "/blog"
        }
      ]
    }
  ],
  faqTitle: "Surf camp booking software: common questions",
  faqs: [
    {
      question: "Can one booking cover the bed, lessons and gear?",
      answer: "Yes. A camp product bundles accommodation and rental components, and extras such as an airport transfer can be added as add-ons, all on one order."
    },
    {
      question: "How do we capture dietary needs?",
      answer: "Add them as questions on your waiver form. Conditional questions only appear when needed: for example, ask for allergy details only when a guest answers yes."
    },
    {
      question: "Does RidgeHQ book the airport transfer with a driver?",
      answer: "It sells the transfer as an add-on on the order. Scheduling the driver and vehicle is done by your team, and vehicles can be tracked as fleet assets."
    },
    {
      question: "Can it show surf conditions for lessons?",
      answer: "Yes. Sessions show tide, swell and wind for your spot, and per-activity thresholds flag sessions outside your limits."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each guest signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider’s normal processing fee and a flat subscription."
    },
    {
      question: "What happens to the money when a paid booking changes?",
      answer: "The paid order is never silently rewritten. A change or cancellation produces a credit note against it, so your daily close and your accounts still reconcile."
    },
    {
      question: "What can the AI Copilot actually do?",
      answer: "It reads your day (sessions, bookings, conditions) and answers questions about it. It can carry out actions such as rescheduling a session, each behind a confirm step, and reversible scheduling actions can be undone. Higher-risk actions (creating or cancelling a booking, or refunding a payment) are limited to managers and always need explicit confirmation; assistants connected over MCP cannot use them at all."
    }
  ],
  cta: {
    title: "See your own camp week in RidgeHQ.",
    body: "A live demo, set up with your rooms, your packages and your lesson plan.",
    outcome: {
      rows: [
        {
          text: "update_customer done. Allergy note added to Jonas Schmidt.",
          tone: "success"
        }
      ],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged."
    }
  },
  related: {
    title: "Keep exploring",
    groups: [
      {
        label: "Platform",
        links: [
          {
            label: "Specialized products",
            href: "/platform/specialized-products"
          },
          {
            label: "Scheduling",
            href: "/platform/scheduling"
          },
          {
            label: "Resources & gear",
            href: "/platform/resources"
          },
          {
            label: "Online booking",
            href: "/platform/bookings-pos"
          },
          {
            label: "POS & payments",
            href: "/platform/payments"
          },
          {
            label: "Waiver App",
            href: "/products/waiver-app"
          }
        ]
      },
      {
        label: "Related solutions",
        links: [
          {
            label: "Surf schools",
            href: "/solutions/surf-schools"
          },
          {
            label: "Dive resorts",
            href: "/solutions/dive-resorts"
          },
          {
            label: "Kitesurf schools",
            href: "/solutions/kitesurf-schools"
          }
        ]
      },
      {
        label: "Compare",
        links: [
          {
            label: "RidgeHQ vs Viking Bookings",
            href: "/compare/viking-bookings"
          },
          {
            label: "All comparisons",
            href: "/compare"
          },
          {
            label: "Pricing",
            href: "/pricing"
          }
        ]
      }
    ]
  },
  updated: "2026-12-19"
};
