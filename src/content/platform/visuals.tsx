// Product demos on the platform pages, by page slug and section id. All
// businesses, people and numbers are fictional; every widget says "Demo data".
import { CommissionSavings } from "@/components/home/CommissionSavings";
import { DailyClose } from "@/components/demo/DailyClose";
import type { Visuals } from "@/components/site/DesignPage";
import { AssignBoard, FlowDemo, ListBoard, NightsBoard, StatBoard, type BoardRow } from "@/components/widgets/Boards";
import { EventPlanner, type PlannerCalendar } from "@/components/widgets/EventPlanner";
import { GearInventory, type GearRepair, type GearUnit } from "@/components/widgets/GearInventory";
import { PriceBuilder, SeatSync } from "@/components/widgets/Sales";
import { ConditionsBoard, CopilotStory, McpTranscript } from "@/components/widgets/Stories";
import { dailyCloseDemo } from "@/lib/config/demos/daily-close";

const WEEKEND = [
  { short: "Fri 18", long: "Friday, 18 Dec 2026" },
  { short: "Sat 19", long: "Saturday, 19 Dec 2026" },
  { short: "Sun 20", long: "Sunday, 20 Dec 2026" },
];
const NIGHTS = ["Fri 18", "Sat 19", "Sun 20", "Mon 21", "Tue 22", "Wed 23", "Thu 24"];

/* ---------- Demo Dive Co., Bangkok time ---------- */
const DIVE: PlannerCalendar[] = [
  {
    name: "Boat Dives",
    color: "#f97316",
    sessions: [
      { id: "tank", title: "2-Tank Morning", day: 1, from: 8, to: 12, booked: 11, max: 12, staff: "Mai S.", status: "Scheduled" },
      { id: "sun", title: "Sunset Fun Dive", day: 1, from: 16, to: 18, booked: 8, max: 12, staff: "Carlos R.", status: "Scheduled", flag: "Wind 16 kn" },
      { id: "tank2", title: "2-Tank Morning", day: 2, from: 8, to: 12, booked: 9, max: 12, staff: "Arun P.", status: "Scheduled" },
    ],
  },
  {
    name: "Try Diving",
    color: "#f5a524",
    sessions: [{ id: "dsd", title: "Discover Scuba (pool)", day: 1, from: 9, to: 11, booked: 6, max: 6, staff: "Unassigned", status: "Scheduled", flag: "No instructor" }],
  },
  { name: "Dive Courses", color: "#b5179e", sessions: [{ id: "ow", title: "Open Water · Day 2", day: 1, from: 13, to: 15, booked: 4, max: 6, staff: "Carlos R.", status: "Scheduled" }] },
  { name: "Snorkelling", color: "#16a34a", sessions: [{ id: "snk", title: "Snorkel Tour", day: 1, from: 13.5, to: 16, booked: 9, max: 14, staff: "Arun P.", status: "Scheduled" }] },
];
const DIVE_GEAR: GearUnit[] = [
  { name: "BCD Aqualung #B-102", size: "S", nextCheck: "17 Dec 2026", due: "overdue", state: "Maintenance" },
  { name: "BCD Aqualung #B-114", size: "M", nextCheck: "02 Nov 2027", state: "Reserved" },
  { name: "BCD Aqualung #B-118", size: "M", nextCheck: "02 Nov 2027", state: "Available" },
  { name: "BCD Aqualung #B-131", size: "XL", nextCheck: "28 Oct 2027", state: "Available" },
  { name: "Reg Apeks #R-188", size: "—", nextCheck: "14 Dec 2026", due: "overdue", state: "Available" },
];
const DIVE_REPAIRS: GearRepair[] = [
  { name: "BCD Aqualung #B-102", reason: "Inflator service", back: "17 Dec 2026" },
  { name: "Reg Apeks #R-176", reason: "At service centre", back: "22 Dec 2026" },
];
const DIVE_OPERATIONS = {
  label: "Season to date",
  tiles: [
    ["Trips run", "186"],
    ["Participant-days", "2,318"],
    ["Returning customers", "31%"],
    ["MV Reef Runner", "74%"],
  ] as [string, string][],
  barsTitle: "Activity mix by participant-days",
  bars: [
    { label: "Boat Dives", value: "46%", share: 46, color: "#f97316" },
    { label: "Dive Courses", value: "27%", share: 27, color: "#b5179e" },
    { label: "Try Diving", value: "15%", share: 15, color: "#f5a524" },
    { label: "Snorkelling", value: "12%", share: 12, color: "#16a34a" },
  ],
};
const blockRegulator = {
  id: "block-reg",
  tool: "block_gear_for_maintenance",
  risk: "medium" as const,
  rows: [
    ["Unit", "Reg Apeks #R-188"],
    ["Reason", "Annual service overdue since 14 Dec"],
    ["Until", "22 Dec 2026"],
  ] as [string, string][],
  done: "Reg #R-188 is out of availability until 22 Dec.",
  log: "block_gear_for_maintenance · Reg #R-188 until 22 Dec · confirmed by Nok C.",
};

/* ---------- Demo Kite Co., Tarifa ---------- */
const KITE: PlannerCalendar[] = [
  {
    name: "Kite Courses",
    color: "#1565d8",
    sessions: [
      { id: "beg", title: "Beginner Course · Day 2", day: 1, from: 10, to: 13, booked: 4, max: 4, staff: "Lucía M.", status: "Scheduled", flag: "Wind 27 kn" },
      { id: "beg3", title: "Beginner Course · Day 3", day: 2, from: 14, to: 17, booked: 4, max: 4, staff: "Lucía M.", status: "Scheduled" },
    ],
  },
  { name: "Private Lessons", color: "#b5179e", sessions: [{ id: "priv", title: "Private Lesson", day: 1, from: 16, to: 18, booked: 1, max: 1, staff: "Unassigned", status: "Scheduled", flag: "No instructor" }] },
  { name: "Wingfoil", color: "#f97316", sessions: [{ id: "wing", title: "Wingfoil Intro", day: 1, from: 16.5, to: 18.5, booked: 4, max: 6, staff: "Lucía M.", status: "Scheduled" }] },
  { name: "Rescue Boat", color: "#16a34a", sessions: [{ id: "rb", title: "Rescue cover RB-1", day: 1, from: 10, to: 18, booked: 5, max: 6, staff: "Tomás R.", status: "Active" }] },
];
const LEVANTE = {
  label: "Wind",
  unit: "kn",
  min: 12,
  max: 24,
  points: [["09:00", 19], ["10:00", 22], ["11:00", 25], ["12:00", 27], ["13:00", 26], ["15:00", 23], ["17:00", 20]] as [string, number][],
};
const moveBeginners = {
  id: "move-beginners",
  tool: "reschedule_session",
  risk: "medium" as const,
  rows: [
    ["Session", "Beginner Course · Day 2"],
    ["From", "Sat 19 Dec 10:00"],
    ["To", "Sun 20 Dec 10:00"],
    ["Forecast", "17 kn E"],
  ] as [string, string][],
  done: "Beginner Course moved to Sunday 10:00.",
  log: "reschedule_session · Beginner Course to Sun 10:00 · confirmed by Pablo G.",
};

/* ---------- Demo Surf Co., Lisbon ---------- */
const SWELL = {
  label: "Swell",
  unit: "m",
  max: 1.8,
  points: [["08:00", 1.2], ["10:00", 1.4], ["12:00", 1.6], ["14:00", 1.9], ["16:00", 2.3], ["18:00", 2.4]] as [string, number][],
};
const seat = (text: string) => ({ text, mono: true });
const ok = (text: string) => ({ text, tone: "success" as const });
const warn = (text: string) => ({ text, tone: "warning" as const });
const bad = (text: string) => ({ text, tone: "danger" as const });
const info = (text: string) => ({ text, tone: "info" as const });
const plain = (text: string) => ({ text, tone: "neutral" as const });

const CHECKOUT = (
  <FlowDemo
    id="checkout"
    title="demosurfco.pt · Book a lesson"
    meta="Booking widget · Lisbon time · EUR"
    footer="A demo: no payment is taken. Seats are shared with the front desk."
    steps={[
      { label: "Session", title: "Improver Group · Ribeira d'Ilhas", badge: { tone: "success", text: "6 seats left" }, rows: [["When", "Sat 19 Dec · 10:00–12:00"], ["Price", "€45 per rider"], ["Riders", "2"]] },
      { label: "Riders", title: "Who is coming?", rows: [["Inês M.", "Improver · wetsuit M"], ["Tom H.", "Improver · wetsuit L"]], note: "A participant record is created for each rider, with sizes and level." },
      { label: "Waivers", title: "Each rider signs their own", badge: { tone: "success", text: "2 of 2 signed" }, rows: [["Inês M.", "Signed · no medical notes"], ["Tom H.", "Signed · asthma, inhaler carried"]], note: "The follow-up question about the inhaler appeared only for Tom." },
      { label: "Pay", title: "Deposit or full payment", rows: [["2 × Improver Group", "€90.00"], ["Deposit now (30%)", "€27.00"], ["Balance on the order", "€63.00"], ["Platform commission", "€0.00"]] },
      { label: "Done", title: "Order #2062 confirmed", badge: { tone: "success", text: "Confirmed" }, note: "The payment succeeded, the confirmation email is sent and the booking is on the day plan. 4 seats left on every channel." },
    ]}
  />
);

const SURF_ORDERS: BoardRow[] = [
  { id: "2061", tags: ["Online"], cells: [seat("#2061"), "Anna L.", "Online", "2", ok("Confirmed"), "€90"] },
  { id: "2060", tags: ["POS"], cells: [seat("#2060"), "Walk-in", "POS", "2", ok("Confirmed"), "€135"] },
  { id: "2059", tags: ["Partner"], cells: [seat("#2059"), "Lena H.", "Partner", "1", ok("Confirmed"), "€45"] },
  { id: "2058", tags: ["Online"], cells: [seat("#2058"), "Jon P.", "Online", "1", plain("Released"), "€0"] },
];

