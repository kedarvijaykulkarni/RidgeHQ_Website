import type { PageContent } from "../types";

type Faq = PageContent["faqs"][number];

// The ski school playbook: an overview and four chapters. One Saturday at a
// fictional school in Verbier runs through all five pages.

const BASE = "/solutions/ski-schools";
const crumbs = (label: string, slug: string) => [
  { label: "Solutions", href: "/solutions" },
  { label: "Ski schools", href: BASE },
  ...(slug === "playbook" ? [] : [{ label: "Playbook", href: `${BASE}/playbook` }]),
  { label, href: `${BASE}/${slug}` },
];

/** Order and names of the playbook pages, for the chapter links. */
export const CHAPTERS = [
  { slug: "playbook", step: "Overview", title: "Season playbook" },
  { slug: "multi-channel-sales", step: "01 — Sell", title: "Multi-channel sales" },
  { slug: "morning-assignment", step: "02 — Run", title: "Morning assignment" },
  { slug: "no-shows", step: "03 — Keep", title: "No-shows" },
  { slug: "ai-ready", step: "04 — Be found", title: "AI-ready" },
] as const;

const FAQ = {
  match: {
    question: "Does RidgeHQ match instructors to students automatically?",
    answer:
      "No. RidgeHQ shows each student's level on the roster, keeps each instructor's languages on their profile, and refuses overlapping assignments. Choosing which instructor takes which group stays with your ski school director.",
  },
  course: {
    question: "Can it handle multi-day courses?",
    answer:
      "Yes. Courses are sold with dated variants, their sessions sit across the week in the planner, attendance is tracked, and completion is recorded per student.",
  },
  fees: {
    question: "How are instructor fees handled?",
    answer:
      "Fee groups hold per-session and per-hour rates per activity. RidgeHQ calculates each instructor's fees from the sessions they were assigned and flags any session missing a rate.",
  },
  passes: {
    question: "Does it sell lift passes?",
    answer: "No. RidgeHQ runs your lessons, courses, rentals and retail. Lift tickets stay with the resort's own system.",
  },
  commission: {
    question: "Do you charge commission on our bookings?",
    answer:
      "No. Direct bookings through your own website carry 0% RidgeHQ commission. You pay your payment provider's normal processing fee and a [flat subscription](/pricing).",
  },
  money: {
    question: "What happens to the money when a paid booking changes?",
    answer:
      "The paid order is never silently rewritten. A cancellation or a change to the price produces a credit note against it, so your daily close and your accounts still reconcile.",
  },
} satisfies Record<string, Faq>;

