// Text of the calculators hub and the ten calculator pages. The sums live in
// src/lib/calculators; the examples below use each calculator's starting values.
import { tools } from "@/lib/config/tools";
import { solutionPages } from "./solutions";
import type { FaqItem, LinkItem, PageContent } from "./types";

const UPDATED = "2026-12-20";

interface ToolText {
  slug: string;
  /** Name in cards and breadcrumbs. */
  name: string;
  /** One line for the hub card. */
  card: string;
  meta: { title: string; description: string };
  title: string;
  accent: string;
  lead: string;
  formula: string;
  example: string;
  leavesOut: string;
  next: { title: string; body: string; bullets: string[]; links: LinkItem[] };
  faqs: FaqItem[];
  cta: { title: string; body: string };
  /** Calculators to open next. */
  more: string[];
}

const TOOLS: ToolText[] = [
  {
    slug: "no-show-cost-calculator",
    name: "No-show cost",
    card: "What empty places cost you in a year, from your bookings and your no-show rate.",
    meta: {
      title: "No-Show Cost Calculator for Activity Operators",
      description: "Free no-show cost calculator: enter bookings, average value and no-show rate to see what empty places cost your activity business in a year.",
    },
    title: "What do no-shows cost you in a year?",
    accent: "in a year?",
    lead: "This no-show cost calculator turns a percentage into money. A guest who doesn't come still held a seat, a slot and an instructor that someone else could have had.",
    formula: "Bookings a week × average booking value × no-show rate × operating weeks.",
    example: "40 bookings a week at $120, with 8% not showing up, over 48 weeks: $384 a week and $18,432 a year.",
    leavesOut: "Deposits you kept, places you resold on the day, and the fuel or staff time you spent anyway.",
    next: {
      title: "Where no-shows usually start.",
      body: "They grow in the gap between booking and arrival. Tighten the weakest point first instead of everything at once.",
      bullets: [
        "Ask for a deposit on the activities that hurt most when a place stays empty",
        "Send the confirmation, the waiver and the meeting point in one message",
        "Make it easy to cancel early, so the place can be sold again",
      ],
      links: [
        { label: "Online booking", href: "/platform/bookings-pos" },
        { label: "No-shows at ski schools", href: "/solutions/ski-schools/no-shows" },
      ],
    },
    faqs: [
      { question: "How do I work out my no-show rate?", answer: "Count the bookings where nobody arrived and nobody cancelled, and divide by all bookings in the same weeks. Four normal weeks are enough for a first number." },
      { question: "Should I count late cancellations?", answer: "Keep them separate, because you can often resell a cancelled place. The [cancellation cost calculator](/tools/cancellation-cost-calculator) takes resold places into account." },
      { question: "Will RidgeHQ lower my no-show rate?", answer: "We don't promise a number. RidgeHQ can take a deposit at online checkout and shows who has confirmed, signed and paid. The effect depends on your guests and your policy." },
    ],
    cta: { title: "See who is coming tomorrow.", body: "We'll show you bookings, waivers and payments for one day on one screen." },
    more: ["cancellation-cost-calculator", "capacity-utilization-calculator", "revenue-leakage-calculator"],
  },
  {
    slug: "admin-time-cost-calculator",
    name: "Admin time cost",
    card: "What a year of copying bookings between tools costs in paid hours.",
    meta: {
      title: "Admin Time Cost Calculator for Operators",
      description: "Free admin time cost calculator: turn the hours spent copying bookings, waivers and schedules between tools into a cost per year.",
    },
    title: "What does copying bookings cost you?",
    accent: "cost you?",
    lead: "This admin time cost calculator puts a price on the hours someone spends moving the same booking between a widget, a spreadsheet and a whiteboard.",
    formula: "Hours a week × cost of an hour × operating weeks.",
    example: "8 hours a week at $35 an hour, over 50 weeks: $280 a week and $14,000 a year.",
    leavesOut: "Mistakes made while copying, and what the same person could have sold or taught in those hours.",
    next: {
      title: "What counts as this time.",
      body: "If the information already exists somewhere and a person types it again, count it.",
      bullets: [
        "Copying an online booking onto a whiteboard or a manifest",
        "Looking up sizes in one sheet to prepare gear in another",
        "Chasing waivers by email, one guest at a time",
        "Matching the day's takings across a booking tool and a card reader",
      ],
      links: [
        { label: "Compare with spreadsheets", href: "/compare/spreadsheets-and-manual-tools" },
        { label: "The real cost of manual admin", href: "/blog/the-real-cost-of-manual-admin-in-activity-businesses" },
      ],
    },
    faqs: [
      { question: "What hourly cost should I use?", answer: "Use what the hour costs the business, not only the wage: pay plus taxes and contributions. If you do the work yourself, use what you'd pay someone else to do it." },
      { question: "How do I measure the hours?", answer: "Write them down for one normal week. Most people guess too low, because the time comes in five-minute pieces." },
      { question: "Will RidgeHQ save all of it?", answer: "No, and we don't claim a figure. One booking record removes the copying between tools. Talking to guests and planning the day stays your work." },
    ],
    cta: { title: "See one booking do the work.", body: "We'll follow a single booking from your website to the schedule, the gear and the daily close." },
    more: ["spreadsheet-readiness-assessment", "roi-calculator", "revenue-leakage-calculator"],
  },
  {
    slug: "cancellation-cost-calculator",
    name: "Cancellation cost",
    card: "What cancellations cost after the places you manage to sell again.",
    meta: {
      title: "Cancellation Cost Calculator for Operators",
      description: "Free cancellation cost calculator: see what cancelled bookings cost your activity business in a year, after the places you sell again.",
    },
    title: "What do cancellations really cost?",
    accent: "really cost?",
    lead: "A cancelled booking isn't lost if you sell the place again. This cancellation cost calculator counts only what's left after resales.",
    formula: "Bookings a week × cancellation rate × (1 − resold share) × average booking value × operating weeks.",
    example: "50 bookings a week at $100, 15% cancelled and 40% of those resold, over 48 weeks: $450 a week and $21,600 a year.",
    leavesOut: "Cancellation fees you charged, and bookings that moved to another date instead of disappearing.",
    next: {
      title: "The number to move is the resold share.",
      body: "Guests will always fall ill and wind will always drop. What you control is how early you hear about it and how fast the place is back on sale.",
      bullets: [
        "Write a cancellation policy guests see before they pay",
        "Let guests cancel or reschedule themselves, inside that policy",
        "Put the free place back on your website straight away",
      ],
      links: [
        { label: "Online booking", href: "/platform/bookings-pos" },
        { label: "Scheduling", href: "/platform/scheduling" },
      ],
    },
    faqs: [
      { question: "What is the resold share?", answer: "Of the places that were cancelled, the part you sold to someone else before the session ran. If you never track it, start with a low number." },
      { question: "Do weather cancellations count?", answer: "Only if you refund them. If guests move to another day, the revenue moves with them, so leave those out." },
      { question: "What happens to a cancelled place in RidgeHQ?", answer: "It returns to the same availability your website and front desk sell from, so nobody has to list it again by hand." },
    ],
    cta: { title: "See a cancelled place go back on sale.", body: "We'll cancel a demo booking and show what changes on the website, the roster and the order." },
    more: ["no-show-cost-calculator", "capacity-utilization-calculator", "break-even-calculator"],
  },
  {
    slug: "revenue-leakage-calculator",
    name: "Revenue leakage",
    card: "What forgotten add-ons and wrong prices add up to over a year.",
    meta: {
      title: "Revenue Leakage Calculator for Operators",
      description: "Free revenue leakage calculator: estimate what missed charges, forgotten add-ons and wrong prices cost your activity business each year.",
    },
    title: "How much do you forget to charge?",
    accent: "forget to charge?",
    lead: "This revenue leakage calculator adds up small gaps: a wetsuit that never reached the bill, an old price, a balance nobody collected.",
    formula: "Bookings a week × average booking value × leakage rate × operating weeks.",
    example: "60 bookings a week at $150 with 5% missed, over 48 weeks: $450 a week and $21,600 a year.",
    leavesOut: "Discounts you gave on purpose, and refunds. Those are decisions, not leaks.",
    next: {
      title: "Find your own rate in an hour.",
      body: "Take one busy week. Put what was delivered next to what was charged, and divide the difference by the total.",
      bullets: [
        "Start with rentals and add-ons, where charges depend on memory",
        "Check balances still open after the activity ran",
        "Look for prices typed by hand at the desk",
      ],
      links: [
        { label: "Payments and daily close", href: "/platform/payments" },
        { label: "Gear and rentals", href: "/platform/gear-rentals" },
      ],
    },
    faqs: [
      { question: "What is a normal leakage rate?", answer: "We don't publish one, because we have no honest figure for your kind of business. One checked week of your own tells you more than an average." },
      { question: "Is this the same as theft?", answer: "No. Most of it is forgetting: a charge that depends on someone remembering to add it. A daily close that compares expected and counted cash helps with both." },
      { question: "How does RidgeHQ help here?", answer: "Add-ons, deposits and balances sit on the same order as the booking, so the desk sees what's still open before the guest leaves." },
    ],
    cta: { title: "See what's still open on an order.", body: "We'll show a booking with a rental, an add-on and a balance, through to the daily close." },
    more: ["admin-time-cost-calculator", "no-show-cost-calculator", "roi-calculator"],
  },
  {
    slug: "break-even-calculator",
    name: "Break-even",
    card: "How many bookings a month cover your fixed costs.",
    meta: {
      title: "Break-Even Calculator for Activity Businesses",
      description: "Free break-even calculator for activity businesses: see how many bookings a month cover your fixed costs at your price and cost per booking.",
    },
    title: "How many bookings until you break even?",
    accent: "until you break even?",
    lead: "This break-even calculator shows the number of bookings a month that pays the rent, the salaries and the insurance. Everything after that is margin.",
    formula: "Fixed costs a month ÷ (price − variable cost of one booking).",
    example: "$4,000 of fixed costs, a $120 price and $20 of cost per booking: $100 left per booking, so 40 bookings a month.",
    leavesOut: "Tax, loan repayments and your own pay, unless you include them in the fixed costs. Include your own pay.",
    next: {
      title: "Use it for a season, not only a month.",
      body: "Most activity businesses lose money in some months on purpose. Run it once for a quiet month and once for a busy one.",
      bullets: [
        "Put yearly costs such as insurance in as a monthly share",
        "Count card fees, fuel and freelance pay as cost per booking",
        "Run it per activity, because a lesson and a rental have different margins",
      ],
      links: [
        { label: "Reports and analytics", href: "/platform/analytics" },
        { label: "RidgeHQ pricing", href: "/pricing" },
      ],
    },
    faqs: [
      { question: "Which costs are fixed?", answer: "Costs you pay even if nobody books: rent, permanent staff, insurance, software and loan payments." },
      { question: "Why does the result say it can't be reached?", answer: "Because the cost of one booking is as high as its price. More bookings then lose more money, so change the price or the cost first." },
      { question: "Does a booking commission belong in here?", answer: "Yes, as part of the cost per booking. RidgeHQ charges 0% platform commission on direct bookings, so with us only the payment provider's fee goes in." },
    ],
    cta: { title: "Plan the season with your own prices.", body: "Bring your activities and prices to the demo, and we'll set them up together." },
    more: ["roi-calculator", "cac-ltv-calculator", "capacity-utilization-calculator"],
  },
  {
    slug: "roi-calculator",
    name: "Return on investment",
    card: "Whether a new tool pays for itself, with your cost and your estimate.",
    meta: {
      title: "ROI Calculator for Activity Businesses",
      description: "Free ROI calculator for activity businesses: compare the monthly cost of a new tool with what you think it saves or earns, and see the return.",
    },
    title: "Does the new tool pay for itself?",
    accent: "pay for itself?",
    lead: "This ROI calculator compares what something costs each month with what you expect it to save or earn. Both numbers are yours.",
    formula: "(Gains a year − cost a year) ÷ cost a year × 100.",
    example: "A tool for $300 a month that saves $600 a month: $300 net each month, a return of 100% a year.",
    leavesOut: "The time to switch, the training, and any one-time setup fee.",
    next: {
      title: "Don't take the gain from a vendor.",
      body: "That includes us. Work it out from your own week with the other calculators, then bring the result here.",
      bullets: [
        "Use the admin time and leakage results as a starting point",
        "Count only part of them: no tool removes all of a problem",
        "Run it again after three months with real numbers",
      ],
      links: [
        { label: "Admin time cost", href: "/tools/admin-time-cost-calculator" },
        { label: "Revenue leakage", href: "/tools/revenue-leakage-calculator" },
      ],
    },
    faqs: [
      { question: "What is a good return?", answer: "Anything clearly above zero that still holds when you halve your estimate. If it only works with the optimistic number, wait." },
      { question: "How do I include a setup fee?", answer: "Divide it by 12 and add it to the monthly cost for the first year." },
      { question: "What does RidgeHQ cost?", answer: "Plans start at €49 a month with 0% platform commission on direct bookings. See [pricing](/pricing) for what each plan includes." },
    ],
    cta: { title: "Check the return on your own operation.", body: "Bring your numbers. If RidgeHQ doesn't pay for itself in your case, we'll say so." },
    more: ["admin-time-cost-calculator", "revenue-leakage-calculator", "break-even-calculator"],
  },
  {
    slug: "cac-ltv-calculator",
    name: "Customer value (CAC:LTV)",
    card: "What a guest is worth over the years, against what it costs to win one.",
    meta: {
      title: "CAC:LTV Calculator for Activity Businesses",
      description: "Free CAC:LTV calculator for activity businesses: compare what a guest is worth over the years with what you spend on ads and fees to win one.",
    },
    title: "What is a returning guest worth?",
    accent: "worth?",
    lead: "This CAC:LTV calculator compares the cost of winning a customer with the margin they bring over all their visits.",
    formula: "Booking value × bookings a year × years × gross margin, divided by the cost of winning the customer.",
    example: "$120 a booking, 3 a year for 2 years at 60% margin: $432 of lifetime value. At $80 to win a customer, that is 5.4 to 1.",
    leavesOut: "Guests who send friends. Referrals make every customer worth more than this shows.",
    next: {
      title: "It only helps if guests come back.",
      body: "If most people book once on holiday, look at margin per booking instead. For lessons, clubs and seasonal rentals, this ratio is worth watching.",
      bullets: [
        "Cost to win a customer: ads, listing fees and commissions, divided by new customers",
        "3 to 1 is often quoted as healthy. It's a rule of thumb, not a target we set",
        "A second booking usually costs far less to win than the first",
      ],
      links: [
        { label: "Customers and participants", href: "/platform/customers-participants" },
        { label: "Agents and channels", href: "/platform/agents-channels" },
      ],
    },
    faqs: [
      { question: "What do CAC and LTV mean?", answer: "CAC is customer acquisition cost: what you spend to win one customer. LTV is lifetime value: the margin that customer brings over all their visits." },
      { question: "Are marketplace commissions part of CAC?", answer: "Yes, for the first booking. If the guest books direct the next time, that commission is gone, and the ratio improves." },
      { question: "Where do I see returning guests in RidgeHQ?", answer: "Each customer profile keeps past bookings, so the desk can see who has been before and what they did." },
    ],
    cta: { title: "Know a returning guest by name.", body: "We'll show you a customer profile with bookings, waivers and certifications in one place." },
    more: ["break-even-calculator", "roi-calculator", "no-show-cost-calculator"],
  },
  {
    slug: "instructor-utilization-calculator",
    name: "Instructor utilization",
    card: "How much of your team's available time is booked.",
    meta: {
      title: "Instructor Utilization Calculator for Schools",
      description: "Free instructor utilization calculator for schools: see what share of your instructors' or guides' available hours is booked each week.",
    },
    title: "How much of your team's week is booked?",
    accent: "is booked?",
    lead: "This instructor utilization calculator divides booked hours by available hours. It shows whether you need more bookings or more instructors.",
    formula: "Booked hours ÷ (instructors × available hours each) × 100.",
    example: "5 instructors with 30 hours each have 150 hours. With 90 booked, utilization is 60%.",
    leavesOut: "Rigging, travel and briefing time. If those hours are paid, count them as booked.",
    next: {
      title: "Read it by time of day.",
      body: "60% over a week can hide full mornings and empty afternoons. The weekly number tells you to look. The schedule tells you where.",
      bullets: [
        "Near 100%: one sick instructor cancels lessons",
        "Low all week: fewer shifts, or more to sell",
        "Low in the afternoon only: move one product, not the whole team",
      ],
      links: [
        { label: "Staff scheduling", href: "/platform/staff" },
        { label: "Instructor scheduling guide", href: "/use-cases/instructor-scheduling" },
      ],
    },
    faqs: [
      { question: "What is a good utilization rate?", answer: "It depends on your season and your contracts, so we don't give one number. Compare your own weeks with each other instead." },
      { question: "Which hours count as available?", answer: "The hours an instructor agreed to work, not the hours you're open. For freelancers, count the hours they offered." },
      { question: "Does RidgeHQ report this automatically?", answer: "Not today. RidgeHQ shows who is assigned to which session and refuses overlapping assignments. This calculator uses the numbers you enter." },
    ],
    cta: { title: "See your team's week on one planner.", body: "We'll set up a few instructors and show what happens when two sessions need the same person." },
    more: ["capacity-utilization-calculator", "cancellation-cost-calculator", "admin-time-cost-calculator"],
  },
  {
    slug: "capacity-utilization-calculator",
    name: "Capacity utilization",
    card: "How much of your boats, bikes, boards or rooms is in use.",
    meta: {
      title: "Capacity Utilization Calculator for Fleets",
      description: "Free capacity utilization calculator for rental fleets: see what share of your boats, bikes, boards or rooms is booked each week.",
    },
    title: "How hard does your fleet work?",
    accent: "fleet work?",
    lead: "This capacity utilization calculator shows how much of your boats, bikes, boards or rooms is booked, so you know whether to buy more or sell more.",
    formula: "Booked hours ÷ (units × available hours each) × 100.",
    example: "10 units available 8 hours a week each are 80 hours. With 40 booked, utilization is 50%.",
    leavesOut: "Units in repair. Take them out of the count first, or the result looks worse than it is.",
    next: {
      title: "Check it by size before you buy.",
      body: "A fleet at 50% can still run out of mediums every Saturday. Do the sum once per type and size.",
      bullets: [
        "Count only hours you could really rent: daylight, season, opening times",
        "Leave a margin for cleaning and checks",
        "Look at lessons and rentals together if they share gear",
      ],
      links: [
        { label: "Gear and rentals", href: "/platform/gear-rentals" },
        { label: "Equipment coordination guide", href: "/use-cases/equipment-coordination" },
      ],
    },
    faqs: [
      { question: "Can I use this for rooms?", answer: "Yes. Use nights instead of hours in both fields: units are rooms, and available time is the nights you're open each week." },
      { question: "When should I buy more units?", answer: "When one size is sold out on normal days, not only on the best weekend of the year. Try the [break-even calculator](/tools/break-even-calculator) with the price of the new unit." },
      { question: "Is this figure a RidgeHQ report?", answer: "No, it's a separate calculator that uses your numbers. RidgeHQ tracks each unit, its size and its maintenance, and rentals reserve a specific unit." },
    ],
    cta: { title: "See which units are free right now.", body: "We'll show a demo fleet by unit and size, including what's in repair." },
    more: ["instructor-utilization-calculator", "break-even-calculator", "revenue-leakage-calculator"],
  },
  {
    slug: "spreadsheet-readiness-assessment",
    name: "Spreadsheet check",
    card: "Five questions on whether your spreadsheet still keeps up.",
    meta: {
      title: "Spreadsheet Readiness Assessment for Operators",
      description: "Free spreadsheet readiness assessment: five questions on bookings, staff and gear that show whether your current tools still keep up.",
    },
    title: "Has your spreadsheet had enough?",
    accent: "had enough?",
    lead: "This spreadsheet readiness assessment asks five questions about your bookings, staff and gear. There are no wrong answers, and sometimes the result is to change nothing.",
    formula: "Each answer gives 0 to 3 points. More points mean more work done by hand between tools.",
    example: "0 to 3 points: your tools keep up. 4 to 8: worth a closer look. 9 and more: a strong case for one system.",
    leavesOut: "Your budget, and how much your team likes the current setup. Both matter.",
    next: {
      title: "What to do with the result.",
      body: "It's a quick check, not an audit. If the score is high, put a price on the work before you change anything.",
      bullets: [
        "Low: keep your spreadsheet, and come back when you add staff",
        "Middle: measure the copying for one week",
        "High: list what one system must do on day one, then compare",
      ],
      links: [
        { label: "Spreadsheets compared with RidgeHQ", href: "/compare/spreadsheets-and-manual-tools" },
        { label: "Admin time cost", href: "/tools/admin-time-cost-calculator" },
      ],
    },
    faqs: [
      { question: "Do you store my answers?", answer: "No. The score is worked out in your browser, and your answers aren't sent to us. We only count that someone used the assessment." },
      { question: "When is a spreadsheet enough?", answer: "When one person keeps it, few things change during the day, and nobody else sells the same places at the same time." },
      { question: "Can you import my spreadsheet?", answer: "Yes. We help with migrating existing data during setup. See [pricing](/pricing) for the one-time services." },
    ],
    cta: { title: "Bring your spreadsheet to the demo.", body: "We'll show the same week in RidgeHQ, so you can judge the difference yourself." },
    more: ["admin-time-cost-calculator", "revenue-leakage-calculator", "roi-calculator"],
  },
];

