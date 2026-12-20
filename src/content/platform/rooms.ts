import type { PageContent } from "@/content/types";

export const rooms: PageContent = {
  path: "/platform/rooms",
  meta: {
    title: "Room & Activity Booking Software",
    description: "Sell rooms and activities in one booking. Nightly availability, maintenance blocks and the week's sessions stay on the same record."
  },
  crumbs: [
    {
      label: "Platform",
      href: "/platform"
    },
    {
      label: "Rooms",
      href: "/platform/rooms"
    }
  ],
  hero: {
    eyebrow: "Rooms & accommodation",
    title: "Beds and boat seats, in the same system.",
    lead: "Room types, the units behind them and an occupancy calendar that shows who is staying, which room is out for repairs and which nights are blocked. Guests pick check-in, check-out and a free room when they book online.",
    accent: "in the same system.",
    chips: [
      "Booked · Maintenance · Blocked",
      "Overlaps refused",
      "Sold online with dates"
    ],
    secondary: {
      label: "Become a design partner",
      href: "/design-partners"
    }
  },
  sections: [
    {
      id: "types",
      photo: { src: "PLATFORM-ROOMS-P1.webp", alt: "A housekeeper carries fresh towels into one of the numbered garden bungalows." },
      step: "01 — Room types & units",
      title: "Sell \"a garden bungalow\". Assign Garden 2.",
      body: "A room type carries the guest capacity. The units underneath are the actual rooms, each with its own max pax. Retire a unit and it is never offered for new dates; its history stays.",
      bullets: [
        "Max pax per type and per unit",
        "Available and Active/Retired flags per unit",
        "Filter the calendar by room type"
      ]
    },
    {
      id: "online",
      step: "02 — Sold online",
      title: "The guest picks the dates. Only free rooms are offered.",
      body: "On your booking page a room is an accommodation product, sold per room rather than per person. The guest chooses check-in and check-out, then a room that is free for every night. It lands on the calendar as a booked block in the same order as their dives.",
      bullets: [
        "Rooms in maintenance or blocked are not offered",
        "Accommodation can also be part of a camp package",
        "Staff book rooms from the same admin booking form"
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
      id: "moves",
      step: "03 — Room moves",
      title: "Drag a stay to another room. Change its type only with a reason.",
      body: "Managers drag a block to another room or date. Overlaps are refused. If the guest booked a different room type, RidgeHQ asks for a reason, keeps the price and records the override with the Manager's name.",
      bullets: [
        "The target room must still be free and available",
        "Reason of 3 to 500 characters, on the audit log",
        "The Copilot can't override a room type"
      ]
    },
    {
      id: "copilot",
      step: "Ask about the rooms",
      title: "\"Anything free tonight?\" Read from the same calendar.",
      accent: "Read from the same calendar.",
      body: "The Copilot reads room availability, which never changes data.",
      tone: "dark"
    },
    {
      id: "stayanddive-surf-weeks-camps",
      photo: { src: "PLATFORM-ROOMS-P2.webp", alt: "Dive gear drying on a bungalow veranda next to the room key." },
      title: "Stay-and-dive, surf weeks, camps",
      body: "Sell a room on its own, or put an accommodation component inside a camp package so the nights and the lessons sit in one order.",
      links: [
        {
          label: "Dive resorts",
          href: "/solutions/dive-resorts"
        },
        {
          label: "Surf camps",
          href: "/solutions/surf-camps"
        },
        {
          label: "Packages & specialized products",
          href: "/platform/specialized-products"
        },
        {
          label: "All resources",
          href: "/platform/resources"
        }
      ],
      tone: "soft"
    }
  ],
  faqTitle: "Questions about rooms",
  faqs: [
    {
      question: "Is this a hotel PMS?",
      answer: "No. It covers what an activity business with rooms needs: room types and units, an occupancy calendar with booked, maintenance and blocked nights, and rooms sold online or at the desk with the activities."
    },
    {
      question: "How far ahead does the calendar show?",
      answer: "Four weeks (28 nights) at a time, with previous and next buttons and a room-type filter."
    },
    {
      question: "Can two bookings land in the same room on the same night?",
      answer: "No. Creating or moving a block checks for overlaps on that room, and retired rooms are never offered for new dates."
    },
    {
      question: "Who can change the calendar?",
      answer: "Adding, moving and changing blocks is for Managers. Other staff can see the calendar."
    }
  ],
  cta: {
    title: "See your rooms next to your sessions.",
    body: "A live demo with your room types, units and a real week.",
    outcome: {
      rows: [
        {
          text: "Garden 1 · Fri 18 – Mon 21",
          tag: "Booked",
          tone: "success"
        },
        {
          text: "Garden 2 · AC repair",
          tag: "Maintenance",
          tone: "warning"
        }
      ]
    }
  },
  updated: "2026-12-19"
};