/* ---------- Copilot logs ---------- */
const NOK_LOG = [
  { time: "07:02", who: "MCP" as const, text: "“Ops-Claude” ran list_today_sessions" },
  { time: "06:58", who: "Staff" as const, text: "Nok C. (Manager) opened the register" },
];
const PABLO_LOG = [
  { time: "08:12", who: "MCP" as const, text: "“Ops-Claude” ran list_today_sessions" },
  { time: "08:05", who: "Staff" as const, text: "Pablo G. (Manager) opened the register" },
  { time: "07:00", who: "System" as const, text: "Morning brief generated · 3 alerts" },
];

const FLEET_ROWS: BoardRow[] = [
  { id: "rr", tags: ["Vessels"], cells: ["MV Reef Runner", "Dive boat", "12", "15 Jan 2027", warn("Insurance ends 8 Jan")] },
  { id: "lk", tags: ["Vessels"], cells: ["Longtail Kai", "Longtail", "8", "10 Dec 2026", bad("Inspection overdue")] },
  { id: "rb", tags: ["Vessels"], cells: ["RIB Sail Rock", "RIB", "10", "1 Jun 2027", ok("All clear")] },
  { id: "pk", tags: ["Vehicles"], cells: ["Pickup 1", "Pickup", "6", "10 Apr 2027", warn("Insurance ends 5 Jan")] },
  { id: "sc", tags: ["Bikes"], cells: ["Staff scooter", "Scooter", "2", "1 Aug 2027", ok("All clear")] },
];

