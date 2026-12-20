import type { PageContent } from "@/content/types";

export const kayakRentalTours: PageContent = {
  path: "/solutions/kayak-rental-tours",
  meta: {
    title: "Kayak Rental Software for Hire & Tours",
    description: "Kayak rental software for walk-in hire and guided tours: every kayak and SUP booked by unit, one day plan, and a waiver for each paddler."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Kayak Rental & Tours",
      href: "/solutions/kayak-rental-tours"
    }
  ],
  hero: {
    eyebrow: "Kayak rental software",
    title: "Tours and hire from one rack. No boat promised twice.",
    lead: "Kayak rental software that tracks kayaks, canoes and boards as individual units, shared between guided tours and hourly hire, so the desk and the tour schedule read the same rack.",
    accent: "No boat promised twice.",
    chips: [
      "0% direct booking commission",
      "Every boat booked by unit",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "See the Rental App",
      href: "/products/rental-app"
    },
    photo: {
      src: "KAYAK-P1.webp",
      alt: "Four kayaks cross a misty lake at sunrise."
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
      title: "The tour needs ten doubles. Six walked out an hour ago.",
      body: "When hire and tours draw from separate lists, the desk finds out at the water. One rack, booked by unit, fixes that.",
      pairs: [
        {
          before: "\"We have twelve doubles\" on a whiteboard, and no idea which ones are free at 10:00.",
          after: "A hire books a specific boat for a time window. Tours and the desk see the same unit."
        },
        {
          before: "A torn seat strap gets mentioned at handover and forgotten by lunchtime.",
          after: "A maintenance record takes the boat out of availability until it is marked returned."
        },
        {
          before: "The afternoon wind picks up and someone phones eight paddlers from the car park.",
          after: "Tours outside your wind limit are flagged early, and you decide whether to move them."
        }
      ],
      photo: {
        src: "KAYAK-P2.webp",
        alt: "A staff member checks a seat strap on a numbered double kayak at the boat rack."
      }
    },
    {
      id: "s1",
      step: "01 — Schedule",
      title: "Tours and hire on one day plan.",
      body: "Guided tours are sessions with guides and a roster. Hire is timed rentals of specific units. Both sit on the same planner, so a tour never assumes boats that left with walk-ins.",
      bullets: [
        "Timed rentals with start and end times",
        "Guides refused if they overlap another tour",
        "Email everyone on a tour from the planner"
      ],
      cards: [
        {
          title: "Event Planner · Sat 19 Dec",
          body: ""
        }
      ],
      links: [
        {
          label: "Explore scheduling",
          href: "/platform/scheduling"
        }
      ],
      tone: "soft"
    },
    {
      id: "s2",
      step: "02 — Manage",
      title: "Every boat, by unit and state.",
      body: "Kayaks, canoes, SUPs, paddles and buoyancy aids are units with sizes. A damaged boat gets a maintenance record and stays out of availability until it is back.",
      bullets: [
        "Gear types are yours to define",
        "Weekly rental planner by unit",
        "Overdue repairs flagged; register exports to CSV"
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
      title: "Weather holds without the phone calls.",
      body: "Wind, wave and tide data for your launch spot sits beside the schedule. Set limits per activity, and any tour outside them is flagged before paddlers arrive.",
      bullets: [
        "Hourly data via Stormglass, per spot",
        "Your thresholds, per activity",
        "You decide: run, move or cancel"
      ],
      photo: {
        src: "KAYAK-P3.webp",
        alt: "A guide points out the route to a group of paddlers on the jetty before the tour."
      },
      tone: "soft"
    },
    {
      id: "flow",
      title: "From a booking to a closed day at the dock.",
      body: "The same record carries the boat, the paddler and the payment from start to finish.",
      steps: [
        {
          title: "Book",
          body: "A tour online, a hire at the desk.",
          badge: "Online"
        },
        {
          title: "Reserve",
          body: "A specific boat for a window.",
          badge: "#DK-07 · 10–13"
        },
        {
          title: "Sign",
          body: "Each paddler signs before launch.",
          badge: "Waiver valid"
        },
        {
          title: "Check",
          body: "Wind limits flag the tour.",
          badge: "Outside limits"
        },
        {
          title: "Close",
          body: "Hire and tours settle together.",
          badge: "Register closed"
        }
      ],
      photo: {
        src: "KAYAK-P4.webp",
        alt: "A staff member straps kayaks onto the trailer before driving to the launch."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "The Copilot watches the rack and the wind, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads today's tours, units and conditions, then proposes a fix. Medium- and high-risk actions wait for your confirm, and every action is logged.",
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
      title: "How much of your rack sits on the shore?",
      body: "A quick utilisation check for your fleet. The defaults are example inputs, not RidgeHQ data.",
      links: [
        {
          label: "Capacity utilization calculator",
          href: "/tools/capacity-utilization-calculator"
        },
        {
          label: "No-show cost calculator",
          href: "/tools/no-show-cost-calculator"
        },
        {
          label: "Break-even calculator",
          href: "/tools/break-even-calculator"
        },
        {
          label: "Revenue leakage calculator",
          href: "/tools/revenue-leakage-calculator"
        }
      ]
    }
  ],
  faqTitle: "Kayak rental software: common questions",
  faqs: [
    {
      question: "Can tours and walk-in hire share the same kayaks?",
      answer: "Yes. Boats are tracked as individual units, and timed rentals reserve a specific unit for a time window, so the desk and the tour schedule read the same rack."
    },
    {
      question: "Can we schedule guides at a set ratio?",
      answer: "RidgeHQ refuses double-booked guides but doesn't calculate ratios. Size each tour's capacity to your ratio and assign guides in the planner."
    },
    {
      question: "Does it work for canoes and SUPs too?",
      answer: "Yes. Gear types are yours to define (kayaks, canoes, SUPs, paddles, buoyancy aids), each tracked by unit and size."
    },
    {
      question: "Can we take a damage deposit as a card hold?",
      answer: "Not as a separate card hold today. You can take a deposit as part of the booking payment, but RidgeHQ doesn't pre-authorise and later release a damage deposit."
    },
    {
      question: "Can it show conditions for our launch spot?",
      answer: "Yes. Sessions show wind, wave and tide context for their spot, with per-activity thresholds that flag tours outside your limits."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each participant signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a flat subscription."
    }
  ],
  cta: {
    title: "See your own rack in RidgeHQ.",
    body: "A live demo, set up with your boats, your tours and your launch spot.",
    outcome: {
      rows: [
        {
          text: "Double kayak #DK-07 booked 10:00–13:00.",
          tag: "€0.00 fee",
          tone: "success"
        }
      ],
      note: "Direct booking · platform commission €0.00"
    }
  },
  related: {
    title: "More for rental and tour operators",
    groups: [
      {
        links: [
          {
            label: "Rental App",
            href: "/products/rental-app"
          },
          {
            label: "Resources & gear",
            href: "/platform/resources"
          },
          {
            label: "Scheduling",
            href: "/platform/scheduling"
          },
          {
            label: "Bike rental & tours",
            href: "/solutions/bike-rental-tours"
          },
          {
            label: "Boat rental & courses",
            href: "/solutions/boat-rental-courses"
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
