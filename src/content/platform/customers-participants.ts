import type { PageContent } from "@/content/types";

export const customersParticipants: PageContent = {
  path: "/platform/customers-participants",
  meta: {
    title: "Customer & Participant Management Software",
    description:
      "Certifications, sizes, waivers, bookings and credit on one customer record that every booking reuses, so check-in stops repeating the same questions.",
  },
  crumbs: [
    { label: "Platform", href: "/platform" },
    { label: "Customers", href: "/platform/customers-participants" },
  ],
  hero: {
    eyebrow: "Customers & participants",
    title: "Know who's coming before they reach the desk.",
    accent: "before they reach the desk.",
    lead: "Participant management for activity businesses: certifications, sizes, gear needs, waivers, history and credit on one record, reused by every booking that person makes.",
    chips: ["Sizes stored once", "Levels verified by your staff", "Waiver status per person"],
    secondary: { label: "Explore the Waiver App", href: "/products/waiver-app" },
  },
  facts: [
    ["Records", "One per customer"],
    ["Waivers", "One per participant"],
    ["Import", "From a CSV file"],
    ["Export", "All or selected, as CSV"],
  ],
  sections: [
    {
      id: "waivers",
      step: "01 — Waivers",
      title: "See who still has to sign.",
      body: "Each participant on a booking carries their own waiver and medical questions from the moment it's made. Online guests sign at checkout, walk-ins sign at the desk, and the booking shows who is done.",
      bullets: ["One waiver per participant, not per booking", "Questions that appear only when they're needed", "Signed copies stored with the booking"],
      links: [{ label: "Waiver App", href: "/products/waiver-app" }],
      photo: { src: "PLATFORM-AUTOMATE-P2.webp", alt: "A walk-in student signs his waiver on a tablet at the kite school hut." },
      tone: "soft",
    },
    {
      id: "levels",
      step: "02 — Levels",
      title: "Qualifications that are checked, not assumed.",
      body: "A certification record holds the level, the document and the staff member who verified it. A product can require a minimum level, and the booking form asks for it only where it matters.",
      bullets: ["Shared list of common PADI, SSI and CMAS levels", "Level printed on the session roster", "Dive log entries on the same record"],
      links: [{ label: "Courses", href: "/platform/courses" }],
    },
    {
      id: "walkins",
      step: "03 — Arrivals",
      title: "Walk-ins register on their own phone.",
      body: "A QR code opens a short registration form. RidgeHQ finds the existing record by email or creates a new one, so a returning guest doesn't become a second customer.",
      bullets: ["Existing record found by email", "CSV import for the list you already have", "Export all or selected customers at any time"],
      tone: "soft",
    },
    {
      id: "next",
      title: "One record, used everywhere",
      cards: [
        { title: "Gear & rentals", body: "Stored sizes feed availability checks and each trip's prep list.", link: { label: "Gear & rentals", href: "/platform/gear-rentals" } },
        { title: "Online booking", body: "Guests add every participant and answer your questions at checkout.", link: { label: "Online booking", href: "/platform/bookings-pos" } },
        { title: "Dive centers", body: "Certification, medical and gear sizes before the boat is loaded.", link: { label: "Dive center software", href: "/solutions/dive-centers" } },
      ],
    },
  ],
  faqTitle: "Questions about customer records",
  faqs: [
    { question: "Can we import our existing customer list?", answer: "Yes, from a CSV file. You can also export all or selected customers to CSV at any time." },
    { question: "How are certifications handled?", answer: "Each customer can hold certification records with a level, an optional document and the staff member who verified it. A shared list covers common PADI, SSI and CMAS levels, and you can hide the ones you don't use." },
    { question: "Can a product require a minimum level?", answer: "Yes. The booking form then asks for the participant's level on that product only, both online and at the desk." },
    { question: "Do customers give their sizes every time?", answer: "No. Sizes and gear needs stay on the profile and are reused for later bookings and trip prep lists." },
    { question: "Can walk-in customers register themselves?", answer: "Yes. A code opens the registration form on their own phone, and RidgeHQ finds their record by email or creates a new one." },
  ],
  cta: {
    title: "Bring your customer list to the demo.",
    body: "A live demo with your sizes, your levels and your own waiver.",
  },
  updated: "2026-12-19",
};