export const playbook: PageContent = {
  path: `${BASE}/playbook`,
  updated: "2026-12-20",
  meta: {
    title: "Ski School Season Playbook: Four Chapters",
    description:
      "A ski school playbook for directors: sell on every channel, run the 08:45 rush, keep the revenue a no-show takes, and get ready for AI assistants.",
  },
  crumbs: crumbs("Season playbook", "playbook"),
  hero: {
    eyebrow: "Ski school playbook",
    title: "The ski school season, in four chapters.",
    accent: "in four chapters.",
    lead: "This ski school playbook covers the hardest parts of the winter: selling on every channel without double-selling a place, running the 08:45 rush from one board, keeping the revenue a no-show takes, and making sure an AI assistant gives the right answer about your school.",
    chips: ["One Saturday in Verbier", "0% commission on direct bookings", "Try every example"],
    secondary: { label: "Start chapter 1", href: `${BASE}/multi-channel-sales` },
    photoFirst: true,
    photo: { src: "SKI-PLAYBOOK-P1.webp", alt: "Ski instructors with level signs gather families at the morning meeting point." },
  },
  sections: [
    {
      id: "chapters",
      step: "The route through the season",
      title: "Four chapters, one Saturday in Verbier.",
      body: "Every chapter uses the same demo school, the same sessions and the same instructors, so you can follow one booking from the website to the meeting point and the daily close.",
      tone: "soft",
      cards: [
        { label: "01 — Sell", title: "Every channel, one availability", body: "Website, desk, phone and partner hotels sell the same places. The desk never sells a seat the website already sold.", link: { label: "Read chapter 1", href: `${BASE}/multi-channel-sales` } },
        { label: "02 — Run", title: "The morning assignment", body: "Groups, levels, languages and instructors on one board. An overlapping assignment is refused before it reaches the slope.", link: { label: "Read chapter 2", href: `${BASE}/morning-assignment` } },
        { label: "03 — Keep", title: "No-shows and late changes", body: "Payment at booking, waivers before the lesson, and a credit note instead of a rewritten order when plans change.", link: { label: "Read chapter 3", href: `${BASE}/no-shows` } },
        { label: "04 — Be found by AI", title: "Is your ski school AI-ready?", body: "A five-station self-check, and what an assistant can do with your live data once you connect it.", link: { label: "Read chapter 4", href: `${BASE}/ai-ready` } },
      ],
    },
    {
      id: "who",
      title: "Who this playbook is for",
      body: "Directors and desk managers planning the winter. Each chapter stands on its own, so start with the part that hurt last season.",
      bullets: [
        "School size: a desk, a meeting point and a team of instructors, from a handful to a full winter roster",
        "Season: read it in September to November, before the first holiday week",
        "Channels: your website, the desk, the phone and partner hotels",
      ],
      photo: { src: "SKI-PLAYBOOK-P2.webp", alt: "The ski school desk manager takes a phone booking while families queue at the counter." },
    },
    {
      id: "day",
      step: "A day in the life",
      title: "One Saturday, from the booking after close to the daily close.",
      body: "A family books a private at 22:14. By 07:30 it needs an instructor who speaks French. By 08:45 the desk is selling the same sessions to walk-ins. Step through the day: the record stays the same everywhere.",
      bullets: [
        "Online bookings land on the session the desk sells from",
        "Each instructor's languages sit on their profile",
        "The register closes with revenue by origin",
      ],
      links: [{ label: "Instructor scheduling", href: "/use-cases/instructor-scheduling" }],
      tone: "soft",
    },
    {
      id: "numbers",
      step: "Run the numbers",
      title: "What an empty place costs over a season.",
      body: "A pupil who doesn't turn up still blocks a place you could have sold at the desk. Put in your own numbers. The formula is shown, nothing is hidden.",
      bullets: ["Deposits or full payment at booking", "Waivers signed before the lesson, per pupil", "Cancellations and price changes as credit notes"],
      links: [
        { label: "Chapter 3: no-shows", href: `${BASE}/no-shows` },
        { label: "No-show cost calculator", href: "/tools/no-show-cost-calculator" },
      ],
    },
    {
      id: "ai",
      step: "AI in every chapter",
      title: "The Copilot reads the morning. Marc decides.",
      body: "The Copilot sees the same sessions, bookings and staff as your desk. It finds the gap and proposes a fix. The move waits until someone with the right role confirms it, and the log records who did.",
      bullets: [
        "Same role permissions as the person asking",
        "Medium- and high-risk changes wait for a confirm, and every action is logged",
        "Outside assistants on MCP can't create or cancel a booking, or refund money",
      ],
      links: [{ label: "Everything the Copilot can do", href: "/ai-copilot" }],
      tone: "dark",
    },
    {
      id: "checklist",
      step: "Before the first holiday week",
      title: "The pre-season checklist.",
      body: "Twelve things to have in place before the first Saturday of the season. Tick them off here, or print the page for your pre-season meeting.",
      tone: "soft",
    },
  ],
  faqTitle: "Ski school playbook: common questions",
  faqs: [
    FAQ.match,
    {
      question: "Can we require a level for a lesson?",
      answer:
        "Yes. A product can require a minimum skill level. The booking form then asks for the student's level, online and at the desk, and the roster shows it.",
    },
    FAQ.course,
    FAQ.passes,
    FAQ.fees,
    FAQ.commission,
  ],
  cta: {
    title: "See your own Saturday on one board.",
    body: "We set the demo up with your lessons, your meeting points and your instructors, then walk through your busiest day.",
    secondary: { label: "Next: chapter 1", href: `${BASE}/multi-channel-sales` },
    outcome: {
      rows: [
        { tone: "ai", text: "reschedule_session · private moved to 12:30", tag: "Undo" },
        { tone: "success", text: "Léa D. is free from 12:00" },
      ],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged.",
    },
  },
  related: {
    title: "Go deeper",
    groups: [
      {
        links: [
          { label: "Ski school software", href: BASE },
          { label: "Scheduling", href: "/platform/scheduling" },
          { label: "Online booking", href: "/platform/bookings-pos" },
          { label: "Instructor scheduling", href: "/use-cases/instructor-scheduling" },
          { label: "No-show calculator", href: "/tools/no-show-cost-calculator" },
        ],
      },
    ],
  },
};