export const platformVisuals: Record<string, Visuals> = {
  manage: {
    hero: (
      <EventPlanner id="planner" business="Demo Dive Co." clock="19 Dec, 08:06" zone="Bangkok" days={WEEKEND} today={1} now={8.1} calendars={DIVE} conditions="0.9 m · 11 kn NE · high tide 14:22" tidePeak={14.37} />
    ),
    conditions: (
      <ConditionsBoard
        id="conditions-twins"
        place="Twins (Koh Tao)"
        stats={[["Swell", "0.9 m · 7 s"], ["Wind now", "11 kn NE"], ["Water", "28.5 °C"], ["High tide", "14:22 · 1.6 m"]]}
        layer={{ label: "Wind", unit: "kn", max: 15, points: [["08:00", 9], ["10:00", 11], ["12:00", 12], ["14:00", 14], ["16:00", 16], ["18:00", 12]] }}
        session={{ title: "Sunset Fun Dive", hour: "16:00" }}
        bookingStop
      />
    ),
    "nobody-booked-in-two": (
      <AssignBoard
        id="assign"
        title="Assign instructor · Sat 19 Dec"
        sessions={[
          { id: "tank", title: "2-Tank Morning", from: 7.5, to: 12, staff: "mai" },
          { id: "dsd", title: "Discover Scuba (pool)", from: 9, to: 11, staff: null },
          { id: "ow", title: "Open Water · Day 2 theory", from: 13, to: 15, staff: "carlos" },
        ]}
        staff={[
          { id: "mai", name: "Mai S.", role: "Head Instructor" },
          { id: "carlos", name: "Carlos R.", role: "Instructor" },
          { id: "arun", name: "Arun P.", role: "Divemaster", notLinked: true },
        ]}
        footer="Fee group: Instructors · ฿350 per hour"
      />
    ),
    "know-what-you-can": <GearInventory id="readiness" title="Gear readiness" units={DIVE_GEAR} repairs={DIVE_REPAIRS} />,
    "see-how-the-season": <StatBoard id="operations" title="Reports · Operations" meta="Season to date" views={[DIVE_OPERATIONS]} footer="No money figures in this view." />,
    ai: (
      <CopilotStory
        id="copilot"
        question="What needs attention this morning?"
        tools={["list_today_sessions", "list_gear_availability", "get_staff_member"]}
        answer="Two things. Reg #R-188 passed its service date on 14 Dec but is still available for the 2-Tank Morning. And Discover Scuba at 09:00 has no instructor: Mai S. is on the boat until 12:00, Carlos R. is free."
        actions={[blockRegulator]}
        log={NOK_LOG}
        time="07:11"
      />
    ),
  },

  sell: {
    hero: (
      <SeatSync
        id="sync"
        title="Register and website"
        session="Improver Group · Ribeira d'Ilhas"
        when="Sat 19 Dec · 10:00–12:00"
        price={45}
        symbol="€"
        max={12}
        booked={6}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 seats" },
          { name: "demosurfco.pt", seats: 1, button: "Simulate online booking · 1 seat" },
        ]}
      />
    ),
    "your-checkout-on-your": CHECKOUT,
    "a-counter-that-closes": <DailyClose data={dailyCloseDemo} idPrefix="sell-close" />,
    "hotels-and-agents-sell": (
      <SeatSync
        id="partner-sync"
        title="Where Improver Group sells"
        session="Improver Group"
        when="Sat 19 Dec · 10:00"
        price={45}
        symbol="€"
        max={12}
        booked={6}
        channels={[
          { name: "Website widget", seats: 1, button: "Sell 1 online" },
          { name: "Front desk (POS)", seats: 1, button: "Sell 1 at the desk" },
          { name: "Partner: Hotel Mar", seats: 1, button: "Book 1 for the partner", commission: 10 },
        ]}
        soon="OTA connectors"
        footer="Hotel Mar is in the commission group “Hotels 10%”. Your staff record partner bookings."
      />
    ),
    "0-commission-on-your": <CommissionSavings symbol="€" value={45} valueMax={600} valueStep={1} source="platform_sell" />,
  },

  automate: {
    hero: (
      <CopilotStory
        id="copilot"
        stacked
        question="What needs attention this morning?"
        tools={["list_today_sessions", "check_conditions", "suggest_reschedule_for_weather"]}
        answer="Beginner Course · Day 2 at Valdevaqueros (10:00–13:00, 4/4 booked) is forecast to reach 27 kn, above your 24 kn kitesurf max. Sunday 10:00 looks calmer at 17 kn, and Lucía M. is free."
        actions={[moveBeginners]}
        log={PABLO_LOG.slice(0, 2)}
        time="08:46"
      />
    ),
    "the-morning-starts-with": (
      <StatBoard
        id="brief"
        title="Saturday, 19 December"
        meta="Brief generated at 07:00, your morning brief hour"
        views={[
          {
            label: "Needs a decision",
            list: [
              { text: "Beginner Course · Day 2: wind 27 kn, above your 24 kn limit", badge: { tone: "warning", text: "Conditions" } },
              { text: "Private Lesson 16:00 has no instructor", badge: { tone: "warning", text: "Staff" } },
              { text: "Rescue boat RB-1 reached its service interval", badge: { tone: "danger", text: "Fleet" } },
            ],
          },
          {
            label: "Ran overnight",
            list: [
              { text: "01:01 · Register “Beach hut” closed overnight", badge: { tone: "neutral", text: "POS" } },
              { text: "22:47 · Unpaid checkout released after 15 min, 1 seat back on Wingfoil Intro", badge: { tone: "info", text: "Hold" } },
              { text: "20:20 · Reminder emails to 7 participants on Sunday's sessions", badge: { tone: "success", text: "Sent" } },
              { text: "19:04 · Order #3117 confirmed on payment, confirmation email sent", badge: { tone: "success", text: "Sent" } },
            ],
          },
        ]}
      />
    ),
    "when-the-levante-picks": (
      <ConditionsBoard
        id="conditions-levante"
        place="Valdevaqueros (Tarifa)"
        stats={[["Wind now", "19 kn E"], ["Peak", "27 kn at 12:00"], ["Waves", "0.6 m"], ["Water", "17 °C"]]}
        layer={LEVANTE}
        session={{ title: "Beginner Course", hour: "12:00" }}
        message={{ to: "4 confirmed students", text: "The Levante is forecast above our beginner limit today. We'd like to move your lesson to Sunday at 10:00. Reply if that doesn't work for you." }}
      />
    ),
    "signed-before-the-kite": (
      <ListBoard
        id="waivers"
        title="Wingfoil Intro · Sat 19 Dec 16:30"
        meta="4 participants · Order #3122"
        columns={["Participant", "Signed", "Waiver"]}
        rows={[
          { id: "a", cells: ["Nina B.", "At checkout", ok("Signed")] },
          { id: "b", cells: ["Paul B.", "At checkout", ok("Signed")] },
          { id: "c", cells: ["Marco T.", "At checkout", ok("Signed")] },
          { id: "d", cells: ["Sofia T.", "—", warn("Pending")] },
        ]}
        actions={[{ label: "Sofia signs at the hut", patch: { d: ["Sofia T.", "At the hut, 16:12", ok("Signed")] }, result: "4 of 4 signed. Ready to start." }]}
      />
    ),
    "ask-from-the-assistant": (
      <McpTranscript
        lines={[
          { who: "You", text: "Who's on tomorrow's Beginner Course, and is there space?" },
          { who: "Tool", text: 'list_sessions(date="2026-12-20")' },
          { who: "Assistant", text: "Four students, Sunday at 14:00 with Lucía M. The course is full at 4 of 4." },
        ]}
        note="Token with a staff role, revocable at any time and logged as “Ops-Claude”."
      />
    ),
  },

  scheduling: {
    hero: (
      <EventPlanner id="planner" business="Demo Kite Co." clock="19 Dec, 08:45" zone="Madrid" days={WEEKEND} today={1} now={8.75} calendars={KITE} conditions="E 19→27 kn · kite max 24" />
    ),
    "one-week-seen-three": (
      <StatBoard
        id="views"
        title="Event Planner · Sat 19 Dec"
        views={[
          { label: "Activities", list: [{ text: "Kite Courses · Beginner Course, Day 2 · 10:00–13:00", badge: { tone: "warning", text: "Wind" } }, { text: "Private Lessons · Private Lesson · 16:00–18:00", badge: { tone: "warning", text: "Unassigned" } }, { text: "Wingfoil · Wingfoil Intro · 16:30–18:30", badge: { tone: "success", text: "4 / 6" } }] },
          { label: "Staff", list: [{ text: "Lucía M. · Beginner Course 10:00, Wingfoil Intro 16:30" }, { text: "Diego F. · no sessions today", badge: { tone: "success", text: "Free" } }, { text: "Tomás R. · pilot, rescue cover 10:00–18:00" }] },
          { label: "Trips", list: [{ text: "Rescue boat RB-1 · Valdevaqueros · 10:00–18:00", badge: { tone: "info", text: "Pilot: Tomás R." } }, { text: "Covers Beginner Course and Wingfoil Intro" }] },
        ]}
        footer="Three views, the same sessions."
      />
    ),
    conditions: (
      <ConditionsBoard
        id="conditions-kite"
        place="Valdevaqueros · Sat 19 Dec"
        stats={[["Wind now", "19 kn E"], ["Peak", "27 kn at 12:00"], ["Waves", "0.6 m"], ["Water", "17 °C"]]}
        layer={LEVANTE}
        session={{ title: "Beginner Course", hour: "12:00" }}
        bookingStop
      />
    ),
    "overlaps-refused-when-you": (
      <AssignBoard
        id="assign"
        title="Assign instructor · Private Lesson 16:00"
        sessions={[
          { id: "beg", title: "Beginner Course · Day 2", from: 10, to: 13, staff: "lucia" },
          { id: "priv", title: "Private Lesson", from: 16, to: 18, staff: null },
          { id: "wing", title: "Wingfoil Intro", from: 16.5, to: 18.5, staff: "lucia" },
        ]}
        staff={[
          { id: "lucia", name: "Lucía M.", role: "Head Instructor" },
          { id: "diego", name: "Diego F.", role: "Instructor" },
          { id: "tomas", name: "Tomás R.", role: "Pilot", notLinked: true },
        ]}
        footer="Fee group: Instructors · €35 per hour"
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="Move the Beginner Course to when the wind drops."
        tools={["check_conditions", "get_staff_member", "suggest_reschedule_for_weather"]}
        answer="Wind stays above the 24 kn kite max from 11:00 to 14:00, and Lucía teaches Wingfoil at 16:30. Sunday 10:00 is forecast at 17 kn E, and Lucía is free."
        actions={[moveBeginners]}
        log={PABLO_LOG.slice(0, 2)}
        time="08:46"
      />
    ),
  },

  resources: {
    hero: <GearInventory id="gear-board" units={DIVE_GEAR} repairs={DIVE_REPAIRS} />,
    team: (
      <StatBoard
        id="staff"
        title="Staff"
        views={[
          { label: "Roster", list: [{ text: "Nok C. · front desk", badge: { tone: "info", text: "Manager" } }, { text: "Mai S. · 71 h · next 07:30 2-Tank Morning", badge: { tone: "info", text: "Head Instructor" } }, { text: "Carlos R. · 58 h · next 09:00 Discover Scuba", badge: { tone: "info", text: "Instructor" } }, { text: "Arun P. · 64 h · next 07:30 2-Tank Morning", badge: { tone: "info", text: "Divemaster" } }, { text: "Somchai K. · 49 h · next 07:30 MV Reef Runner", badge: { tone: "info", text: "Pilot" } }] },
          {
            label: "Fees · December",
            list: [{ text: "Mai S. · 22 sessions · ฿900 per session + ฿100 per hour bonus", badge: { tone: "success", text: "฿26,900" } }, { text: "Carlos R. · 19 sessions · ฿350 per hour", badge: { tone: "success", text: "฿20,300" } }, { text: "Arun P. · 24 sessions · ฿600 per session", badge: { tone: "warning", text: "1 missing rate" } }],
            note: "Arun's Snorkel Tour on 12 Dec has no rate in his fee group. It is flagged, not paid as zero.",
          },
        ]}
      />
    ),
    sizes: (
      <ListBoard
        id="sizes-board"
        title="BCDs for Discover Scuba (pool)"
        meta="Sat 19 Dec · 09:00–11:00 · 6 participants"
        columns={["Size", "Needed", "Free 09:00–11:00", "Fit"]}
        rows={[
          { id: "s", cells: ["S", "2", "1", bad("1 short")] },
          { id: "m", cells: ["M", "2", "3", ok("Covered")] },
          { id: "l", cells: ["L", "1", "4", ok("Covered")] },
          { id: "xl", cells: ["XL", "1", "2", ok("Covered")] },
        ]}
        actions={[{ label: "BCD #B-102 (S) returns from service", patch: { s: ["S", "2", "2", ok("Covered")] }, result: "#B-102 is back in availability. Every size is covered." }]}
      />
    ),
    fleet: (
      <StatBoard
        id="fleet-rooms"
        title="Fleet and rooms"
        views={[
          { label: "MV Reef Runner", tiles: [["Passengers", "12"], ["Registration", "KT-2207"], ["Last inspection", "15 Jul 2026"], ["Next due", "15 Jan 2027"]], list: [{ text: "Insurance policy · 8 Jan 2027", badge: { tone: "warning", text: "Expires in 20 days" } }, { text: "Operating licence · 30 Sep 2027", badge: { tone: "success", text: "Valid" } }] },
          { label: "Rooms · 18–21 Dec", list: [{ text: "Garden 1 · Fischer ×2, until Mon 21", badge: { tone: "info", text: "Booked" } }, { text: "Garden 2 · air conditioning", badge: { tone: "warning", text: "Maintenance" } }, { text: "Dorm (6 beds) · 4 beds", badge: { tone: "info", text: "Booked" } }] },
        ]}
      />
    ),
    utilisation: (
      <StatBoard
        id="operations"
        title="Reports · Operations"
        meta="Season to date"
        views={[
          { label: "Activity mix", tiles: DIVE_OPERATIONS.tiles.slice(0, 3), barsTitle: DIVE_OPERATIONS.barsTitle, bars: DIVE_OPERATIONS.bars },
          { label: "Vessels", barsTitle: "Seats filled on trips", bars: [{ label: "MV Reef Runner", value: "74%", share: 74 }, { label: "Longtail Kai", value: "52%", share: 52 }] },
        ]}
        footer="No money figures in this view."
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="Are we short on BCDs for the Discover Scuba?"
        tools={["list_today_sessions", "list_gear_availability"]}
        answer="Yes, by one small. Two participants need an S and one is free; #B-102 was due back from service on 17 Dec. Separately, Reg #R-188 is past its service date and still available."
        actions={[blockRegulator]}
        log={[{ time: "06:58", who: "Staff", text: "Nok C. (Manager) opened the register" }, { time: "06:00", who: "System", text: "Maintenance overdue alert · BCD #B-102 (expected 17 Dec)" }]}
        time="07:11"
      />
    ),
  },

  "bookings-pos": {
    hero: CHECKOUT,
    "an-online-booking-is": (
      <ListBoard
        id="orders"
        title="Bookings · Orders"
        columns={["Order", "Buyer", "Origin", "PAX", "Status", "Total"]}
        rows={SURF_ORDERS}
        filters={["Online", "POS", "Partner"]}
        filterLabel="Filter by origin"
        actions={[{ label: "a guest pays on the website", add: [{ id: "2062", tags: ["Online"], cells: [seat("#2062"), "Inês M.", "Online", "2", ok("Confirmed"), "€90"] }], result: "Order #2062 confirmed on payment and added to the plan." }]}
      />
    ),
    "take-a-deposit-keep": <CommissionSavings symbol="€" value={45} valueMax={500} valueStep={1} source="platform_bookings" />,
    "paste-it-into-your": (
      <ListBoard
        id="domains"
        title="Settings · Booking widget"
        meta="The widget only loads on these sites"
        columns={["Allowed domain", "Status"]}
        rows={[
          { id: "a", cells: [seat("demosurfco.pt"), ok("Allowed")] },
          { id: "b", cells: [seat("www.demosurfco.pt"), ok("Allowed")] },
          { id: "c", cells: [seat("copycat-lessons.example"), bad("Blocked")] },
        ]}
        actions={[{ label: "allow book.demosurfco.pt", add: [{ id: "d", cells: [seat("book.demosurfco.pt"), ok("Allowed")] }], result: "book.demosurfco.pt can now show your checkout." }]}
      />
    ),
    "each-rider-signs-their": (
      <ListBoard
        id="waivers"
        title="Improver Group · Sat 19 Dec 10:00"
        meta="Participants and waivers"
        columns={["Rider", "Medical", "Waiver"]}
        rows={[
          { id: "a", cells: ["Inês M.", "Nothing to note", ok("Signed")] },
          { id: "b", cells: ["Tom H.", "Asthma, inhaler carried", ok("Signed")] },
          { id: "c", cells: ["Anna L.", "—", warn("Pending")] },
        ]}
        actions={[{ label: "Anna signs from her phone", patch: { c: ["Anna L.", "Nothing to note", ok("Signed")] }, result: "Every rider has signed. The group is ready." }]}
        footer="Read-only here, and stored with the booking."
      />
    ),
    "the-desk-and-the": (
      <SeatSync
        id="sync"
        title="Register · Ericeira shop ⇄ demosurfco.pt"
        session="Improver Group · Ribeira d'Ilhas"
        when="Sat 19 Dec · 10:00–12:00"
        price={45}
        symbol="€"
        max={12}
        booked={8}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 seats" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 seat" },
        ]}
      />
    ),
  },

  payments: {
    hero: (
      <SeatSync
        id="sync"
        title="Demo Windsurf Co. · Torbole"
        session="Wingfoil Intro Group"
        when="Sat 19 Dec · 13:00–15:00"
        price={80}
        symbol="€"
        max={12}
        booked={6}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · €160" },
          { name: "demowindsurf.it", seats: 1, button: "Simulate online booking · 1 seat" },
        ]}
      />
    ),
    "lessons-hire-and-retail": (
      <PriceBuilder
        id="basket"
        title="Register #14 · Basket"
        symbol="€"
        product="Windsurf board hire"
        seasons={[{ label: "1 hour", price: 25 }, { label: "2 hours", price: 45 }]}
        choiceLabel="Duration"
        totalLabel="Total"
        addOns={[{ name: "Sunglasses strap (retail)", price: 12, mode: "on" }, { name: "Wetsuit 5/4 hire", price: 10, mode: "off" }, { name: "Buoyancy aid", price: 0, mode: "must" }]}
        footer="Card or cash. The sale counts in today's close."
      />
    ),
    "a-deposit-online-the": (
      <ListBoard
        id="deposit"
        title="Order ORD-2026-0049"
        meta="2 × Windsurf Beginner Course · €320.00"
        columns={["When", "What", "Amount", "Status"]}
        rows={[
          { id: "c", cells: ["19 Dec", "Balance due at the centre", "€224.00", warn("Outstanding")] },
          { id: "b", cells: ["18 Dec 20:15", "Deposit paid online", "€96.00", ok("Succeeded")] },
          { id: "a", cells: ["18 Dec 20:14", "Online checkout started", "€320.00", plain("Held 15 min")] },
        ]}
        actions={[{ label: "collect the balance at the desk by card", patch: { c: ["19 Dec 09:40", "Balance paid at the desk, card", "€224.00", ok("Paid")] }, result: "Balance collected. Nothing outstanding on this order." }]}
      />
    ),
    "a-paid-order-is": (
      <ListBoard
        id="credit-note"
        title="Order ORD-2026-0052"
        meta="POS · 3 participants · Wingfoil Intro Group"
        columns={["Document", "Contents", "Amount", "Status"]}
        rows={[{ id: "o", cells: ["Original order", "3 lessons, 3 wetsuits", "€270.00", info("Never edited")] }]}
        actions={[{ label: "one rider drops out", add: [{ id: "cn", cells: ["Credit note CN-1008", "1 lesson, 1 wetsuit", "−€90.00", warn("Issued")] }], result: "The original stays at €270. Net after the credit note: €180." }]}
      />
    ),
    "close-the-day-with": <DailyClose data={dailyCloseDemo} idPrefix="daily-close" />,
    "ask-why-the-drawer": (
      <CopilotStory
        id="copilot"
        question="Why is the cash count €20 short of expected?"
        tools={["summarize_revenue", "list_audit_logs"]}
        answer="At 15:10 Giulia handed back €20 in cash for two wetsuit add-ons on ORD-2026-0047 (credit note CN-1011), but no cash movement was recorded on Register #14. Record a −€20 movement and the count will match. Also, the buyer on ORD-2026-0050 cancelled this morning: their €48 deposit can be refunded if you approve."
        actions={[
          {
            id: "refund",
            tool: "refund_payment",
            risk: "high",
            rows: [["Order", "ORD-2026-0050"], ["Amount", "€48.00"], ["Method", "Original card"], ["Undo", "Not possible"]],
            done: "€48.00 refunded to the original card.",
            log: "refund_payment · ORD-2026-0050 · €48.00 · confirmed by Giulia",
          },
        ]}
        log={[{ time: "15:10", who: "Staff", text: "Credit note CN-1011 issued on ORD-2026-0047 · Giulia (Manager)" }, { time: "08:30", who: "Staff", text: "Register #14 opened · Giulia (Manager)" }]}
        time="18:55"
      />
    ),
  },

  automation: {
    hero: (
      <StatBoard
        id="who-does-what"
        title="Demo Surf Co. · who does what"
        views={[
          {
            label: "Runs on its own",
            list: [
              { text: "Order confirms when the payment succeeds, and the email goes out", badge: { tone: "neutral", text: "On payment" } },
              { text: "Unpaid checkout releases its seats after 15 minutes", badge: { tone: "neutral", text: "Every minute" } },
              { text: "Reminder email about 24 hours before a booked session", badge: { tone: "neutral", text: "Hourly" } },
              { text: "Sessions outside your conditions limits flagged", badge: { tone: "neutral", text: "Each forecast" } },
              { text: "Morning brief with the day's alerts", badge: { tone: "neutral", text: "Your hour" } },
            ],
          },
          {
            label: "Copilot proposes",
            list: [
              { text: "suggest_reschedule_for_weather: a suggestion only, changes nothing", badge: { tone: "info", text: "Low" } },
              { text: "reschedule_session: confirm first, undo within 1 hour", badge: { tone: "warning", text: "Medium" } },
              { text: "block_gear_for_maintenance, update_customer, open_register: confirm first", badge: { tone: "warning", text: "Medium" } },
              { text: "create_booking, cancel_booking, refund_payment: red confirm, no undo", badge: { tone: "danger", text: "High" } },
            ],
          },
          {
            label: "One click, by you",
            list: [
              { text: "Email every confirmed participant of a session or trip" },
              { text: "Clone a trip, or bulk-edit and clone a set of sessions" },
              { text: "Stop new bookings when conditions are outside limits" },
              { text: "Mark gear back from maintenance" },
              { text: "Generate a partner invoice, or export fee statements as CSV" },
            ],
          },
        ]}
        footer="Every row on every tab is logged with who or what did it."
      />
    ),
    conditions: (
      <ConditionsBoard
        id="conditions-surf"
        place="Ribeira d'Ilhas"
        stats={[["Swell now", "1.4 m"], ["Peak", "2.4 m at 18:00"], ["Wind", "6 kn offshore"], ["Water", "15 °C"]]}
        layer={SWELL}
        session={{ title: "Improver Group", hour: "16:00" }}
        bookingStop
        message={{ to: "4 booked students", text: "Olá! Swell is building to 2.3 m this afternoon, above our improver limit. We'll offer you Sunday 09:00 instead. Rui, Demo Surf Co." }}
      />
    ),
    "no-ghost-bookings-no": (
      <ListBoard
        id="hold"
        title="Beginner Group · Foz do Lizandro"
        meta="Sun 20 Dec 10:00 · 8 places"
        columns={["Order", "Guests", "Payment", "Seats"]}
        rows={[
          { id: "2063", cells: [seat("#2063"), "1", warn("Waiting"), "Held 15 min"] },
          { id: "2061", cells: [seat("#2061"), "2", warn("Waiting"), "Held 15 min"] },
        ]}
        actions={[
          { label: "#2061 pays", patch: { "2061": [seat("#2061"), "2", ok("Succeeded"), "Confirmed"] }, result: "#2061 confirmed. The email is sent and a reminder is set for the day before." },
          { label: "#2063 walks away", patch: { "2063": [seat("#2063"), "1", plain("Expired"), "Released"] }, result: "After 15 minutes the seat went back to every channel." },
        ]}
      />
    ),
    "what-runs-and-when": (
      <ListBoard
        id="jobs"
        title="Built-in jobs"
        columns={["Job", "When", "You set"]}
        rows={[
          { id: "1", cells: ["Confirm order, send email", "When the payment succeeds", "Email template"] },
          { id: "2", cells: ["Release unpaid checkouts", "After 15 minutes", "—"] },
          { id: "3", cells: ["Session reminder email", "About 24 hours before", "Email template"] },
          { id: "4", cells: ["Flag sessions outside limits", "Each forecast update", "Limits per activity"] },
          { id: "5", cells: ["Morning brief", "Daily", "Brief hour"] },
          { id: "6", cells: ["Overdue gear and fleet service", "Daily", "Service dates"] },
          { id: "7", cells: ["Close open registers", "Nightly", "Opening hours"] },
        ]}
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="Anything to change for this afternoon? And refund order #2049, she cancelled within the policy."
        tools={["list_today_sessions", "check_conditions", "suggest_reschedule_for_weather"]}
        answer="Improver Group at 16:00 is forecast at 2.3 m swell, above your 1.8 m limit. Sunday 09:00 is 1.3 m and Rui is free. The refund is ready for your check."
        actions={[
          { id: "move-improver", tool: "reschedule_session", risk: "medium", rows: [["Session", "Improver Group"], ["From", "Sat 19 Dec 16:00"], ["To", "Sun 20 Dec 09:00"]], done: "Improver Group moved to Sunday 09:00.", log: "reschedule_session · Improver Group to Sun 09:00 · confirmed by Rui" },
          { id: "refund", tool: "refund_payment", risk: "high", rows: [["Order", "#2049 · Improver Group"], ["Amount", "€45.00"], ["Reason", "Cancelled within policy"], ["Undo", "Not possible"]], done: "€45.00 refunded to the original card.", log: "refund_payment · #2049 · €45.00 · confirmed by Rui" },
        ]}
        log={[{ time: "08:12", who: "MCP", text: "“Ops-Claude” ran list_today_sessions" }, { time: "08:00", who: "System", text: "Morning brief generated · 2 alerts" }, { time: "00:01", who: "System", text: "Register “Shop” closed overnight" }]}
        time="12:20"
      >
        <McpTranscript
          lines={[
            { who: "You", text: "Move the Improver Group to Sunday 09:00." },
            { who: "Tool", text: "reschedule_session · needs confirm" },
            { who: "Assistant", text: "This moves the Improver Group to Sunday 09:00. Shall I go ahead?" },
            { who: "You", text: "Yes, move it." },
            { who: "Tool", text: "reschedule_session · confirmed · logged" },
          ]}
          note="The same confirm rules as the Copilot. Booking, cancelling and refunding aren't available over MCP."
        />
      </CopilotStory>
    ),
  },

  analytics: {
    hero: (
      <StatBoard
        id="dashboard"
        title="Dashboard · Demo Sailing School"
        meta="Sat 19 Dec 2026 · Lymington · GBP"
        views={[
          {
            label: "Owner",
            tiles: [["Takings today", "£1,845"], ["Sessions", "5"], ["Outstanding", "£640"], ["On the water", "22"]],
            barsTitle: "Revenue by origin, 1–19 December",
            bars: [{ label: "Website", value: "62%", share: 62 }, { label: "Front desk", value: "27%", share: 27, color: "#1565d8" }, { label: "Partners", value: "11%", share: 11, color: "#6d28d9" }],
            list: [{ text: "ORD-2026-0053 · Start Yachting, 2 guests · Online", badge: { tone: "success", text: "Confirmed" } }, { text: "ORD-2026-0052 · VHF radio course · POS", badge: { tone: "success", text: "Confirmed" } }],
          },
          {
            label: "Instructor",
            tiles: [["My sessions today", "2"], ["Students", "9"], ["Hours this month", "58"]],
            list: [{ text: "09:30 · RS Quest taster · 5 students" }, { text: "13:30 · Start Yachting, day 1 · 4 students" }],
            note: "The same day, seen with an instructor's role: no money figures.",
          },
        ]}
      />
    ),
    "every-guests-history-on": (
      <StatBoard
        id="customer"
        title="Anna K."
        meta="Returning customer"
        views={[
          { label: "Bookings", tiles: [["Bookings 2026", "3"], ["Credit", "£395"], ["Level", "Competent Crew"]], list: [{ text: "ORD-2026-0031 · Competent Crew, 5 days", badge: { tone: "success", text: "Paid £595" } }, { text: "ORD-2026-0044 · RS Quest taster, 1 day", badge: { tone: "success", text: "Paid £95" } }, { text: "ORD-2026-0050 · Day Skipper practical, 20 Dec", badge: { tone: "warning", text: "Credit −£395" } }] },
          { label: "Profile", list: [{ text: "Lifejacket: Adult M, last issued #LJ-11" }, { text: "Wetsuit: women's 10" }, { text: "Waiver signed 18 Dec", badge: { tone: "success", text: "Valid" } }, { text: "Competent Crew, recorded 14 Jun 2026", badge: { tone: "info", text: "Verified" } }] },
          { label: "Notes", list: [{ text: "Prefers weekday courses. Practical on 20 Dec cancelled for a forecast gale; credit kept for spring." }], note: "Ben (Manager) · 19 Dec 08:40" },
        ]}
      />
    ),
    "see-which-channel-brings": (
      <StatBoard
        id="sales"
        title="Reports · Sales"
        meta="1–19 Dec 2026 · GBP"
        views={[
          { label: "Revenue by origin", tiles: [["Month to date", "£15,475"]], bars: [{ label: "Website", value: "£9,595", share: 62 }, { label: "Front desk", value: "£4,180", share: 27, color: "#1565d8" }, { label: "Partners", value: "£1,700", share: 11, color: "#6d28d9" }], note: "Other currencies: €240 online, reported separately and not mixed into GBP totals." },
          { label: "Top products", bars: [{ label: "Day Skipper shorebased · 14 orders", value: "£6,860", share: 100 }, { label: "Start Yachting, 2 days · 9 orders", value: "£3,915", share: 57 }, { label: "VHF radio course · 21 orders", value: "£2,940", share: 43 }, { label: "RS Quest taster · 12 orders", value: "£1,140", share: 17 }, { label: "Private coaching · 4 orders", value: "£620", share: 9 }] },
        ]}
      />
    ),
    "share-how-busy-you": (
      <StatBoard
        id="operations"
        title="Reports · Operations"
        meta="1–19 Dec 2026"
        views={[{ label: "Operations", tiles: [["Sessions", "64"], ["Participant-days", "212"], ["Returning", "34%"], ["Busiest day", "Saturday"]], barsTitle: "Sessions by weekday", bars: [{ label: "Monday", value: "5", share: 28 }, { label: "Tuesday", value: "6", share: 33 }, { label: "Wednesday", value: "7", share: 39 }, { label: "Thursday", value: "6", share: 33 }, { label: "Friday", value: "9", share: 50 }, { label: "Saturday", value: "18", share: 100 }, { label: "Sunday", value: "13", share: 72 }] }]}
        footer="No money figures in this view."
      />
    ),
    "one-close-per-trading": (
      <DailyClose
        idPrefix="analytics-close"
        data={{
          title: "Reports · Daily Close",
          meta: "Demo Sailing School · Sat 19 Dec 2026 · GBP",
          date: "19 Dec 2026",
          currency: "GBP",
          orders: [
            { no: "ORD-2026-0053", origin: "Online", status: "Confirmed", paid: 1240, method: "online" },
            { no: "ORD-2026-0052", origin: "POS", status: "Confirmed", paid: 425, method: "card" },
            { no: "ORD-2026-0051", origin: "POS", status: "Confirmed", paid: 180, method: "cash" },
          ],
          creditNotes: [{ no: "CN-1012", amount: 395 }],
          refunds: 0,
          float: 100,
          closedBy: "Ben",
          closedAt: "18:10",
        }}
      />
    ),
    "ask-the-report-a": (
      <CopilotStory
        id="copilot"
        question="What did we take today, by channel?"
        tools={["summarize_revenue"]}
        answer="£1,845 in takings: £1,240 online, £425 by card at the desk and £180 in cash. Anna K.'s £395 weather credit is a credit note, so net after adjustments is £1,450."
        log={[{ time: "18:02", who: "AI", text: "Copilot ran summarize_revenue for Ben (Manager)" }, { time: "08:40", who: "Staff", text: "Credit note CN-1012 issued · Ben (Manager)" }]}
        time="18:05"
      >
        <McpTranscript
          lines={[
            { who: "You", text: "What did we take today, by channel?" },
            { who: "Tool", text: 'summarize_revenue(date="2026-12-19")' },
            { who: "Assistant", text: "£1,845 in takings: £1,240 online, £425 desk card, £180 cash." },
          ]}
          note="Money figures show only for roles allowed to see revenue."
        />
      </CopilotStory>
    ),
  },

  "agents-channels": {
    hero: (
      <SeatSync
        id="channels"
        title="2-Tank Morning · Chumphon Pinnacle"
        session="2-Tank Morning"
        when="Sun 20 Dec · 07:30"
        price={1800}
        symbol="฿"
        max={12}
        booked={7}
        channels={[
          { name: "Website widget", seats: 1, button: "Sell 1 online" },
          { name: "Front desk (POS)", seats: 2, button: "Sell 2 at the desk" },
          { name: "Partner: Hotel Mar Azul", seats: 1, button: "Book 1 for the partner", commission: 10 },
        ]}
        soon="OTA connectors"
        footer="Every order keeps its origin: direct, walk-in or partner."
      />
    ),
    "the-hotel-calls-your": (
      <FlowDemo
        id="partner-booking"
        title="New booking · 2-Tank Morning"
        meta="Sun 20 Dec 07:30"
        steps={[
          { label: "Guest", title: "Lena Hoffmann", rows: [["Participants", "1"], ["Level", "Open Water"], ["Price", "฿1,800"]] },
          { label: "Partner", title: "Hotel Mar Azul · HMA-01", rows: [["Commission group", "Hotels 10%"], ["Who pays", "Set on the partner"]], note: "Partner is an optional field. Leave it empty for a walk-in." },
          { label: "Payment", title: "Customer pays the school", rows: [["Due at checkout", "฿1,800"], ["Commission owed", "฿180"]], note: "If the partner settles instead, nothing is collected now and ฿1,800 shows as owed by the partner." },
          { label: "Booked", title: "Booking confirmed", badge: { tone: "success", text: "Partner" }, note: "The seat is gone on every channel and the commission is on Hotel Mar Azul's statement." },
        ]}
      />
    ),
    "both-directions-of-the": (
      <ListBoard
        id="settlement"
        title="Hotel Mar Azul"
        meta="HMA-01 · Hotels 10% · December 2026"
        columns={["Invoice", "Orders", "Amount", "Status"]}
        rows={[{ id: "6", cells: [seat("INV-P-0006"), "5", "฿9,000", ok("Paid")] }]}
        actions={[
          { label: "create a partner invoice", add: [{ id: "7", cells: [seat("INV-P-0007"), "4", "฿7,200", info("Sent")] }], result: "INV-P-0007 raised from 4 partner-settled orders." },
          { label: "mark it paid", patch: { "7": [seat("INV-P-0007"), "4", "฿7,200", ok("Paid")] }, result: "Transfer received. Nothing owed by the partner." },
        ]}
        footer="Commission owed to the partner is kept apart from what the partner owes you."
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="What do we owe Hotel Mar Azul this month?"
        tools={["list_partners", "get_partner_commission_summary"]}
        answer="฿1,260 in commission from 7 confirmed orders in December, at 10%. Separately, they owe you ฿7,200 for 4 bookings they settle themselves."
        log={[{ time: "09:30", who: "MCP", text: "“Ops-Claude” ran get_partner_commission_summary" }]}
        time="10:41"
      />
    ),
  },

  "specialized-products": {
    hero: (
      <FlowDemo
        id="builder"
        title="Catalog · New product"
        meta="Demo Surf Camp · Canggu · USD"
        steps={[
          { label: "Type", title: "Flexible sessions", rows: [["Name", "Camp Group Lesson · Batu Bolong"], ["Also available", "Course, camp, rental, accommodation, item"]], note: "The type decides which rules the product has." },
          { label: "Rules", title: "Who can book it", rows: [["Capacity per session", "18"], ["Level required", "None"], ["Waiver", "Surf lesson waiver + medical"], ["Sessions from", "Camp lessons"]] },
          { label: "Price", title: "Price and add-ons", rows: [["Price per guest", "US$55"], ["Peak, 20 Dec – 5 Jan", "US$65"], ["Photo pack", "+US$25, off by default"], ["Rash vest", "Always included"]] },
          { label: "Live", title: "On the desk and the website", badge: { tone: "success", text: "Visible online" }, note: "Guests see the product, its price for their date and the add-ons on your own site." },
        ]}
      />
    ),
    "one-catalogue-for-the": (
      <ListBoard
        id="catalogue"
        title="Catalog · Products"
        columns={["Product", "Type", "Price", "Online"]}
        rows={[
          { id: "l", tags: ["Sessions"], cells: ["Camp Group Lesson", "Flexible sessions", "US$55", ok("Visible")] },
          { id: "c", tags: ["Camps"], cells: ["7-Night Surf Camp", "Camp", "US$890", ok("Visible")] },
          { id: "s", tags: ["Sessions"], cells: ["Sunset Session · Echo Beach", "Flexible sessions", "US$45", ok("Visible")] },
          { id: "b", tags: ["Rentals"], cells: ["Softboard hire", "Rental", "US$12", ok("Visible")] },
          { id: "r", tags: ["Rooms"], cells: ["Frangipani dorm bed", "Accommodation", "US$28", ok("Visible")] },
        ]}
        filters={["Sessions", "Camps", "Rentals", "Rooms"]}
        actions={[{ label: "hide the sunset session", patch: { s: ["Sunset Session · Echo Beach", "Flexible sessions", "US$45", plain("Hidden")] }, result: "Gone from the website. The desk can still sell it." }]}
      />
    ),
    "seasons-and-addons-applied": (
      <PriceBuilder
        id="camp-price"
        title="demosurfcamp.com · 7-Night Surf Camp"
        symbol="US$"
        product="7-Night Surf Camp"
        seasons={[{ label: "Sat 12 Dec", price: 890 }, { label: "Sat 26 Dec, peak", price: 1090 }]}
        choiceLabel="Arrival"
        totalLabel="Total per guest"
        addOns={[{ name: "Yoga (5 morning sessions)", price: 60, mode: "off" }, { name: "Photo pack", price: 25, mode: "off" }, { name: "Airport transfer", price: 0, mode: "must" }]}
      />
    ),
    "the-boards-in-the": (
      <GearInventory
        id="boards"
        title="Boards & rash vests"
        units={[
          { name: "Softboard #SB-04", size: "7'0\"", nextCheck: "12 Feb 2027", state: "Reserved" },
          { name: "Softboard #SB-11", size: "8'0\"", nextCheck: "22 Dec 2026", due: "soon", state: "Available" },
          { name: "Softboard #SB-15", size: "8'0\"", nextCheck: "12 Feb 2027", state: "Reserved" },
          { name: "Softboard #SB-21", size: "9'0\"", nextCheck: "16 Dec 2026", due: "overdue", state: "Maintenance" },
        ]}
        repairs={[{ name: "Softboard #SB-21", reason: "Fin box repair", back: "21 Dec 2026" }]}
      />
    ),
    "reception-and-the-lesson": (
      <NightsBoard
        id="stays"
        title="Accommodation · Room by night"
        meta="Fri 18 – Thu 24 Dec 2026"
        nights={NIGHTS}
        rooms={["Frangipani 1", "Frangipani 2", "Frangipani 3", "Hibiscus"]}
        stays={[
          { room: "Frangipani 1", from: 0, nights: 7, label: "Maya L.", kind: "booked" },
          { room: "Frangipani 2", from: 1, nights: 6, label: "Jonas K.", kind: "booked" },
          { room: "Frangipani 3", from: 0, nights: 3, label: "Aiko T.", kind: "booked" },
          { room: "Hibiscus", from: 1, nights: 6, label: "Ravi & Emma P.", kind: "booked" },
        ]}
        request={{ label: "Noa F.", from: 3, nights: 4 }}
        footer="The bed, the board and the lessons sit on one order."
      />
    ),
  },

  spots: {
    hero: (
      <ListBoard
        id="spots"
        title="Spots"
        meta="Demo Dive Co. · Koh Tao"
        columns={["Spot", "Coordinates", "Max depth", "Next 7 days"]}
        rows={[
          { id: "ch", tags: ["Deep"], cells: ["Chumphon Pinnacle", seat("10.1533, 99.7806"), "36 m", "5 sessions"] },
          { id: "tw", tags: ["Training"], cells: ["Twins", seat("10.1180, 99.8120"), "18 m", "7 sessions"] },
          { id: "ws", tags: ["Training"], cells: ["White Rock", seat("10.1090, 99.8110"), "22 m", "4 sessions"] },
          { id: "sr", tags: ["Deep"], cells: ["Sail Rock", seat("9.9400, 99.9900"), "40 m", "1 trip"] },
        ]}
        filters={["Training", "Deep"]}
        filterLabel="Filter spots"
      />
    ),
    detail: (
      <StatBoard
        id="spot-page"
        title="Chumphon Pinnacle"
        meta="Granite pinnacle north-west of Koh Tao"
        views={[
          { label: "Sessions", list: [{ text: "Sat 19 Dec 07:30 · 2-Tank Morning", badge: { tone: "warning", text: "11 / 12" } }, { text: "Sun 20 Dec 07:30 · 2-Tank Morning", badge: { tone: "info", text: "9 / 12" } }, { text: "Mon 21 Dec 07:30 · Deep dive, Advanced Adventure", badge: { tone: "info", text: "3 / 4" } }] },
          { label: "Conditions", tiles: [["Waves", "0.9 m"], ["Wind", "11 kn NE"], ["Water", "28.5 °C"], ["Visibility", "15 m"]], note: "High tide 14:22 · 1.6 m. Marine data via Stormglass." },
          { label: "Trips", list: [{ text: "MV Reef Runner · Sat 19 Dec · stops here and at White Rock" }, { text: "MV Reef Runner · Sat 26 Dec · single stop" }] },
        ]}
      />
    ),
    "new-spot": (
      <ListBoard
        id="new-spot-form"
        title="New spot"
        columns={["Field", "Value", "Check"]}
        rows={[
          { id: "n", cells: ["Name", "Twin Peaks", ok("OK")] },
          { id: "c", cells: ["Coordinates", seat("10.1180, 99.8120"), bad("Already “Twins”")] },
          { id: "d", cells: ["Max depth", "18 m", ok("OK")] },
        ]}
        actions={[{ label: "move the pin to a new site", patch: { n: ["Name", "Japanese Gardens", ok("OK")], c: ["Coordinates", seat("10.1225, 99.8160"), ok("Free")], d: ["Max depth", "16 m", ok("OK")] }, result: "No spot at these coordinates. It can be saved." }]}
        footer="A duplicate can't be saved, so history stays on one record."
      />
    ),
    conditions: (
      <ConditionsBoard
        id="conditions-twins"
        place="Twins · Sat 19 Dec"
        stats={[["Waves", "0.9 m"], ["Wind now", "11 kn NE"], ["Water", "28.5 °C"], ["High tide", "14:22"]]}
        layer={{ label: "Wind", unit: "kn", max: 15, points: [["08:00", 9], ["10:00", 11], ["12:00", 12], ["14:00", 14], ["16:00", 16], ["18:00", 12]] }}
        session={{ title: "Sunset Fun Dive", hour: "16:00" }}
      />
    ),
    copilot: (
      <CopilotStory
        id="copilot-story"
        question="Is the sunset dive at Twins still on?"
        tools={["list_spots", "check_conditions", "suggest_reschedule_for_weather"]}
        answer="It's on the plan, but wind at Twins is forecast at 16 kn at 16:00, above your 15 kn boat limit. Sunday at 16:00 is forecast at 10 kn."
        actions={[{ id: "move-sunset", tool: "reschedule_session", risk: "medium", rows: [["Session", "Sunset Fun Dive"], ["From", "Sat 19 Dec 16:00"], ["To", "Sun 20 Dec 16:00"]], done: "Sunset Fun Dive moved to Sunday 16:00.", log: "reschedule_session · Sunset Fun Dive to Sun 16:00 · confirmed by Nok C." }]}
        log={NOK_LOG}
        time="10:40"
      />
    ),
  },

  rooms: {
    hero: (
      <NightsBoard
        id="calendar"
        title="Accommodation Calendar"
        meta="Fri 18 – Thu 24 Dec 2026"
        nights={NIGHTS}
        rooms={["Garden 1", "Garden 2", "Garden 3", "Sea View 1", "Sea View 2"]}
        stays={[
          { room: "Garden 1", from: 0, nights: 3, label: "Fischer ×2", kind: "booked" },
          { room: "Garden 2", from: 0, nights: 4, label: "Maintenance · AC", kind: "maintenance" },
          { room: "Garden 3", from: 4, nights: 3, label: "Okafor ×2", kind: "booked" },
          { room: "Sea View 1", from: 1, nights: 5, label: "Lindqvist ×3", kind: "booked" },
          { room: "Sea View 2", from: 5, nights: 2, label: "Blocked · owner", kind: "unavailable" },
        ]}
        request={{ label: "Moreau ×2", from: 1, nights: 3 }}
      />
    ),
    types: (
      <ListBoard
        id="room-types"
        title="Accommodations"
        columns={["Unit", "Type", "Max pax", "Status"]}
        rows={[
          { id: "g1", tags: ["Garden"], cells: ["Garden 1", "Garden bungalow", "2", ok("Active")] },
          { id: "g2", tags: ["Garden"], cells: ["Garden 2", "Garden bungalow", "2", ok("Active")] },
          { id: "g4", tags: ["Garden"], cells: ["Garden 4", "Garden bungalow", "2", plain("Retired")] },
          { id: "v1", tags: ["Sea view"], cells: ["Sea View 1", "Sea-view room", "3", ok("Active")] },
          { id: "d1", tags: ["Dorm"], cells: ["Dorm (6 beds)", "Dorm", "6", ok("Active")] },
        ]}
        filters={["Garden", "Sea view", "Dorm"]}
        filterLabel="Filter by room type"
      />
    ),
    online: (
      <FlowDemo
        id="room-booking"
        title="Booking page · Garden bungalow"
        meta="Demo Dive Co."
        steps={[
          { label: "Dates", title: "Sat 19 to Tue 22 December", rows: [["Nights", "3"], ["Guests", "2"]] },
          { label: "Room", title: "Garden 3 is free", rows: [["Garden 1", "Booked"], ["Garden 2", "In maintenance"], ["Garden 3", "Free every night"]], note: "Only a room that is free for every night can be chosen." },
          { label: "Cart", title: "Room and dives, one order", rows: [["Garden bungalow, 3 nights", "฿4,500"], ["2-Tank Morning × 2", "฿3,600"], ["Total", "฿8,100"]] },
          { label: "Booked", title: "On the calendar", badge: { tone: "success", text: "Booked" }, note: "Garden 3 shows the stay, and the dives are on the same order." },
        ]}
      />
    ),
    moves: (
      <FlowDemo
        id="room-move"
        title="Move a stay"
        steps={[
          { label: "Drag", title: "Garden 3 → Sea View 2", badge: { tone: "warning", text: "Different room type" }, rows: [["Guest booked", "Garden bungalow"], ["Target", "Sea-view room"], ["Room free", "Yes"]] },
          { label: "Reason", title: "Why is the type changing?", rows: [["Reason", "Garden 3 AC failed overnight"], ["Price", "Does not change"]], note: "A reason is required before the stay can move." },
          { label: "Moved", title: "Stay moved to Sea View 2", badge: { tone: "success", text: "Recorded" }, note: "The override, the reason and the Manager's name are on the audit log." },
        ]}
      />
    ),
    copilot: (
      <CopilotStory
        id="copilot-story"
        question="Anything free tonight?"
        tools={["list_room_availability"]}
        answer="Garden 3 and Sea View 2 are free tonight, Saturday 19 December. Garden 2 is in maintenance until Monday, and Garden 1 and Sea View 1 are booked."
        log={NOK_LOG}
        time="15:20"
      />
    ),
  },

  fleet: {
    hero: (
      <ListBoard
        id="register"
        title="Fleet"
        meta="Demo Dive Co."
        columns={["Asset", "Type", "Pax", "Next inspection", "Paperwork"]}
        rows={FLEET_ROWS}
        filters={["Vessels", "Vehicles", "Bikes"]}
        filterLabel="Filter by type"
        actions={[{ label: "log Longtail Kai's inspection", patch: { lk: ["Longtail Kai", "Longtail", "8", "19 Jun 2027", ok("All clear")] }, result: "Inspection logged. The overdue flag on Longtail Kai cleared." }]}
      />
    ),
    detail: (
      <StatBoard
        id="asset"
        title="MV Reef Runner"
        meta="Dive boat · KT-2207"
        views={[
          { label: "Details", tiles: [["Passengers", "12"], ["Next inspection", "15 Jan 2027"]], list: [{ text: "Insurance expires 8 Jan 2027", badge: { tone: "warning", text: "Action needed" } }, { text: "Licence expires 30 Sep 2027", badge: { tone: "success", text: "Valid" } }] },
          { label: "Crew", list: [{ text: "Somchai K. · Pilot" }, { text: "Arun P. · Divemaster" }], note: "Crew come from your staff list." },
          { label: "Inspections", list: [{ text: "15 Jul 2026 · Koh Tao Marine Office · life jackets and extinguishers checked", badge: { tone: "info", text: "Next: 15 Jan" } }] },
        ]}
      />
    ),
    utilisation: (
      <StatBoard
        id="utilisation-report"
        title="Reports · Vessel utilisation"
        meta="Season to date"
        views={[{ label: "Vessels", tiles: [["Reef Runner trips", "112"], ["Participants", "994"], ["Longtail Kai trips", "74"], ["Participants on Kai", "308"]], barsTitle: "Fill rate", bars: [{ label: "MV Reef Runner", value: "74%", share: 74 }, { label: "Longtail Kai", value: "52%", share: 52 }] }]}
        footer="No money figures in this view."
      />
    ),
  },

  courses: {
    hero: (
      <FlowDemo
        id="course-booking"
        title="Booking page · Demo Dive Co."
        meta="What your guests see · Koh Tao · THB"
        steps={[
          { label: "Course", title: "Open Water Diver Course · 4 days", rows: [["Price", "฿14,000"], ["Level needed", "None"], ["Minimum age", "10"]] },
          { label: "Intake", title: "Choose your dates", rows: [["Sat 19 – Tue 22 Dec", "2 spots left"], ["Wed 23 – Sat 26 Dec", "Fully booked"], ["Mon 28 – Thu 31 Dec", "5 spots left"]] },
          { label: "Details", title: "Who is taking the course?", rows: [["Lena H.", "Age 29 · no experience"], ["Waiver and medical", "Signed"]], note: "Age and level are checked for every participant." },
          { label: "Booked", title: "Place confirmed", badge: { tone: "success", text: "1 spot left" }, note: "One booking covers all four days, and every day is already on the planner." },
        ]}
      />
    ),
    tracker: (
      <ListBoard
        id="tracker-board"
        title="Courses"
        columns={["Course", "Dates", "Instructors", "Enrolled", "Status"]}
        rows={[
          { id: "a", tags: ["Active"], cells: ["Open Water Diver", "19–22 Dec", "Mai S., Carlos R.", "4 / 6", ok("Active")] },
          { id: "b", tags: ["Active"], cells: ["Advanced Adventure", "18–20 Dec", "Carlos R.", "3 / 4", ok("Active")] },
          { id: "c", tags: ["Upcoming"], cells: ["Open Water Diver", "23–26 Dec", "Unassigned", "6 / 6", info("Upcoming")] },
          { id: "d", tags: ["Completed"], cells: ["Rescue Diver", "12–15 Dec", "Mai S.", "3 / 4", plain("Completed")] },
        ]}
        filters={["Active", "Upcoming", "Completed"]}
        filterLabel="Filter courses by status"
      />
    ),
    intakes: (
      <ListBoard
        id="intakes-board"
        title="Open Water Diver · intakes"
        columns={["Intake", "Capacity", "On your website"]}
        rows={[
          { id: "a", cells: ["Sat 19 – Tue 22 Dec", "6", warn("2 spots left")] },
          { id: "b", cells: ["Wed 23 – Sat 26 Dec", "6", plain("Fully booked")] },
          { id: "c", cells: ["Mon 28 – Thu 31 Dec", "6", ok("5 spots left")] },
        ]}
        actions={[{ label: "two friends book Saturday", patch: { a: ["Sat 19 – Tue 22 Dec", "6", plain("Fully booked")] }, result: "The Saturday intake is full and can't be chosen any more." }]}
      />
    ),
    sessions: (
      <FlowDemo
        id="pick-sessions"
        title="Advanced Adventure · 3 dives"
        meta="฿9,900 · the guest picks one session per day"
        steps={[
          { label: "Saturday", title: "1 of 3 sessions selected", rows: [["Deep dive 07:30", "Selected"], ["Navigation 13:00", "2 left"]] },
          { label: "Sunday", title: "2 of 3 sessions selected", rows: [["Peak buoyancy 09:00", "Selected"]], note: "The booking can't be confirmed until all three are picked." },
          { label: "Monday", title: "3 of 3 sessions selected", badge: { tone: "success", text: "Ready to pay" }, rows: [["Wreck dive 07:30", "1 left"], ["Night dive 18:00", "Selected"]] },
        ]}
      />
    ),
    copilot: (
      <CopilotStory
        id="copilot-story"
        question="Who's in the pool this morning?"
        tools={["list_today_sessions"]}
        answer="Open Water, day 1, at 09:00 with Mai S. and Carlos R.: 4 of 6 places taken. Everyone's waiver is signed."
        log={NOK_LOG}
        time="07:20"
      />
    ),
  },

  partners: {
    hero: (
      <ListBoard
        id="partner-list"
        title="Partners"
        columns={["Company", "Group", "Who pays", "Commission owed", "Status"]}
        rows={[
          { id: "sbr", tags: ["Hotels"], cells: ["Demo Sairee Beach Resort", "Hotels", "Customer", "฿1,220", ok("Active")] },
          { id: "itd", tags: ["Travel agents"], cells: ["Demo Island Travel Desk", "Travel agents", "Customer", "฿2,760", ok("Active")] },
          { id: "lva", tags: ["Travel agents"], cells: ["Demo Liveaboard Agency", "Travel agents", "Partner settles", "฿5,352 · €84", ok("Active")] },
        ]}
        filters={["Hotels", "Travel agents"]}
        filterLabel="Filter by commission group"
        footer="Commission is shown per currency and never added together."
      />
    ),
    detail: (
      <ListBoard
        id="partner-page"
        title="Demo Liveaboard Agency"
        meta="LVA-03 · partner settles"
        columns={["Invoice", "Currency", "Amount", "Status"]}
        rows={[
          { id: "11", cells: [seat("INV-P-0011"), "THB", "฿46,400", plain("Draft")] },
          { id: "10", cells: [seat("INV-P-0010"), "EUR", "€700", info("Sent")] },
        ]}
        actions={[
          { label: "send the draft", patch: { "11": [seat("INV-P-0011"), "THB", "฿46,400", info("Sent")] }, result: "INV-P-0011 sent to the partner." },
          { label: "the transfer arrives", patch: { "11": [seat("INV-P-0011"), "THB", "฿46,400", ok("Paid")] }, result: "INV-P-0011 paid. One invoice per currency, so EUR stays open." },
        ]}
      />
    ),
    groups: (
      <ListBoard
        id="commission-groups"
        title="Commission Groups"
        columns={["Product", "Group", "Rule", "Value"]}
        rows={[
          { id: "1", tags: ["Hotels"], cells: ["2-Tank Morning", "Hotels", "Percentage", "10%"] },
          { id: "2", tags: ["Hotels"], cells: ["Discover Scuba", "Hotels", "Percentage", "10%"] },
          { id: "3", tags: ["Hotels"], cells: ["Open Water Diver Course", "Hotels", "Net price", "฿12,000"] },
          { id: "4", tags: ["Travel agents"], cells: ["2-Tank Morning", "Travel agents", "Percentage", "15%"] },
          { id: "5", tags: ["Travel agents"], cells: ["Open Water Diver Course", "Travel agents", "Percentage", "12%"] },
        ]}
        filters={["Hotels", "Travel agents"]}
        filterLabel="Filter by group"
        actions={[{ label: "add a Night Dive rule", add: [{ id: "6", tags: ["Travel agents"], cells: ["Night Dive", "Travel agents", "Percentage", "12%"] }], result: "Every travel agent now earns 12% on night dives." }]}
      />
    ),
    attach: (
      <FlowDemo
        id="attach-partner"
        title="New booking · Customer"
        steps={[
          { label: "Booking", title: "2-Tank Morning · Mon 21 Dec 07:30", rows: [["Customer", "Lena Hoffmann"], ["Participants", "2 × ฿1,800"]] },
          { label: "Partner", title: "Demo Island Travel Desk", rows: [["Group", "Travel agents"], ["Rule", "2-Tank Morning at 15%"], ["Who pays", "The customer, at checkout"]] },
          { label: "Booked", title: "Commission ฿540 recorded", badge: { tone: "success", text: "Partner" }, note: "The order carries the partner from now on." },
        ]}
      />
    ),
    copilot: (
      <CopilotStory
        id="copilot-story"
        question="What do we owe the liveaboard agency?"
        tools={["list_partners", "get_partner_commission_summary"]}
        answer="Demo Liveaboard Agency: ฿5,352 and €84 in commission from confirmed orders, kept per currency. They settle their own bookings, so their order totals show as owed to you."
        log={NOK_LOG}
        time="11:05"
      />
    ),
  },

  "gear-rentals": {
    hero: (
      <ListBoard
        id="rental-counter"
        title="Rental counter · Sat 19 Dec"
        columns={["Unit", "Size", "Customer", "Back by", "Status"]}
        rows={[
          { id: "1", tags: ["Out"], cells: ["Wetsuit 3mm #W-044", "L", "Jon P.", "12:00", bad("Late")] },
          { id: "2", tags: ["Out"], cells: ["Softboard #SB-04", "7'0\"", "Maya L.", "16:00", info("Out")] },
          { id: "3", tags: ["In"], cells: ["Wetsuit 3mm #W-051", "M", "—", "—", ok("Available")] },
          { id: "4", tags: ["In"], cells: ["Softboard #SB-21", "9'0\"", "—", "21 Dec", warn("Maintenance")] },
        ]}
        filters={["Out", "In"]}
        filterLabel="Filter rentals"
        actions={[{ label: "Jon returns the wetsuit", patch: { "1": ["Wetsuit 3mm #W-044", "L", "—", "—", ok("Available")] }, result: "#W-044 is back and can be rented again, at the desk and online." }]}
      />
    ),
    units: (
      <ListBoard
        id="unit-sizes"
        title="Wetsuits free on Saturday"
        columns={["Size", "Units", "Rented", "Free"]}
        rows={[
          { id: "s", cells: ["S", "3", "1", ok("2")] },
          { id: "m", cells: ["M", "4", "4", bad("0")] },
          { id: "l", cells: ["L", "3", "2", ok("1")] },
          { id: "xl", cells: ["XL", "2", "0", ok("2")] },
        ]}
        footer="Twelve wetsuits, five free, and no medium."
      />
    ),
    maintenance: <GearInventory id="gear-board" units={DIVE_GEAR} repairs={DIVE_REPAIRS} />,
    prep: (
      <ListBoard
        id="prep-list"
        title="Prep list · 2-Tank Morning"
        meta="Built from 4 participants"
        columns={["Participant", "BCD", "Wetsuit", "Gear"]}
        rows={[
          { id: "1", cells: ["Anna K.", "M", "M", info("Renting")] },
          { id: "2", cells: ["Tom H.", "L", "L", info("Renting")] },
          { id: "3", cells: ["Lena H.", "—", "S", plain("Own BCD")] },
          { id: "4", cells: ["Marco T.", "XL", "XL", warn("Stored here")] },
        ]}
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="What's due back today?"
        tools={["list_gear_availability"]}
        answer="One return is late: BCD #B-102 was expected from service on 17 Dec. Also, Reg #R-188 is past its service date and still available to rent."
        actions={[blockRegulator]}
        log={NOK_LOG}
        time="07:15"
      />
    ),
  },

  staff: {
    hero: (
      <AssignBoard
        id="assign"
        title="Assign instructor · Sat 19 Dec"
        meta="Demo Dive Co."
        sessions={[
          { id: "tank", title: "2-Tank Morning", from: 7.5, to: 12, staff: "mai" },
          { id: "dsd", title: "Discover Scuba (pool)", from: 9, to: 11, staff: null },
          { id: "ow", title: "Open Water · Day 2 theory", from: 13, to: 15, staff: "carlos" },
        ]}
        staff={[
          { id: "mai", name: "Mai S.", role: "Head Instructor" },
          { id: "carlos", name: "Carlos R.", role: "Instructor" },
          { id: "arun", name: "Arun P.", role: "Divemaster", notLinked: true },
        ]}
      />
    ),
    roles: (
      <ListBoard
        id="roles-board"
        title="Settings · Roles"
        columns={["Person", "Role", "Sees revenue"]}
        rows={[
          { id: "1", cells: ["Nok C.", "Manager", ok("Yes")] },
          { id: "2", cells: ["Mai S.", "Head Instructor", plain("No")] },
          { id: "3", cells: ["Carlos R.", "Instructor", plain("No")] },
          { id: "4", cells: ["Somchai K.", "Pilot", plain("No")] },
        ]}
        actions={[{ label: "let Head Instructors see revenue", patch: { "2": ["Mai S.", "Head Instructor", ok("Yes")] }, result: "Applied to reports, dashboards and Copilot answers." }]}
      />
    ),
    fees: (
      <StatBoard
        id="fees-board"
        title="Fees · December"
        views={[
          { label: "Statement", list: [{ text: "Mai S. · 22 sessions", badge: { tone: "success", text: "฿26,900" } }, { text: "Carlos R. · 19 sessions", badge: { tone: "success", text: "฿20,300" } }, { text: "Arun P. · 24 sessions, 1 missing rate", badge: { tone: "warning", text: "฿13,800" } }], note: "The Snorkel Tour on 12 Dec has no rate. It is flagged, not paid as zero." },
          { label: "Rules", list: [{ text: "Mai S. · ฿900 per session + ฿100 per hour bonus" }, { text: "Carlos R. · ฿350 per hour" }, { text: "Arun P. · ฿600 per session" }] },
        ]}
      />
    ),
    self: (
      <StatBoard
        id="my-day"
        title="Carlos R. · My profile"
        views={[{ label: "My day", tiles: [["Hours this month", "58"], ["Sessions today", "2"]], list: [{ text: "09:00 · Discover Scuba (pool) · 6 of 6" }, { text: "13:00 · Open Water, day 2 theory · 4 of 6" }], note: "Calendar feed on. The link can be changed at any time." }]}
      />
    ),
  },

  "customers-participants": {
    hero: (
      <StatBoard
        id="customer"
        title="Anna K."
        meta="Returning customer · Demo Dive Co."
        views={[
          { label: "Profile", tiles: [["Bookings", "3"], ["Credit", "฿1,800"], ["Level", "Advanced"]], list: [{ text: "Wetsuit M · BCD M · fins 39 · weights 6 kg" }, { text: "Waiver signed 18 Dec", badge: { tone: "success", text: "Valid" } }, { text: "Advanced Open Water, verified by Mai S.", badge: { tone: "info", text: "Verified" } }] },
          { label: "Bookings", list: [{ text: "19 Dec · 2-Tank Morning", badge: { tone: "success", text: "Paid" } }, { text: "14 Jun · Advanced Adventure, 3 dives", badge: { tone: "success", text: "Paid" } }, { text: "2 Feb · Open Water Diver Course", badge: { tone: "success", text: "Paid" } }] },
          { label: "Notes", list: [{ text: "Brings her own mask. Prefers morning boats." }], note: "Nok C. (Manager) · 14 Jun" },
        ]}
      />
    ),
    waivers: (
      <ListBoard
        id="waiver-board"
        title="2-Tank Morning · waivers"
        columns={["Participant", "Medical", "Waiver"]}
        rows={[
          { id: "1", cells: ["Anna K.", "Nothing to note", ok("Signed")] },
          { id: "2", cells: ["Tom H.", "Doctor's note on file", ok("Signed")] },
          { id: "3", cells: ["Lena H.", "—", warn("Pending")] },
        ]}
        actions={[{ label: "Lena signs at the desk", patch: { "3": ["Lena H.", "Nothing to note", ok("Signed")] }, result: "Everyone on the boat has signed." }]}
      />
    ),
    levels: (
      <ListBoard
        id="levels-board"
        title="Deep dive · who can join"
        meta="Requires Advanced Open Water"
        columns={["Participant", "Level on record", "Check"]}
        rows={[
          { id: "1", cells: ["Anna K.", "Advanced, verified", ok("Meets level")] },
          { id: "2", cells: ["Tom H.", "Open Water, verified", bad("Below level")] },
          { id: "3", cells: ["Marco T.", "Rescue Diver, verified", ok("Meets level")] },
        ]}
      />
    ),
    walkins: (
      <FlowDemo
        id="walk-in"
        title="Walk-in registration"
        steps={[
          { label: "Scan", title: "A guest opens the form on their phone", rows: [["Opened from", "Code at the front desk"], ["Email", "anna.k@example.com"]] },
          { label: "Match", title: "Existing customer found", badge: { tone: "info", text: "Returning" }, rows: [["Name", "Anna K."], ["Sizes on file", "M · M · 39"]] },
          { label: "Ready", title: "Added to today's list", badge: { tone: "success", text: "Ready" }, note: "No second record, and no sizes to ask for again." },
        ]}
      />
    ),
  },
};
