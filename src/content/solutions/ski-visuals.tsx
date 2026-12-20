// Demos on the ski playbook pages, by page slug and section id. One fictional
// Saturday at one fictional school runs through all five.
import type { Visuals } from "@/components/site/DesignPage";
import { FlowDemo, ListBoard, StatBoard, type AssignSession, type Cell, type FlowStep } from "@/components/widgets/Boards";
import { Checklist } from "@/components/widgets/Checklist";
import { EstimateCard } from "@/components/widgets/Estimates";
import { LiveAssign, LiveSeats } from "@/components/widgets/live";
import { SeatSync } from "@/components/widgets/Sales";
import { CopilotStory, McpTranscript, type StoryAction } from "@/components/widgets/Stories";

const ok = (text: string): Cell => ({ text, tone: "success" });
const warn = (text: string): Cell => ({ text, tone: "warning" });

const STAFF_LOG = [
  { time: "07:41", who: "Staff" as const, text: "Marc (Desk Manager) assigned Sofia B. to Adult Ski Group · Level 1" },
  { time: "07:32", who: "Staff" as const, text: "Marc (Desk Manager) opened the register" },
];
const MOVE_PRIVATE: StoryAction = {
  id: "move",
  tool: "reschedule_session",
  risk: "medium",
  rows: [
    ["Session", "Private · 3 h · Martin family"],
    ["From", "Sat 19 Dec 09:30–12:30"],
    ["To", "Sat 19 Dec 12:30–15:30"],
  ],
  done: "Private moved to 12:30. Léa D. is free then.",
  log: "reschedule_session · Private · Martin family → 12:30 · confirmed by Marc (Desk Manager)",
};

/* ---------- The morning, 07:30 to 09:30 ---------- */
const morning = (label: string, title: string, note: string, kids: number, adults: number, snow: number): FlowStep => ({
  label,
  title,
  note,
  rows: [
    ["Kids Group · Level 2 · Léa D.", `${kids}/8`],
    ["Adult Ski Group · Level 1 · Sofia B.", `${adults}/8`],
    ["Adult Snowboard Beginners · Jonas K.", `${snow}/8`],
    ["Private · 3 h · Martin family", "No instructor"],
  ],
});

/** What the morning board starts with. The Martin private is the one to fill. */
const MORNING_SESSIONS: AssignSession[] = [
  { id: "k2", title: "Kids Group · Level 2", from: 9.5, to: 12, staff: "lea" },
  { id: "a1", title: "Adult Ski Group · Level 1", from: 9.5, to: 12, staff: "sofia" },
  { id: "priv", title: "Private · 3 h (asks for French)", from: 9.5, to: 12.5, staff: null },
  { id: "k1", title: "Kids Group · Level 1", from: 13.5, to: 16, staff: "tom" },
];