export const multiChannelSales: PageContent = {
  path: `${BASE}/multi-channel-sales`,
  updated: "2026-12-20",
  meta: {
    title: "Ski School Booking on Every Sales Channel",
    description:
      "Ski school booking from one live availability: your website, the desk, the phone and partner hotels sell the same places, with 0% commission on direct.",
  },
  crumbs: crumbs("Multi-channel sales", "multi-channel-sales"),
  hero: {
    eyebrow: "Ski playbook · Chapter 1 · Sell",
    title: "Sell every channel from one availability.",
    accent: "one availability.",
    lead: "Ski school booking happens everywhere at once. Families book at 22:00 from the chalet. Walk-ins queue at 08:45. Hotel concierges call in groups. When all of them sell the same sessions, the desk never sells a place the website already sold, and nobody re-keys a booking.",
    chips: ["CHF 0 platform commission on direct bookings", "Payment provider fees apply on any platform"],
    secondary: { label: "Next: chapter 2", href: `${BASE}/morning-assignment` },
    photoFirst: true,
    photo: { src: "SKI-MULTICHANNEL-P1.webp", alt: "Parents book ski lessons on a laptop in their chalet the evening before." },
  },
  sections: [
    {
      id: "ladder",
      step: "The channel ladder",
      title: "Six ways a ski lesson gets sold.",
      body: "Climb the ladder one rung at a time. Each rung shows where the sale lands in RidgeHQ, and whether that channel is live today.",
      tone: "soft",
      cards: [
        { label: "1 — Front desk · live", title: "The 08:45 queue", body: "Walk-ins buy group places, privates, rentals and retail on one basket. The register opens and closes with a daily count, and the level is asked where the class requires it." },
        { label: "2 — Phone · live", title: "The parent who calls", body: "Your desk enters the booking in the same order model, with a deposit or full payment. The customer record is found or created, and a waiver link goes out per pupil." },
        { label: "3 — Your website · live", title: "The booking at 22:14", body: "The widget on your own website shows live places, takes a deposit or full payment, and accepts promo codes. Direct bookings carry no platform commission." },
        { label: "4 — QR at the meeting point · live", title: "The family already in line", body: "A walk-in scans the code and registers on their own phone while they queue. RidgeHQ finds their record by email or creates one, so the desk only takes payment." },
        { label: "5 — Partner hotels · live", title: "The hotel concierge", body: "Your staff record partner bookings with the commission against the order. RidgeHQ summarises what you owe each partner and generates their invoice." },
        { label: "6 — Online marketplaces · in development", title: "Marketplaces and OTAs", body: "Pushing live availability to outside sales channels isn't available yet. Connectors are being built one channel at a time with design partners: [see the Channel Manager status](/products/channel-manager)." },
      ],
    },
    {
      id: "cost",
      title: "What each channel costs you.",
      body: "A direct booking on your own website carries 0% RidgeHQ commission. A partner booking costs the commission you agreed with that partner, and your payment provider's fee applies to card payments. The cheapest place you will ever sell a lesson is your own website, so that is the rung worth climbing first.",
      photo: { src: "SKI-MULTICHANNEL-P2.webp", alt: "A hotel concierge books a ski lesson for guests waiting at reception." },
    },
    {
      id: "report",
      step: "Reports",
      title: "See which channel fills your groups.",
      body: "Every order carries its origin, so the month-end question has an answer. In this example, 41% of website orders arrived while the desk was closed.",
      links: [{ label: "Reports & analytics", href: "/platform/analytics" }],
      tone: "soft",
    },
    {
      id: "desk",
      step: "Desk and website",
      title: "The desk and the website sell the same seats.",
      body: "Sell two places at the desk and the website shows two fewer, at once. Try both buttons: they draw from one counter until the session is full.",
      bullets: ["Lessons, rentals and retail on one basket", "Live places on your own website", "Every order carries its origin for reporting"],
      links: [{ label: "Online booking", href: "/platform/bookings-pos" }],
    },
    {
      id: "partners",
      step: "Partners",
      title: "Partner hotels book the same places, with the commission on the order.",
      body: "A concierge calls to put a child into the afternoon group. The place comes off every channel, and the commission you agreed is recorded for the month-end statement.",
      bullets: ["Commission groups and rules per product", "Partner summary and invoices for settlement", "Marketplace connectors labelled as in development"],
      links: [{ label: "Agents & channels", href: "/platform/agents-channels" }],
      tone: "soft",
    },
    {
      id: "numbers",
      step: "Commission kept",
      title: "What a per-booking fee would cost over a year.",
      body: "Put in your direct bookings, your average lesson value and the fee a commission-based platform would charge you. RidgeHQ is a flat subscription instead.",
      links: [
        { label: "See pricing", href: "/pricing" },
        { label: "How platforms compare", href: "/compare" },
      ],
    },
    {
      id: "ai",
      step: "AI for this chapter",
      title: "Ask how you sold. Fix what isn't on sale.",
      body: "The Copilot reads revenue by channel and partner commissions, then spots a session with free places that your website isn't showing. Showing a session online is a low-risk change: ask for it and it runs, and the log keeps the record.",
      bullets: ["Revenue answers follow your role's money visibility", "Medium- and high-risk changes wait for a confirm; every action is logged"],
      links: [{ label: "Everything the Copilot can do", href: "/ai-copilot" }],
      tone: "dark",
    },
    {
      id: "checklist",
      step: "Before the season",
      title: "Switch on your channels in order.",
      body: "Nine steps, from the desk to partner hotels. Tick them as you go, or print the page for your pre-season meeting.",
      tone: "soft",
    },
  ],
  faqTitle: "Ski school booking: questions about selling",
  faqs: [
    {
      question: "Can the desk oversell a group the website already filled?",
      answer:
        "No. The booking widget, the front-desk register, phone bookings and partner bookings all write to the same sessions, so every channel sees the same places left.",
    },
    FAQ.commission,
    {
      question: "How do partner and agent commissions work?",
      answer:
        "You set commission groups and rules per product. RidgeHQ calculates the commission owed on each partner order, summarises it per partner and generates partner invoices for settlement.",
    },
    {
      question: "Can we sell on online marketplaces and OTAs?",
      answer:
        "Not yet. The Channel Manager is in development, and connectors are being built one channel at a time with design partners. [See its status](/products/channel-manager).",
    },
    FAQ.money,
    FAQ.passes,
  ],
  cta: {
    title: "See your desk and your website sell the same Saturday.",
    body: "Bring your lesson list and your partner hotels. We'll set them up and sell the same group from both sides.",
    secondary: { label: "Next: chapter 2", href: `${BASE}/morning-assignment` },
    outcome: {
      rows: [
        { tone: "info", text: "Adult Snowboard Beginners · seats 6 → 4", tag: "Every channel" },
        { tone: "success", text: "Direct booking · platform commission", tag: "CHF 0.00" },
      ],
    },
  },
  related: {
    title: "Go deeper",
    groups: [
      {
        links: [
          { label: "Ski school software", href: BASE },
          { label: "Sell", href: "/platform/sell" },
          { label: "Payments", href: "/platform/payments" },
          { label: "Channel Manager", href: "/products/channel-manager" },
          { label: "Revenue leakage calculator", href: "/tools/revenue-leakage-calculator" },
        ],
      },
    ],
  },
};

