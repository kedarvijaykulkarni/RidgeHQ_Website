import type { PageContent } from "@/content/types";

export const fleet: PageContent = {
  path: "/platform/fleet",
  meta: {
    title: "Boat & Fleet Management Software",
    description: "Fleet management for activity businesses: passenger capacity, crew, inspections, licence and insurance dates, and usage for every boat and vehicle."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Fleet",
      href: "/platform/fleet"
    }
  ],
  hero: {
    eyebrow: "Fleet",
    title: "The boat's insurance runs out in January. You'll know in December.",
    lead: "Every boat, vehicle, board and bike in one register, with passenger capacity, registration, crew and an inspection log. RidgeHQ flags overdue inspections and any licence or insurance expiring within 30 days.",
    accent: "You'll know in December.",
    chips: [
      "30-day licence & insurance alerts",
      "Overdue inspections flagged",
      "Crew from your staff list"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  facts: [
    [
      "Asset types",
      "Vessels · vehicles · boards · bikes"
    ],
    [
      "Paperwork alerts",
      "30 days ahead"
    ],
    [
      "Inspections",
      "Logged with next due date"
    ],
    [
      "Reports",
      "Utilisation per vessel"
    ]
  ],
  sections: [
    {
      id: "detail",
      step: "01 — One page per asset",
      title: "Log the inspection, and the overdue flag clears.",
      body: "An asset page holds its details, the three compliance dates, its crew and every inspection. Logging an inspection with a next due date moves the asset's next inspection forward.",
      bullets: [
        "Inspection date, next due, inspector and notes",
        "Crew picked from your staff, removed in one click",
        "\"Action needed\" on any date that needs you"
      ]
    },
    {
      id: "types",
      photo: { src: "PLATFORM-FLEET-P1.webp", alt: "A captain and an inspector check the longtail's engine at the pier." },
      step: "02 — What goes in the register",
      title: "Anything with a hull, an engine or wheels.",
      body: "Add an asset with a name, a type and a subtype like \"RIB\" or \"Minibus\", the passengers it carries, its registration number and the three dates that matter: licence expiry, insurance expiry and next inspection.",
      bullets: [
        "Filter the fleet by type",
        "Notes for anything the fields don't cover",
        "Managers add assets; the whole team sees the alerts"
      ],
      tone: "soft"
    },
    {
      id: "utilisation",
      step: "03 — Utilisation",
      title: "Which boat earns its fuel.",
      body: "The operational statistics report counts trips, participants and fill rate for each vessel from the sessions it ran. No money figures, so the whole team can see it.",
      links: [
        {
          label: "Analytics & reports",
          href: "/platform/analytics"
        }
      ]
    },
    {
      id: "boats-transfers-rental-bikes",
      photo: { src: "PLATFORM-FLEET-P2.webp", alt: "A staff member closes the tailgate of the transfer pickup loaded with gear." },
      title: "Boats, transfers, rental bikes",
      body: "The same register for a dive boat, a sailing school's keelboats or the van that takes rafters upriver.",
      links: [
        {
          label: "Boat rental & courses",
          href: "/solutions/boat-rental-courses"
        },
        {
          label: "Sailing schools",
          href: "/solutions/sailing-schools"
        },
        {
          label: "Outdoor & whitewater",
          href: "/solutions/outdoor-whitewater"
        },
        {
          label: "Gear & all resources",
          href: "/platform/resources"
        }
      ],
      tone: "soft"
    }
  ],
  faqTitle: "Questions about the fleet",
  faqs: [
    {
      question: "When does RidgeHQ warn me?",
      answer: "When an inspection date has passed, and when a licence or insurance expires within the next 30 days. Assets with an alert are counted at the top of the fleet page and outlined on the grid."
    },
    {
      question: "Does logging an inspection update the asset?",
      answer: "Yes. The inspection date becomes the last inspection, and the next due date you enter becomes the asset's next inspection."
    },
    {
      question: "Who can be crew?",
      answer: "Anyone on your staff list. Pick them on the asset page, remove them the same way."
    },
    {
      question: "Can the Copilot manage the fleet?",
      answer: "Not today. The fleet register is edited by your team. See [Automation](/platform/automation) for what the Copilot can read and do."
    }
  ],
  cta: {
    title: "Never sail on lapsed paperwork.",
    body: "A live demo with your boats, vehicles and their real dates.",
    outcome: {
      rows: [
        {
          text: "MV Reef Runner",
          tag: "Insurance expiring",
          tone: "danger"
        },
        {
          text: "RIB Sail Rock",
          tag: "Next inspection: 2027-06-01",
          tone: "neutral"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
