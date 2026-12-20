import type { PageContent } from "@/content/types";

export const courses: PageContent = {
  path: "/platform/courses",
  meta: {
    title: "Course Booking & Management Software",
    description: "Sell multi-day courses as one booking, with sessions on the planner, levels, waivers and completion recorded for each participant."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Courses",
      href: "/platform/courses"
    }
  ],
  hero: {
    eyebrow: "Courses",
    title: "Four-day courses, booked in one go.",
    lead: "Publish each intake with its dates and seats, and guests see exactly how many spots are left. For programmes where the guest chooses the days, they pick every session on your booking page before they pay.",
    accent: "booked in one go.",
    chips: [
      "Intakes with spots left",
      "Pick every session online",
      "One tracker for every run"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  facts: [
    [
      "Online",
      "Intakes · dates · spots left"
    ],
    [
      "Tracker tabs",
      "Active · Upcoming · Completed"
    ],
    [
      "Per run",
      "Sessions · bookings · sheet"
    ],
    [
      "Checkout",
      "Level & age checked"
    ]
  ],
  sections: [
    {
      id: "tracker",
      step: "01 — Course tracker",
      title: "Every intake, its instructors and how full it is.",
      body: "Each course run is one course and intake. The tracker lists its dates, the instructors assigned to its sessions and enrolment against capacity. Open a run for its sessions, its bookings and who is booked into each session.",
      bullets: [
        "Instructors come from the planner, not a second list",
        "Each session links to the Event Planner",
        "A shareable link for each run"
      ],
      links: [
        {
          label: "Scheduling & the Event Planner",
          href: "/platform/scheduling"
        }
      ]
    },
    {
      id: "intakes",
      photo: { src: "PLATFORM-COURSES-P1.webp", alt: "An instructor explains a hand signal to three students at the pool edge." },
      step: "02 — Intakes online",
      title: "\"Two spots left on Wednesday's course\" is on your website, live.",
      body: "Each course carries its intakes: a name, start and end dates and a capacity. Your booking page lists the active ones with spots left, greys out the full ones and asks for the participant details the course needs before checkout.",
      bullets: [
        "\"Fully booked\" intakes can't be chosen",
        "A required level is checked for every participant",
        "Age ranges are checked against the birthdate"
      ],
      links: [
        {
          label: "Online booking",
          href: "/platform/bookings-pos"
        }
      ],
      tone: "soft"
    },
    {
      id: "sessions",
      step: "03 — Guest-picked sessions",
      title: "Three dives, three days the guest chooses.",
      body: "Sell a programme as a set number of sessions. The booking page shows a calendar of available dates and the times on each; the guest picks one session per day until the count is complete, and only then can they confirm.",
      bullets: [
        "Seats left shown on every time",
        "\"2 of 3 sessions selected\" in the cart until it's complete",
        "Optionally allow a partial booking of fewer sessions"
      ]
    },
    {
      id: "copilot",
      step: "Ask about today",
      title: "\"Who's in the pool this morning?\" From the same sessions the booking page sold.",
      accent: "From the same sessions the booking page sold.",
      body: "The Copilot reads today's sessions, including each course day, with their instructors and headcount. Reads run straight away. Medium- and high-risk actions wait for your confirm.",
      tone: "dark"
    },
    {
      id: "dive-courses-surf-weeks",
      photo: { src: "PLATFORM-COURSES-P2.webp", alt: "An empty beach classroom set up for the afternoon's theory session." },
      title: "Dive courses, surf weeks, sailing and ski lessons",
      body: "The same course tracker and booking flow, whichever sport the intake is for.",
      links: [
        {
          label: "Dive centers",
          href: "/solutions/dive-centers"
        },
        {
          label: "Sailing schools",
          href: "/solutions/sailing-schools"
        },
        {
          label: "Kitesurf schools",
          href: "/solutions/kitesurf-schools"
        },
        {
          label: "Ski schools",
          href: "/solutions/ski-schools"
        }
      ],
      tone: "soft"
    }
  ],
  faqTitle: "Questions about courses",
  faqs: [
    {
      question: "Can guests see the course dates before they book?",
      answer: "Yes. Your booking page lists each active intake with its start and end dates and the spots left. For a programme sold as a number of sessions, the guest sees the available dates and times and picks each session."
    },
    {
      question: "How are instructors assigned to a course?",
      answer: "On the course's sessions in the Event Planner. The tracker shows whoever is assigned to the run's sessions, and \"Unassigned\" when nobody is yet."
    },
    {
      question: "Does the attendance sheet mean they turned up?",
      answer: "No. A tick means the participant is booked into that session, not that they checked in. Check-in is a separate step."
    },
    {
      question: "Do you connect to PADI or SSI?",
      answer: "Not yet. Training-agency connections are planned, not live. See [Integrations](/integrations) for the current status of each one."
    }
  ],
  cta: {
    title: "Put next month's intakes online.",
    body: "A live demo with your courses, intakes and instructors.",
    outcome: {
      rows: [
        {
          text: "Open Water · Wed 23 Dec intake",
          tag: "5 spots left",
          tone: "success"
        },
        {
          text: "Open Water · Mon 28 Dec intake",
          tag: "Fully booked",
          tone: "danger"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
