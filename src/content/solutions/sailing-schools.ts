import type { PageContent } from "@/content/types";

export const sailingSchools: PageContent = {
  path: "/solutions/sailing-schools",
  meta: {
    title: "Sailing School Software: Courses & Fleet",
    description: "Sailing school software for multi-day courses, coaching and charters on one fleet, with inspection and insurance alerts and no double-booked skippers."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Sailing Schools",
      href: "/solutions/sailing-schools"
    }
  ],
  hero: {
    eyebrow: "Sailing school software",
    title: "From enrolment to the last tack, one system.",
    lead: "Generic booking tools struggle with multi-day courses, private coaching and charters at once. RidgeHQ is sailing school software that keeps every service on one planner and one fleet, so you sell across channels and every boat leaves with the right skipper.",
    accent: "one system.",
    chips: [
      "0% direct booking commission",
      "Fleet dates and crew in one place",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "SAILING-P1.webp",
      alt: "An instructor coaches two students in a training dinghy from the safety RIB."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Open to apply"
    ],
    [
      "Built for",
      "Sailing schools and clubs"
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
      title: "A five-day course is a scheduling puzzle.",
      body: "It needs the right boat and a qualified skipper for five days, with no clash against a haul-out or a weekend charter. On a spreadsheet, something gets double-booked.",
      pairs: [
        {
          before: "A weekend charter lands on a course boat.",
          after: "Courses, coaching and charters plan against one fleet on one planner."
        },
        {
          before: "An insurance renewal is noticed at the pontoon.",
          after: "Licence and insurance dates are flagged 30 days before they lapse."
        },
        {
          before: "One skipper is promised to two boats on the same day.",
          after: "Overlapping skipper and instructor assignments are refused when they’re made."
        }
      ],
      photo: {
        src: "SAILING-P2.webp",
        alt: "Numbered training dinghies on trolleys line the slipway before the day’s courses."
      },
      tone: "soft"
    },
    {
      id: "s1",
      step: "01 — The sea state for every course day",
      title: "Wind, gusts and tide beside every course day.",
      body: "Each session shows wind, wave and tide for its sailing area. Limits per activity flag a dinghy course when the gusts are too strong, while the yacht course beside it sails on.",
      bullets: [
        "Wind, gusts, wave and tide for the session’s spot",
        "Separate limits for yacht, dinghy and powerboat courses",
        "You decide: sail, move or reschedule"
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
      step: "02 — A fleet register that watches the paperwork",
      title: "Every vessel’s dates, caught in the office, not at the pontoon.",
      body: "Each vessel carries its passenger capacity, registration, crew and inspection history. RidgeHQ flags overdue inspections, and licences or insurance expiring within 30 days. Dinghies and kit are tracked as gear units.",
      bullets: [
        "Vessels with capacity, registration and assigned crew",
        "Overdue inspections flagged; 30-day licence and insurance alerts",
        "Dinghies and kit as gear units with maintenance records"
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
      step: "03 — Skippers, never double-booked",
      title: "Qualified skippers, never in two places.",
      body: "A course needs the right person for the whole day. Assign skippers and instructors per session; an overlapping assignment is refused, and each student’s qualification shows on the roster.",
      bullets: [
        "Overlap checks for instructors and pilots",
        "Products can require a minimum level and licence number",
        "Completing a course creates the certification record"
      ],
      links: [
        {
          label: "Explore scheduling",
          href: "/platform/scheduling"
        }
      ],
      photo: {
        src: "SAILING-P3.webp",
        alt: "The skipper at the wheel briefs five students during a course day."
      },
      tone: "soft"
    },
    {
      id: "flow",
      step: "Booking to close",
      title: "From enrolment to sign-off.",
      body: "Six steps on one record. The week’s sessions, the skipper, the boat’s paperwork and the completion all read the same booking.",
      steps: [
        {
          title: "Book online",
          body: "A student books a course or charter, pays a deposit and signs the waiver.",
          badge: "Online · deposit £150"
        },
        {
          title: "Confirm on payment",
          body: "The order confirms once the payment succeeds; the balance is tracked against it.",
          badge: "Order #SS-0418 confirmed"
        },
        {
          title: "Build the week",
          body: "Course sessions are created or cloned across the week in the planner.",
          badge: "Cloned · 2 days"
        },
        {
          title: "Assign skippers",
          body: "Skippers and instructors are assigned per session; overlaps are refused.",
          badge: "Sam T. · no overlaps"
        },
        {
          title: "Check the boat",
          body: "The vessel’s inspection, licence and insurance status are in view before departure.",
          badge: "Insurance in 12 days"
        },
        {
          title: "Sign off",
          body: "Completion is recorded per student, creating a certification record, and the day closes into reporting.",
          badge: "Completed · record created"
        }
      ],
      photo: {
        src: "SAILING-P4.webp",
        alt: "A staff member plans the week on a tablet in the sailing school office."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "A Copilot that checks the sea, the fleet and the rota, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads the courses, the forecast and the fleet register, and proposes the fix. Medium- and high-risk actions wait for an authorized staff member to confirm, and every action is logged.",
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
      title: "What does an empty berth on a course cost you?",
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
          label: "Guides for sailing schools on the blog",
          href: "/blog"
        }
      ]
    }
  ],
  faqTitle: "Sailing school software: common questions",
  faqs: [
    {
      question: "Can RidgeHQ run multi-day sailing courses?",
      answer: "Yes. Courses are sold as products with dated variants; their sessions sit in the planner across the week, attendance is tracked, and a completed course creates a certification record for the student."
    },
    {
      question: "Does it stop a boat being double-booked?",
      answer: "Skippers and pilots can’t be assigned to overlapping sessions or trips. Boat capacity is tracked per vessel, and trips carry their own capacity computed from their sessions; you allocate vessels in the planner."
    },
    {
      question: "How does it track vessel compliance?",
      answer: "Each vessel has an inspection log with a next-due date, plus licence and insurance expiry dates. RidgeHQ flags overdue inspections and anything expiring within 30 days."
    },
    {
      question: "Can we require a sailing qualification before booking?",
      answer: "Yes. A product can require a minimum skill level; the booking form then asks for the participant’s level and licence number, and the roster shows it."
    },
    {
      question: "Can it show conditions for our sailing area?",
      answer: "Yes. Sessions show wind, wave and tide context for their spot, and per-activity thresholds flag sessions outside your limits."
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
    title: "See your own fleet in RidgeHQ.",
    body: "A live demo, set up with your boats, your courses and your instructors.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. Adult Dinghy Course moved to Sun 09:30.",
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
            label: "Boat rental & courses",
            href: "/solutions/boat-rental-courses"
          },
          {
            label: "Windsurf schools",
            href: "/solutions/windsurf-schools"
          },
          {
            label: "Kitesurf schools",
            href: "/solutions/kitesurf-schools"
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
            label: "RidgeHQ vs Sailia",
            href: "/compare/sailia"
          },
          {
            label: "RidgeHQ vs Viking Bookings",
            href: "/compare/viking-bookings"
          },
          {
            label: "All comparisons",
            href: "/compare"
          }
        ]
      }
    ]
  },
  updated: "2026-12-19"
};
