// Product demos on the industry pages, by page slug and section id. Every
// business, person and number is fictional; every widget says "Demo data".
import Link from "next/link";
import type { Visuals } from "@/components/site/DesignPage";
import { AssignBoard, ListBoard, NightsBoard, type BoardRow, type Cell } from "@/components/widgets/Boards";
import { EstimateCard, type EstimateInput } from "@/components/widgets/Estimates";
import type { PlannerCalendar } from "@/components/widgets/EventPlanner";
import { LiveGear, LivePlanner } from "@/components/widgets/live";
import { PriceBuilder, SeatSync } from "@/components/widgets/Sales";
import { ConditionsBoard, CopilotStory, McpTranscript } from "@/components/widgets/Stories";
import { bikeRentalToursDemo } from "./demos/bike-rental-tours";
import { boatRentalCoursesDemo } from "./demos/boat-rental-courses";
import { diveCentersDemo } from "./demos/dive-centers";
import { diveResortsDemo } from "./demos/dive-resorts";
import { kayakRentalToursDemo } from "./demos/kayak-rental-tours";
import { kitesurfSchoolsDemo } from "./demos/kitesurf-schools";
import { outdoorWhitewaterDemo } from "./demos/outdoor-whitewater";
import { sailingSchoolsDemo } from "./demos/sailing-schools";
import { skiSchoolsDemo } from "./demos/ski-schools";
import { surfCampsDemo } from "./demos/surf-camps";
import { surfSchoolsDemo } from "./demos/surf-schools";
import type { IndustryDemo } from "./demos/types";
import { windsurfSchoolsDemo } from "./demos/windsurf-schools";

const planner = (d: IndustryDemo) => <LivePlanner id="planner" {...d.planner!} />;
const gear = (d: IndustryDemo) => <LiveGear id="gear" {...d.gear!} />;
const conditions = (d: IndustryDemo, message?: { to: string; text: string }) => (
  <ConditionsBoard id="conditions" {...d.conditions!} layer={d.conditions!.layers[0]} message={message} />
);
const rooms = (d: IndustryDemo, request: { label: string; from: number; nights: number }) => (
  <NightsBoard id="rooms" title="Accommodations · Room calendar" {...d.rooms!} request={request} />
);
const copilot = (d: IndustryDemo) => (
  <CopilotStory id="copilot" {...d.story}>
    <McpTranscript
      lines={d.mcp}
      note={
        <>
          A revocable token with a staff role, on the Grow and Scale plans.{" "}
          <Link href="/docs" className="font-semibold text-white underline underline-offset-4">
            MCP guide
          </Link>
        </>
      }
    />
  </CopilotStory>
);

/** Bookings × value × no-show rate × weeks. */
function noShow(slug: string, symbol: string, v: { bookings?: number; value: number; min: number; max: number; step: number; rate?: number; weeks?: number; what?: string }) {
  const inputs: EstimateInput[] = [
    { key: "bookings", label: "Bookings per week", min: 5, max: 600, step: 5, value: v.bookings ?? 120 },
    { key: "value", label: `Average booking value (${symbol})`, min: v.min, max: v.max, step: v.step, value: v.value },
    { key: "rate", label: "No-show rate (%)", min: 1, max: 25, step: 0.5, value: v.rate ?? 6 },
    { key: "weeks", label: "Operating weeks per season", min: 4, max: 52, step: 1, value: v.weeks ?? 30 },
  ];
  return (
    <EstimateCard
      id="no-show"
      title="No-show cost per season"
      inputs={inputs}
      results={[{ formula: "noShow", label: "Revenue lost to no-shows per season", prefix: symbol }]}
      how="Bookings × weeks × no-show rate × value."
      link={{ label: "Full calculator", href: "/tools/no-show-cost-calculator" }}
      source={slug}
    />
  );
}

const WEEKEND = [
  { short: "Fri 18", long: "Friday, 18 Dec 2026" },
  { short: "Sat 19", long: "Saturday, 19 Dec 2026" },
  { short: "Sun 20", long: "Sunday, 20 Dec 2026" },
];
const ok = (text: string): Cell => ({ text, tone: "success" });
const info = (text: string): Cell => ({ text, tone: "info" });
const warn = (text: string): Cell => ({ text, tone: "warning" });
const bad = (text: string): Cell => ({ text, tone: "danger" });

