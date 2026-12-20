import type { PageContent } from "@/content/types";

export const gearRentals: PageContent = {
  path: "/platform/gear-rentals",
  meta: {
    title: "Rental & Gear Management Software",
    description:
      "Rent out and track gear by unit and size. Maintenance takes a unit out of availability, overdue returns are flagged, and the desk and website share stock.",
  },
  crumbs: [
    { label: "Platform", href: "/platform" },
    { label: "Gear & rentals", href: "/platform/gear-rentals" },
  ],
  hero: {
    eyebrow: "Gear & rentals",
    title: "A medium on Saturday, not twelve wetsuits.",
    accent: "not twelve wetsuits.",
    lead: "Rental gear management by numbered unit and size. The desk, the website and the trip plan read the same stock, so a booking never promises gear that's out, wet or in for repair.",
    chips: ["Availability by unit and size", "Maintenance removes a unit", "Overdue returns flagged"],
    secondary: { label: "Explore resources", href: "/platform/resources" },
  },
  facts: [
    ["Tracked by", "Unit, size and service date"],
    ["Sold", "At the desk and online"],
    ["Weekly planner", "Rented · Maintenance · Blocked"],
    ["Register", "Exports to CSV"],
  ],
  sections: [
    {
      id: "units",
      step: "01 — Units & sizes",
      title: "Rental stock counted the way you hand it out.",
      body: "Every type of gear is a set of individual units, each with an optional size. Availability is checked size for size against what is actually in, so the answer at the counter is yes or no, not maybe.",
      bullets: [
        "Gear types and units with sizes like S, M, L or 10.5",
        "Rented, maintenance and blocked windows on a weekly planner",
        "Each customer's sizes stored once and reused",
      ],
      links: [{ label: "Rental App", href: "/products/rental-app" }],
      photo: { src: "PLATFORM-MANAGE-P2.webp", alt: "A staff member takes a size M BCD off the numbered rack in the kit room." },
      tone: "soft",
    },
    {
      id: "maintenance",
      step: "02 — Maintenance",
      title: "Out for service means out of availability.",
      body: "Open a maintenance record and the unit leaves availability straight away. Mark it returned and it's back. Nobody has to remember to change a spreadsheet before the first customer arrives.",
      bullets: [
        "Type, vendor, location, out since and expected return",
        "Late returns flagged by one rule",
        "Active and history views, filtered by gear type",
      ],
    },
    {
      id: "prep",
      step: "03 — Trip prep",
      title: "The packing list comes from the people on the trip.",
      body: "Customers say whether they rent, bring their own or leave gear with you. A trip's prep list is built from everyone booked on it, so the van is loaded once.",
      bullets: ["Renting, own gear or stored with you, per gear type", "Prep list per trip", "Wetsuit, BCD, fins, mask, shoe size and weight"],
      links: [{ label: "Customer records", href: "/platform/customers-participants" }],
      photo: { src: "PLATFORM-RESOURCES-P1.webp", alt: "A staff member checks the size label on a BCD in the numbered kit-room rack." },
      tone: "soft",
    },
    {
      id: "ai",
      step: "Ask about the kit room",
      title: "“What's due back today?” Answered from the register.",
      body: "The Copilot reads units, sizes and maintenance records. Taking a unit out of service waits for your confirm and lands in the log.",
      links: [{ label: "Everything the Copilot can do", href: "/ai-copilot" }],
      tone: "dark",
    },
    {
      id: "next",
      title: "Gear is one part of the day",
      cards: [
        { title: "Boats and vehicles", body: "Passenger capacity, crew, inspections, and licence and insurance dates.", link: { label: "Fleet", href: "/platform/fleet" } },
        { title: "Bike rental and tours", body: "See the same stock running a rental shop with guided rides.", link: { label: "Bike rental software", href: "/solutions/bike-rental-tours" } },
        { title: "Kayak rental and tours", body: "Boats by type, launch windows and guides on one plan.", link: { label: "Kayak rental software", href: "/solutions/kayak-rental-tours" } },
      ],
    },
  ],
  faqTitle: "Questions about gear and rentals",
  faqs: [
    { question: "Can RidgeHQ track sizes, not just quantities?", answer: "Yes. Each unit can carry a size, and availability is compared size for size, so you can see whether a medium wetsuit is free, not just any wetsuit." },
    { question: "What happens when equipment goes for servicing?", answer: "You open a maintenance record with the type, vendor, location and expected return. The unit leaves availability straight away, is flagged if it comes back late, and returns when you mark it returned." },
    { question: "Can guests rent online?", answer: "Yes. Rentals sold on your website and at the counter draw from the same availability your team sees in the gear planner." },
    { question: "Can we export our maintenance history?", answer: "Yes. The register exports to CSV with the same filters you use on screen: status, gear type and overdue." },
    { question: "Does it handle boats and vehicles too?", answer: "Yes, as fleet assets with passenger capacity, registration, crew and an inspection log. See [Fleet](/platform/fleet)." },
  ],
  cta: {
    title: "See your own kit room in RidgeHQ.",
    body: "A live demo with your gear types, your sizes and a busy Saturday.",
  },
  updated: "2026-12-19",
};