export const skiVisuals: Record<string, Visuals> = {
  playbook: {
    hero: (
      <ListBoard
        id="today"
        title="Today · Médran meeting point"
        meta="Sat 19 Dec · 09:30"
        columns={["Group", "Booked", "Instructor"]}
        rows={[
          { id: "k2", cells: ["Kids Group · Level 2", "7/8", "Léa D. · FR, EN"] },
          { id: "a1", cells: ["Adult Ski Group · Level 1", "6/8", "Sofia B. · IT, EN"] },
          { id: "sb", cells: ["Adult Snowboard Beginners", "2/8", "Jonas K. · DE, EN"] },
          { id: "pr", cells: ["Private · 3 h", "2/2", warn("No instructor")] },
        ]}
      />
    ),
    day: (
      <FlowDemo
        id="saturday"
        title="Demo Ski School · Sat 19 Dec"
        meta="Europe/Zurich"
        steps={[
          { label: "22:14 Fri", title: "Booking after close", badge: { tone: "success", text: "Confirmed" }, rows: [["Order", "#2191 · Martin family"], ["Product", "Private · 3 h · 2 pupils"], ["Origin", "Website"], ["Note", "“Any time Saturday. French-speaking instructor please.”"], ["Paid", "CHF 285.00 deposit"]], note: "The desk is shut. The booking lands on Saturday's plan straight away." },
          { label: "07:30", title: "Board check", badge: { tone: "warning", text: "1 open" }, rows: [["Kids Group · Level 2", "7/8 · Léa D."], ["Adult Ski Group · Level 1", "6/8 · Sofia B."], ["Private · 3 h", "2/2 · no instructor"]], note: "Marc, the desk manager, opens the day. One session has no instructor yet." },
          { label: "08:10", title: "Copilot fix", badge: { tone: "info", text: "Waiting for Marc" }, rows: [["Proposal", "Move the private to 12:30"], ["Why", "Léa D. speaks French and is free then"]], note: "Try it in the AI section further down: the move waits for a confirm." },
          { label: "08:45", title: "Desk rush", rows: [["Desk sale", "2 × Snowboard Beginners, CHF 480"], ["Rental", "2 × helmet, CHF 60"], ["Website shows", "4 seats left, was 6"]], note: "Walk-ins buy places against the same sessions the website sells." },
          { label: "16:30", title: "Close", badge: { tone: "success", text: "Register closed" }, rows: [["Website", "14 orders · CHF 3,420"], ["Desk", "11 orders · CHF 2,140"], ["Partner hotels", "3 orders · CHF 570"], ["Total", "28 orders · CHF 6,130"]], note: "Revenue by origin. Instructor fees come from the sessions taught." },
        ]}
      />
    ),
    numbers: (
      <EstimateCard
        id="no-show"
        title="No-show cost per season"
        inputs={[
          { key: "bookings", label: "Bookings per week", min: 10, max: 1000, step: 5, value: 120 },
          { key: "value", label: "Average booking value (CHF)", min: 20, max: 800, step: 5, value: 95 },
          { key: "rate", label: "No-show rate (%)", min: 0, max: 25, step: 0.5, value: 6 },
          { key: "weeks", label: "Operating weeks", min: 4, max: 52, step: 1, value: 30 },
        ]}
        results={[{ formula: "noShow", label: "Revenue tied up in no-shows per season", prefix: "CHF " }]}
        how="Bookings × weeks × no-show rate × value. Deposits and reminders reduce the cost; they don't remove it."
        source="ski-playbook"
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="What needs attention this morning?"
        tools={["list_today_sessions", "get_staff_member"]}
        answer="The 09:30 Private · 3 h for the Martin family has no instructor. Their note asks for French. Léa D. is your French speaker, but she teaches Kids Group · Level 2 until 12:00. The note says any time Saturday works, so I can move the private to 12:30. Assigning Léa stays with you."
        actions={[MOVE_PRIVATE]}
        log={STAFF_LOG}
        time="08:10"
      >
        <McpTranscript
          lines={[
            { who: "You", text: "Who's at the Médran meeting point at 09:30?" },
            { who: "Tool", text: 'list_today_sessions(date="2026-12-19")' },
            { who: "Assistant", text: "Kids Group · Level 2 with Léa D.: 7 of 8 places booked, 1 left." },
          ]}
          note="Staff role, revocable, on the Grow and Scale plans."
        />
      </CopilotStory>
    ),
    checklist: (
      <Checklist
        id="pre-season"
        title="Pre-season checklist"
        groups={[
          { title: "Sell", items: ["Winter season set up in the catalogue, with lesson products and dated course variants", "Booking widget on your own website, with deposit or full payment chosen", "Partner hotels set up with their commission rule", "Desk register tested with a walk-in sale and a close"] },
          { title: "Run", items: ["Minimum level set on every group product that needs one", "Every instructor invited, with their languages on their profile", "A standard week built once, then cloned forward", "Fee groups set, so no session is missing a rate"] },
          { title: "Keep", items: ["Waiver written, with a medical questionnaire and conditional questions for children", "Cancellation and change terms on the booking page", "Staff roles set, including who may see revenue", "Your public facts checked: levels, ages, meeting points, languages"] },
        ]}
      />
    ),
  },

  "multi-channel-sales": {
    hero: (
      <ListBoard
        id="new-orders"
        title="New orders · Fri 18 Dec"
        columns={["Order", "Lesson", "Origin", "Paid"]}
        rows={[
          { id: "2191", cells: [{ text: "#2191", mono: true }, "Private · 3 h · Sat 09:30", { text: "Website", tone: "info" }, "CHF 285 deposit"] },
          { id: "2188", cells: [{ text: "#2188", mono: true }, "Kids Group · Level 2", "Phone", "CHF 95"] },
          { id: "2187", cells: [{ text: "#2187", mono: true }, "Kids Group · Level 1", { text: "Hotel", tone: "ai" }, "CHF 95"] },
        ]}
        footer="#2191 arrived at 22:14, with the desk shut."
      />
    ),
    report: (
      <StatBoard
        id="by-channel"
        title="Reports · Sales by channel"
        meta="Last 4 weeks"
        views={[
          { label: "Channels", barsTitle: "Share of revenue", bars: [{ label: "Website", value: "CHF 41,280", share: 52 }, { label: "Desk & phone", value: "CHF 30,160", share: 38 }, { label: "Partners", value: "CHF 7,940", share: 10 }] },
          { label: "Time of day", tiles: [["Desk open", "59%"], ["Desk closed", "41%"]], note: "Website orders placed between 18:00 and 08:00, while the desk was closed." },
        ]}
      />
    ),
    desk: (
      <SeatSync
        id="sync"
        title="Register · Desk 1 ⇄ demoskischool.ch"
        session="Adult Snowboard Beginners"
        when="Sat 19 Dec · 09:30–12:30"
        price={240}
        symbol="CHF "
        max={8}
        booked={2}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 seats" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 seat" },
        ]}
      />
    ),
    partners: (
      <SeatSync
        id="partner-sync"
        title="Kids Group · Level 1 · Tom R."
        session="Kids Group · Level 1"
        when="Sat 19 Dec · 13:30–16:00 · Médran"
        price={95}
        symbol="CHF "
        max={8}
        booked={5}
        channels={[
          { name: "Partner: Hotel Alpenrose", seats: 1, button: "Simulate partner booking · 1 child", commission: 10 },
          { name: "Front desk", seats: 1, button: "Sell 1 at the desk" },
        ]}
        soon="Online marketplaces"
        footer="Your staff record partner bookings. The commission is kept for the month-end statement."
      />
    ),
    numbers: (
      <EstimateCard
        id="commission"
        title="Commission kept per year"
        inputs={[
          { key: "bookings", label: "Direct bookings per month", min: 20, max: 2000, step: 10, value: 320 },
          { key: "value", label: "Average booking value (CHF)", min: 20, max: 1000, step: 5, value: 95 },
          { key: "fee", label: "Fee a commission-based platform would charge (%)", min: 1, max: 25, step: 0.5, value: 6 },
        ]}
        results={[{ formula: "commission", label: "Kept per year with RidgeHQ", prefix: "CHF " }]}
        how="Bookings × value × fee × 12 months. Payment processor fees apply on any platform and are not included."
        link={{ label: "Revenue leakage calculator", href: "/tools/revenue-leakage-calculator" }}
        source="ski-multi-channel"
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="How did we sell over the last 4 weeks, by channel? And put this afternoon's Kids Group · Level 1 on the website."
        tools={["summarize_revenue", "get_partner_commission_summary", "check_availability", "toggle_ecommerce_visibility"]}
        answer="Website 52% (CHF 41,280), desk and phone 38%, partners 10% with CHF 794 commission owed. The 13:30 Kids Group · Level 1 had 3 free places but was hidden; it now shows on your website."
        log={[{ time: "08:21", who: "AI", text: "toggle_ecommerce_visibility · Kids Group · Level 1 · Sat 13:30 → visible" }, ...STAFF_LOG]}
        time="08:21"
      />
    ),
    checklist: (
      <Checklist
        id="channels-checklist"
        title="Channel checklist"
        groups={[
          { title: "Catalogue", items: ["Winter season and lesson products set up, with dated course variants", "Minimum level set where a group needs one"] },
          { title: "Desk", items: ["Register opened, a test sale made and the day closed", "QR walk-in code printed for the queue and the meeting point"] },
          { title: "Website", items: ["Booking widget embedded on your domain, deposit rule chosen", "Online payments connected, a test booking paid and refunded", "Every session you want sold online marked visible"] },
          { title: "Partners", items: ["Partner hotels added with their commission rule", "Settlement date agreed for monthly partner statements"] },
        ]}
      />
    ),
  },

  "morning-assignment": {
    hero: (
      <ListBoard
        id="hero-roster"
        title="Léa's phone · Kids Group · Level 2"
        meta="09:30 · Médran · Léa D. · 8/8, 3 shown"
        columns={["Pupil", "Age", "Level"]}
        rows={[
          { id: "noah", cells: ["Noah M.", "7", "Level 2"] },
          { id: "emma", cells: ["Emma K.", "8", "Level 2"] },
          { id: "luca", cells: ["Luca B.", "6", "Level 2"] },
        ]}
      />
    ),
    morning: (
      <FlowDemo
        id="timeline"
        title="Planner · by instructor · Sat 19 Dec"
        meta="Europe/Zurich"
        steps={[
          morning("07:30", "Board check", "Three groups are assigned. The Martin private, booked online at 22:14, has no instructor.", 7, 5, 2),
          morning("08:00", "First walk-ins", "A family registers with the QR code while queuing; the desk sells them a place in Adult Ski Group · Level 1.", 7, 6, 2),
          morning("08:45", "Desk rush", "Kids Group · Level 2 sells its last place. The website shows it full at the same moment.", 8, 6, 4),
          morning("09:00", "Rosters out", "Instructors open their rosters on their phones. Two waivers in Kids Group · Level 2 still need a signature.", 8, 6, 4),
          morning("09:30", "Groups leave", "Three groups leave with their instructor. The private still needs one: find out who, on the assignment board below.", 8, 6, 4),
        ]}
      />
    ),
    capacity: (
      <EstimateCard
        id="group-places"
        title="Group places per morning"
        inputs={[
          { key: "staff", label: "Instructors on shift", min: 1, max: 80, step: 1, value: 12 },
          { key: "pupils", label: "Max pupils per group", min: 2, max: 14, step: 1, value: 8 },
          { key: "privates", label: "Instructors on privates (%)", min: 0, max: 100, step: 5, value: 25 },
          { key: "price", label: "Group place price (CHF)", min: 20, max: 300, step: 5, value: 95 },
        ]}
        results={[
          { formula: "groupPlaces", label: "Group places per morning" },
          { formula: "groupRevenue", label: "Group revenue if full", prefix: "CHF " },
        ]}
        how="Instructors left for groups (rounded to whole people) × pupils per group."
        source="ski-morning"
      />
    ),
    board: (
      <LiveAssign
        id="assign"
        title="Assignments · Sat 19 Dec"
        move={{ action: "move", from: 12.5, to: 15.5 }}
        sessions={MORNING_SESSIONS}
        staff={[
          { id: "lea", name: "Léa D.", role: "FR · EN" },
          { id: "sofia", name: "Sofia B.", role: "IT · EN" },
          { id: "tom", name: "Tom R.", role: "EN · DE" },
        ]}
        footer="Languages come from each instructor's profile."
      />
    ),
    rosters: (
      <ListBoard
        id="roster"
        title="Roster · Kids Group · Level 2"
        meta="Sat 19 Dec · 09:30–12:00 · Médran · Léa D."
        columns={["Pupil", "Age", "Level", "Waiver"]}
        rows={(
          [
            ["Noah M.", "7", true],
            ["Emma K.", "8", true],
            ["Luca B.", "6", false],
            ["Mia S.", "9", true],
            ["Leon W.", "7", true],
            ["Chloé R.", "8", false],
            ["Arthur P.", "7", true],
            ["Ines T.", "8", true],
          ] as const
        ).map(([name, age, signed]) => ({ id: name, cells: [name, age, "Level 2", signed ? ok("Signed") : warn("To sign")], tags: [signed ? "Signed" : "To sign"] }))}
        filters={["Signed", "To sign"]}
        filterLabel="Waiver"
        footer="8 of 8 booked · 2 waivers to sign at the meeting point."
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="Who can take the Martin private?"
        tools={["list_today_sessions", "get_staff_member", "search_customers"]}
        answer="At 09:30 only Tom R. is free, and he doesn't speak French, which the family asked for. Léa D. speaks French and is free after 12:00. Their note says any time Saturday, so I can move the private to 12:30–15:30. The assignment stays with you."
        actions={[MOVE_PRIVATE]}
        log={STAFF_LOG}
        time="08:10"
      />
    ),
    checklist: (
      <Checklist
        id="morning-checklist"
        title="Morning checklist"
        groups={[
          { title: "The night before", items: ["Tomorrow's sessions without an instructor reviewed", "Booking notes read for language and level requests", "Tomorrow's rosters checked for levels"] },
          { title: "At opening, 07:30", items: ["Register opened before the queue arrives", "Every group assigned, no session left empty",
            "Walk-in QR code out at the counter"] },
          { title: "Before groups leave, 09:15", items: ["Rosters printed or open on instructors' phones", "Unsigned waivers chased at the meeting point", "Walk-ins added to the roster before departure"] },
        ]}
      />
    ),
  },

  "no-shows": {
    hero: (
      <ListBoard
        id="running-group"
        title="Kids Group · Level 2 · 09:30"
        meta="Médran · 1 place empty"
        columns={["Pupil", "Paid", "Attendance"]}
        rows={[
          { id: "noah", cells: ["Noah K.", "CHF 95", ok("Present")] },
          { id: "lina", cells: ["Lina S.", "CHF 95", ok("Present")] },
          { id: "hugo", cells: ["Hugo P.", "CHF 95", { text: "Absent", tone: "danger" }] },
        ]}
        footer="The group runs either way. Paid up front, the school keeps the revenue."
      />
    ),
    moments: (
      <FlowDemo
        id="five-moments"
        title="Order #SK-2291 · Moreau family"
        steps={[
          { label: "16 Dec 21:40", title: "Booked", badge: { tone: "success", text: "Confirmed" }, rows: [["Product", "Kids Group · Level 2 · Sat 09:30"], ["Participants", "Emma and Louis"], ["Paid", "CHF 190.00 online"], ["Policy", "100% refund ≥ 72 h · 50% ≥ 24 h · none after"]] },
          { label: "18 Dec 09:30", title: "Reminder", badge: { tone: "info", text: "Sent" }, rows: [["Email", "Session reminder, about 24 h before"], ["Waivers", "Emma and Louis signed"]] },
          { label: "18 Dec 18:05", title: "Cancels", badge: { tone: "warning", text: "Credit note" }, rows: [["Notice", "15 h 25 min before start"], ["Policy tier", "Under 24 h, no refund"], ["Credit note", "CN-0412 · CHF 0.00 refunded"], ["Places", "0 → 2 free on every channel"]], note: "The paid order isn't rewritten, so the daily close still reconciles." },
          { label: "19 Dec 08:40", title: "Resold", badge: { tone: "success", text: "CHF 95" }, rows: [["Sold at", "Desk 1 · walk-in"], ["Level", "Level 2, asked at the desk"], ["Places left", "1"]] },
          { label: "19 Dec 09:35", title: "Roster", rows: [["Zoé F.", "Present · walk-in 08:40"], ["Noah K.", "Present"], ["Lina S.", "Present"], ["Hugo P.", "Absent"]], note: "Attendance is marked at the meeting point." },
        ]}
      />
    ),
    numbers: (
      <EstimateCard
        id="empty-places"
        title="Empty-place cost"
        inputs={[
          { key: "bookings", label: "Lesson bookings per week", min: 10, max: 2000, step: 5, value: 120 },
          { key: "value", label: "Average price per place (CHF)", min: 20, max: 600, step: 5, value: 95 },
          { key: "rate", label: "No-show rate (%)", min: 0, max: 25, step: 0.5, value: 6 },
          { key: "weeks", label: "Season length (weeks)", min: 4, max: 52, step: 1, value: 30 },
          { key: "resell", label: "Share of freed places you resell (%)", min: 0, max: 100, step: 5, value: 30 },
        ]}
        results={[
          { formula: "emptyPlaces", label: "Empty places per season" },
          { formula: "noShow", label: "Revenue those places represent", prefix: "CHF " },
          { formula: "resold", label: "Back if you resell that share", prefix: "CHF " },
        ]}
        how="Places = bookings × weeks × rate. Revenue = places × price. Back = revenue × resell share."
        source="ski-no-shows"
      />
    ),
    commit: (
      <ListBoard
        id="policy"
        title="Settings · Cancellation policies"
        meta="Winter groups · used by 6 products"
        columns={["Notice", "Refund", "Admin fee", "Reschedule"]}
        rows={[
          { id: "72", cells: ["72 h or more", "100%", "0%", ok("Allowed")] },
          { id: "24", cells: ["24 h or more", "50%", "0%", ok("Allowed")] },
          { id: "0", cells: ["Under 24 h", "0%", "—", { text: "No", tone: "neutral" }] },
        ]}
        footer="Shown to the buyer at checkout. Applied when a booking is cancelled."
      />
    ),
    resell: (
      <LiveSeats
        id="resell-sync"
        title="Desk 1 ⇄ demoskischool.ch"
        session="Kids Group · Level 2"
        when="Sat 19 Dec · 09:30–12:00 · Médran"
        price={95}
        symbol="CHF "
        max={8}
        booked={8}
        free={{ action: "cancel", seats: 2 }}
        channels={[
          { name: "Front desk", seats: 1, button: "Simulate desk sale · 1 place" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 place" },
        ]}
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        question="Mrs Moreau just called: cancel tomorrow's Kids Group for Emma and Louis."
        tools={["search_customers", "check_availability"]}
        answer="Found order #SK-2291 (Emma and Louis, Kids Group · Level 2, Sat 09:30, paid CHF 190). Notice is under 24 h, so your Winter groups policy gives no refund. Cancelling frees 2 places on the session."
        actions={[
          {
            id: "cancel",
            tool: "cancel_booking",
            risk: "high",
            rows: [
              ["Order", "#SK-2291"],
              ["Places freed", "2 · Kids Group · Level 2"],
              ["Refund", "CHF 0.00 (policy: under 24 h)"],
              ["Undo", "Not possible"],
            ],
            done: "Booking cancelled. 2 places are back on sale.",
            log: "cancel_booking · #SK-2291 · 2 places freed · confirmed by Marc (Manager)",
          },
        ]}
        log={[{ time: "16:30", who: "Staff", text: "Marc (Manager) closed the register" }]}
        time="18:06"
      >
        <McpTranscript
          lines={[
            { who: "You", text: "Any places on Sunday's Level 2 group?" },
            { who: "Tool", text: 'check_availability(session="Kids Group · Level 2")' },
            { who: "Assistant", text: "Sold out for Sunday. I can't cancel bookings from here; ask in RidgeHQ." },
          ]}
          note="Staff role, revocable, on the Grow and Scale plans."
        />
      </CopilotStory>
    ),
    checklist: (
      <Checklist
        id="no-show-checklist"
        title="No-show checklist"
        groups={[
          { title: "Before the season", items: ["Write a cancellation policy with clear notice tiers", "Decide: deposit or full payment for groups", "Ask for the level only where the class needs it", "One availability for desk, website and agents"] },
          { title: "The day before", items: ["Reminder out to every confirmed booking", "Unsigned waivers chased or captured at the desk", "Cancellations processed straight away, not at close", "Freed places checked as back on sale"] },
          { title: "On the morning", items: ["Desk sells walk-ins into freed group places first", "Rosters printed with levels", "Attendance marked at the meeting point", "Absences noted on the booking for next season"] },
        ]}
      />
    ),
  },

  "ai-ready": {
    "self-check": (
      <Checklist
        id="answers"
        title="Assistant answer check"
        unit="answers right"
        printable={false}
        groups={["Assistant 1", "Assistant 2", "Assistant 3"].map((title) => ({
          title,
          items: [
            "Which ski school in [your resort] teaches children aged 6 in English?",
            "Where is the meeting point for [your school]'s kids' group lessons, and what time do they start?",
            "Can I book a private ski lesson with [your school] online for this Saturday?",
          ],
        }))}
      />
    ),
    stations: (
      <Checklist
        id="station-check"
        title="Your score"
        unit="ticked"
        printable={false}
        levels={["Valley station", "Station 2", "Mid-station", "Station 4", "Summit"]}
        groups={[
          { title: "1 — Your facts are public and consistent", items: ["Levels, ages, meeting points and lesson times are written out on your own site, not only in a PDF", "Languages and prices match everywhere you're listed"] },
          { title: "2 — A guest can book where the answer sends them", hint: "RidgeHQ: booking widget", items: ["Live places are bookable on your own website, at any hour", "The booking form asks for the child's level where the class needs it"] },
          { title: "3 — One record of the day", hint: "RidgeHQ: one operational core", items: ["Bookings, instructors, rosters and payments live in one system, not five spreadsheets"] },
          { title: "4 — AI proposes, a person confirms", hint: "RidgeHQ: confirm cards and logs", items: ["Any AI change to your schedule waits for a staff confirm", "Every AI action is logged with who confirmed it"] },
          { title: "5 — Your own assistant can read your day", hint: "RidgeHQ: MCP, on Grow and Scale", items: ["You can ask Claude or ChatGPT about today's sessions with a scoped, revocable token"] },
        ]}
      />
    ),
    ai: (
      <CopilotStory
        id="copilot"
        stacked
        question="What needs attention this morning?"
        tools={["list_today_sessions", "list_gear_availability"]}
        answer="Two things. Helmet Kids S #KH-08 passed its check date on 15 Dec but still shows as available; spare #KH-11 is serviced and free. And the 09:30 Martin private has no French-speaking instructor. Léa D. is free from 12:30, and their note says any time Saturday."
        actions={[
          {
            id: "block",
            tool: "block_gear_for_maintenance",
            risk: "medium",
            rows: [
              ["Unit", "Helmet Kids S #KH-08"],
              ["Reason", "Check date passed"],
              ["Until", "22 Dec 2026"],
            ],
            done: "#KH-08 is out of service until 22 Dec.",
            log: "block_gear_for_maintenance · Helmet Kids S #KH-08 · confirmed by Marc (Desk Manager)",
          },
          MOVE_PRIVATE,
        ]}
        log={[{ time: "08:12", who: "MCP", text: "Token “Ops-Claude” ran list_today_sessions · Staff role" }, ...STAFF_LOG]}
        time="08:15"
      />
    ),
    mcp: (
      <McpTranscript
        lines={[
          { who: "You", text: "How many on tomorrow's Kids Group · Level 2, and who still has to sign a waiver?" },
          { who: "Tool", text: 'list_today_sessions(date="2026-12-20")' },
          { who: "Tool", text: 'check_availability(session="Kids Group · Level 2")' },
          { who: "Assistant", text: "All 8 places booked for day 2 of the course. 2 waivers not signed yet: Luca B. and Chloé R." },
        ]}
        note="Token “Ops-Claude” · Staff role · revocable"
      />
    ),
    checklist: (
      <Checklist
        id="facts-checklist"
        title="Facts on your website"
        unit="published"
        groups={[
          { title: "Lessons", items: ["Levels explained, with what a child must already do", "Minimum age per lesson type", "Group size and private options"] },
          { title: "The day", items: ["Meeting points, by name, with how to find them", "Morning and afternoon lesson times", "Whether lift passes are included (usually not)"] },
          { title: "Booking", items: ["Languages taught, as plain words", "Prices in your currency, with what's included", "Cancellation and change terms"] },
        ]}
      />
    ),
  },
};