export const morningAssignment: PageContent = {
  path: `${BASE}/morning-assignment`,
  updated: "2026-12-20",
  meta: {
    title: "Ski Instructor Scheduling: The Morning Board",
    description:
      "Ski instructor scheduling from 07:30 to 09:30 on one board: levels on the roster, languages on profiles, and overlapping assignments refused.",
  },
  crumbs: crumbs("Morning assignment", "morning-assignment"),
  hero: {
    eyebrow: "Ski playbook · Chapter 2 · Run",
    title: "Two hours to match every group to the right instructor.",
    accent: "the right instructor.",
    lead: "Ski instructor scheduling is decided between 07:30 and 09:30. The desk sells the last places, families ask for a language, and every group needs an instructor at the meeting point. RidgeHQ puts levels, languages and assignments on one board. Your director makes the calls.",
    chips: ["Overlapping assignments refused", "Levels on the roster", "Languages on profiles"],
    secondary: { label: "Next: chapter 3", href: `${BASE}/no-shows` },
    photoFirst: true,
    photo: { src: "SKI-MORNING-P1.webp", alt: "An instructor checks her roster on her phone as her group of children lines up at the meeting point." },
  },
  sections: [
    {
      id: "morning",
      step: "Saturday 19 December",
      title: "Watch the board fill, from 07:30 to 09:30.",
      body: "Five moments in the morning at the demo school. Step through them and watch the private without an instructor.",
      tone: "soft",
    },
    {
      id: "split",
      title: "The board checks. Your director decides.",
      body: "RidgeHQ does not match instructors to pupils automatically. It keeps the facts in front of the person who does.",
      cards: [
        { title: "The board checks", body: "Overlapping instructor assignments are refused. Each pupil's level is on the session roster, each instructor's languages are on their profile, and sessions missing a fee rate are flagged." },
        { title: "You decide", body: "Which instructor takes which group, whether a language request outweighs a free slot, and when to move a private to fit the day." },
      ],
    },
    {
      id: "capacity",
      step: "Morning capacity",
      title: "How many group places can your morning hold?",
      body: "Privates take instructors away from groups. Move the sliders to see what your team can carry on a busy Saturday.",
      links: [
        { label: "Capacity utilization calculator", href: "/tools/capacity-utilization-calculator" },
        { label: "Instructor utilization calculator", href: "/tools/instructor-utilization-calculator" },
      ],
      photo: { src: "SKI-MORNING-P2.webp", alt: "The ski school director and an instructor plan the morning's groups on a tablet before opening." },
      tone: "soft",
    },
    {
      id: "board",
      step: "Assignment board",
      title: "See why someone can't take a group.",
      body: "The Martin family's private has no instructor. Pick a person: the board shows the overlap. You can't assign someone while there's a clash.",
      bullets: ["Weekly planner by activity or by instructor", "Overlap check on every assignment", "Fees calculated from the sessions taught"],
      links: [{ label: "Scheduling", href: "/platform/scheduling" }],
    },
    {
      id: "rosters",
      step: "Rosters",
      title: "Every pupil's level, on the roster Léa takes to the slope.",
      body: "Levels are asked at booking where the class requires them, online and at the desk. The roster shows each pupil's level and waiver, so nobody is placed from memory.",
      bullets: ["Minimum level per lesson product", "Printable session rosters", "Attendance tracked across multi-day courses"],
      links: [{ label: "Instructor scheduling", href: "/use-cases/instructor-scheduling" }],
      tone: "soft",
    },
    {
      id: "ai",
      step: "AI for this chapter",
      title: "The Copilot finds the clash. Marc confirms the fix.",
      body: "It reads the sessions, the staff profiles and the booking note. It proposes a move that frees the right instructor. Confirm it, and the assignment board above updates.",
      links: [{ label: "Everything the Copilot can do", href: "/ai-copilot" }],
      tone: "dark",
    },
    {
      id: "checklist",
      step: "Pin it by the desk",
      title: "The morning routine, in three blocks.",
      body: "What to check the night before, at opening and before the groups leave the meeting point.",
      tone: "soft",
    },
  ],
  faqTitle: "Ski instructor scheduling: questions about the morning",
  faqs: [
    FAQ.match,
    {
      question: "What happens if I assign an instructor who is already teaching?",
      answer:
        "The assignment is refused. The planner checks every instructor assignment against their other sessions, so one person can't be in two places at once.",
    },
    {
      question: "Can instructors keep their own languages up to date?",
      answer:
        "Yes. Invited staff sign in and update their own phone, bio and languages from a self-service profile. Role, pay and access stay manager-controlled.",
    },
    FAQ.course,
    FAQ.fees,
    {
      question: "What can the AI Copilot do here?",
      answer:
        "It reads your day (sessions, bookings, staff) and answers questions about it. It can move a session once you confirm, and a moved session can be undone for an hour. Choosing the instructor stays with you. [AI Copilot](/ai-copilot)",
    },
  ],
  cta: {
    title: "Build your own morning board.",
    body: "Bring last Saturday's groups and your instructor list. We'll build the board with you.",
    secondary: { label: "Next: chapter 3", href: `${BASE}/no-shows` },
    outcome: {
      rows: [{ tone: "danger", text: "Refused: Léa D. overlaps 09:30–12:00 Kids Group · Level 2." }],
      note: "The board checks. Your director decides.",
    },
  },
  related: {
    title: "Go deeper",
    groups: [
      {
        links: [
          { label: "Ski school software", href: BASE },
          { label: "Scheduling", href: "/platform/scheduling" },
          { label: "Staff", href: "/platform/staff" },
          { label: "Instructor scheduling", href: "/use-cases/instructor-scheduling" },
          { label: "Instructor utilization calculator", href: "/tools/instructor-utilization-calculator" },
        ],
      },
    ],
  },
};

