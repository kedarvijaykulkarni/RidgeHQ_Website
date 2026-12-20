import type { PageContent } from "@/content/types";

export const boatRentalCourses: PageContent = {
  path: "/solutions/boat-rental-courses",
  meta: {
    title: "Boat Rental Software for Charters & Courses",
    description: "Boat rental software for charters and skipper courses on one fleet: licence details asked at booking, and vessel paperwork flagged before it lapses."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Boat Rental & Courses",
      href: "/solutions/boat-rental-courses"
    }
  ],
  hero: {
    eyebrow: "Boat rental software",
    title: "Charters and skipper courses on one fleet, one planner.",
    lead: "Boat rental software where bareboat charters ask for the skipper's level and licence number at booking. Every vessel's inspection, licence and insurance dates are flagged before they lapse.",
    accent: "on one fleet, one planner.",
    chips: [
      "0% direct booking commission",
      "Licence details asked where required",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "BOAT-P1.webp",
      alt: "A skipper shows two people how to throw a mooring line from a RIB."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Open to apply"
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
      title: "A six-figure handover shouldn't depend on an email thread.",
      body: "The right licence on file, a signed charter waiver, a boat whose paperwork is current. Chase them by email and one slips.",
      pairs: [
        {
          before: "The client arrives at the pontoon and the licence is \"in the other bag\".",
          after: "The booking form asked for the level and licence number. Your team checks the document at handover."
        },
        {
          before: "A RIB's insurance lapsed last week. Nobody had it in a calendar.",
          after: "Licences and insurance expiring within 30 days are flagged, and overdue inspections show in red."
        },
        {
          before: "The course and a skippered charter both want Ante on Saturday.",
          after: "An overlapping skipper or instructor assignment is refused when it is made."
        }
      ],
      photo: {
        src: "BOAT-P2.webp",
        alt: "A RIB charter heads out of the harbour past the breakwater."
      }
    },
    {
      id: "s1",
      step: "01 — Sell",
      title: "Qualifications asked for at booking, not at the pontoon.",
      body: "A charter product can require a minimum level. Your booking form then asks for the skipper's level and licence number, and both are stored with the booking.",
      bullets: [
        "Only levels that meet the requirement are offered",
        "Charter waiver with a typed signature",
        "Deposit or full payment, confirmed on success"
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
      id: "s2",
      step: "02 — Fleet",
      title: "A fleet register that watches the paperwork.",
      body: "Each vessel carries capacity, registration, crew and inspection history, with alerts before anything lapses. The office catches it, not the client at the pontoon.",
      bullets: [
        "Inspection log with next-due date and overdue flags",
        "Licence and insurance alerts within 30 days",
        "Skippers assigned per trip; overlaps refused"
      ],
      links: [
        {
          label: "Explore gear & fleet",
          href: "/platform/resources"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — Conditions",
      title: "The afternoon wind, before the RIB leaves.",
      body: "Wind, wave and tide sit beside the schedule. Your limits per activity flag a charter that would be outside them, and you decide whether to move it.",
      bullets: [
        "Different limits for RIBs, yachts and courses",
        "You decide: run, move or cancel"
      ],
      photo: {
        src: "BOAT-P3.webp",
        alt: "A skipper helms a reefed yacht with four guests on a breezy winter day."
      },
      tone: "soft"
    },
    {
      id: "flow",
      title: "From a charter booking to a settled balance.",
      body: "One record carries the qualification, the waiver, the boat and the money.",
      steps: [
        {
          title: "Book",
          body: "Client books and pays a deposit.",
          badge: "Deposit paid"
        },
        {
          title: "Qualify",
          body: "Level and licence number stored.",
          badge: "Cat. B · HR-B-…"
        },
        {
          title: "Sign",
          body: "Charter waiver, typed signature.",
          badge: "Waiver valid"
        },
        {
          title: "Check",
          body: "Boat paperwork in view.",
          badge: "Inspection current"
        },
        {
          title: "Settle",
          body: "Balance settles, lands by origin.",
          badge: "Paid"
        }
      ],
      photo: {
        src: "BOAT-P4.webp",
        alt: "A marina desk staff member hands over keys and the checklist to a charter client."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "The Copilot reads the marina day, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It checks charters, safety kit and conditions, then proposes a fix. Medium- and high-risk actions wait for your confirm, and every action is logged.",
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
      title: "How many charters cover the month?",
      body: "A quick break-even check for your fleet. The defaults are example inputs, not RidgeHQ data.",
      links: [
        {
          label: "Break-even calculator",
          href: "/tools/break-even-calculator"
        },
        {
          label: "Capacity utilisation calculator",
          href: "/tools/capacity-utilization-calculator"
        },
        {
          label: "Cancellation cost calculator",
          href: "/tools/cancellation-cost-calculator"
        },
        {
          label: "Spreadsheet readiness assessment",
          href: "/tools/spreadsheet-readiness-assessment"
        }
      ]
    }
  ],
  faqTitle: "Boat rental software: common questions",
  faqs: [
    {
      question: "Can RidgeHQ check a charter client's licence?",
      answer: "It collects it. A charter product can require a qualification, so the booking form asks for the client's level and licence number and stores them with the booking. Verifying the document itself is still done by your team at handover."
    },
    {
      question: "Can we hold a security deposit?",
      answer: "Not as a pre-authorised card hold today. You can take a deposit as part of the booking payment, but RidgeHQ doesn't pre-authorise and later release a damage deposit."
    },
    {
      question: "Does it collect ID documents?",
      answer: "No. Customer records store contact details, certifications with optional documents, and licence numbers; RidgeHQ doesn't collect or verify passports or ID cards."
    },
    {
      question: "How does it track vessel compliance?",
      answer: "Each vessel has an inspection log with next-due dates plus licence and insurance expiry dates, and RidgeHQ flags overdue inspections and anything expiring within 30 days."
    },
    {
      question: "What happens to the money when a paid booking changes?",
      answer: "The paid order is never silently rewritten. A cancellation or a change to the price produces a credit note against it, so your daily close and your accounts still reconcile."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a flat subscription."
    }
  ],
  cta: {
    title: "See your own marina day in RidgeHQ.",
    body: "A live demo, set up with your boats, your charters and your courses.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. RIB charter moved to Sun 09:00.",
          tag: "Undo",
          tone: "success"
        }
      ],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged."
    }
  },
  related: {
    title: "More for boat operators",
    groups: [
      {
        links: [
          {
            label: "Resources & fleet",
            href: "/platform/resources"
          },
          {
            label: "Scheduling",
            href: "/platform/scheduling"
          },
          {
            label: "POS & payments",
            href: "/platform/payments"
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
            label: "Bike rental & tours",
            href: "/solutions/bike-rental-tours"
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
