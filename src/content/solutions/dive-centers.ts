import type { PageContent } from "@/content/types";

export const diveCenters: PageContent = {
  path: "/solutions/dive-centers",
  meta: {
    title: "Dive Center Software: Boats, Trips & Waivers",
    description: "Dive center software for bookings, boat manifests, kit by size and digital waivers on one schedule, with 0% commission on direct bookings."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Dive Centers",
      href: "/solutions/dive-centers"
    }
  ],
  hero: {
    eyebrow: "Dive center software",
    title: "From first click to final dive, on one system.",
    lead: "Generic booking tools don’t understand boats, two-tank days, kit prep or per-diver medicals. RidgeHQ is dive center software that puts rosters, manifests, waivers, payments and every sales channel on the schedule your team already works from.",
    accent: "on one system.",
    chips: [
      "0% direct booking commission",
      "Boat manifests from the roster",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "DIVE-CENTERS-P1.webp",
      alt: "Divers kit up on the dive boat deck while an instructor checks the day’s plan."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Open to apply"
    ],
    [
      "Built for",
      "Dive centers, 1–3 boats"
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
      title: "Three tools, one boat, and you in the middle.",
      body: "Most dive centers sell on a widget, plan the boat on a whiteboard and keep kit sizes in a folder. Here is what changes when they read the same booking.",
      pairs: [
        {
          before: "A course sold online is re-typed onto the boat list by hand.",
          after: "The manifest is generated from confirmed divers, with certification and kit sizes on it."
        },
        {
          before: "Kit sizes live in a folder, and swaps are checked from memory.",
          after: "Sizes sit on the diver’s profile, and the gear board shows which unit is free."
        },
        {
          before: "Waivers and medicals are chased at the counter on the morning.",
          after: "Each diver signs before arrival, and the roster shows who still needs to."
        }
      ],
      photo: {
        src: "DIVE-CENTERS-P2.webp",
        alt: "An instructor briefs a Discover Scuba group at the pool edge with the roster on a tablet."
      },
      tone: "soft"
    },
    {
      id: "s1",
      step: "01 — Plan the boat day",
      title: "Boat days built from real bookings, with the sea beside them.",
      body: "Trips group the sessions that travel together and carry their pilot and dive site. Wind, swell and tide for the site sit next to the plan, against limits you set per activity.",
      bullets: [
        "Trips with a pilot, dive site and capacity from their sessions",
        "Wind, swell, tide and water temperature for the site",
        "Sessions outside your limits are flagged before the boat leaves"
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
      step: "02 — Kit by size",
      title: "The right BCD on the boat, not a number in a spreadsheet.",
      body: "BCDs, regulators, wetsuits and tanks are tracked as units with sizes and service dates. A unit due for service is visible before it goes out, and one in maintenance leaves availability.",
      bullets: [
        "Unit-level gear with sizes and next service date",
        "Filter the board by state or type in one click",
        "Maintenance records keep a unit out until it’s back"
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
      step: "03 — Paperwork with the diver",
      title: "Certifications, waivers and medicals travel with every booking.",
      body: "Each diver’s certification, waiver, medical answers and kit sizes sit on their profile, so check-in is a confirmation rather than an interview, and the manifest comes from the same roster.",
      bullets: [
        "Typed-signature waiver plus medical questionnaire per diver",
        "Certification level and the staff member who verified it",
        "Marking a course completed creates the certification record"
      ],
      links: [
        {
          label: "Explore the Waiver App",
          href: "/products/waiver-app"
        }
      ],
      photo: {
        src: "DIVE-CENTERS-P3.webp",
        alt: "A dive guide takes a numbered size M BCD from the kit room rack."
      },
      tone: "soft"
    },
    {
      id: "flow",
      step: "Booking to close",
      title: "From a 2 a.m. booking to the evening close.",
      body: "Six steps, one record. Each step reads the booking the last one wrote, so nothing is copied between tools.",
      steps: [
        {
          title: "Book 24/7",
          body: "A diver books a course or a two-tank trip on your website, pays a deposit and answers your waiver and medical questions.",
          badge: "Online · deposit ฿1,500"
        },
        {
          title: "Confirm on payment",
          body: "The order confirms once the online payment succeeds; any balance is tracked against it.",
          badge: "Order #DD-2041 confirmed"
        },
        {
          title: "Check qualifications",
          body: "Courses that need a prerequisite ask for the diver’s level and licence number, and the roster shows it.",
          badge: "Advanced OW · verified"
        },
        {
          title: "Plan the boat",
          body: "Sessions are grouped into a trip with a pilot and site; instructor and pilot overlaps are refused.",
          badge: "MV Reef Runner · Chumphon"
        },
        {
          title: "Generate the manifest",
          body: "The manifest comes from confirmed divers with certifications and kit sizes; the gear prep list uses the same data.",
          badge: "Manifest · 10 divers"
        },
        {
          title: "Close the day",
          body: "Dive logs and completions are recorded, the register closes, and revenue by origin lands in reporting.",
          badge: "Register closed"
        }
      ],
      photo: {
        src: "DIVE-CENTERS-P4.webp",
        alt: "Four divers descend a buoy line with their instructor below."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "A Copilot that knows the boat plan, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads the live day: trips, gear, waivers and conditions. It proposes the fix. Medium- and high-risk actions wait for an authorized staff member to confirm, and every action lands in the log.",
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
      title: "What do empty places on the boat cost you?",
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
          label: "Guides for dive centers on the blog",
          href: "/blog"
        }
      ]
    }
  ],
  faqTitle: "Dive center software: common questions",
  faqs: [
    {
      question: "What does RidgeHQ replace as dive center software?",
      answer: "Usually the booking widget, the whiteboard boat plan, the kit-sizing folder and the course spreadsheet. Bookings, trips, manifests, waivers, sizing and payments run from one set of sessions, so a course sold online appears on the manifest without being re-typed."
    },
    {
      question: "Does it replace my PADI or SSI portal?",
      answer: "No. Certifications are still issued through your agency, and a direct PADI / SSI connection is planned, not live. RidgeHQ is your operational record: it stores each diver’s certification level and who verified it, tracks course attendance, and creates a certification record when a head instructor marks a course completed."
    },
    {
      question: "How are boat manifests produced?",
      answer: "A manifest is generated for a session from its confirmed participants and includes each diver’s certification and kit sizes. It is linked to the vessel, so each boat’s list comes from real bookings."
    },
    {
      question: "Can we run more than one boat?",
      answer: "Yes. Each vessel is a fleet asset with its own capacity, crew and inspection history, and trips carry their own pilot, destination site and sessions. A pilot can’t be put on two overlapping trips."
    },
    {
      question: "Does RidgeHQ enforce instructor-to-diver ratios?",
      answer: "Not automatically today. Each session has its own capacity and the roster shows who is booked and their level, so you can size sessions to your agency’s standard, but RidgeHQ does not calculate or enforce a ratio for you."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each diver signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and, on Grow and Scale, conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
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
    title: "See your own boat day in RidgeHQ.",
    body: "A live demo, set up with your boats, your courses and your kit room.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. Sunset Fun Dive moved to Sun 16:00.",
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
            label: "Dive resorts",
            href: "/solutions/dive-resorts"
          },
          {
            label: "Boat rental & courses",
            href: "/solutions/boat-rental-courses"
          },
          {
            label: "Sailing schools",
            href: "/solutions/sailing-schools"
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
