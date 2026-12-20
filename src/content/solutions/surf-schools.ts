import type { PageContent } from "@/content/types";

export const surfSchools: PageContent = {
  path: "/solutions/surf-schools",
  meta: {
    title: "Surf School Software: Lessons, Hire & Tides",
    description: "Surf school software for lessons, board and wetsuit hire and camps. Tide and swell sit beside every session. 0% commission on direct bookings."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Surf Schools",
      href: "/solutions/surf-schools"
    }
  ],
  hero: {
    eyebrow: "Surf school software",
    title: "Fill more classes and keep the whole day in sync.",
    lead: "Stop juggling spreadsheets, group chats and last-minute changes. RidgeHQ is surf school software that brings bookings, tide and swell context, instructor planning, board hire and payments into one system.",
    accent: "the whole day in sync.",
    chips: [
      "0% direct booking commission",
      "Tide and swell on every session",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "SURF-SCHOOLS-P1.webp",
      alt: "A surf coach pushes a beginner into a whitewash wave."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Open to apply"
    ],
    [
      "Built for",
      "Surf schools and hire"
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
      title: "The forecast moves. Your tools don’t.",
      body: "Surf timetables follow the tide and the swell, and most schools re-plan by hand. Here is what changes when the plan, the rack and the booking site agree.",
      pairs: [
        {
          before: "The swell jumps and groups are rebooked one reply at a time.",
          after: "Move the session in the planner, then email everyone booked on it from the same screen."
        },
        {
          before: "Wetsuit sizes are guessed on the beach at 9 a.m.",
          after: "Sizes sit on each student’s profile, and boards and wetsuits are tracked by size."
        },
        {
          before: "The website sells a place the desk already sold.",
          after: "Website, desk and hire draw from one availability count."
        }
      ],
      photo: {
        src: "SURF-SCHOOLS-P2.webp",
        alt: "A coach briefs a beginner group sitting beside their softboards on the beach."
      },
      tone: "soft"
    },
    {
      id: "s1",
      step: "01 — Plan on the tide",
      title: "Lessons planned on the tide and swell for your break.",
      body: "Each session carries the tide, swell and wind for its spot next to the roster. Limits you set per activity flag a beginner group when the surf gets too big, before anyone paddles out.",
      bullets: [
        "Tide, swell height and period, and wind for the session’s spot",
        "Per-activity limits, so beginners and improvers differ",
        "Optionally stop new bookings when the forecast breaches a limit"
      ],
      links: [
        {
          label: "Stormglass integration",
          href: "/integrations"
        }
      ]
    },
    {
      id: "s2",
      step: "02 — Boards and wetsuits by size",
      title: "The rack and the booking sheet finally agree.",
      body: "Boards and wetsuits are tracked as units with sizes, and lessons and walk-in hire draw from the same rack. A board in for repair leaves availability until it’s back.",
      bullets: [
        "Size-matched availability for boards and wetsuits",
        "Each student’s sizes stored on their profile and reused",
        "Maintenance records keep a unit out until it’s returned"
      ],
      links: [
        {
          label: "Explore resources & gear",
          href: "/platform/resources"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — One availability",
      title: "Lessons, camps and hire on one availability.",
      body: "Website bookings, front-desk sales and agent bookings write to the same session capacity, so a group that fills online is full at the desk a moment later. Direct bookings carry no platform commission.",
      bullets: [
        "Booking widget on your own site with deposit or full payment",
        "Front-desk POS for walk-ins, hire and retail on one basket",
        "Agent and partner bookings recorded with their commission"
      ],
      links: [
        {
          label: "Explore online booking",
          href: "/platform/bookings-pos"
        }
      ],
      photo: {
        src: "SURF-SCHOOLS-P3.webp",
        alt: "A staff member takes a size M wetsuit from the rail beside the numbered board rack."
      },
      tone: "soft"
    },
    {
      id: "flow",
      step: "Booking to close",
      title: "From a midnight booking to the evening close.",
      body: "Six steps on one record. The roster, the waiver list and the daily close all read the booking instead of a separate sheet.",
      steps: [
        {
          title: "Book 24/7",
          body: "A group books a lesson block or a camp online, pays a deposit and answers your experience and health questions.",
          badge: "Online · deposit €40"
        },
        {
          title: "Confirm on payment",
          body: "The order confirms once the online payment succeeds; the balance is tracked against the order.",
          badge: "Order #SC-1187 confirmed"
        },
        {
          title: "Sign the waiver",
          body: "Each participant signs the waiver before the first session, attached to their booking.",
          badge: "Waiver valid · 4 of 4"
        },
        {
          title: "Assign instructors",
          body: "Instructors are assigned per session in the planner; overlapping assignments are refused.",
          badge: "João R. · no overlaps"
        },
        {
          title: "Check the forecast",
          body: "Sessions outside your tide, swell or wind limits are flagged; you move them and email the group.",
          badge: "Outside limits · 2.3 m"
        },
        {
          title: "Close the day",
          body: "Hire and walk-ins settle at the register, and revenue by origin lands in reporting.",
          badge: "Register closed"
        }
      ],
      photo: {
        src: "SURF-SCHOOLS-P4.webp",
        alt: "Coaches load softboards onto the van before the beach transfer."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "A Copilot that reads the forecast and the rack, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads the live day: sessions, boards, wetsuits and conditions for your break. It proposes the fix. Medium- and high-risk actions wait for your confirm, and every action is logged.",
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
      title: "What does an empty place in the water cost?",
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
          label: "Guides for surf schools on the blog",
          href: "/blog"
        }
      ]
    }
  ],
  faqTitle: "Surf school software: common questions",
  faqs: [
    {
      question: "What makes RidgeHQ surf school software rather than a generic booking tool?",
      answer: "It is built around a surf day: each session carries tide and swell context for your break, lessons, group classes and camps share one calendar, boards and wetsuits are tracked by size, and instructors are checked against overlapping sessions."
    },
    {
      question: "How does it handle a bad forecast?",
      answer: "Sessions show the tide, swell and wind for your spot, and per-activity thresholds flag sessions outside your limits. You decide: move or reschedule the session in the planner and email the participants from the same screen. You can also opt in to blocking new bookings when the forecast breaches a threshold."
    },
    {
      question: "Are participants messaged automatically when we reschedule?",
      answer: "Yes, by email. When a session’s start changes, the buyer of each confirmed booking gets the old and the new time. Staff can switch that off for a move, for example when they have already called everyone. Cancelling a session sends its own notice."
    },
    {
      question: "Can it manage private and group lessons together?",
      answer: "Yes. Private sessions, open group classes and multi-day camps share one calendar, each with its own capacity and assigned instructors."
    },
    {
      question: "Can we rent boards and wetsuits through the same system?",
      answer: "Yes. Rental gear is tracked by unit and size and shares availability with lessons, so gear sold to a walk-in at the counter isn’t also promised to a class."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each participant signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and, on Grow and Scale, conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider’s normal processing fee and a flat subscription."
    },
    {
      question: "What happens to the money when a paid booking changes?",
      answer: "The paid order is never silently rewritten. A cancellation or a change to the price produces a credit note against it, so your daily close and your accounts still reconcile."
    },
    {
      question: "What can the AI Copilot actually do?",
      answer: "It reads your day (sessions, bookings, conditions) and answers questions about it. It can carry out actions such as rescheduling a session, each behind a confirm step, and reversible scheduling actions can be undone. Higher-risk actions (creating or cancelling a booking, or refunding a payment) are limited to managers and always need explicit confirmation; assistants connected over MCP cannot use them at all."
    }
  ],
  cta: {
    title: "See your own surf day in RidgeHQ.",
    body: "A live demo, set up with your lessons, your break and your board rack.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. Beginner Group moved to Sun 12:00.",
          tag: "Undo",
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
            label: "Surf camps",
            href: "/solutions/surf-camps"
          },
          {
            label: "Kitesurf schools",
            href: "/solutions/kitesurf-schools"
          },
          {
            label: "Windsurf schools",
            href: "/solutions/windsurf-schools"
          },
          {
            label: "Dive centers",
            href: "/solutions/dive-centers"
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
