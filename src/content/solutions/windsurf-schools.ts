import type { PageContent } from "@/content/types";

export const windsurfSchools: PageContent = {
  path: "/solutions/windsurf-schools",
  meta: {
    title: "Windsurf School Booking & Rental Software",
    description: "Windsurf school booking software for lessons and walk-in board and rig hire from one fleet, tracked by unit, size and service status."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Windsurf Schools",
      href: "/solutions/windsurf-schools"
    }
  ],
  hero: {
    eyebrow: "Windsurf school booking software",
    title: "Run a busy watersports centre at full speed.",
    lead: "Windsurf school booking software built for busy lesson and rental floors: windsurf, wingfoil and SUP. Sell through more channels, keep one live schedule for the whole team, and run clean check-outs without spreadsheet chaos.",
    accent: "at full speed.",
    chips: [
      "0% direct booking commission",
      "Lessons and hire share one fleet",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "WINDSURF-P1.webp",
      alt: "An instructor steadies a beginner on a wide board in shallow lake water."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Now onboarding"
    ],
    [
      "Built for",
      "Windsurf, wing and SUP centres"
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
      title: "The rack turns over all day. The paper doesn’t keep up.",
      body: "A windsurf centre hires gear all day while teaching wind-dependent lessons. On paper you never quite know what is on the water. Here is what changes.",
      pairs: [
        {
          before: "The board a lesson needs is already out with a walk-in.",
          after: "Lessons and the counter read one inventory, by unit and size."
        },
        {
          before: "Nobody is sure what is on the water or when it’s due back.",
          after: "Each hire books specific units for a time window, so the unit shows as on hire until it’s back."
        },
        {
          before: "A torn strap is mentioned once and the board goes out again.",
          after: "A maintenance record takes the unit out of availability until it’s returned."
        }
      ],
      photo: {
        src: "WINDSURF-P2.webp",
        alt: "A staff member hands a rigged 5.3 m sail to a customer on the rental floor."
      },
      tone: "soft"
    },
    {
      id: "s1",
      step: "01 — Fast counter hire",
      title: "Walk-in hire in seconds, on the same rack as the lessons.",
      body: "Rentals are booked against specific units for a date and time window, so the counter and the lesson schedule read the same inventory. A unit that comes back damaged gets a maintenance record and leaves availability.",
      bullets: [
        "Timed rentals of specific units, with start and end times",
        "POS basket with hire, lessons and retail on one ticket",
        "Damaged gear stays out of availability until it’s returned"
      ],
      links: [
        {
          label: "Explore the Rental App",
          href: "/products/rental-app"
        }
      ]
    },
    {
      id: "s2",
      step: "02 — Lessons beside the hire",
      title: "Wind-aware lessons on the same plan as everything else.",
      body: "Lessons share the planner with the rest of the day, with the wind for your spot and limits per activity. The call to run, move or reschedule a lesson is made with the forecast beside it.",
      bullets: [
        "Minimum, maximum and direction limits per activity",
        "Instructor overlaps refused when they’re made",
        "Email everyone booked on a session from the planner"
      ],
      cards: [
        {
          title: "Demo Windsurf Co.",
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
      step: "03 — Every board and rig",
      title: "Every board and rig, by unit and state.",
      body: "Boards, sails, wings and wetsuits are individual units with sizes. A unit out for repair leaves availability the moment its maintenance record opens, and comes back when it’s returned.",
      bullets: [
        "Boards, sails, wings and wetsuits tracked with sizes",
        "Maintenance records with expected return and overdue flags",
        "CSV export of the maintenance register"
      ],
      links: [
        {
          label: "Explore resources & gear",
          href: "/platform/resources"
        }
      ],
      photo: {
        src: "WINDSURF-P3.webp",
        alt: "Dozens of sails spread across the lake in the afternoon thermal wind."
      },
      tone: "soft"
    },
    {
      id: "flow",
      step: "Booking to close",
      title: "From the counter to a clean close.",
      body: "Six steps on one record. Hire, lessons, damage and the register all read the same orders.",
      steps: [
        {
          title: "Sell at the counter",
          body: "A walk-in hire or a lesson goes through the POS basket with rentals and retail on one ticket.",
          badge: "POS · €90"
        },
        {
          title: "Book the units",
          body: "Rentals reserve specific units for the date and time window; online lessons see the same inventory.",
          badge: "#WB-04 · 09:12 → 13:00"
        },
        {
          title: "Sign the waiver",
          body: "Each participant signs the waiver before going on the water.",
          badge: "Waiver valid"
        },
        {
          title: "Check the wind",
          body: "Lessons outside your wind limits are flagged; move or reschedule them in the planner.",
          badge: "Ora 22 kn · over 18"
        },
        {
          title: "Log the damage",
          body: "Damaged gear gets a maintenance record and leaves availability until it’s returned.",
          badge: "In maintenance"
        },
        {
          title: "Close the register",
          body: "The register closes and hire, lessons and retail land in reporting.",
          badge: "Register closed"
        }
      ],
      photo: {
        src: "WINDSURF-P4.webp",
        alt: "An instructor in the safety boat watches a beginner windsurf group."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "A Copilot that watches the wind and the rental floor, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads the lessons, the inventory and the thermal forecast, and proposes the fix. Medium- and high-risk actions wait for a manager to confirm, and every action is logged.",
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
      title: "What do no-show lessons and idle rigs cost?",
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
          label: "Guides for watersports centres on the blog",
          href: "/blog"
        }
      ]
    }
  ],
  faqTitle: "Windsurf school booking software: common questions",
  faqs: [
    {
      question: "Can walk-in hire and lessons share the same gear?",
      answer: "Yes. Rentals book specific units for a date and time window, and lessons and the counter read the same inventory, so the same board isn’t promised twice."
    },
    {
      question: "How do we track damaged or serviced gear?",
      answer: "Open a maintenance record for the unit. It leaves availability immediately, is flagged if its expected return passes, and comes back when you mark it returned. The register exports to CSV."
    },
    {
      question: "Can we rent storage racks to regular customers?",
      answer: "Not as a dedicated storage feature today. Customer profiles can record gear they store with you, but rack rental isn’t tracked as its own inventory."
    },
    {
      question: "Does it show wind conditions for lessons?",
      answer: "Yes. Sessions show wind speed and direction for your spot, with per-activity minimum, maximum and direction limits that flag sessions outside them."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each participant signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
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
    title: "See your own rental floor in RidgeHQ.",
    body: "A live demo, set up with your boards, your rigs and your lesson plan.",
    outcome: {
      rows: [
        {
          text: "block_gear_for_maintenance done. Sail #S-62A out of service until 22 Dec.",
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
            label: "Rental App",
            href: "/products/rental-app"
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
            label: "Kitesurf schools",
            href: "/solutions/kitesurf-schools"
          },
          {
            label: "Sailing schools",
            href: "/solutions/sailing-schools"
          },
          {
            label: "Kayak rental & tours",
            href: "/solutions/kayak-rental-tours"
          },
          {
            label: "Surf schools",
            href: "/solutions/surf-schools"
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