const nameOf = (slug: string) => TOOLS.find((t) => t.slug === slug)!.name;
const industriesOf = (slug: string): LinkItem[] =>
  solutionPages
    .filter((p) => tools.find((t) => t.slug === slug)!.relatedVerticalSlugs.some((v) => p.path === `/solutions/${v}`))
    .map((p) => ({ label: p.crumbs.at(-1)!.label, href: p.path }));

export const toolSlug = (p: PageContent) => p.path.split("/").pop()!;

export const toolPages: PageContent[] = TOOLS.map((t) => ({
  path: `/tools/${t.slug}`,
  meta: t.meta,
  crumbs: [
    { label: "Calculators", href: "/tools" },
    { label: t.name, href: `/tools/${t.slug}` },
  ],
  hero: { eyebrow: "Free calculator · no sign-up", title: t.title, accent: t.accent, lead: t.lead, primary: false },
  sections: [
    {
      id: "method",
      tone: "soft",
      title: "How the estimate works.",
      cards: [
        { label: "Formula", title: "The sum", body: t.formula },
        { label: "Example", title: "With the starting values", body: t.example },
        { label: "Limits", title: "What it leaves out", body: t.leavesOut },
      ],
      note: "An estimate from the numbers you enter. It isn't a measured result or a promised RidgeHQ saving.",
    },
    { id: "next", title: t.next.title, body: t.next.body, bullets: t.next.bullets, links: t.next.links },
  ],
  faqTitle: `${t.name}: common questions`,
  faqs: t.faqs,
  cta: { ...t.cta, secondary: { label: "All calculators", href: "/tools" } },
  related: {
    title: "Keep going",
    groups: [
      { label: "Next calculators", links: t.more.map((s) => ({ label: nameOf(s), href: `/tools/${s}` })) },
      { label: "Built for", links: industriesOf(t.slug) },
    ],
  },
  updated: UPDATED,
}));