export const noShows: PageContent = {
  path: `${BASE}/no-shows`,
  updated: "2026-12-20",
  meta: {
    title: "Ski School No-Shows: Cost and Prevention",
    description:
      "What ski school no-shows cost, and how payment up front, reminders and a quick resale keep group places filled. With a calculator and a checklist.",
  },
  crumbs: crumbs("No-shows", "no-shows"),
  hero: {
    eyebrow: "Ski playbook · Chapter 3 · Keep",
    title: "An empty place in a running group is revenue you never get back.",
    accent: "revenue you never get back.",
    lead: "Ski school no-shows cost more than the lesson: the instructor is paid, the group runs, and the place stays empty. This chapter shows what that costs, and the three habits that keep places filled: paid up front, reminded the day before, resold when someone drops out.",
    chips: ["Paid up front", "Reminded the day before", "Resold when plans change"],
    secondary: { label: "Run your numbers", href: "#numbers" },
    photoFirst: true,
    photo: { src: "SKI-NOSHOWS-P1.webp", alt: "An instructor with a Level 2 sign lines up a kids group at the meeting point, one place empty." },
  },
  sections: [
    {
      id: "moments",
      title: "One family, one booking, five moments.",
      body: "Follow a Kids Group · Level 2 booking from the evening it was made to the morning of the lesson. Each step is a screen your team already has.",
      photo: { src: "SKI-NOSHOWS-P2.webp", alt: "The desk manager sells a freed group place to a walk-in family during the morning rush." },
      tone: "soft",
    },
    {
      id: "numbers",
      step: "Run the numbers",
      title: "What do empty places cost your season?",
      body: "The defaults are example inputs, not RidgeHQ claims or customer data. Change them to your own.",
      links: [
        { label: "Full no-show cost calculator", href: "/tools/no-show-cost-calculator" },
        { label: "Cancellation cost calculator", href: "/tools/cancellation-cost-calculator" },
      ],
    },
    {
      id: "commit",
      step: "01 — Commit",
      title: "Paid up front, with a policy people saw.",
      body: "Online orders confirm after the payment succeeds, as a deposit or in full. Cancellation policies set refunds by notice period, and a reminder email goes out about a day before the session.",
      bullets: ["Refund tiers by hours of notice", "Optional admin fee and “reschedule allowed” per tier", "Reminder email for confirmed orders, about 24 h before"],
      links: [{ label: "Online booking", href: "/platform/bookings-pos" }],
      tone: "soft",
    },
    {
      id: "resell",
      step: "02 — Resell",
      title: "A cancelled place goes straight back on sale.",
      body: "Cancelling a booking frees its places on the session, and the desk and your website sell from that same count. The group here is full until you confirm the cancellation in the Copilot below.",
      bullets: ["One availability for desk, website and agents", "Credit notes instead of edited orders", "0% platform commission on direct resales"],
      links: [{ label: "Chapter 1: multi-channel sales", href: `${BASE}/multi-channel-sales` }],
    },
    {
      id: "ai",
      step: "AI for this chapter",
      title: "A phone call at 18:05. The place is back on sale by 18:06.",
      body: "Ask the Copilot to cancel a booking and it finds the order, shows what will happen, and waits. Cancelling is a high-risk action: managers only, always confirmed, and never available to assistants over MCP.",
      links: [{ label: "Everything the Copilot can do", href: "/ai-copilot" }],
      tone: "dark",
    },
    {
      id: "checklist",
      step: "For the desk",
      title: "The no-show checklist.",
      body: "Print it for the desk. None of it needs special software, though it is easier when it runs on one system.",
      tone: "soft",
    },
  ],
  faqTitle: "Ski school no-shows: common questions",
  faqs: [
    {
      question: "Does RidgeHQ send reminders before a lesson?",
      answer: "Yes, by email. Confirmed bookings made more than a day ahead, with a buyer email, get a reminder about 24 hours before the lesson. SMS reminders are not available today.",
    },
    {
      question: "Can we take payment or a deposit at booking?",
      answer: "Yes. The booking widget takes a deposit or full payment, and online orders confirm after the payment succeeds.",
    },
    {
      question: "How do cancellation policies work?",
      answer:
        "A policy has tiers by hours of notice, each with a refund percentage, an optional admin fee, and whether rescheduling is allowed. You attach policies to products.",
    },
    FAQ.money,
    {
      question: "Does RidgeHQ predict which families won't show?",
      answer:
        "No. RidgeHQ doesn't score no-show risk today. It helps by taking payment up front, sending reminders, and putting freed places straight back on sale.",
    },
    {
      question: "Can an AI assistant cancel bookings for us?",
      answer:
        "The in-app Copilot can, for managers, and only after an explicit confirmation. Assistants connected over MCP cannot create or cancel bookings or refund payments.",
    },
  ],
  cta: {
    title: "Find where your places go empty.",
    body: "Bring last season's bookings. We'll set up your groups, your policy and your desk, and look at where places are lost.",
    secondary: { label: "Next: chapter 4", href: `${BASE}/ai-ready` },
    outcome: {
      rows: [
        { tone: "success", text: "Kids Group · Level 2: place resold at the desk" },
        { tone: "info", text: "Direct booking · platform commission", tag: "CHF 0.00" },
      ],
    },
  },
  related: {
    title: "Go deeper",
    groups: [
      {
        links: [
          { label: "Ski school software", href: BASE },
          { label: "Online booking", href: "/platform/bookings-pos" },
          { label: "Payments", href: "/platform/payments" },
          { label: "No-show cost calculator", href: "/tools/no-show-cost-calculator" },
          { label: "Cancellation cost calculator", href: "/tools/cancellation-cost-calculator" },
        ],
      },
    ],
  },
};