/* ---------- Kayak ---------- */
const KAYAK: PlannerCalendar[] = [
  { name: "Guided tours", color: "#1565d8", sessions: [{ id: "sunrise", title: "Winter Sunrise Paddle", day: 1, from: 8, to: 10, booked: 10, max: 12, staff: "Nika V.", status: "Scheduled" }] },
  { name: "Kayak hire", color: "#0891b2", sessions: [{ id: "hire", title: "Hire window · kayaks & SUPs", day: 1, from: 10, to: 15.5, booked: 14, max: 40, staff: "Luka (Dock)", status: "Active" }] },
  { name: "SUP tours", color: "#f97316", sessions: [{ id: "sup", title: "Sunset SUP Tour", day: 1, from: 15, to: 16.5, booked: 6, max: 8, staff: "Nika V.", status: "Scheduled", flag: "Wind 14 kn" }] },
  { name: "Trips · Trailer T1", color: "#7c3aed", sessions: [{ id: "trailer", title: "Trip · Mlino launch", day: 1, from: 8, to: 10.5, booked: 12, max: 12, staff: "Matej (driver)", status: "Scheduled" }] },
];
/* ---------- Rafting ---------- */
const RAFT: PlannerCalendar[] = [
  { name: "Rafting", color: "#1565d8", sessions: [{ id: "raft", title: "Rafting Shivpuri → Rishikesh", day: 1, from: 9, to: 12.5, booked: 32, max: 40, staff: "Arjun N. + 4 guides", status: "Scheduled" }] },
  { name: "Combos", color: "#f97316", sessions: [{ id: "combo", title: "Cliff-jump + Rafting Combo", day: 1, from: 13.5, to: 17, booked: 18, max: 24, staff: "Dev P. + 2 guides", status: "Scheduled" }] },
  { name: "Kayak school", color: "#16a34a", sessions: [{ id: "kayak", title: "Kayak Intro (flat water)", day: 1, from: 10, to: 12, booked: 4, max: 4, staff: "Unassigned", status: "Scheduled", flag: "Wind 17 kn" }] },
  { name: "Trips · Jeep J2", color: "#7c3aed", sessions: [{ id: "trip", title: "Trip · Shivpuri put-in", day: 1, from: 8.25, to: 12.75, booked: 10, max: 10, staff: "Ravi S. (driver)", status: "Scheduled" }] },
];
/* ---------- Charters ---------- */
const CHARTER: PlannerCalendar[] = [
  { name: "Skipper course", color: "#b5179e", sessions: [{ id: "course", title: "Skipper Licence Course · Day 1", day: 1, from: 9, to: 16, booked: 6, max: 6, staff: "Ante M.", status: "Active" }] },
  {
    name: "RIB “Adria 2”",
    color: "#f97316",
    sessions: [
      { id: "rib-am", title: "RIB Charter · half day", day: 1, from: 9, to: 13, booked: 1, max: 1, staff: "Bareboat · Cat. B", status: "Active" },
      { id: "rib-pm", title: "RIB Charter · afternoon", day: 1, from: 13.5, to: 16.5, booked: 1, max: 1, staff: "Bareboat · Cat. C", status: "Scheduled", flag: "Wind 26 kn" },
    ],
  },
  { name: "Yacht “Lastavica”", color: "#1565d8", sessions: [{ id: "yacht", title: "Yacht Day Charter (with skipper)", day: 1, from: 10, to: 16, booked: 4, max: 8, staff: "Luka R.", status: "Scheduled" }] },
];

const row = (id: string, cells: Cell[], ...tags: string[]): BoardRow => ({ id, cells, tags });

