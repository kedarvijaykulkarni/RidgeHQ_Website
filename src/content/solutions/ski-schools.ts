import type { PageContent } from "@/content/types";

export const skiSchools: PageContent = {
  path: "/solutions/ski-schools",
  meta: {
    title: "Ski School Software: Lessons & Instructors",
    description: "Ski school software for lessons, multi-day courses and desk sales: levels on every roster and instructors never booked in two places."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Ski Schools",
      href: "/solutions/ski-schools"
    }
  ],
  hero: {
    eyebrow: "Ski school software",
    title: "The 8:45 rush, on one roster.",
    lead: "Ski school software that puts lessons, multi-day courses and desk sales on one planner. Each student's level is on the roster, and an instructor can't be put on two groups at once.",
    accent: "on one roster.",
    chips: [
      "0% direct booking commission",
      "Student level on every roster",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Read the ski school playbook",
      href: "/solutions/ski-schools/playbook"
    },
    photo: {
      src: "SKI-P1.webp",
      alt: "A line of children follows a ski instructor down a groomed slope."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Now onboarding"
    ],
    [
      "Direct bookings",
      "0% platform commission"
    ],
    [
      "Security",
      "Data isolated per business"
    ],
    [
      "Onboarding",
      "Set up with the founder"
    ]
  ],
  sections: [
    {
      id: "reality",
      title: "Demand arrives in a wall. Mistakes arrive with it.",
      body: "Families wanting privates and groups, at different levels, in different languages, all for the same slot. Here is what changes when that runs on one roster.",
      pairs: [
        {
          before: "The desk sells the last group place the website sold an hour ago.",
          after: "Desk and online sales draw from the same sessions, so the count is always one count."
        },
        {
          before: "A child's level lives in a parent's email and the instructor's memory.",
          after: "The booking asks for the level where the class needs it, and the roster shows it."
        },
        {
          before: "Month-end means recounting who taught what before anyone gets paid.",
          after: "Instructor fees are calculated from assigned sessions, with missing rates flagged."
        }
      ],
      photo: {
        src: "SKI-P2.webp",
        alt: "Instructors hold level signs at the meeting point while families arrive for morning lessons."
      }
    },
    {
      id: "s1",
      step: "01 — Sell",
      title: "Desk and online sales on one availability.",
      body: "When online bookings and desk sales write to the same sessions, the desk never sells a place the website already sold. Direct bookings carry no platform commission.",
      bullets: [
        "Lessons, rentals and retail on one basket",
        "Agent bookings with their commission recorded",
        "Seasons in the catalogue for the winter calendar"
      ],
      links: [
        {
          label: "Multi-channel sales chapter",
          href: "/solutions/ski-schools/multi-channel-sales"
        }
      ],
      tone: "soft"
    },
    {
      id: "s2",
      step: "02 — Levels",
      title: "Levels on the roster, not in someone's head.",
      body: "A lesson product can require a minimum level. The booking form asks for it only where it matters, online and at the desk, and every roster shows each student's level.",
      bullets: [
        "Printable session rosters with levels",
        "A waiver per participant, typed signature",
        "Instructor languages on their profile"
      ],
      links: [
        {
          label: "Morning assignment chapter",
          href: "/solutions/ski-schools/morning-assignment"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — Courses",
      title: "Instructors and multi-day courses without clashes.",
      body: "A five-day course ties one instructor to one group. The planner shows the week by activity or instructor, clones a week forward, tracks attendance and records completion.",
      bullets: [
        "Weekly planner by activity or by instructor",
        "Clone or bulk-update recurring weeks",
        "Fees calculated from the sessions taught"
      ],
      photo: {
        src: "SKI-P3.webp",
        alt: "A desk staff member takes a payment while parents queue for morning lessons."
      },
      tone: "soft"
    },
    {
      id: "flow",
      title: "From the first booking to instructor pay.",
      body: "One record carries the family, the level, the instructor and the money.",
      steps: [
        {
          title: "Book",
          body: "Families book ahead with levels.",
          badge: "Level 2 · asked"
        },
        {
          title: "Sell",
          body: "Walk-ins buy at the desk.",
          badge: "POS · same places"
        },
        {
          title: "Assign",
          body: "Instructors assigned, no clashes.",
          badge: "Overlap refused"
        },
        {
          title: "Teach",
          body: "Rosters with levels, attendance.",
          badge: "Present 5/6"
        },
        {
          title: "Pay",
          body: "Fees from sessions taught.",
          badge: "Fee statement CSV"
        }
      ],
      photo: {
        src: "SKI-P4.webp",
        alt: "An instructor demonstrates a turn to her private-lesson student on a sunny run."
      }
    },
    {
      id: "playbook",
      step: "Ski school playbook",
      title: "Five chapters for the hardest parts of the season.",
      body: "Practical guides for directors and desk managers, each with a working example you can try.",
      links: [
        {
          label: "Start with the playbook",
          href: "/solutions/ski-schools/playbook"
        }
      ],
      tone: "soft",
      cards: [
        {
          label: "Overview",
          title: "The playbook",
          body: "How a ski school day runs, from the first booking to the last run.",
          link: {
            label: "Read",
            href: "/solutions/ski-schools/playbook"
          }
        },
        {
          label: "Chapter 1",
          title: "Multi-channel sales",
          body: "Desk, website and agents selling the same places.",
          link: {
            label: "Read",
            href: "/solutions/ski-schools/multi-channel-sales"
          }
        },
        {
          label: "Chapter 2",
          title: "Morning assignment",
          body: "Matching groups to instructors before 09:30.",
          link: {
            label: "Read",
            href: "/solutions/ski-schools/morning-assignment"
          }
        },
        {
          label: "Chapter 3",
          title: "No-shows",
          body: "What an empty place costs, and how to keep it filled.",
          link: {
            label: "Read",
            href: "/solutions/ski-schools/no-shows"
          }
        },
        {
          label: "Chapter 4",
          title: "AI-ready",
          body: "Using an AI assistant on your own data, with your confirm.",
          link: {
            label: "Read",
            href: "/solutions/ski-schools/ai-ready"
          }
        }
      ]
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "The Copilot reads the morning, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It checks groups, instructors and kit before the desk opens. It points out what is missing and proposes a fix. Medium- and high-risk actions wait for your confirm.",
      links: [
        {
          label: "Read the AI-ready chapter",
          href: "/solutions/ski-schools/ai-ready"
        }
      ],
      tone: "dark"
    },
    {
      id: "numbers",
      step: "Run the numbers",
      title: "How much of your instructors' day is actually booked?",
      body: "A quick utilisation check. The defaults are example inputs, not RidgeHQ data.",
      links: [
        {
          label: "Instructor utilization calculator",
          href: "/tools/instructor-utilization-calculator"
        },
        {
          label: "No-show cost calculator",
          href: "/tools/no-show-cost-calculator"
        },
        {
          label: "ROI calculator",
          href: "/tools/roi-calculator"
        },
        {
          label: "CAC:LTV calculator",
          href: "/tools/cac-ltv-calculator"
        }
      ]
    }
  ],
  faqTitle: "Ski school software: common questions",
  faqs: [
    {
      question: "Does RidgeHQ match instructors to students automatically?",
      answer: "No. RidgeHQ shows each student's level on the roster, keeps each instructor's languages on their profile, and refuses overlapping assignments. Choosing which instructor takes which group stays with your ski school director."
    },
    {
      question: "Can we require a level for a lesson?",
      answer: "Yes. A product can require a minimum skill level; the booking form then asks for the student's level, online and at the desk, and the roster shows it."
    },
    {
      question: "Can it handle multi-day courses?",
      answer: "Yes. Courses are sold with dated variants, their sessions sit across the week in the planner, attendance is tracked, and completion is recorded per student."
    },
    {
      question: "How are instructor fees handled?",
      answer: "Fee groups hold per-session, per-hour, or commission rates per activity. RidgeHQ calculates each instructor's fees from the sessions they were assigned and flags any session missing a rate."
    },
    {
      question: "Does it sell lift passes?",
      answer: "No. RidgeHQ runs your lessons, courses, rentals and retail; lift tickets stay with the resort's own system."
    },
    {
      question: "Does it show snow or mountain weather?",
      answer: "No. RidgeHQ's conditions data comes from Stormglass and covers wind, waves, swell, water temperature and tide, which suits water activities. Snow and visibility calls stay with your team."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a flat subscription."
    }
  ],
  cta: {
    title: "See your own 8:45 in RidgeHQ.",
    body: "A live demo, set up with your lessons, your levels and your instructors.",
    outcome: {
      rows: [
        {
          text: "Refused: Léa D. overlaps 09:00–12:00 Private.",
          tag: "Pick another",
          tone: "danger"
        }
      ],
      note: "Overlaps are caught when the assignment is made."
    }
  },
  related: {
    title: "More for ski schools",
    groups: [
      {
        links: [
          {
            label: "No-shows",
            href: "/solutions/ski-schools/no-shows"
          },
          {
            label: "Morning assignment",
            href: "/solutions/ski-schools/morning-assignment"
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
            label: "Waiver App",
            href: "/products/waiver-app"
          },
          {
            label: "Outdoor & whitewater",
            href: "/solutions/outdoor-whitewater"
          },
          {
            label: "Compare RidgeHQ",
            href: "/compare"
          }
        ]
      }
    ]
  },
  updated: "2026-12-19"
};
