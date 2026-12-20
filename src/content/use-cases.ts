import type { PageContent } from "./types";

const UPDATED = "2026-12-20";

export const useCasesHub: PageContent = {
  path: "/use-cases",
  meta: {
    title: "Scheduling and Gear Problems RidgeHQ Solves",
    description: "Guides to two daily problems in activity businesses, instructor scheduling and equipment coordination: why they happen and when software helps.",
  },
  crumbs: [{ label: "Use cases", href: "/use-cases" }],
  hero: {
    eyebrow: "Use cases",
    title: "Start from the problem, not the product.",
    accent: "not the product.",
    lead: "Instructor scheduling and equipment coordination go wrong in the same way at dive centers, ski schools and rental shops. These guides say why, what it costs, and when you don't need software for it.",
    secondary: { label: "Pick a problem", href: "#guides" },
    photo: { src: "PLATFORM-MANAGE-P1.webp", alt: "Staff prepare the day's session before guests arrive." },
  },
  sections: [
    {
      id: "guides",
      tone: "soft",
      title: "Which one sounds like your morning?",
      cards: [
        {
          label: "People",
          title: "Two sessions, one instructor",
          body: "Bookings are in one tool and the rota is in a group chat. The clash shows up when guests are already at the door.",
          link: { label: "Instructor scheduling", href: "/use-cases/instructor-scheduling" },
          photo: { src: "SKI-MORNING-P1.webp", alt: "Ski instructors gather before the morning lessons." },
        },
        {
          label: "Gear",
          title: "The board is already out",
          body: "Lessons and walk-in rentals draw on the same rack but not on the same list. You find out at handover.",
          link: { label: "Equipment coordination", href: "/use-cases/equipment-coordination" },
          photo: { src: "PRODUCT-RENTAL-P2.webp", alt: "Rental gear is sorted and checked before handover." },
        },
      ],
    },
    {
      id: "cause",
      title: "Both start with the same gap.",
      body: "The booking is recorded in one place. The schedule, the rota, the gear list and the payment are then rebuilt from it by hand somewhere else. Every copy is a chance for a double-booked guide or a missing size.",
      pairs: [
        { before: "A booking arrives, and someone copies it to the whiteboard", after: "The booking is on the schedule when it's paid" },
        { before: "The rota lives in a chat thread", after: "Instructors are assigned on the session itself" },
        { before: "The rental desk keeps its own list", after: "Lessons and rentals read the same units" },
      ],
    },
  ],
  faqTitle: "About these guides",
  faqs: [
    { question: "How is a use case different from an industry page?", answer: "An [industry page](/solutions) starts from your kind of business, such as a dive center. A use case starts from one problem that many kinds of business share." },
    { question: "Do the guides say when RidgeHQ isn't needed?", answer: "Yes. Each one has a part on when a shared calendar or a simple list is enough." },
    { question: "Can I suggest a problem?", answer: "Yes, [write to us](/contact). Problems that several operators report become the next guides, and often the next product work." },
  ],
  cta: { title: "Tell us which morning goes wrong.", body: "We'll rebuild that day in the demo and show what would have been different." },
  related: {
    title: "Put a number on it",
    groups: [
      {
        links: [
          { label: "Instructor utilization calculator", href: "/tools/instructor-utilization-calculator" },
          { label: "Capacity utilization calculator", href: "/tools/capacity-utilization-calculator" },
          { label: "Admin time cost calculator", href: "/tools/admin-time-cost-calculator" },
        ],
      },
    ],
  },
  updated: UPDATED,
};

