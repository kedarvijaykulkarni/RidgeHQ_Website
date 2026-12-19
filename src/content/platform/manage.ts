import type { PageContent } from "@/content/types";

export const manage: PageContent = {
  path: "/platform/manage",
  meta: {
    title: "Activity Operations Management Software",
    description: "Run the operating day from one board: sessions, instructors, gear by unit and size, boats and conditions, all built from real bookings."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Manage",
      href: "/platform/manage"
    }
  ],
  hero: {
    eyebrow: "Platform · Manage",
    title: "Run the whole day from one board.",
    lead: "Sessions, instructors, boats and every numbered piece of kit read from the same bookings. Move one thing and the rest of the plan already knows.",
    accent: "from one board.",
    chips: [
      "Instructor overlaps refused",
      "Gear by unit and size",
      "Stormglass conditions beside the plan"
    ],
    secondary: {
      label: "Explore scheduling",
      href: "/platform/scheduling"
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Now onboarding"
    ],
    [
      "Staff roles",
      "7 built in, server-enforced"
    ],
    [
      "Planner views",
      "Activities · Staff · Trips"
    ],
    [
      "Fleet paperwork",
      "Alerts 30 days ahead"
    ]
  ],
  sections: [
    {
      id: "whats-in-manage",
      title: "What's in Manage",
      body: "The physical side of the operation: who is working, what is going out, and whether the plan still holds when the day changes.",
      cards: [
        {
          title: "Scheduling & dispatch",
          body: "Weekly planner by activity, staff or trip, with conditions per spot and overlap checks on every assignment.",
          link: {
            label: "Scheduling",
            href: "/platform/scheduling"
          }
        },
        {
          title: "Resources, gear & staff",
          body: "Gear by unit and size, boats and vehicles with inspections, rooms, and the team with roles and fee rules.",
          link: {
            label: "Resources",
            href: "/platform/resources"
          }
        },
        {
          title: "Conditions (Stormglass)",
          body: "Wind, swell, water temperature and tide for each spot, next to the sessions they affect.",
          link: {
            label: "Integrations",
            href: "/integrations"
          }
        }
      ],
      note: "Also in Manage: [Spots](/platform/spots), [Rooms](/platform/rooms), [Fleet](/platform/fleet), [Courses](/platform/courses) and [Partners](/platform/partners)."
    },
    {
      id: "conditions",
      step: "01 — Scheduling",
      title: "The plan and the sea on the same screen.",
      body: "Each session shows the forecast for its own spot. Set limits per activity and anything outside them is flagged on the planner, before the boat is loaded.",
      bullets: [
        "Wind, swell, water temperature and tide per spot",
        "Thresholds you set for each activity",
        "Optional stop on new bookings, off by default"
      ],
      links: [
        {
          label: "Explore scheduling",
          href: "/platform/scheduling"
        }
      ],
      photo: {
        src: "PLATFORM-MANAGE-P1.webp",
        alt: "An instructor briefs a Discover Scuba group at the edge of the training pool."
      },
      tone: "soft"
    },
    {
      id: "nobody-booked-in-two",
      step: "02 — Staff",
      title: "Nobody booked in two places at once.",
      body: "Staff are assigned to the activities they run. Every instructor assignment is checked against that person's other sessions, and an overlap is refused when it's made, not found on the dock.",
      bullets: [
        "Owner, Manager, Head Instructor, Instructor, Assistant, Divemaster, Pilot",
        "Pilots checked against overlapping trips too",
        "Fees calculated from sessions actually taught"
      ],
      links: [
        {
          label: "Staff, roles and fees",
          href: "/platform/resources"
        }
      ]
    },
    {
      id: "know-what-you-can",
      step: "03 — Gear & fleet",
      title: "Know what you can hand out before the first diver arrives.",
      body: "Every BCD, regulator and wetsuit is a numbered unit with a size. Logging a unit out for service takes it out of availability straight away, and returning it puts it back.",
      bullets: [
        "Size-matched availability, not a headcount",
        "Overdue returns flagged by one rule",
        "Boat inspections, licence and insurance dates tracked"
      ],
      links: [
        {
          label: "Explore resources",
          href: "/platform/resources"
        }
      ],
      photo: {
        src: "PLATFORM-MANAGE-P2.webp",
        alt: "A staff member takes a size M BCD off the numbered rack in the kit room."
      },
      tone: "soft"
    },
    {
      id: "see-how-the-season",
      step: "04 — Reporting",
      title: "See how the season is running, from the sessions you ran.",
      body: "Trips, participant-days, returning customers, activity mix and vessel utilisation come from the same sessions on the planner. This view carries no money figures, so it's safe to share with the team.",
      bullets: [
        "Season statistics with no revenue shown",
        "Each person's hours this month on their profile",
        "Revenue views only for the roles you allow"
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
      step: "Ask the day",
      title: "The Copilot reads the board. You decide what changes.",
      accent: "You decide what changes.",
      body: "It checks sessions, gear and staff with the same permissions as the person asking. Taking gear out of service, moving a session or booking anything waits for your confirm, and lands in the log.",
      links: [
        {
          label: "MCP guide",
          href: "/docs"
        },
        {
          label: "Everything the Copilot can do",
          href: "/ai-copilot"
        }
      ],
      tone: "dark"
    },
    {
      id: "manage-is-one-of",
      title: "Manage is one of three parts.",
      body: "The same bookings feed what you sell and what runs on its own.",
      cards: [
        {
          title: "You are here",
          label: "01 — Manage",
          body: "Schedule, staff, gear, fleet and conditions."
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
          title: "The routine runs; you approve what matters",
          label: "03 — Automate",
          body: "Confirmations, reminders, reports and the Copilot.",
          link: {
            label: "Explore Automate",
            href: "/platform/automate"
          }
        }
      ]
    }
  ],
  faqTitle: "Questions about Manage",
  faqs: [
    {
      question: "Does RidgeHQ stop us from double-booking an instructor?",
      answer: "Yes. When you assign an instructor to a session, RidgeHQ checks that person's other sessions and refuses an overlapping assignment. Trips apply the same check to pilots."
    },
    {
      question: "Does it track staff days off?",
      answer: "Not as a separate availability calendar today. The planner shows each person's assigned sessions and prevents overlaps; holidays and days off are still planned by your team."
    },
    {
      question: "What happens when gear goes for servicing?",
      answer: "You open a maintenance record (type, vendor, location, expected return). The unit leaves availability straight away, is flagged if it comes back late, and returns to availability when you mark it returned."
    },
    {
      question: "Can bookings stop automatically when conditions are bad?",
      answer: "Optionally, per activity. It's off by default, and if forecast data isn't available the check doesn't block. Sessions outside your limits are always flagged so your team can decide."
    },
    {
      question: "Can staff see the schedule in their own calendar?",
      answer: "Yes. A private, read-only iCal link lists your sessions with time, spot and booked capacity, with no customer or staff personal data. The link can be rotated."
    }
  ],
  cta: {
    title: "See your own board in RidgeHQ.",
    body: "A live demo, set up with your activities, your boats and your gear.",
    outcome: {
      rows: [
        {
          text: "Mai S. overlaps 07:30–12:00 2-Tank Morning",
          tone: "danger"
        },
        {
          text: "Carlos R. assigned to Discover Scuba",
          tone: "success"
        }
      ],
      note: "Overlaps are refused when they're made."
    }
  },
  updated: "2026-12-19"
};
