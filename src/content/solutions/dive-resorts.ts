import type { PageContent } from "@/content/types";

export const diveResorts: PageContent = {
  path: "/solutions/dive-resorts",
  meta: {
    title: "Dive Resort Software: Rooms, Dives & Packages",
    description: "Dive resort software that keeps rooms, dive trips and rental gear on one order, so reception and the dive desk work from the same booking."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Dive Resorts",
      href: "/solutions/dive-resorts"
    }
  ],
  hero: {
    eyebrow: "Dive resort software",
    title: "A hotel and a dive centre, running as one.",
    lead: "Dive resort software that sells and plans rooms, dives and rental gear in one system. A Stay & Dive package holds the bed and the kit, and the room calendar and the dive planner read the same order.",
    accent: "running as one.",
    chips: [
      "0% direct booking commission",
      "Rooms and dives on one order",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "DIVE-RESORTS-P1.webp",
      alt: "Two divers roll backwards off the dive boat into clear water beside jungle islands."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Now onboarding"
    ],
    [
      "Built for",
      "Dive resorts with rooms"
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
      title: "Beds in one system, boats in another.",
      body: "A dive resort runs a hotel and a dive centre at once. When they live in separate tools, reception and the dive desk spend the week reconciling by hand.",
      pairs: [
        {
          before: "Package dives are counted in one tool and the room in another.",
          after: "One package order holds the room, the rental set and the dives the guest added."
        },
        {
          before: "Reception and the dive desk reconcile the guest list by hand.",
          after: "The room calendar and the dive planner read the same booking."
        },
        {
          before: "A guest is billed twice for the same rental set.",
          after: "The rental component sits on the order, and the balance settles once at the desk."
        }
      ],
      photo: {
        src: "DIVE-RESORTS-P2.webp",
        alt: "Staff load the dive boat at the resort jetty at dawn as guests walk down."
      },
      tone: "soft"
    },
    {
      id: "s1",
      step: "01 — Dives from the package",
      title: "The dive plan reads the same order as reception.",
      body: "Each guest’s dives are planned as trips with a pilot and dive site. Resort guests and day guests share one boat count, so a seat sold at reception is gone on the dive desk too.",
      bullets: [
        "Trips with pilot, dive site and capacity from their sessions",
        "Resort guests and day guests on one boat count",
        "Manifests with certification and kit sizes"
      ],
      cards: [
        {
          title: "Demo Reef Resort",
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
      id: "s2",
      step: "02 — Conditions per site",
      title: "Pick the dive site with the forecast beside it.",
      body: "Wind, swell, tide and water temperature sit next to each dive, against limits you set per activity. The small boat can have its own limits, and a flagged dive waits for your decision.",
      bullets: [
        "Wind, swell, tide and water temperature for the site",
        "Limits per activity, so each boat and dive type has its own",
        "You decide: run it, move it, or ask the Copilot"
      ],
      links: [
        {
          label: "Stormglass integration",
          href: "/integrations"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — Kit for every guest",
      title: "Rental sets ready before the guest is.",
      body: "BCDs, regulators and computers are tracked by unit and size. The package’s rental component reserves the unit, and service dates flag kit before a guest ever gets it.",
      bullets: [
        "BCDs, regulators, computers and wetsuits by unit and size",
        "Package rental components reserve the unit on the order",
        "Units in maintenance leave availability until they’re back"
      ],
      links: [
        {
          label: "Explore resources & gear",
          href: "/platform/resources"
        }
      ],
      photo: {
        src: "DIVE-RESORTS-P3.webp",
        alt: "A receptionist hands arriving guests their room key and dive schedule."
      },
      tone: "soft"
    },
    {
      id: "flow",
      step: "Booking to close",
      title: "From the package booking to check-out.",
      body: "Six steps on one order. Reception, the dive desk and the daily close read the same record.",
      steps: [
        {
          title: "Book the package",
          body: "A guest books a Stay & Dive package online and pays a deposit.",
          badge: "Online · deposit US$1,315"
        },
        {
          title: "Hold the room",
          body: "The package’s accommodation is reserved on the room calendar.",
          badge: "Bungalow 1 · 16–23 Dec"
        },
        {
          title: "Prepare the diver",
          body: "Waiver, medical form, certification and sizes are collected before arrival.",
          badge: "Waiver valid · Medical valid"
        },
        {
          title: "Plan the dives",
          body: "Daily dives are planned as trips with a pilot and site.",
          badge: "Manta 1 · Cape Kri"
        },
        {
          title: "Generate manifests",
          body: "Manifests come from confirmed divers, with certifications and sizes.",
          badge: "Manifest · 14 divers"
        },
        {
          title: "Close out",
          body: "Balances settle at the desk and revenue lands in reporting by origin.",
          badge: "Balance US$1,315 settled"
        }
      ],
      photo: {
        src: "DIVE-RESORTS-P4.webp",
        alt: "An overwater bungalow with a wetsuit drying on the veranda rail."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "A Copilot that sees the rooms and the boats, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads the room calendar, the dive plan, the kit and the conditions. It proposes the fix. Medium- and high-risk actions wait for a manager to confirm, and every action is logged.",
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
      title: "What do empty seats on the boat cost the resort?",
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
          label: "Guides for dive resorts on the blog",
          href: "/blog"
        }
      ]
    }
  ],
  faqTitle: "Dive resort software: common questions",
  faqs: [
    {
      question: "Can we sell Stay & Dive packages?",
      answer: "Yes. A package product can bundle accommodation and rental components, with optional or mandatory add-ons, and it sells through the same checkout as everything else."
    },
    {
      question: "Does RidgeHQ count down package dives as they’re used?",
      answer: "Not automatically today. The package is one order with its components; dives are planned as sessions and trips, and you track usage in the planner."
    },
    {
      question: "Does it replace our hotel system?",
      answer: "It manages room types, units and a booking calendar for operators whose rooms are part of the dive business. It isn’t a full hotel property management system: there is no channel manager for OTAs or a guest folio across a restaurant and bar."
    },
    {
      question: "Can it produce boat manifests?",
      answer: "Yes. A manifest is generated per session from its confirmed participants, with certifications and kit sizes, linked to the vessel."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each diver signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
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
    title: "See your own resort week in RidgeHQ.",
    body: "A live demo, set up with your rooms, your boats and your packages.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. Afternoon Dive moved to Sun 14:30.",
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
            label: "Dive centers",
            href: "/solutions/dive-centers"
          },
          {
            label: "Surf camps",
            href: "/solutions/surf-camps"
          },
          {
            label: "Boat rental & courses",
            href: "/solutions/boat-rental-courses"
          }
        ]
      },
      {
        label: "Compare",
        links: [
          {
            label: "RidgeHQ vs Dive Shop 360",
            href: "/compare/dive-shop-360"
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
