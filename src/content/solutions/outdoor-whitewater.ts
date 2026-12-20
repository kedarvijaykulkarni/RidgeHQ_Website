import type { PageContent } from "@/content/types";

export const outdoorWhitewater: PageContent = {
  path: "/solutions/outdoor-whitewater",
  meta: {
    title: "Rafting Booking Software for Outdoor Centres",
    description: "Rafting booking software for group trips: website, desk and agent sales on one schedule, rafts and jeeps tracked, a waiver for every participant."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Outdoor & Whitewater",
      href: "/solutions/outdoor-whitewater"
    }
  ],
  hero: {
    eyebrow: "Rafting booking software",
    title: "Rafts, guides, jeeps and waivers. One plan for the river.",
    lead: "Rafting and canyoning sell in groups, through your site, the desk and agents. RidgeHQ is rafting booking software that puts every group on the same trips, with guides, vehicles and a signed waiver for each person.",
    accent: "One plan for the river.",
    chips: [
      "0% direct booking commission",
      "A waiver for every participant",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "Run the numbers",
      href: "#numbers"
    },
    photo: {
      src: "OUTDOOR-P1.webp",
      alt: "A rafting crew in red helmets paddles through white water."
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
      title: "A trip is a chain. One weak link and the bus leaves late.",
      body: "Boats for the headcount, guides for the group, seats in the jeep and a signature from every person. Here is what changes when those live in one system.",
      pairs: [
        {
          before: "An agent's group of eight lives in a WhatsApp thread the desk never saw.",
          after: "Agent, desk and website bookings land on the same trip, with the agent's commission recorded."
        },
        {
          before: "Clipboards at the put-in, and someone still has not signed.",
          after: "Each participant signs their own waiver and medical questions. The roster shows who is missing."
        },
        {
          before: "The lead guide is down for two trips at once, and nobody notices until morning.",
          after: "An overlapping guide or driver assignment is refused when someone tries to make it."
        }
      ],
      photo: {
        src: "OUTDOOR-P2.webp",
        alt: "A guide runs the safety briefing for a group of rafters on the riverbank."
      }
    },
    {
      id: "s1",
      step: "01 — Sell",
      title: "Group bookings from every channel, on the same trips.",
      body: "Your website, the desk and partner hotels all write to one availability. A group sold by an agent is on the desk's screen the moment it is booked.",
      bullets: [
        "Booking widget with deposit or full payment and promo codes",
        "Agent bookings recorded with their commission for settlement",
        "Add-ons like a shuttle or photos on the trip product"
      ],
      links: [
        {
          label: "Agents & channels",
          href: "/platform/agents-channels"
        }
      ],
      tone: "soft"
    },
    {
      id: "s2",
      step: "02 — Plan",
      title: "Guides, rafts and jeeps on one planner.",
      body: "A trip carries its driver and destination. Guides are assigned in the same planner, and an overlapping assignment is refused. Vehicles keep their licence, insurance and inspection dates in view.",
      bullets: [
        "Overlap checks on guide and driver assignments",
        "Rafts and vehicles as fleet with capacity and crew",
        "Alerts when a licence or insurance expires within 30 days"
      ],
      links: [
        {
          label: "Explore scheduling",
          href: "/platform/scheduling"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — Check in",
      title: "Every participant signed before the put-in.",
      body: "Group trips fail on paperwork. Each person has their own waiver and medical questions on the booking, and the roster shows who still has to sign.",
      bullets: [
        "Typed signature, per participant",
        "Conditional questions, on Grow and Scale",
        "Printable roster per session"
      ],
      links: [
        {
          label: "Waiver App",
          href: "/products/waiver-app"
        }
      ],
      photo: {
        src: "OUTDOOR-P3.webp",
        alt: "A staff member checks a helmet strap in front of racks of helmets and life vests sorted by size."
      },
      tone: "soft"
    },
    {
      id: "flow",
      title: "From a group booking to a closed day.",
      body: "One record moves through the whole trip, so nothing is typed twice.",
      steps: [
        {
          title: "Book",
          body: "A group of eight books online.",
          badge: "Online · 8 PAX"
        },
        {
          title: "Pay",
          body: "The order confirms on payment.",
          badge: "Confirmed · Paid"
        },
        {
          title: "Sign",
          body: "Everyone signs their own waiver.",
          badge: "Waiver valid · 8/8"
        },
        {
          title: "Plan",
          body: "Trip gets a driver and guides.",
          badge: "Jeep J2 · Ravi S."
        },
        {
          title: "Close",
          body: "Revenue lands by origin.",
          badge: "Register closed"
        }
      ],
      photo: {
        src: "OUTDOOR-P4.webp",
        alt: "The shuttle jeep with rafts on its roof at the put-in above the river."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "The Copilot reads the river day, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It checks sessions, gear and conditions, then proposes a fix. Medium- and high-risk actions wait for your confirm, and every action is logged.",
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
      title: "What do empty seats on the raft cost you?",
      body: "Move the sliders to your own season. The defaults are example inputs, not RidgeHQ data.",
      links: [
        {
          label: "Admin time calculator",
          href: "/tools/admin-time-cost-calculator"
        },
        {
          label: "Cancellation cost calculator",
          href: "/tools/cancellation-cost-calculator"
        },
        {
          label: "Guide utilisation calculator",
          href: "/tools/instructor-utilization-calculator"
        },
        {
          label: "Spreadsheet readiness assessment",
          href: "/tools/spreadsheet-readiness-assessment"
        },
        {
          label: "Full no-show calculator",
          href: "/tools/no-show-cost-calculator"
        }
      ]
    }
  ],
  faqTitle: "Rafting booking software: common questions",
  faqs: [
    {
      question: "Does the headcount reserve rafts, guides and shuttle seats automatically?",
      answer: "No. The trip's capacity comes from its sessions and the roster shows the headcount, but allocating rafts, guides and vehicle seats is still done by your team in the planner. A shuttle can be sold as an add-on to the trip."
    },
    {
      question: "Can we enforce a guide-to-client ratio?",
      answer: "Not automatically today. Size each session's capacity to your ratio; RidgeHQ refuses a double-booked guide but does not calculate ratios."
    },
    {
      question: "Can every participant sign a waiver before the trip?",
      answer: "Yes. Waivers are per participant on the booking, with medical questions and conditional follow-ups, and the roster shows who has signed."
    },
    {
      question: "Can we track our vehicles' paperwork?",
      answer: "Yes. Vehicles are fleet assets with registration, crew, an inspection log, and alerts when licences or insurance expire within 30 days."
    },
    {
      question: "Does RidgeHQ show river levels or flow?",
      answer: "No. Conditions come from Stormglass: wind, wave, swell, water temperature and tide for each of your spots. River level and flow stay with your guides' own call."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a flat subscription."
    },
    {
      question: "What happens to the money when a paid booking changes?",
      answer: "The paid order is never silently rewritten. A cancellation or a change to the price produces a credit note against it, so your daily close and your accounts still reconcile."
    },
    {
      question: "What can the AI Copilot actually do?",
      answer: "It reads your day (sessions, bookings, conditions) and answers questions about it. It can carry out actions such as rescheduling a session, each behind a confirm step, and reversible scheduling actions can be undone. Creating or cancelling a booking, or refunding a payment, is limited to managers and always needs explicit confirmation; assistants connected over MCP cannot use those at all."
    }
  ],
  cta: {
    title: "See your own river day in RidgeHQ.",
    body: "A live demo, set up with your trips, your rafts and your vehicles.",
    outcome: {
      rows: [
        {
          text: "Kayak Intro roster: 4/4 waivers valid.",
          tag: "Print",
          tone: "success"
        }
      ],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged."
    }
  },
  related: {
    title: "More for activity operators",
    groups: [
      {
        links: [
          {
            label: "Scheduling",
            href: "/platform/scheduling"
          },
          {
            label: "Resources & fleet",
            href: "/platform/resources"
          },
          {
            label: "Agents & channels",
            href: "/platform/agents-channels"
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
            label: "Ski schools",
            href: "/solutions/ski-schools"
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
