import type { PageContent } from "@/content/types";

export const kitesurfSchools: PageContent = {
  path: "/solutions/kitesurf-schools",
  meta: {
    title: "Kitesurf School Online Booking System",
    description: "Online booking system for kitesurf schools: students book and sign online, lessons show the wind against your limits, kites tracked by size."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Kitesurf Schools",
      href: "/solutions/kitesurf-schools"
    }
  ],
  hero: {
    eyebrow: "Kitesurf school booking system",
    title: "Sell more sessions, reschedule fast when the wind shifts.",
    lead: "Generic tools don’t get wind windows, last-minute reshuffles or multi-session courses. RidgeHQ is an online booking system for kitesurf schools, with online sales, wind-aware scheduling, kites tracked by size and forms that adapt.",
    accent: "reschedule fast when the wind shifts.",
    chips: [
      "0% direct booking commission",
      "Wind limits on every session",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "KITESURF-P1.webp",
      alt: "An instructor launches a training kite for a beginner wearing a radio helmet."
    }
  },
  facts: [
    [
      "Design Partner pilot",
      "Now onboarding"
    ],
    [
      "Built for",
      "Kite and wing schools"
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
      title: "The wind decides. Your tools should know.",
      body: "Kite lessons only run inside a wind window. Most schools lose the morning to “wind is on” messages and a hunt for the right kite. Here is what changes.",
      pairs: [
        {
          before: "“Wind is on” messages go out one by one at 8 a.m.",
          after: "Sessions show the forecast against your limits; move the course and email the group from the planner."
        },
        {
          before: "Finding a kite in the right size is a hunt across the quiver.",
          after: "Kites and harnesses are tracked by size, beside each student’s stored weight."
        },
        {
          before: "One instructor ends up promised to two lessons.",
          after: "Overlapping instructor assignments are refused when they’re made."
        }
      ],
      photo: {
        src: "KITESURF-P2.webp",
        alt: "Kites of different sizes laid out in the pump-up area, each tagged with its size."
      },
      tone: "soft"
    },
    {
      id: "s1",
      step: "01 — The wind call",
      title: "The wind call and the roster, in one view.",
      body: "Each session sits in the planner with its roster, instructor and the forecast for your spot. When the window shifts, move or reschedule the course and email everyone booked on it from the same screen.",
      bullets: [
        "Wind speed and direction for the session’s spot",
        "Move, reschedule, clone or bulk-update sessions",
        "Email everyone booked on a session from the planner"
      ],
      cards: [
        {
          title: "Demo Kite Co.",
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
      step: "02 — Kites by size",
      title: "Expensive kit, tracked by unit and size.",
      body: "Kites, boards, harnesses and radio helmets are individual units with sizes. Each student’s weight lives on their profile, so choosing the kit is a lookup, and gear out for repair leaves availability the moment it’s logged.",
      bullets: [
        "Kites, boards, harnesses and helmets as units with sizes",
        "Student weight and sizes stored on the profile",
        "Maintenance records keep a kite out until it’s back"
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
      step: "03 — Instructor cover",
      title: "The right instructor, never in two places.",
      body: "Assign instructors per session and see their languages and the day they already have. An overlapping assignment is refused when it’s made. Safety boats sit in the fleet register with their inspection, licence and insurance dates.",
      bullets: [
        "Overlapping instructor assignments refused",
        "Languages on each staff profile",
        "Safety boats with inspection, licence and insurance alerts"
      ],
      links: [
        {
          label: "Explore Manage",
          href: "/platform/manage"
        }
      ],
      photo: {
        src: "KITESURF-P3.webp",
        alt: "A rescue boat stands by behind a beginner kitesurfer in the water."
      },
      tone: "soft"
    },
    {
      id: "flow",
      step: "Booking to close",
      title: "From the online booking to the last kite rinsed.",
      body: "Six steps on one record. The wind call, the kit call and the daily close all read the same booking.",
      steps: [
        {
          title: "Book the course",
          body: "A student books online, pays up front or a deposit, and gives their weight and experience.",
          badge: "Online · weight 64 kg"
        },
        {
          title: "Confirm on payment",
          body: "The order confirms once the payment succeeds.",
          badge: "Order #KC-0932 confirmed"
        },
        {
          title: "Collect the waiver",
          body: "The student signs the waiver and health questions before the first session.",
          badge: "Waiver valid"
        },
        {
          title: "Make the wind call",
          body: "Sessions outside your wind and direction limits are flagged; you confirm, move or reschedule them.",
          badge: "Gusts 31 kn · over 28"
        },
        {
          title: "Pick the kit",
          body: "The instructor chooses kite and harness size against the student’s stored weight, from gear tracked by size.",
          badge: "Kite 9 m · Harness M"
        },
        {
          title: "Close the day",
          body: "Walk-in hire settles at the register and the day’s revenue lands in reporting.",
          badge: "Register closed"
        }
      ],
      photo: {
        src: "KITESURF-P4.webp",
        alt: "A staff member checks the wind flag and anemometer at the school hut."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "A Copilot that makes the wind call with you, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads the forecast, the courses and the quiver, and suggests the move. Nothing changes until a manager confirms, and every action is logged.",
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
      title: "What do no-show lessons cost you in a season?",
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
          label: "Guides for kite schools on the blog",
          href: "/blog"
        }
      ]
    }
  ],
  faqTitle: "Kitesurf school booking system: common questions",
  faqs: [
    {
      question: "Can students book kitesurf lessons online?",
      answer: "Yes. Lessons, courses and taster sessions sell through your own booking widget with a deposit or full payment and land on the same sessions as front-desk bookings."
    },
    {
      question: "How does it handle the wind call?",
      answer: "Each session shows the forecast wind speed and direction for your spot. You set a minimum and maximum wind and a usable direction range per activity, and sessions outside them are flagged. The decision to run, move or cancel stays with you."
    },
    {
      question: "Does RidgeHQ pick the kite size automatically?",
      answer: "No. It tracks kites and harnesses by size and stores each student’s weight on their profile, so the instructor can choose quickly. The choice itself, which depends on the wind on the day, stays with the instructor."
    },
    {
      question: "Can we track pre-paid lesson hours?",
      answer: "Not as an hours balance today. Customers can hold a credit balance, and courses are sold as products with their own sessions, but RidgeHQ doesn’t yet draw down a block of instruction hours automatically."
    },
    {
      question: "Can we manage safety boats?",
      answer: "Yes, as fleet assets with capacity, crew, inspection log and alerts for licences or insurance expiring within 30 days. Linking a specific boat to a lesson’s availability isn’t automatic."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each student signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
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
    title: "See your own wind window in RidgeHQ.",
    body: "A live demo, set up with your spot, your courses and your quiver.",
    outcome: {
      rows: [
        {
          text: "reschedule_session done. Beginner Course · Day 2 moved to Sun 10:00.",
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
            label: "Windsurf schools",
            href: "/solutions/windsurf-schools"
          },
          {
            label: "Surf schools",
            href: "/solutions/surf-schools"
          },
          {
            label: "Sailing schools",
            href: "/solutions/sailing-schools"
          },
          {
            label: "Surf camps",
            href: "/solutions/surf-camps"
          }
        ]
      },
      {
        label: "Compare",
        links: [
          {
            label: "RidgeHQ vs Viking Bookings",
            href: "/compare/viking-bookings"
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
