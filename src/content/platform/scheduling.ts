import type { PageContent } from "@/content/types";

export const scheduling: PageContent = {
  path: "/platform/scheduling",
  meta: {
    title: "Activity Scheduling Software for Staff & Trips",
    description: "Activity scheduling software that puts sessions, instructors, trips and conditions on one planner built from real bookings, with overlap checks."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Scheduling",
      href: "/platform/scheduling"
    }
  ],
  hero: {
    eyebrow: "Scheduling & dispatch",
    title: "The whole operating day in one planner.",
    lead: "Lessons, instructors, the rescue boat and the wind live on one board built from real bookings. When the Levante picks up, you re-plan in one place and everyone reads the same day.",
    accent: "in one planner.",
    chips: [
      "Double-booking refused at assignment",
      "Conditions per spot",
      "AI moves need your confirm"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  sections: [
    {
      id: "a-windy-day-breaks",
      title: "A windy day breaks a whiteboard schedule three times before lunch. A planner built from bookings bends instead.",
      bullets: [
        "Instructor in two places",
        "Forecast in another tab",
        "The same week rebuilt by hand"
      ]
    },
    {
      id: "one-week-seen-three",
      step: "01 — Planner views",
      title: "One week, seen three ways.",
      body: "Look at the day by activity, by instructor or by trip. Every view reads the same sessions, so a change made in one is already true in the others.",
      bullets: [
        "Create, move, duplicate or cancel in place",
        "Trips group sessions with a pilot and destination",
        "Locked and cancelled sessions protected from edits"
      ],
      tone: "soft"
    },
    {
      id: "conditions",
      step: "02 — Conditions-aware",
      title: "Limits per activity, checked against the spot's forecast.",
      body: "Kitesurfing needs enough wind and not too much; wingfoil has its own range. Set a minimum, a maximum and an allowed direction per activity, and the planner flags every session the forecast puts outside them.",
      bullets: [
        "Wind speed and direction, waves, swell, water temperature and tide",
        "Each session reads its own spot, or your default",
        "Optional booking stop when outside limits"
      ],
      photo: {
        src: "PLATFORM-SCHEDULING-P1.webp",
        alt: "A windsock stands straight out over a beach hut while two kites fly offshore."
      },
      links: [
        {
          label: "Stormglass integration",
          href: "/integrations"
        }
      ]
    },
    {
      id: "overlaps-refused-when-you",
      step: "03 — The right people",
      title: "Overlaps refused when you assign, not found on the beach.",
      body: "Instructors are linked to the activities they teach. Assigning one checks their other sessions; pilots are checked against overlapping trips. Each person's hours this month count from what they were assigned.",
      bullets: [
        "Assign, unassign or transfer participants",
        "Printable roster with participant levels",
        "Fees calculated from sessions taught"
      ],
      links: [
        {
          label: "Staff, roles and fees",
          href: "/platform/resources"
        }
      ],
      photo: {
        src: "PLATFORM-SCHEDULING-P2.webp",
        alt: "An instructor holds a 9 m kite for a student's launch on the beach."
      },
      tone: "soft"
    },
    {
      id: "ai",
      step: "Re-plan with the Copilot",
      title: "\"Move the beginners to when the wind drops.\" Then you confirm.",
      accent: "Then you confirm.",
      body: "The Copilot checks the forecast, the instructor and the boat, proposes the move, and waits. Confirm it and the plan updates; undo it within an hour if plans change again.",
      links: [
        {
          label: "What runs automatically",
          href: "/platform/automation"
        }
      ],
      tone: "dark",
      note: "Moving a session changes what students and staff were told, so it's a medium-risk action: it waits for a person, runs with that person's role, and can be undone for an hour."
    },
    {
      id: "what-changes-day-to",
      title: "What changes day to day",
      tone: "soft",
      cards: [
        {
          title: "Everyone on the same week",
          body: "Desk, instructors and owner read one board, not three versions."
        },
        {
          title: "Refused when it's made",
          body: "Instructor and pilot overlaps are blocked at assignment."
        },
        {
          title: "Weather beside the session",
          body: "Forecast and tide against the limits you set per activity."
        },
        {
          title: "Clone the week",
          body: "Bulk-edit and clone sessions and trips instead of rebuilding them."
        }
      ]
    },
    {
      id: "the-weekly-chores-handled",
      title: "The weekly chores, handled.",
      body: "Recurring departures, boat trips and the staff calendar, without a spreadsheet next to the planner.",
      cards: [
        {
          title: "Clone a set of sessions",
          body: "Select a week's lessons and copy them forward, or bulk-update times and instructors."
        },
        {
          title: "Trips with a pilot",
          body: "Group sessions that travel together, with capacity computed from them and a pilot who can't be on two trips."
        },
        {
          title: "A calendar feed for staff",
          body: "A private, read-only iCal link with times, spots and booked capacity. No customer or staff personal data, and you can rotate it."
        }
      ],
      links: [
        {
          label: "Kitesurf schools",
          href: "/solutions/kitesurf-schools"
        },
        {
          label: "Surf schools",
          href: "/solutions/surf-schools"
        },
        {
          label: "Dive centers",
          href: "/solutions/dive-centers"
        },
        {
          label: "Sailing schools",
          href: "/solutions/sailing-schools"
        },
        {
          label: "Ski schools",
          href: "/solutions/ski-schools"
        }
      ]
    }
  ],
  faqTitle: "Questions about scheduling",
  faqs: [
    {
      question: "Does RidgeHQ stop us from double-booking an instructor?",
      answer: "Yes. When you assign an instructor, RidgeHQ checks that person's other sessions and refuses an overlap. Trips apply the same check to pilots."
    },
    {
      question: "Can we see weather and tide while planning?",
      answer: "Yes. Sessions show wind, waves, swell, water temperature and tide for their own spot, falling back to your default spot, with per-activity thresholds that flag sessions outside your limits."
    },
    {
      question: "Can bookings be stopped automatically when conditions are bad?",
      answer: "Optionally. Each activity's threshold can block new bookings for a session when the forecast breaches it. It's off by default, and when forecast data isn't available the check doesn't block."
    },
    {
      question: "Does the planner manage staff time off?",
      answer: "Not as a separate availability calendar today. It shows each person's assigned sessions and prevents overlaps; days off are still planned by your team."
    },
    {
      question: "Can the Copilot reschedule for us?",
      answer: "It can suggest a weather reschedule and propose the move. The move itself is a medium-risk action: it runs only after you confirm, it's logged, and you can undo it within an hour. [AI Copilot](/ai-copilot)"
    }
  ],
  cta: {
    title: "See your own week in the planner.",
    body: "A live demo with your activities, your spots and your instructors.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. Moved to Sun 10:00.",
          tag: "Undo",
          tone: "success"
        }
      ],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged."
    }
  },
  updated: "2026-12-19"
};
