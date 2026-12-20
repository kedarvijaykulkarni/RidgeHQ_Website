/** The capabilities named in structured data, /ai and the public API. Page text: src/content/platform. */
export interface Capability {
  title: string;
  slug: string;
  href: string;
  description: string;
}

export const platformCapabilities: Capability[] = [
  {
    title: "Online Bookings & POS",
    slug: "bookings-pos",
    href: "/platform/bookings-pos",
    description: "Sell without creating a second operation. Keep front-desk and online sales connected to the same operational context.",
  },
  {
    title: "Scheduling & Dispatch",
    slug: "scheduling",
    href: "/platform/scheduling",
    description: "Plan with the full picture. See sessions, instructors, trips, and conditions together in one weekly planner.",
  },
  {
    title: "Gear & Fleet Management",
    slug: "gear-rentals",
    href: "/platform/gear-rentals",
    description: "Protect scarce resources. Know exactly what gear, boats, vehicles, and rooms are committed, out for service, or due an inspection.",
  },
  {
    title: "Staff Coordination",
    slug: "staff",
    href: "/platform/staff",
    description: "Assign instructors and guides by role and activity, with overlap checks, clear permissions, and fee rules built in.",
  },
  {
    title: "Customer & Participant Profiles",
    slug: "customers-participants",
    href: "/platform/customers-participants",
    description: "Know the participant behind the booking. Keep certifications, sizes, waivers, history, and credits attached to one customer record.",
  },
  {
    title: "Payments & Reporting",
    slug: "payments",
    href: "/platform/payments",
    description: "Close the day with context. Payments, invoices, credit notes, staff fees, partner commissions, and reports in one ledger.",
  },
  {
    title: "Courses",
    slug: "courses",
    href: "/platform/courses",
    description: "Publish each intake with its dates and seats, and guests see exactly how many spots are left.",
  },
  {
    title: "Partners & commission",
    slug: "partners",
    href: "/platform/partners",
    description: "Hotels, travel desks and agencies get a partner profile and a commission group.",
  },
  {
    title: "Fleet",
    slug: "fleet",
    href: "/platform/fleet",
    description: "Every boat, vehicle, board and bike in one register, with passenger capacity, registration, crew and an inspection log.",
  },
  {
    title: "Rooms & accommodation",
    slug: "rooms",
    href: "/platform/rooms",
    description: "Room types, room units and an occupancy calendar with booked, maintenance and blocked nights, sold online next to your activities.",
  },
  {
    title: "Spots",
    slug: "spots",
    href: "/platform/spots",
    description: "Every dive site, break or beach on one map, with tides and marine conditions per spot and the sessions and trips heading there next.",
  },
];