export const useCasePages: PageContent[] = [
  {
    path: "/use-cases/instructor-scheduling",
    meta: {
      title: "Instructor Scheduling Software for Schools",
      description: "Instructor scheduling without the group chat: assign guides on the session itself, refuse overlaps, and see each participant's level on the roster.",
    },
    crumbs: [
      { label: "Use cases", href: "/use-cases" },
      { label: "Instructor scheduling", href: "/use-cases/instructor-scheduling" },
    ],
    hero: {
      eyebrow: "Use case · Instructor scheduling",
      title: "Nobody teaches two lessons at ten.",
      accent: "at ten.",
      lead: "Instructor scheduling software should catch a clash when you make it, not when the guests arrive. In RidgeHQ you assign people on the same planner that holds the bookings.",
      secondary: { label: "See staff scheduling", href: "/platform/staff" },
      chips: ["Overlaps refused", "Levels on the roster", "Read-only calendar feed"],
    },
    sections: [
      {
        id: "problem",
        photo: { src: "USE-INSTRUCTOR-P1.webp", alt: "One ski instructor stands between two groups that both expect her." },
        tone: "soft",
        title: "Why the rota breaks on busy mornings.",
        body: "A lesson needs the right person, not just a free one. While that match lives in someone's head, it fails when that person is busiest.",
        cards: [
          { label: "Where it starts", title: "Two lists", body: "Bookings sit in a widget or a sheet. The rota sits on a whiteboard or in a chat. Nothing connects them." },
          { label: "How it shows", title: "At check-in", body: "The wrong level, the wrong language or one instructor on two groups. Everyone finds out with guests waiting." },
          { label: "What it costs", title: "The first hour", body: "Late starts, a refund or a free lesson, and a team that begins the day by apologizing." },
        ],
      },
      {
        id: "how",
        title: "How RidgeHQ handles it.",
        body: "Bookings and staff share one planner, so the schedule changes when the bookings do.",
        steps: [
          { title: "Ask at booking", body: "An activity can require a level, so the booking form asks for it.", badge: "Level required" },
          { title: "See the group", body: "The roster shows each participant's level and waiver.", badge: "Roster" },
          { title: "Assign someone", body: "Pick from the staff who run that activity. Languages are on their profile.", badge: "Assigned" },
          { title: "Clash refused", body: "An assignment that overlaps another session isn't saved.", badge: "Overlap" },
        ],
      },
      {
        id: "limits",
        tone: "soft",
        title: "When you don't need this.",
        body: "With one or two instructors who teach everything, a shared calendar is enough. These are also things RidgeHQ doesn't do today:",
        bullets: [
          "It doesn't choose an instructor for you. Who suits a group is your team's call",
          "It does not work out or enforce an instructor-to-guest ratio. You set the capacity of each session",
          "It doesn't replace your team chat. It only stops the chat from being the rota",
        ],
        links: [{ label: "Guide: scheduling instructors at scale", href: "/blog/instructor-and-guide-scheduling-at-scale" }],
      },
    ],
    faqTitle: "Instructor scheduling: common questions",
    faqs: [
      { question: "Does RidgeHQ assign instructors automatically?", answer: "No. Your team assigns them. RidgeHQ shows who is free, refuses an overlapping assignment and keeps the roster next to it." },
      { question: "Can it enforce a guide-to-guest ratio?", answer: "Not today. Each session has its own capacity, so you can size sessions to your ratio, but RidgeHQ doesn't calculate it for you." },
      { question: "Do we have to leave our staff chat?", answer: "No. Keep it for talking. The assignment lives in RidgeHQ, so nobody has to scroll to find out who teaches at ten." },
      { question: "Can instructors see sessions in their own calendar?", answer: "Yes. Staff can subscribe to a read-only calendar feed of sessions. It carries no customer data." },
    ],
    cta: { title: "Bring us your hardest morning.", body: "We'll put those lessons and instructors on a demo planner and try to double-book someone." },
    related: {
      title: "Where this matters most",
      groups: [
        { label: "Industries", links: [{ label: "Ski schools", href: "/solutions/ski-schools" }, { label: "Surf schools", href: "/solutions/surf-schools" }, { label: "Outdoor and whitewater", href: "/solutions/outdoor-whitewater" }] },
        { label: "Product", links: [{ label: "Scheduling", href: "/platform/scheduling" }, { label: "Staff", href: "/platform/staff" }] },
        { label: "Calculator", links: [{ label: "Instructor utilization", href: "/tools/instructor-utilization-calculator" }] },
      ],
    },
    updated: UPDATED,
  },
  {
    path: "/use-cases/equipment-coordination",
    meta: {
      title: "Equipment Coordination for Rentals and Lessons",
      description: "Equipment coordination for activity businesses: lessons and walk-in rentals read one inventory, by unit and size, so no board is promised twice.",
    },
    crumbs: [
      { label: "Use cases", href: "/use-cases" },
      { label: "Equipment coordination", href: "/use-cases/equipment-coordination" },
    ],
    hero: {
      eyebrow: "Use case · Equipment coordination",
      title: "Know it's free before you promise it.",
      accent: "before you promise it.",
      lead: "Equipment coordination fails when lessons and walk-in rentals use the same rack but different lists. RidgeHQ tracks each unit once, and every booking reads that list.",
      secondary: { label: "See gear and rentals", href: "/platform/gear-rentals" },
      chips: ["Every unit, with its size", "Repairs leave availability", "Online and desk share stock"],
    },
    sections: [
      {
        id: "problem",
        photo: { src: "USE-EQUIPMENT-P1.webp", alt: "A tour guide finds two empty places on the kayak rack while guests wait with paddles." },
        tone: "soft",
        title: "Why gear gets promised twice.",
        body: "Booking tools count reservations. A rack holds objects, and only a list of objects knows that the last medium went out an hour ago.",
        cards: [
          { label: "Where it starts", title: "Two counts", body: "Lessons assume the whole rack. The rental desk assumes the same rack. Nobody subtracts the other." },
          { label: "How it shows", title: "At handover", body: "A tour arrives and two kayaks are out with a walk-in. Or the only board left is the wrong size." },
          { label: "What it costs", title: "The good ones", body: "You hold gear back to be safe. On a full day, that is rent you turn away." },
        ],
      },
      {
        id: "how",
        title: "How RidgeHQ handles it.",
        body: "Each board, boat, bike or wetsuit is one unit with a size and a state.",
        steps: [
          { title: "List the units", body: "Every item has its own number and size.", badge: "Available" },
          { title: "Reserve one", body: "A rental holds a specific unit for its dates, online or at the desk.", badge: "Reserved" },
          { title: "Hand it over", body: "The desk sees what goes out and when it's due back.", badge: "Out" },
          { title: "Hold repairs", body: "An open maintenance record takes the unit out of availability until it's returned.", badge: "Maintenance" },
        ],
      },
      {
        id: "limits",
        tone: "soft",
        title: "When you don't need this.",
        body: "If gear only leaves with a lesson and never as a rental, there is nothing to share, and a list on the wall works. Two limits to know about:",
        bullets: [
          "Your team still decides which kit goes to which lesson or tour group",
          "The list is as good as your returns. If nobody marks a board as back, it stays out",
        ],
        links: [{ label: "Guide: maintenance holds for gear", href: "/blog/gear-maintenance-hold-dive-resorts" }],
      },
    ],
    faqTitle: "Equipment coordination: common questions",
    faqs: [
      { question: "Does RidgeHQ track single items or only categories?", answer: "Single items. Each unit has its own number and an optional size, and a rental reserves one specific unit." },
      { question: "Do online and walk-in rentals share stock?", answer: "Yes. Both read the same inventory, so a unit reserved on the website can't be rented again at the desk for the same time." },
      { question: "What happens to gear in repair?", answer: "A unit with an open maintenance record is left out of availability until you confirm it's back in service." },
      { question: "Can it split gear across a group for me?", answer: "No. Sizes are on the booking and the units are in the list, but your team assigns kit to the group." },
    ],
    cta: { title: "Try to rent the same board twice.", body: "We'll set up a small demo fleet, and you can try to break it." },
    related: {
      title: "Where this matters most",
      groups: [
        { label: "Industries", links: [{ label: "Kayak rental and tours", href: "/solutions/kayak-rental-tours" }, { label: "Windsurf schools", href: "/solutions/windsurf-schools" }, { label: "Bike rental and tours", href: "/solutions/bike-rental-tours" }] },
        { label: "Product", links: [{ label: "Gear and rentals", href: "/platform/gear-rentals" }, { label: "Rental app", href: "/products/rental-app" }] },
        { label: "Calculator", links: [{ label: "Capacity utilization", href: "/tools/capacity-utilization-calculator" }] },
      ],
    },
    updated: UPDATED,
  },
];

export const useCaseSlug = (p: PageContent) => p.path.split("/").pop()!;