export const solutionVisuals: Record<string, Visuals> = {
  "dive-centers": {
    hero: planner(diveCentersDemo),
    s1: conditions(diveCentersDemo),
    s2: gear(diveCentersDemo),
    s3: (
      <ListBoard
        id="roster"
        title="2-Tank Morning · Chumphon Pinnacle"
        meta="MV Reef Runner · pilot Somchai · 10/12 booked, 5 shown"
        columns={["Diver", "Certification", "Kit", "Medical"]}
        rows={[
          row("emma", ["Emma L.", "Advanced Open Water", "BCD M · Suit S", ok("Signed")], "Signed"),
          row("kenji", ["Kenji W.", "Open Water", "BCD L · Suit L", warn("Not signed")], "To sign"),
          row("priya", ["Priya N.", "Rescue Diver", "BCD S · Suit XS", ok("Signed")], "Signed"),
          row("lucas", ["Lucas M.", "Open Water", "BCD M · Suit M", ok("Signed")], "Signed"),
          row("aisha", ["Aisha B.", "Advanced Open Water", "BCD M · Suit M", ok("Signed")], "Signed"),
        ]}
        actions={[
          {
            label: "Simulate: Kenji signs the medical form",
            patch: { kenji: ["Kenji W.", "Open Water", "BCD L · Suit L", ok("Signed")] },
            result: "Kenji signed. The manifest lists every diver with level and kit size.",
          },
        ]}
        footer="A direct PADI / SSI connection is planned. Your staff record and verify certification levels."
      />
    ),
    ai: copilot(diveCentersDemo),
    numbers: noShow("dive-centers", "฿", { value: 1800, min: 300, max: 20000, step: 100 }),
  },
  "dive-resorts": {
    hero: rooms(diveResortsDemo, { label: "Moreau ×2", from: 5, nights: 2 }),
    s1: planner(diveResortsDemo),
    s2: conditions(diveResortsDemo),
    s3: gear(diveResortsDemo),
    ai: copilot(diveResortsDemo),
    numbers: noShow("dive-resorts", "US$", { value: 140, min: 20, max: 3000, step: 10 }),
  },
  "surf-schools": {
    hero: planner(surfSchoolsDemo),
    s1: conditions(surfSchoolsDemo, { to: "8 students", text: "The swell builds past our beginner limit this afternoon. We'd like to move your lesson to Sunday at 12:00. Reply if that doesn't work for you." }),
    s2: gear(surfSchoolsDemo),
    s3: (
      <SeatSync
        id="sync"
        title="Register ⇄ demosurfco.pt"
        session="Improver Group · São Lourenço"
        when="Sat 19 Dec · 14:00–16:00"
        price={45}
        symbol="€"
        max={10}
        booked={4}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 places" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 place" },
          { name: "Partner: Hostel Sol", seats: 1, button: "Book 1 for the partner", commission: 10 },
        ]}
        footer="Direct bookings carry no platform commission. Your staff record partner bookings."
      />
    ),
    ai: copilot(surfSchoolsDemo),
    numbers: noShow("surf-schools", "€", { value: 45, min: 10, max: 400, step: 5 }),
  },
  "surf-camps": {
    hero: rooms(surfCampsDemo, { label: "Moreau ×2", from: 4, nights: 3 }),
    s1: (
      <PriceBuilder
        id="package"
        title="Surf Week · Beginner"
        symbol="US$"
        product="7 nights in a dorm bed, softboard and rash vest, daily lessons"
        seasons={[
          { label: "Sun 20 – Sun 27 Dec", price: 890 },
          { label: "Sun 10 – Sun 17 Jan", price: 790 },
        ]}
        choiceLabel="Week"
        totalLabel="Total per guest"
        addOns={[
          { name: "Airport transfer (DPS)", price: 35, mode: "on" },
          { name: "Yoga × 3", price: 45, mode: "off" },
          { name: "Photo pack", price: 25, mode: "off" },
          { name: "Linen & towel", price: 15, mode: "must" },
        ]}
        footer="Deposit US$300 at booking, balance on arrival."
      />
    ),
    s2: planner(surfCampsDemo),
    s3: conditions(surfCampsDemo),
    ai: copilot(surfCampsDemo),
    numbers: noShow("surf-camps", "US$", { bookings: 60, value: 55, min: 10, max: 2000, step: 5, weeks: 40 }),
  },
  "kitesurf-schools": {
    hero: conditions(kitesurfSchoolsDemo, { to: "4 students", text: "Gusts are forecast above our beginner limit this morning. We'd like to move Day 2 to Sunday at 10:00. Reply if that doesn't work for you." }),
    s1: planner(kitesurfSchoolsDemo),
    s2: gear(kitesurfSchoolsDemo),
    s3: (
      <AssignBoard
        id="assign"
        title="Assign instructor · Private Lesson 14:00"
        sessions={[
          { id: "beg", title: "Beginner Course · Day 2", from: 10, to: 13, staff: "lucia" },
          { id: "hire", title: "Kite & board hire", from: 11, to: 18, staff: "tom" },
          { id: "wing", title: "Wingfoil Intro", from: 13.5, to: 15.5, staff: "sergio" },
          { id: "priv", title: "Private Lesson", from: 14, to: 16, staff: null },
        ]}
        staff={[
          { id: "sergio", name: "Sergio T.", role: "Instructor · ES, EN" },
          { id: "tom", name: "Tom B.", role: "Assistant · EN, NL" },
          { id: "lucia", name: "Lucía M.", role: "Head Instructor · ES, EN, FR" },
        ]}
        footer="Rescue boat RB-1 is a fleet asset: its insurance expires in 21 days."
      />
    ),
    ai: copilot(kitesurfSchoolsDemo),
    numbers: noShow("kitesurf-schools", "€", { value: 95, min: 20, max: 600, step: 5 }),
  },
  "windsurf-schools": {
    hero: conditions(windsurfSchoolsDemo),
    s1: (
      <ListBoard
        id="counter"
        title="Rental · Counter"
        meta="Walk-in · Elena Rossi · 09:12 → 13:00"
        columns={["Unit", "Hire", "State"]}
        rows={[
          row("board", ["Board 160 L #WB-04", "€45", ok("Available")]),
          row("rig", ["Rig 5.3 m #S-53C", "€35", ok("Available")]),
          row("suit", ["Wetsuit 5/4 #WS-12 · M", "€10", ok("Available")]),
        ]}
        actions={[
          {
            label: "Simulate check-out · €90",
            patch: {
              board: ["Board 160 L #WB-04", "€45", info("On hire until 13:00")],
              rig: ["Rig 5.3 m #S-53C", "€35", info("On hire until 13:00")],
              suit: ["Wetsuit 5/4 #WS-12 · M", "€10", info("On hire until 13:00")],
            },
            result: "Checked out. The three units have left availability until 13:00.",
          },
          {
            label: "Simulate return · footstrap torn",
            patch: {
              board: ["Board 160 L #WB-04", "Back 21 Dec", warn("In maintenance")],
              rig: ["Rig 5.3 m #S-53C", "€35", ok("Available")],
              suit: ["Wetsuit 5/4 #WS-12 · M", "€10", ok("Available")],
            },
            result: "Returned with damage. A maintenance record keeps #WB-04 out until it's back.",
          },
        ]}
        footer="Lessons and the counter read the same inventory."
      />
    ),
    s2: planner(windsurfSchoolsDemo),
    s3: gear(windsurfSchoolsDemo),
    ai: copilot(windsurfSchoolsDemo),
    numbers: noShow("windsurf-schools", "€", { value: 60, min: 10, max: 400, step: 5, weeks: 26 }),
  },
  "sailing-schools": {
    hero: planner(sailingSchoolsDemo),
    s1: conditions(sailingSchoolsDemo),
    s2: (
      <div className="space-y-6">
        <ListBoard
          id="fleet"
          title="Fleet"
          meta="1 inspection overdue · 2 expiry dates inside 30 days"
          columns={["Vessel", "Next inspection", "Licence", "Insurance"]}
          rows={[
            row("star", ["Solent Star · yacht 38 ft", "14 Jan 2027", ok("Valid"), warn("12 days left")], "Needs attention"),
            row("light", ["Needles Light · yacht 34 ft", bad("Overdue · 02 Dec"), ok("Valid"), ok("Valid")], "Needs attention"),
            row("rescue", ["Rescue 1 · RIB 5.8 m", "30 Mar 2027", warn("26 days left"), ok("Valid")], "Needs attention"),
            row("committee", ["Committee Boat · launch", "18 Feb 2027", ok("Valid"), ok("Valid")], "Clear"),
          ]}
          filters={["Needs attention", "Clear"]}
          filterLabel="Vessels"
          actions={[
            {
              label: "Simulate: log Needles Light's inspection",
              patch: { light: ["Needles Light · yacht 34 ft", "19 Dec 2027", ok("Valid"), ok("Valid")] },
              result: "Inspection logged. The overdue flag is gone.",
            },
          ]}
        />
        {gear(sailingSchoolsDemo)}
      </div>
    ),
    s3: (
      <AssignBoard
        id="assign"
        title="Assign skipper or instructor · Private Coaching 15:00"
        sessions={[
          { id: "yacht", title: "Start Yachting · Day 1", from: 9, to: 17, staff: "sam" },
          { id: "power", title: "Powerboat Handling", from: 9, to: 14, staff: "ollie" },
          { id: "coach", title: "Private Coaching (RS Quest)", from: 15, to: 17, staff: null },
        ]}
        staff={[
          { id: "sam", name: "Sam T.", role: "Yachtmaster Instructor" },
          { id: "ollie", name: "Ollie P.", role: "Dinghy & Powerboat Instructor" },
          { id: "priya", name: "Priya S.", role: "Assistant Instructor" },
        ]}
        footer="RS Quest #Q-01 is reserved for this session."
      />
    ),
    ai: copilot(sailingSchoolsDemo),
    numbers: noShow("sailing-schools", "£", { bookings: 40, value: 395, min: 50, max: 2000, step: 5, rate: 5 }),
  },
  "ski-schools": {
    hero: (
      <AssignBoard
        id="board"
        title="Demo Ski School · Instructor assignments"
        meta="Sat 19 Dec, 08:20 Zurich"
        sessions={[
          { id: "private", title: "Private · 3 h", from: 9, to: 12, staff: "lea" },
          { id: "kids", title: "Kids Group · Level 2 (asks for French)", from: 9.5, to: 12, staff: null },
          { id: "early", title: "Beginners' Drop-in", from: 8.5, to: 10, staff: "tom" },
          { id: "snow", title: "Adult Snowboard Beginners", from: 13.5, to: 16, staff: "tom" },
        ]}
        staff={[
          { id: "lea", name: "Léa D.", role: "FR · EN" },
          { id: "tom", name: "Tom B.", role: "EN · DE" },
          { id: "sofia", name: "Sofía M.", role: "ES · EN · FR" },
        ]}
        footer="Languages come from each instructor's profile. Choosing who teaches stays with you."
      />
    ),
    s1: (
      <SeatSync
        id="sync"
        title="Register · Desk 1 ⇄ demoskischool.ch"
        session="Adult Snowboard Beginners"
        when="Sat 19 Dec · 13:30–16:00 · Médran"
        price={220}
        symbol="CHF "
        max={8}
        booked={2}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 places" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 place" },
        ]}
      />
    ),
    s2: (
      <ListBoard
        id="roster"
        title="Session roster · Sat 19 Dec"
        meta="Kids Group · 09:30–12:00 · Médran · requires Level 2"
        columns={["Student", "Age", "Level", "Waiver"]}
        rows={[
          row("emma", ["Emma R.", "7", "Level 2", ok("Signed")], "Signed"),
          row("noah", ["Noah K.", "8", "Level 3", ok("Signed")], "Signed"),
          row("lina", ["Lina S.", "6", "Level 2", warn("To sign")], "To sign"),
          row("hugo", ["Hugo P.", "9", "Level 2", ok("Signed")], "Signed"),
          row("mia", ["Mia T.", "7", "Level 2", ok("Signed")], "Signed"),
          row("jules", ["Jules B.", "8", "Level 3", ok("Signed")], "Signed"),
        ]}
        filters={["Signed", "To sign"]}
        filterLabel="Waiver"
        actions={[{ label: "Simulate: Lina's parent signs", patch: { lina: ["Lina S.", "6", "Level 2", ok("Signed")] }, result: "All six waivers are signed." }]}
      />
    ),
    s3: (
      <ListBoard
        id="course"
        title="Course · Kids Group · Level 2 (5 days)"
        meta="19–23 Dec · 09:30–12:00"
        columns={["Student", "Sat 19", "Sun 20", "Mon 21"]}
        rows={[
          row("emma", ["Emma R.", "—", "—", "—"]),
          row("lina", ["Lina S.", "—", "—", "—"]),
          row("hugo", ["Hugo P.", "—", "—", "—"]),
          row("mia", ["Mia T.", "—", "—", "—"]),
        ]}
        actions={[
          {
            label: "Simulate: mark today's attendance",
            patch: {
              emma: ["Emma R.", ok("Present"), "—", "—"],
              lina: ["Lina S.", ok("Present"), "—", "—"],
              hugo: ["Hugo P.", warn("Absent"), "—", "—"],
              mia: ["Mia T.", ok("Present"), "—", "—"],
            },
            result: "Saturday marked: 3 present, 1 absent.",
          },
        ]}
        footer="Completion is recorded per student at the end of the course."
      />
    ),
    ai: copilot(skiSchoolsDemo),
    numbers: (
      <EstimateCard
        id="utilisation"
        title="Instructor utilisation"
        inputs={[
          { key: "staff", label: "Instructors on shift", min: 2, max: 150, step: 1, value: 30 },
          { key: "hours", label: "Teaching hours each / day", min: 1, max: 10, step: 0.5, value: 6 },
          { key: "taught", label: "Lesson hours booked / day", min: 0, max: 1500, step: 5, value: 125 },
        ]}
        results={[
          { formula: "utilisation", label: "Utilisation", suffix: "%" },
          { formula: "freeHours", label: "Unbooked hours / day" },
        ]}
        how="Booked hours ÷ (instructors × hours available)."
        link={{ label: "Full calculator", href: "/tools/instructor-utilization-calculator" }}
        source="ski-schools"
      />
    ),
  },
  "outdoor-whitewater": {
    hero: (
      <LivePlanner
        id="planner"
        business="Demo Rapids Co."
        clock="Sat 19 Dec, 08:40"
        zone="Kolkata"
        days={WEEKEND}
        today={1}
        now={8.67}
        calendars={RAFT}
        conditions="Wind 9 kn · 17 kn at 10:00"
        move={{ action: "move", session: "kayak", day: 1, from: 14, to: 16 }}
      />
    ),
    s1: (
      <ListBoard
        id="orders"
        title="Bookings · Sat 19 Dec"
        columns={["Order", "Buyer", "Origin", "Pax", "Total"]}
        rows={[
          row("1042", [{ text: "RQ-1042", mono: true }, "Sharma family", info("Online"), "4", "₹6,000"], "Online"),
          row("1043", [{ text: "RQ-1043", mono: true }, "Walk-in · Counter 1", "POS", "2", "₹3,000"], "POS"),
          row("1044", [{ text: "RQ-1044", mono: true }, "Demo Riverside Hostel", { text: "Agent", tone: "ai" }, "8", "₹12,000"], "Agent"),
          row("1045", [{ text: "RQ-1045", mono: true }, "Kapoor & friends", info("Online"), "6", "₹15,600"], "Online"),
          row("1046", [{ text: "RQ-1046", mono: true }, "Demo Ganga Treks", { text: "Agent", tone: "ai" }, "6", "₹9,000"], "Agent"),
        ]}
        filters={["Online", "POS", "Agent"]}
        filterLabel="Origin"
        actions={[
          {
            label: "Simulate: an agent books six seats",
            add: [row("1048", [{ text: "RQ-1048", mono: true }, "Demo Beas Camps", { text: "Agent", tone: "ai" }, "6", "₹9,000"], "Agent")],
            result: "RQ-1048 is on the trip, with ₹900 commission recorded for the agent.",
          },
        ]}
        footer="Agent bookings carry their commission for settlement. Your staff record them."
      />
    ),
    s2: (
      <div className="space-y-6">
        <AssignBoard
          id="guides"
          title="Guide assignments · Sat 19 Dec"
          sessions={[
            { id: "raft", title: "Rafting", from: 9, to: 12.5, staff: "arjun" },
            { id: "kayak", title: "Kayak Intro", from: 10, to: 12, staff: null },
            { id: "raft2", title: "Rafting · second boat", from: 9, to: 12.5, staff: "dev" },
          ]}
          staff={[
            { id: "arjun", name: "Arjun N.", role: "Lead guide · HI, EN" },
            { id: "meera", name: "Meera K.", role: "Kayak · EN, HI" },
            { id: "dev", name: "Dev P.", role: "River guide · HI" },
          ]}
        />
        <ListBoard
          id="fleet"
          title="Fleet"
          columns={["Asset", "Pax", "State"]}
          rows={[
            row("rafts", ["Rafts R1–R5", "8 each", ok("Ready")]),
            row("j1", ["Jeep J1", "10", ok("Ready")]),
            row("j2", ["Jeep J2 · driver Ravi S.", "10", warn("Insurance ends 28 Dec")]),
          ]}
        />
      </div>
    ),
    s3: (
      <ListBoard
        id="roster"
        title="Kayak Intro · roster"
        meta="Sat 19 Dec · 10:00–12:00"
        columns={["Participant", "Signed", "Waiver"]}
        rows={[
          row("aarav", ["Aarav S.", "18 Dec 19:02", ok("Signed")]),
          row("neha", ["Neha S.", "18 Dec 19:04", ok("Signed")]),
          row("kabir", ["Kabir M.", "18 Dec 21:30", ok("Signed")]),
          row("ishaan", ["Ishaan M.", "—", warn("To sign")]),
        ]}
        actions={[{ label: "Simulate: Ishaan signs at the desk", patch: { ishaan: ["Ishaan M.", "19 Dec 08:41", ok("Signed")] }, result: "4 of 4 waivers signed. The roster is ready to print." }]}
      />
    ),
    ai: copilot(outdoorWhitewaterDemo),
    numbers: noShow("outdoor-whitewater", "₹", { value: 1500, min: 300, max: 10000, step: 100 }),
  },
  "kayak-rental-tours": {
    hero: (
      <ListBoard
        id="counter"
        title="Demo Paddle Co. · Rental counter"
        meta="New hire · Sat 19 Dec · 10:00–13:00"
        columns={["Unit", "Seats", "This window"]}
        rows={[
          row("dk02", ["Double kayak #DK-02", "2", ok("Available")], "Double"),
          row("dk05", ["Double kayak #DK-05", "2", warn("Hull repair · back 21 Dec")], "Double"),
          row("dk06", ["Double kayak #DK-06", "2", info("Booked 10:00–12:00")], "Double"),
          row("dk07", ["Double kayak #DK-07", "2", ok("Available")], "Double"),
          row("sk01", ["Single kayak #SK-01", "1", ok("Available")], "Single"),
          row("sup14", ["SUP 10'6\" #SUP-14", "1", ok("Available")], "SUP"),
        ]}
        filters={["Double", "Single", "SUP"]}
        filterLabel="Type"
        actions={[
          {
            label: "Simulate: hire #DK-07 · €45",
            patch: { dk07: ["Double kayak #DK-07", "2", info("Booked 10:00–13:00")] },
            result: "#DK-07 is booked 10:00–13:00. Tours and the desk both see it as taken.",
          },
          {
            label: "Simulate: log damage on return",
            patch: { dk07: ["Double kayak #DK-07", "2", warn("Seat strap · back 21 Dec")] },
            result: "A maintenance record keeps #DK-07 out of availability until it's returned.",
          },
        ]}
        footer="Deposits are taken with the booking payment. Card pre-authorisation holds aren't supported today."
      />
    ),
    s1: (
      <LivePlanner
        id="planner"
        business="Demo Paddle Co."
        clock="Sat 19 Dec, 09:20"
        zone="Ljubljana"
        days={WEEKEND}
        today={1}
        now={9.33}
        calendars={KAYAK}
        move={{ action: "move", session: "sup", day: 2, from: 15, to: 16.5 }}
      />
    ),
    s2: (
      <LiveGear
        id="gear"
        units={[
          { name: "Single kayak #SK-01", size: "1 seat", nextCheck: "03 Mar 2027", state: "Available" },
          { name: "Single kayak #SK-03", size: "1 seat", nextCheck: "14 Dec 2026", due: "overdue", state: "Available" },
          { name: "Double kayak #DK-02", size: "2 seats", nextCheck: "11 Feb 2027", state: "Available" },
          { name: "Double kayak #DK-06", size: "2 seats", nextCheck: "18 Mar 2027", state: "Reserved" },
          { name: "SUP 10'6\" #SUP-09", size: "1", nextCheck: "30 Jan 2027", state: "Reserved" },
        ]}
        repairs={[{ name: "Double kayak #DK-05", reason: "Hull repair", back: "21 Dec 2026" }]}
        block={{ action: "block", unit: "Single kayak #SK-03", reason: "Annual check overdue", back: "22 Dec 2026" }}
      />
    ),
    s3: (
      <ConditionsBoard
        id="conditions"
        place="Lake Bled launch"
        stats={[["Wind now", "5 kn"], ["Peak", "14 kn at 15:00"]]}
        layer={{ label: "Wind", unit: "kn", max: 12, points: [["08", 4], ["09", 5], ["10", 7], ["11", 9], ["12", 11], ["13", 12], ["14", 13], ["15", 14], ["16", 13], ["17", 10]] }}
        session={{ title: "Sunset SUP Tour", hour: "15" }}
        message={{ to: "6 paddlers", text: "Wind is forecast above our SUP limit at 15:00. We'd like to move your tour to Sunday at 15:00. Reply if that doesn't work for you." }}
      />
    ),
    ai: copilot(kayakRentalToursDemo),
    numbers: (
      <EstimateCard
        id="fleet-use"
        title="Fleet utilisation"
        inputs={[
          { key: "units", label: "Boats and boards in the fleet", min: 5, max: 200, step: 1, value: 40 },
          { key: "hours", label: "Open hours per day", min: 2, max: 14, step: 1, value: 8 },
          { key: "rented", label: "Unit-hours rented per day", min: 0, max: 1500, step: 5, value: 130 },
          { key: "price", label: "Average hire price per hour (€)", min: 2, max: 60, step: 1, value: 12 },
        ]}
        results={[
          { formula: "fleetUse", label: "Utilisation", suffix: "%" },
          { formula: "fleetIdle", label: "Idle hours at list price / day", prefix: "€" },
        ]}
        how="Rented ÷ (units × open hours). Idle is the rest at your hourly price."
        link={{ label: "Full calculator", href: "/tools/capacity-utilization-calculator" }}
        source="kayak-rental-tours"
      />
    ),
  },
  "bike-rental-tours": {
    hero: (
      <ListBoard
        id="counter"
        title="Demo Bike Co. · Counter 1"
        meta="New hire · full day · Sat 19 Dec · 09:30–17:30"
        columns={["Bike", "Size", "Full day", "Today"]}
        rows={[
          row("em04", ["e-MTB #E-M-04", "M", "€55", ok("Available")], "e-MTB"),
          row("em09", ["e-MTB #E-M-09", "M", "€55", info("Booked")], "e-MTB"),
          row("el05", ["e-MTB #E-L-05", "L", "€55", warn("Brake bleed · back 21 Dec")], "e-MTB"),
          row("g01", ["Gravel #G-M-01", "M", "€40", { text: "On the tour", tone: "ai" }], "Gravel"),
          row("g02", ["Gravel #G-M-02", "M", "€40", ok("Available")], "Gravel"),
          row("r03", ["Road carbon 56 cm #R-56-03", "M", "€45", ok("Available")], "Road"),
        ]}
        filters={["e-MTB", "Gravel", "Road"]}
        filterLabel="Type"
        actions={[
          { label: "Simulate: hire #E-M-04 · €55", patch: { em04: ["e-MTB #E-M-04", "M", "€55", info("Booked 09:30–17:30")] }, result: "#E-M-04 is booked for the day. The rider gets that bike, not “a medium”." },
        ]}
        footer="Deposits are taken with the booking payment. Card pre-authorisation holds aren't supported today."
      />
    ),
    s1: (
      <LiveGear
        id="gear"
        units={[
          { name: "Road carbon 56 cm #R-56-03", size: "M", nextCheck: "02 Feb 2027", state: "Available" },
          { name: "Gravel #G-M-02", size: "M", nextCheck: "30 Jan 2027", state: "Available" },
          { name: "e-MTB M #E-M-04", size: "M", nextCheck: "08 Feb 2027", state: "Available" },
          { name: "e-MTB M #E-M-07", size: "M", nextCheck: "15 Dec 2026", due: "overdue", state: "Available" },
          { name: "e-MTB M #E-M-09", size: "M", nextCheck: "22 Mar 2027", state: "Reserved" },
        ]}
        repairs={[{ name: "e-MTB L #E-L-05", reason: "Brake bleed", back: "21 Dec 2026" }]}
        block={{ action: "block", unit: "e-MTB M #E-M-07", reason: "Brake and battery check overdue", back: "22 Dec 2026" }}
      />
    ),
    s2: (
      <ListBoard
        id="week"
        title="Rental Event Planner · 19–22 Dec"
        columns={["Unit", "Sat 19", "Sun 20", "Mon 21", "Tue 22"]}
        rows={[
          row("em04", ["e-MTB #E-M-04", info("Booked"), "Free", "Free", info("Booked")]),
          row("el05", ["e-MTB #E-L-05", warn("Service"), warn("Service"), "Free", "Free"]),
          row("g01", ["Gravel #G-M-01", { text: "Tour", tone: "ai" }, { text: "Tour", tone: "ai" }, "Free", "Free"]),
          row("g02", ["Gravel #G-M-02", "Free", "Free", "Free", "Free"]),
        ]}
        actions={[
          {
            label: "Simulate: #G-M-02 goes in for a bottom bracket",
            patch: { g02: ["Gravel #G-M-02", warn("Service"), warn("Service"), warn("Service"), "Free"] },
            result: "The maintenance record takes #G-M-02 off hire everywhere until Tuesday.",
          },
        ]}
      />
    ),
    s3: (
      <SeatSync
        id="sync"
        title="Register · Counter 1 ⇄ demobikeco.com"
        session="Coffee Ride (Rocacorba)"
        when="Sat 19 Dec · 14:00–17:00 · ride leader Jordi C."
        price={70}
        symbol="€"
        max={10}
        booked={4}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 seats" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 seat" },
        ]}
      />
    ),
    ai: copilot(bikeRentalToursDemo),
    numbers: noShow("bike-rental-tours", "€", { value: 45, min: 10, max: 300, step: 5 }),
  },
  "boat-rental-courses": {
    hero: (
      <LivePlanner
        id="planner"
        business="Demo Charter Co."
        clock="Sat 19 Dec, 08:30"
        zone="Zagreb"
        days={WEEKEND}
        today={1}
        now={8.5}
        calendars={CHARTER}
        conditions="NE 7 kn → 26 kn at 14:00"
        move={{ action: "move", session: "rib-pm", day: 2, from: 9, to: 12 }}
      />
    ),
    s1: (
      <ListBoard
        id="licence"
        title="RIB Charter · half day · €220"
        meta="Sun 20 Dec · 09:00–13:00 · requires boat skipper (category B) or higher"
        columns={["Asked at booking", "Marko P.", "State"]}
        rows={[
          row("level", ["Licence level", "—", warn("Required")]),
          row("number", ["Licence number", "—", warn("Required")]),
          row("waiver", ["Charter waiver", "—", warn("To sign")]),
          row("deposit", ["Deposit (30%)", "€66.00", "Due now"]),
        ]}
        actions={[
          {
            label: "Simulate: Marko fills in the form",
            patch: {
              level: ["Licence level", "Category C", ok("Meets category B")],
              number: ["Licence number", "Stored", ok("On the booking")],
              waiver: ["Charter waiver", "Typed signature", ok("Signed")],
            },
            result: "Level and licence number are stored with the booking.",
          },
          { label: "Simulate: pay the €66 deposit", patch: { deposit: ["Deposit (30%)", "€66.00", ok("Paid")] }, result: "Confirmed. €154.00 is due at the pontoon." },
        ]}
        footer="RidgeHQ collects the details. Your team checks the licence itself at handover."
      />
    ),
    s2: (
      <ListBoard
        id="fleet"
        title="Fleet"
        columns={["Vessel", "Pax", "Next inspection", "Insurance"]}
        rows={[
          row("a1", ["RIB 5.8 m “Adria 1”", "8", bad("Overdue · 12 Dec"), ok("30 Jun 2027")], "Needs attention"),
          row("a2", ["RIB 5.8 m “Adria 2”", "8", "04 Apr 2027", ok("30 Jun 2027")], "Clear"),
          row("a3", ["RIB 5.8 m “Adria 3”", "8", "18 May 2027", ok("30 Jun 2027")], "Clear"),
          row("ya", ["Yacht 38 ft “Lastavica”", "8", "09 Mar 2027", warn("Ends 05 Jan")], "Needs attention"),
        ]}
        filters={["Needs attention", "Clear"]}
        filterLabel="Vessels"
        actions={[{ label: "Simulate: log Adria 1's inspection", patch: { a1: ["RIB 5.8 m “Adria 1”", "8", "19 Dec 2027", ok("30 Jun 2027")] }, result: "Inspection logged. Next one due 19 Dec 2027." }]}
      />
    ),
    s3: (
      <ConditionsBoard
        id="conditions"
        place="Split harbour"
        stats={[["Wind", "NE · gusting"], ["Waves", "0.4–1.1 m"], ["Water", "15.5 °C"]]}
        layer={{ label: "Wind", unit: "kn", max: 18, points: [["08", 6], ["09", 7], ["10", 9], ["11", 12], ["12", 15], ["13", 22], ["14", 26], ["15", 25], ["16", 21], ["17", 17]] }}
        session={{ title: "RIB Charter · afternoon", hour: "14" }}
      />
    ),
    ai: copilot(boatRentalCoursesDemo),
    numbers: (
      <EstimateCard
        id="break-even"
        title="Break-even"
        inputs={[
          { key: "fixed", label: "Fixed costs per month (€)", min: 1000, max: 100000, step: 500, value: 12000 },
          { key: "value", label: "Average booking value (€)", min: 20, max: 3000, step: 10, value: 250 },
          { key: "variable", label: "Variable cost per booking (%)", min: 0, max: 90, step: 1, value: 25 },
        ]}
        results={[{ formula: "breakEven", label: "Bookings needed per month" }]}
        how="Fixed costs ÷ (value × (1 − variable %)), rounded up."
        link={{ label: "Full calculator", href: "/tools/break-even-calculator" }}
        source="boat-rental-courses"
      />
    ),
  },
};