const card = (slug: string) => {
  const t = TOOLS.find((x) => x.slug === slug)!;
  return { title: t.name, body: t.card, link: { label: "Open calculator", href: `/tools/${slug}` } };
};

export const toolsHub: PageContent = {
  path: "/tools",
  meta: {
    title: "Free Calculators for Activity Businesses",
    description: "Ten free calculators for activity businesses: no-shows, cancellations, admin time, utilization, break-even and more. Formulas shown, no sign-up.",
  },
  crumbs: [{ label: "Calculators", href: "/tools" }],
  hero: {
    eyebrow: "Free calculators",
    title: "Put your own numbers on the problem.",
    accent: "on the problem.",
    lead: "Free calculators for activity businesses. Change every input, see every formula, and decide from your own week instead of a vendor's average.",
    secondary: { label: "See all ten", href: "#leaks" },
    chips: ["No sign-up", "Formulas shown", "No promised savings"],
  },
  sections: [
    {
      id: "leaks",
      photo: { src: "TOOLS-P1.webp", alt: "A surf school owner works through the day's slips with a calculator after the last lesson." },
      tone: "soft",
      title: "Where does the money go?",
      body: "Start here if the season was busy and the account doesn't show it.",
      cards: ["no-show-cost-calculator", "cancellation-cost-calculator", "revenue-leakage-calculator"].map(card),
    },
    {
      id: "time",
      title: "Are people and gear used well?",
      body: "Booked time against available time, for the team and the fleet.",
      cards: ["instructor-utilization-calculator", "capacity-utilization-calculator", "admin-time-cost-calculator"].map(card),
    },
    {
      id: "decide",
      tone: "soft",
      title: "Is it worth changing something?",
      body: "For a price, a purchase or a new system.",
      cards: ["break-even-calculator", "roi-calculator", "cac-ltv-calculator", "spreadsheet-readiness-assessment"].map(card),
    },
  ],
  faqTitle: "About these calculators",
  faqs: [
    { question: "Are the calculators free?", answer: "Yes, all ten. There's no sign-up and no email form before the result." },
    { question: "Do you keep the numbers I enter?", answer: "No. The sums run in your browser, and your numbers aren't sent to us. We only count that a calculator was used." },
    { question: "Can I use another currency?", answer: "Yes. The sums don't depend on the currency, so enter your own and read the result the same way." },
    { question: "Do the results show what RidgeHQ would save me?", answer: "No. They show what a problem costs today. How much of it a new system removes depends on your operation." },
  ],
  cta: { title: "Bring your result to the demo.", body: "We'll look at the number that worries you most and show which part of it RidgeHQ can change." },
  related: {
    title: "Read next",
    groups: [
      {
        links: [
          { label: "The real cost of manual admin", href: "/blog/the-real-cost-of-manual-admin-in-activity-businesses" },
          { label: "RidgeHQ against spreadsheets", href: "/compare/spreadsheets-and-manual-tools" },
          { label: "Pricing", href: "/pricing" },
        ],
      },
    ],
  },
  updated: UPDATED,
};
