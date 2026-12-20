import type { PageContent } from "@/content/types";

export const activityPlatform: PageContent = {
  path: "/products/activity-platform",
  meta: {
    title: "Activity Booking Platform With POS & Scheduling",
    description: "Activity booking platform for the whole day: website, desk and agent bookings share one live availability, with staff, gear, payments and waivers attached."
  },
  crumbs: [
    {
      label: "Products",
      href: "/products"
    },
    {
      label: "Activity Platform",
      href: "/products/activity-platform"
    }
  ],
  hero: {
    eyebrow: "Activity Platform",
    title: "Run the whole operation from one platform.",
    lead: "An activity booking platform where walk-ins, your website and agents all write to one live availability. Staff, boats, gear, payments and waivers follow the booking onto the day plan, so nothing is typed twice.",
    accent: "from one platform.",
    chips: [
      "0% commission on direct bookings",
      "One live availability",
      "Bookings, POS and close in one"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Open to apply"
    ],
    [
      "Industries",
      "12 activity verticals"
    ],
    [
      "Direct bookings",
      "0% platform commission"
    ],
    [
      "Security",
      "Data isolated per business"
    ]
  ],
  sections: [
    {
      id: "s1",
      step: "01 — Schedule",
      title: "One plan for people, boats, gear and the sea.",
      body: "Confirmed bookings build the day. You assign the instructors, an overlapping assignment is refused, and the marine forecast sits on the session with your own limits for each activity.",
      bullets: [
        "Overlapping instructor assignments refused",
        "Wind, swell and tide limits per activity",
        "A moved session keeps its staff and participants"
      ],
      links: [
        {
          label: "Scheduling",
          href: "/platform/scheduling"
        }
      ],
      tone: "soft"
    },
    {
      id: "s2",
      step: "02 — Sell",
      title: "Every sale writes to the same seats.",
      body: "The register, your booking widget and agent bookings all draw from one availability. Sell two places at the counter and the planner and the website both show it at once.",
      bullets: [
        "Dives, hire and retail on one ticket",
        "Agent bookings recorded with their commission",
        "Paid orders corrected by credit note, never rewritten"
      ],
      links: [
        {
          label: "POS & payments",
          href: "/platform/payments"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — Check-in",
      title: "Paperwork done before the boat leaves.",
      body: "Each diver signs their own waiver and medical form at checkout. The roster shows who is valid, who isn't, and guests can check themselves in by scanning the booking QR you show them.",
      bullets: [
        "Waiver and medical status per participant",
        "A renewal link for an expired or missing form",
        "Guest self-check-in by QR"
      ],
      links: [
        {
          label: "Waiver App",
          href: "/products/waiver-app"
        }
      ],
      tone: "soft"
    },
    {
      id: "s4",
      step: "04 — Close",
      title: "The day's numbers without a spreadsheet.",
      body: "The dashboard counts today's sessions, divers, takings and what's still owed. Revenue splits by origin, and the daily close reconciles deposits, balances and credit notes.",
      bullets: [
        "Revenue by origin: POS, Online, Partner",
        "Revenue visible only to the roles you allow",
        "CSV exports today; accounting export planned"
      ],
      links: [
        {
          label: "Analytics & reports",
          href: "/platform/analytics"
        }
      ]
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "An AI Copilot inside the operational core, not a chatbot on the side.",
      accent: "not a chatbot on the side.",
      body: "It reads the live day and proposes actions. Medium- and high-risk actions wait for your confirm, it works within your role, and every action lands in the log.",
      links: [
        {
          label: "Everything the Copilot can do",
          href: "/ai-copilot"
        }
      ],
      tone: "dark"
    },
    {
      id: "industries",
      title: "Built for operations with people, time and gear.",
      body: "The same platform runs a dive boat, a surf beach, a kite spot and a kayak dock. Twelve verticals in all.",
      cards: [
        {
          title: "Dive centers",
          body: "Boats, manifests, certs and kit sizes.",
          link: {
            label: "Dive center software",
            href: "/solutions/dive-centers"
          },
          photo: {
            src: "PRODUCT-ACTIVITY-P1.webp",
            alt: "Divers kit up on a dive boat deck with tanks racked along the side."
          }
        },
        {
          title: "Surf schools",
          body: "Levels, boards by size, tide windows.",
          link: {
            label: "Surf school software",
            href: "/solutions/surf-schools"
          },
          photo: {
            src: "PRODUCT-ACTIVITY-P2.webp",
            alt: "A surf coach pushes an adult beginner into a wave as she stands up."
          }
        },
        {
          title: "Kitesurf schools",
          body: "Wind limits per lesson, radios, kites.",
          link: {
            label: "Kitesurf software",
            href: "/solutions/kitesurf-schools"
          },
          photo: {
            src: "PRODUCT-ACTIVITY-P3.webp",
            alt: "A kite instructor helps a student launch a kite on a windy beach."
          }
        },
        {
          title: "Kayak rental & tours",
          body: "Units by time window, guided tours.",
          link: {
            label: "Kayak rental software",
            href: "/solutions/kayak-rental-tours"
          },
          photo: {
            src: "PRODUCT-ACTIVITY-P4.webp",
            alt: "Numbered kayaks on a rack at a dock, ready for the day's rentals."
          }
        }
      ]
    }
  ],
  faqTitle: "Activity platform: common questions",
  faqs: [
    {
      question: "What is the Activity Platform?",
      answer: "One system for the operational day: online bookings and POS, scheduling, staff, gear and fleet, participant profiles, payments and the daily close, with an AI Copilot built into the core rather than bolted on."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% platform commission. You pay your payment provider's normal fee and a flat monthly subscription."
    },
    {
      question: "What can the AI Copilot actually do?",
      answer: "It reads the day and can take actions such as rescheduling a session or blocking gear for maintenance. Medium- and high-risk actions wait for a confirmation, with the same permission check a staff member would face. Refunds are logged but can't be undone, by design."
    },
    {
      question: "Do we have to adopt every part at once?",
      answer: "Teams usually start with bookings and the schedule, then bring in POS, gear and reporting as they settle in."
    },
    {
      question: "Can staff see their schedule away from the desk?",
      answer: "Staff can subscribe to a read-only calendar feed of sessions on their phone, and anyone you invite can sign in to RidgeHQ in a browser. A dedicated mobile app for instructors isn't available yet."
    }
  ],
  cta: {
    title: "See your own day in RidgeHQ.",
    body: "A live demo, set up with your activities, your boats and your gear.",
    outcome: {
      rows: [
        {
          text: "block_gear_for_maintenance done. Reg #R-209 out until 22 Dec.",
          tone: "success"
        }
      ],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged."
    }
  },
  updated: "2026-12-20",
  related: {
    title: "Weighing your options?",
    groups: [
      {
        links: [
          {
            label: "vs commission booking platforms",
            href: "/compare/commission-based-booking-platforms"
          },
          {
            label: "vs Dive Shop 360",
            href: "/compare/dive-shop-360"
          },
          {
            label: "vs Sailia",
            href: "/compare/sailia"
          },
          {
            label: "vs Viking Bookings",
            href: "/compare/viking-bookings"
          },
          {
            label: "vs spreadsheets and paper",
            href: "/compare/spreadsheets-and-manual-tools"
          }
        ]
      }
    ]
  }
};
