import type { PageContent } from "@/content/types";

export const resources: PageContent = {
  path: "/platform/resources",
  meta: {
    title: "Gear & Equipment Inventory Software",
    description: "Equipment inventory by unit and size, boats with inspections and paperwork, rooms, and staff with roles and fee rules, in one view."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Resources",
      href: "/platform/resources"
    }
  ],
  hero: {
    eyebrow: "Resources, gear & staff",
    title: "Know what you can hand out, and what's due back.",
    lead: "Every BCD by unit and size, every boat with its inspections and paperwork, every room and every instructor. One view of the physical side of the operation, so nothing is promised that isn't there.",
    accent: "and what's due back.",
    chips: [
      "Availability by unit and size",
      "Maintenance takes gear out of service",
      "Licence & insurance alerts"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  sections: [
    {
      id: "team",
      step: "01 — Team & roles",
      title: "The right access for every role, and fees from the work actually done.",
      body: "Seven roles fit an activity business, with permissions checked on the server. Fee groups hold each person's rates, and fees are calculated from the sessions they were assigned, with gaps flagged before you pay.",
      bullets: [
        "Owner, Manager, Head Instructor, Instructor, Assistant, Divemaster, Pilot",
        "Revenue figures only for the roles you allow",
        "Per-session, per-hour or commission rates, with bonuses"
      ],
      links: [
        {
          label: "Assignments and overlap checks",
          href: "/platform/scheduling"
        }
      ]
    },
    {
      id: "sizes",
      step: "02 — Gear by unit & size",
      title: "\"Twelve BCDs\" isn't \"a medium free at nine\".",
      body: "Each customer's sizes are stored on their profile once. Availability is checked size for size against the units that are actually in, not out for service.",
      bullets: [
        "Wetsuit, BCD, fins, mask, shoe size and weight per customer",
        "Renting, own gear or stored with you",
        "Maintenance register exports to CSV"
      ],
      photo: {
        src: "PLATFORM-RESOURCES-P1.webp",
        alt: "A staff member checks the size label on a BCD in the numbered kit-room rack."
      },
      tone: "soft"
    },
    {
      id: "fleet",
      step: "03 — Boats, vehicles & rooms",
      title: "Paperwork that doesn't lapse quietly.",
      body: "Boats, vehicles, boards and bikes are fleet assets with passenger capacity, registration, crew and an inspection log. RidgeHQ warns you 30 days before a licence or insurance expires, and rooms get their own weekly calendar.",
      bullets: [
        "Overdue inspections flagged",
        "Service-interval alert from usage",
        "Room booking, maintenance and unavailable blocks"
      ],
      links: [
        {
          label: "Fleet & inspections",
          href: "/platform/fleet"
        },
        {
          label: "Rooms & occupancy calendar",
          href: "/platform/rooms"
        }
      ],
      photo: {
        src: "PLATFORM-RESOURCES-P2.webp",
        alt: "Divers kit up beside racked cylinders on the dive boat deck while the captain waits at the wheel."
      }
    },
    {
      id: "utilisation",
      step: "04 — Utilisation",
      title: "See which boat earns its fuel.",
      body: "Season statistics count trips, participant-days, returning customers and vessel utilisation from the sessions you ran. No money figures, so the whole team can see it.",
      bullets: [
        "Utilisation per vessel",
        "Activity mix by participant-days",
        "Revenue reports for the roles you allow"
      ],
      links: [
        {
          label: "Analytics & reports",
          href: "/platform/analytics"
        }
      ],
      tone: "soft"
    },
    {
      id: "ai",
      step: "Ask about the kit room",
      title: "\"Are we short on BCDs for the Discover Scuba?\" Answered from the real inventory.",
      accent: "Answered from the real inventory.",
      body: "The Copilot reads units, sizes and maintenance records. It proposes taking gear out of service when it should be, and waits for your confirm.",
      tone: "dark",
      note: "Maintenance actions record which person, or the Copilot on whose behalf, made them. The register exports to CSV for your records or your insurer."
    }
  ],
  faqTitle: "Questions about resources",
  faqs: [
    {
      question: "Can RidgeHQ track gear sizes, not just quantities?",
      answer: "Yes. Each unit can carry a size, and availability is compared size for size, so you see whether a medium BCD, not just any BCD, is free for a booking."
    },
    {
      question: "What happens when equipment goes for servicing?",
      answer: "You open a maintenance record (type, vendor, location, expected return). The unit leaves availability straight away, is flagged if it's overdue, and returns to availability when you mark it returned."
    },
    {
      question: "Does it handle boats and vehicles?",
      answer: "Yes, as fleet assets (vessels, vehicles, boards, bikes and others) with passenger capacity, registration, crew, an inspection log, and alerts for overdue inspections and for licences or insurance expiring within 30 days."
    },
    {
      question: "We also have rooms. Can RidgeHQ manage them?",
      answer: "Yes. Room types and units have their own weekly calendar with booking, maintenance and unavailable blocks, kept separate from the activity planner but linked from it."
    },
    {
      question: "Can instructors see revenue figures?",
      answer: "Only if you allow it. A per-business setting decides which roles see money figures, and it applies everywhere: reports, dashboards and Copilot answers."
    }
  ],
  cta: {
    title: "See your own kit room in RidgeHQ.",
    body: "A live demo with your gear types, sizes, boats and staff.",
    outcome: {
      rows: [
        {
          text: "BCD size M · 09:00–11:00",
          tag: "3 / 3 free",
          tone: "success"
        },
        {
          text: "Reg #R-188",
          tag: "In maintenance",
          tone: "warning"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