export const aiReady: PageContent = {
  path: `${BASE}/ai-ready`,
  updated: "2026-12-20",
  meta: {
    title: "AI for Ski Schools: A Five-Station Self-Check",
    description:
      "AI for ski schools, from both sides: check what assistants say about your school, score five stations, and see AI that asks before it moves a lesson.",
  },
  crumbs: crumbs("AI-ready", "ai-ready"),
  hero: {
    eyebrow: "Ski playbook · Chapter 4 · Be found by AI",
    title: "Is your ski school AI-ready?",
    accent: "AI-ready?",
    lead: "AI for ski schools works from two sides. When a parent asks an assistant which school in the resort teaches six-year-olds in English, the answer is built from what's public about you. And once AI works inside your own system, it should never move a lesson without you. Check both in ten minutes.",
    chips: ["Medium- and high-risk changes wait for you", "Every AI action logged"],
    secondary: { label: "Start the self-check", href: "#self-check" },
    photoFirst: true,
    photo: { src: "SKI-AIREADY-P1.webp", alt: "A father asks his phone about ski lessons on the resort's main street at dusk." },
  },
  sections: [
    {
      id: "self-check",
      step: "Your ten-minute check",
      title: "First, ask the assistants about yourself.",
      body: "Open three AI assistants your guests might use, in a private window. Ask each the same three questions about your own school, and tick every answer that is right. Nothing is sent anywhere: your ticks stay on this page.",
      note: "RidgeHQ doesn't control what AI assistants say about any business. What you can control is that your own website states the facts clearly and that guests can book there.",
      tone: "soft",
    },
    {
      id: "stations",
      step: "Five stations",
      title: "Five stations to the top.",
      body: "Now score what's behind the answers, from public facts at the bottom to your own assistant at the summit.",
      photo: { src: "SKI-AIREADY-P2.webp", alt: "The desk manager confirms a schedule change on a tablet as the morning groups head out." },
    },
    {
      id: "moves",
      title: "Three next moves.",
      tone: "soft",
      cards: [
        { label: "1", title: "Fix the facts", body: "Write any answer an assistant got wrong onto your own site, in plain sentences." },
        { label: "2", title: "Make it bookable", body: "Put live places on your own website, so an answer ends in a booking and not a phone call." },
        { label: "3", title: "Keep a human on changes", body: "Choose AI tools that propose and log, and let your team confirm." },
      ],
    },
    {
      id: "ai",
      step: "The Copilot",
      title: "AI inside your operation, on your terms.",
      body: "Marc asks what needs attention. The Copilot reads sessions and gear, finds a helmet past its check date and a private without a French-speaking instructor, and puts each fix behind its own confirm. Confirm one and it appears in the log.",
      bullets: [
        "Works within the asking user's role",
        "Risk level shown on every proposed action",
        "A moved lesson can be undone for an hour, and the undo gets its own row",
      ],
      links: [
        { label: "AI Copilot", href: "/ai-copilot" },
        { label: "Security", href: "/security" },
      ],
    },
    {
      id: "mcp",
      step: "Station 5 · MCP",
      title: "Ask Claude or ChatGPT about your own day.",
      body: "Connect your own assistant to your RidgeHQ account over MCP with a scoped token. It reads today's brief, bookings and availability. Revoke the token and the access stops.",
      bullets: [
        "Scoped to a staff role, revocable at any time",
        "Everyday scheduling changes are confirmed before they run",
        "No creating or cancelling bookings, and no refunds, over MCP",
        "Grow and Scale plans, with a RidgeHQ account",
      ],
      links: [{ label: "MCP setup guide", href: "/docs" }],
      tone: "dark",
    },
    {
      id: "checklist",
      step: "For your website",
      title: "The facts every answer needs.",
      body: "If a parent would ask it, write it on your own site in a plain sentence. Tick what's already there.",
      tone: "soft",
    },
  ],
  faqTitle: "AI for ski schools: common questions",
  faqs: [
    {
      question: "Will RidgeHQ make AI assistants recommend my school?",
      answer:
        "No, and no one can promise that. Assistants build answers from what's public. RidgeHQ helps with the part you control: live places that guests can book on your own website, from one record of your day.",
    },
    {
      question: "What can the AI Copilot actually do?",
      answer:
        "It reads your day (sessions, bookings, conditions) and answers questions about it. It can carry out actions such as rescheduling a session or moving a participant once you confirm, and those can be undone for an hour. Creating or cancelling a booking and refunding a payment are limited to managers and always need explicit confirmation.",
    },
    {
      question: "Can I use RidgeHQ from Claude, ChatGPT or Claude Code?",
      answer:
        "Yes. RidgeHQ supports MCP, so you can connect your own assistant to your account and ask for today's brief, bookings or availability, with everyday scheduling changes confirmed before they run. It requires the Grow or Scale plan; see [the MCP guide](/docs).",
    },
    {
      question: "Can instructors see revenue through the Copilot?",
      answer:
        "Only if you allow it. A per-business setting decides which roles may see money figures, and it applies to reports, dashboards and Copilot answers alike.",
    },
    { question: "Which AI models does the Copilot use?", answer: "Anthropic by default. On the Scale plan you can switch to OpenAI or to an Ollama model you host yourself." },
  ],
  cta: {
    title: "See the Copilot on a ski school day.",
    body: "Bring your self-check score. We'll show the Copilot and MCP on a day built from your lessons.",
    secondary: { label: "Back to the playbook", href: `${BASE}/playbook` },
    outcome: {
      rows: [{ tone: "success", text: "block_gear_for_maintenance · #KH-08 out until 22 Dec" }],
      note: "Medium- and high-risk actions wait for your confirm. Every action is logged.",
    },
  },
  related: {
    title: "Go deeper",
    groups: [
      {
        links: [
          { label: "Ski school software", href: BASE },
          { label: "AI Copilot", href: "/ai-copilot" },
          { label: "Automate", href: "/platform/automate" },
          { label: "MCP guide", href: "/docs" },
          { label: "Security", href: "/security" },
        ],
      },
    ],
  },
};

export const skiChapters: PageContent[] = [playbook, multiChannelSales, morningAssignment, noShows, aiReady];
