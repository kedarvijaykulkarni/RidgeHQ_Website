import type { PageContent } from "@/content/types";

export const rentalApp: PageContent = {
  path: "/products/rental-app",
  meta: {
    title: "Rental App for Gear & Equipment Rentals",
    description: "Rental software that tracks gear by unit and size, keeps the website and front desk in step, and holds back anything in for repair. 0% on direct rentals."
  },
  crumbs: [
    {
      label: "Products",
      href: "/products"
    },
    {
      label: "Rental App",
      href: "/products/rental-app"
    }
  ],
  hero: {
    eyebrow: "Rental App",
    title: "Rental that stays in sync, from stock to hand-over.",
    lead: "Rental software where every bike, kayak, board or boat is its own unit with a size and a service state. A booking reserves that exact unit, online or at the counter, and anything in for repair isn't offered.",
    accent: "from stock to hand-over.",
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    },
    photo: {
      src: "PRODUCT-RENTAL-P1.webp",
      alt: "A mechanic fits a customer to a road bike at the rental counter."
    }
  },
  facts: [
    [
      "Inventory",
      "Every unit its own asset"
    ],
    [
      "Availability",
      "Size and service state"
    ],
    [
      "Commission",
      "0% on direct rentals"
    ],
    [
      "Maintenance",
      "Register exports to CSV"
    ]
  ],
  sections: [
    {
      id: "s1",
      step: "01 — Inventory",
      title: "Inventory that reflects the real fleet.",
      body: "Types, sizes and individual units, each with its condition. Open a maintenance record and the unit leaves availability at once; it's flagged if its return date passes and comes back when you mark it returned.",
      bullets: [
        "Rentable, in for repair or out of service",
        "Boats, trailers and vans alongside the gear",
        "Overdue service flagged on the list"
      ],
      links: [
        {
          label: "Resources & gear",
          href: "/platform/resources"
        }
      ]
    },
    {
      id: "s2",
      step: "02 — One availability",
      title: "Hire, guided rides and the website share one stock.",
      body: "A bike committed to a guided ride can't be hired out for the same morning. The counter, your website and partner bookings all draw on one source of truth.",
      bullets: [
        "Website checkout sells by unit, like the desk",
        "Partner bookings recorded with commission",
        "Seasonal date-range pricing"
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
      id: "s3",
      step: "03 — Close",
      title: "Faster counter, cleaner close.",
      body: "The register closes with reconciled totals. Hire taken at the counter is already in the cash or card line, and changes to paid orders show as credit notes.",
      bullets: [
        "Register open and close with cash count",
        "Revenue by date and origin",
        "Per-vessel utilisation for boats"
      ],
      links: [
        {
          label: "POS & payments",
          href: "/platform/payments"
        }
      ]
    },
    {
      id: "industries",
      title: "Built for rental fleets of every shape.",
      body: "Kayaks by the hour, bikes by the day, boats with a skipper or without. One inventory model.",
      tone: "soft",
      cards: [
        {
          title: "Kayak rental & tours",
          body: "Singles, doubles and SUPs by time window.",
          link: {
            label: "Kayak rental software",
            href: "/solutions/kayak-rental-tours"
          },
          photo: {
            src: "PRODUCT-RENTAL-P2.webp",
            alt: "Numbered kayaks and paddleboards racked on a dock above a calm cove."
          }
        },
        {
          title: "Bike rental & tours",
          body: "Frame sizes, e-bike batteries, workshop.",
          link: {
            label: "Bike rental software",
            href: "/solutions/bike-rental-tours"
          },
          photo: {
            src: "PRODUCT-RENTAL-P3.webp",
            alt: "A mechanic services an e-mountain bike on a workshop stand."
          }
        },
        {
          title: "Boat rental & courses",
          body: "Boats as units, with per-vessel utilisation.",
          link: {
            label: "Boat rental software",
            href: "/solutions/boat-rental-courses"
          },
          photo: {
            src: "PRODUCT-RENTAL-P4.webp",
            alt: "A skipper readies a RIB at a marina pontoon."
          }
        }
      ]
    }
  ],
  faqTitle: "Rental software: common questions",
  faqs: [
    {
      question: "Is the Rental App separate from the platform?",
      answer: "No. It's the rental side of the same RidgeHQ system, sharing one calendar, customer records and payments with bookings and scheduling."
    },
    {
      question: "Can we hold a security deposit on a card?",
      answer: "Not as a pre-authorised card hold today. You can take a deposit as part of the rental payment, but RidgeHQ doesn't pre-authorise and later release a damage deposit."
    },
    {
      question: "Do you track availability at size and unit level?",
      answer: "Yes. Bookings reserve a specific unit in the right size, and a unit flagged out of service is not offered."
    },
    {
      question: "What about seasonal pricing?",
      answer: "Seasons set date-range pricing that applies at booking. RidgeHQ doesn't do demand-based dynamic pricing."
    },
    {
      question: "Do we get utilisation per unit?",
      answer: "Per-vessel utilisation is reported for boats. Per-unit utilisation for smaller gear, such as individual bikes, isn't reported yet."
    }
  ],
  cta: {
    title: "See your fleet in RidgeHQ.",
    body: "A live demo with your rental types, sizes and a real Saturday's hand-overs.",
    outcome: {
      rows: [
        {
          text: "Road 56 cm #R-56-03 · Out of service",
          tag: "back 22 Dec",
          tone: "warning"
        }
      ],
      note: "Not offered online or at the desk until it's returned."
    }
  },
  updated: "2026-12-20",
  related: {
    title: "Keep exploring",
    groups: [
      {
        links: [
          {
            label: "AI Copilot: block a unit for maintenance, with your confirm",
            href: "/ai-copilot"
          },
          {
            label: "MCP: ask Claude or ChatGPT what's available",
            href: "/docs"
          },
          {
            label: "Capacity utilization calculator",
            href: "/tools/capacity-utilization-calculator"
          }
        ]
      }
    ]
  }
};
