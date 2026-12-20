import type { PageContent } from "@/content/types";

export const bikeRentalTours: PageContent = {
  path: "/solutions/bike-rental-tours",
  meta: {
    title: "Bike Rental Software: Fleet, Sizes & Tours",
    description: "Bike rental software that books a specific bike by frame size, keeps bikes in service off hire, and runs guided rides from the same fleet."
  },
  crumbs: [
    {
      label: "Solutions",
      href: "/solutions"
    },
    {
      label: "Bike Rental & Tours",
      href: "/solutions/bike-rental-tours"
    }
  ],
  hero: {
    eyebrow: "Bike rental software",
    title: "The bike you booked is the bike you hand over.",
    lead: "In RidgeHQ bike rental software, every bike is its own unit with a frame size and a service state. A rental books that specific bike for a time window, and one flagged for service never goes out.",
    accent: "is the bike you hand over.",
    chips: [
      "0% direct booking commission",
      "Size and service state drive availability",
      "AI asks before risky changes"
    ],
    secondary: {
      label: "See the Rental App",
      href: "/products/rental-app"
    },
    photo: {
      src: "BIKE-P1.webp",
      alt: "A group of riders on a gravel track below a hilltop castle."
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
      title: "\"An e-bike, medium\" is not a booking. It's a morning scramble.",
      body: "A fleet is individual assets with sizes, service histories and batteries. Here is what changes when the system knows which one.",
      pairs: [
        {
          before: "The booking says \"medium e-MTB\". At pickup, three mediums, one with a soft brake.",
          after: "The booking reserves #E-M-04 for 09:30–17:30. Size is checked size-for-size."
        },
        {
          before: "A bike sits in the workshop while the website keeps selling it.",
          after: "Opening a maintenance record takes it out of availability everywhere, at once."
        },
        {
          before: "The guided ride and the hire desk both promise the last large gravel bike.",
          after: "Tours and hire draw on the same fleet, so a bike can't be promised twice."
        }
      ],
      photo: {
        src: "BIKE-P2.webp",
        alt: "A mechanic adjusts the brake on a tagged rental e-bike in the workshop stand."
      }
    },
    {
      id: "s1",
      step: "01 — Fleet",
      title: "Book a specific bike, not a category.",
      body: "Each bike carries its frame size and next check date. Availability is checked size-for-size, so a medium rider is never handed \"whatever is left\".",
      bullets: [
        "Bikes tracked as units with frame size",
        "Timed rentals with dates, start and end times",
        "Batteries can be their own units with records"
      ],
      links: [
        {
          label: "Explore gear & fleet",
          href: "/platform/resources"
        }
      ],
      tone: "soft"
    },
    {
      id: "s2",
      step: "02 — Service",
      title: "Service state that controls availability.",
      body: "A maintenance record takes a bike off the week straight away and puts it back when it is returned. Late repairs are flagged by one consistent rule.",
      bullets: [
        "Records with vendor, expected return and overdue flags",
        "Weekly rental planner by unit",
        "Maintenance register exports to CSV"
      ],
      links: [
        {
          label: "Rental App",
          href: "/products/rental-app"
        }
      ]
    },
    {
      id: "s3",
      step: "03 — Tours",
      title: "Guided rides on the same fleet, sold from one count.",
      body: "Tours run in the planner with a ride leader, a roster and a waiver for each rider. The desk and your website sell from the same seats.",
      bullets: [
        "Overlap checks on ride leader assignments",
        "Trips with a support driver and destination",
        "Changes to a paid booking create a credit note"
      ],
      photo: {
        src: "BIKE-P3.webp",
        alt: "A staff member sets the saddle height for a rider on a medium rental bike."
      },
      tone: "soft"
    },
    {
      id: "flow",
      title: "From a booked bike to a clean close.",
      body: "Returns, hire and retail settle at the register and land in reporting from the same orders.",
      steps: [
        {
          title: "Book",
          body: "A rider books and pays online.",
          badge: "Confirmed · Paid"
        },
        {
          title: "Reserve",
          body: "A specific bike, right size.",
          badge: "#E-M-04 · M"
        },
        {
          title: "Sign",
          body: "The rider signs before pickup.",
          badge: "Waiver valid"
        },
        {
          title: "Check",
          body: "Flagged bikes stay off hire.",
          badge: "Maintenance"
        },
        {
          title: "Close",
          body: "Hire, tours and retail close.",
          badge: "Register closed"
        }
      ],
      photo: {
        src: "BIKE-P4.webp",
        alt: "Riders take a café stop while the support driver hands out water from the van."
      }
    },
    {
      id: "ai",
      step: "AI Operations",
      title: "The Copilot checks the fleet before the doors open, and waits for your yes.",
      accent: "and waits for your yes.",
      body: "It reads today's hires, tours and bikes, then proposes a fix. Medium- and high-risk actions wait for your confirm, and every action is logged.",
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
      title: "What does a bike nobody collects cost?",
      body: "Move the sliders to your own season. The defaults are example inputs, not RidgeHQ data.",
      links: [
        {
          label: "No-show cost calculator",
          href: "/tools/no-show-cost-calculator"
        },
        {
          label: "Capacity utilisation calculator",
          href: "/tools/capacity-utilization-calculator"
        },
        {
          label: "Revenue leakage calculator",
          href: "/tools/revenue-leakage-calculator"
        },
        {
          label: "Break-even calculator",
          href: "/tools/break-even-calculator"
        }
      ]
    }
  ],
  faqTitle: "Bike rental software: common questions",
  faqs: [
    {
      question: "Does RidgeHQ track bikes individually?",
      answer: "Yes. Each bike is a unit with its own frame size and service history, and rentals reserve a specific unit for a date and time window."
    },
    {
      question: "Can we take a security deposit or pre-authorise a card?",
      answer: "Not as a separate card hold today. You can take a deposit as part of the booking payment, but RidgeHQ doesn't pre-authorise and later release a damage deposit."
    },
    {
      question: "How do we keep a bike with a problem off the road?",
      answer: "Open a maintenance record. The bike leaves availability immediately, is flagged if its repair runs late, and returns to availability when marked returned."
    },
    {
      question: "Can we track e-bike batteries?",
      answer: "Batteries can be tracked as their own gear units with maintenance records, but RidgeHQ doesn't monitor charge or turnaround time automatically."
    },
    {
      question: "How do digital waivers work?",
      answer: "Each rider signs your waiver with a typed signature, attached to their booking. You can add a medical questionnaire and, on Grow and Scale, conditional questions that only appear when an earlier answer requires them. Waivers are part of the platform, not a paid add-on."
    },
    {
      question: "Do you charge commission on our bookings?",
      answer: "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a flat subscription."
    }
  ],
  cta: {
    title: "See your own fleet in RidgeHQ.",
    body: "A live demo, set up with your bikes, your sizes and your tours.",
    outcome: {
      rows: [
        {
          text: "e-MTB M #E-M-07 · Maintenance until 22 Dec",
          tag: "View",
          tone: "warning"
        }
      ],
      note: "Out of availability on every channel until it's returned."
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
            label: "POS & payments",
            href: "/platform/payments"
          },
          {
            label: "Kayak rental & tours",
            href: "/solutions/kayak-rental-tours"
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
