import type { PageContent } from "@/content/types";

export const specializedProducts: PageContent = {
  path: "/platform/specialized-products",
  meta: {
    title: "Course, Camp & Rental Booking Software",
    description: "Sell courses, camps, flexible sessions, rentals and stays as real products, each with its own levels, waivers, season prices, add-ons and bundles."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Specialized products",
      href: "/platform/specialized-products"
    }
  ],
  hero: {
    eyebrow: "Specialized products",
    title: "Sell what you actually run: courses, camps, rentals and stays.",
    lead: "A five-day camp isn't a single session with a long name. In RidgeHQ each product type carries its own rules: skill level, waiver, season prices, add-ons and the rooms or gear it bundles.",
    accent: "courses, camps, rentals and stays.",
    chips: [
      "0% commission on direct bookings",
      "Waivers per product"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  sections: [
    {
      id: "six-product-types-in",
      title: "Six product types in the catalog",
      cards: [
        {
          title: "Course",
          body: "Multi-day, one booking."
        },
        {
          title: "Camp",
          body: "Days of activity, bundled."
        },
        {
          title: "Flexible sessions",
          body: "Pick-your-slot lessons."
        },
        {
          title: "Rental",
          body: "A real unit, by size."
        },
        {
          title: "Accommodation",
          body: "Rooms and beds by night."
        },
        {
          title: "Item",
          body: "Retail at the desk."
        }
      ]
    },
    {
      id: "one-catalogue-for-the",
      step: "01 — Catalogue",
      title: "One catalogue for the desk and the website.",
      body: "Every product lives once, with its type, price and whether guests can book it online. Hide the sunset session when the swell drops and it's gone from your site straight away.",
      bullets: [
        "Categories, images and variants per product",
        "Online visibility switched per product",
        "The Copilot can toggle it too, after you confirm"
      ],
      links: [
        {
          label: "Online booking",
          href: "/platform/bookings-pos"
        }
      ],
      photo: {
        src: "PLATFORM-SPECIALIZED-P2.webp",
        alt: "Surf camp guests carry softboards down a lane to the beach at sunrise."
      }
    },
    {
      id: "seasons-and-addons-applied",
      step: "02 — Pricing",
      title: "Seasons and add-ons, applied at booking.",
      body: "Set date-range seasons once and the right price applies on the day a guest books for. Add-ons can be on by default, off by default, or always included.",
      bullets: [
        "Season prices by date range",
        "Add-ons: selected, deselected or must",
        "No demand-based dynamic pricing"
      ],
      tone: "soft"
    },
    {
      id: "the-boards-in-the",
      step: "03 — Gear in the bundle",
      title: "The boards in the package are real boards.",
      body: "Rentals bundled into a camp reserve units of the right type and size. A board out for repair leaves availability until it's back, so the package never promises gear you can't hand out.",
      bullets: [
        "Units by type, size and service date",
        "Maintenance takes a unit out of availability",
        "Overdue service is flagged on the list"
      ],
      links: [
        {
          label: "Resources & gear",
          href: "/platform/resources"
        }
      ]
    },
    {
      id: "reception-and-the-lesson",
      step: "04 — Stays & packages",
      title: "Reception and the lesson desk read the same package.",
      body: "A camp booking holds the bed for every night and the lessons inside the stay. When a guest arrives, the room and the surf plan are already on the same record.",
      bullets: [
        "Rooms and room types with nightly availability",
        "Bundles: accommodation, rentals and sessions",
        "One order, one balance, one waiver per guest"
      ],
      links: [
        {
          label: "Surf camps",
          href: "/solutions/surf-camps"
        },
        {
          label: "Dive resorts",
          href: "/solutions/dive-resorts"
        }
      ],
      photo: {
        src: "PLATFORM-SPECIALIZED-P1.webp",
        alt: "Surf camp guests at breakfast while a staff member points at the day's plan on a screen."
      },
      tone: "soft"
    }
  ],
  faqTitle: "Questions about product setup",
  faqs: [
    {
      question: "Which product types can we sell?",
      answer: "Courses, camps, flexible sessions, rentals, accommodation and retail items. The type is chosen when the product is created and can't be changed afterwards, because bookings depend on it."
    },
    {
      question: "Can a course require a minimum level?",
      answer: "Yes. A product can require a skill level, and course completion is recorded against the participant as a certification record."
    },
    {
      question: "Do you do dynamic pricing?",
      answer: "No. Seasons set date-range prices that apply at booking. RidgeHQ doesn't change prices by demand."
    },
    {
      question: "Can one booking include a room, gear and lessons?",
      answer: "Yes. A bundle combines accommodation and rental components with the product's sessions, on one order with one balance."
    }
  ],
  cta: {
    title: "Bring your catalogue. We'll model it with you.",
    body: "A live demo where we set up one of your real courses or packages."
  },
  updated: "2026-12-19"
};
