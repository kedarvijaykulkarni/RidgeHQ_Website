// Product demos on the /products pages, by page slug and section id. Every
// business, person and number is fictional; every widget says "Demo data".
import { CustomLeadForm } from "@/components/forms/CustomLeadForm";
import { DailyClose } from "@/components/demo/DailyClose";
import type { Visuals } from "@/components/site/DesignPage";
import { FlowDemo, ListBoard, StatBoard } from "@/components/widgets/Boards";
import { IndustryCopilot } from "@/components/widgets/IndustryCopilot";
import { LiveGear, LivePlanner } from "@/components/widgets/live";
import { RentalCounter, WaiverForm, WaiverRoster } from "@/components/widgets/Products";
import { SeatSync } from "@/components/widgets/Sales";
import { ConditionsBoard } from "@/components/widgets/Stories";
import { diveCentersDemo } from "@/content/solutions/demos/dive-centers";

const good = (text: string) => ({ text, tone: "success" as const });
const warn = (text: string) => ({ text, tone: "warning" as const });

export const productVisuals: Record<string, Visuals> = {
  "activity-platform": {
    hero: <LivePlanner id="planner" {...diveCentersDemo.planner!} />,
    s1: <ConditionsBoard id="conditions" {...diveCentersDemo.conditions!} layer={diveCentersDemo.conditions!.layers[0]} />,
    s2: (
      <SeatSync
        id="seats"
        title="Register · Counter 1 ⇄ demodiveco.com"
        session="Snorkel Tour · Afternoon"
        when="Sat 19 Dec · 14:00"
        price={900}
        symbol="฿"
        max={14}
        booked={9}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 places" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 place" },
          { name: "Partner: Sea Breeze Travel", seats: 1, button: "Record agent booking · 1 place", commission: 10 },
        ]}
      />
    ),
    s3: (
      <ListBoard
        id="roster"
        title="Open Water · Day 2 theory · 13:00"
        meta="Roster · 4 divers · Arun P."
        columns={["Diver", "Waiver", "Medical", "Check-in"]}
        rows={[
          { id: "emma", cells: ["Emma L.", good("Valid"), good("Valid"), "Not yet"] },
          { id: "kenji", cells: ["Kenji T.", good("Valid"), good("Valid"), "Not yet"] },
          { id: "sofia", cells: ["Sofia R.", good("Valid"), good("Valid"), "Not yet"] },
          { id: "daniel", cells: ["Daniel O.", warn("Not signed"), warn("Missing"), "Not yet"] },
        ]}
        actions={[
          { label: "Daniel signs his forms", patch: { daniel: ["Daniel O.", good("Valid"), good("Valid"), "Not yet"] }, result: "4 of 4 forms valid. The roster is ready." },
          { label: "Emma checks herself in", patch: { emma: ["Emma L.", good("Valid"), good("Valid"), good("Checked in")] }, result: "Emma L. is checked in from her own phone." },
        ]}
      />
    ),
    s4: (
      <StatBoard
        id="dashboard"
        title="Dashboard · Sat 19 Dec"
        meta="Demo Dive Co. · THB"
        views={[
          {
            label: "Today",
            tiles: [["Today's sessions", "6"], ["Booked places", "44"], ["Revenue today", "฿48,600"], ["Outstanding balance", "฿7,200"]],
            barsTitle: "Revenue by origin",
            bars: [
              { label: "Online", value: "฿22,600", share: 100 },
              { label: "POS", value: "฿21,400", share: 95 },
              { label: "Partner", value: "฿4,600", share: 20 },
            ],
          },
          {
            label: "Still owed",
            list: [
              { text: "Sea Breeze Travel · 4 divers · ฿4,800", badge: { tone: "warning", text: "Due soon" } },
              { text: "Daniel O. · course balance · ฿2,400", badge: { tone: "info", text: "Due at centre" } },
            ],
          },
        ]}
        footer="Revenue shows only to the roles you allow."
      />
    ),
    ai: (
      <IndustryCopilot demo={diveCentersDemo} />
    ),
  },

  "rental-app": {
    hero: (
      <RentalCounter
        id="counter"
        meta="Demo Bike Co. · Girona · Sat 19 Dec 09:10"
        product="Road bike carbon · half day"
        hint="Frame size. A 178 cm rider usually takes a 56."
        price={45}
        deposit={20}
        symbol="€"
        units={[
          { name: "Road 52 cm #R-52-01", size: "52" },
          { name: "Road 54 cm #R-54-02", size: "54" },
          { name: "Road 54 cm #R-54-04", size: "54", blocked: "Reserved" },
          { name: "Road 56 cm #R-56-01", size: "56", blocked: "Coffee Ride, Sun" },
          { name: "Road 56 cm #R-56-02", size: "56" },
          { name: "Road 56 cm #R-56-03", size: "56", blocked: "Out of service" },
          { name: "Road 58 cm #R-58-01", size: "58" },
        ]}
        out="Sat 19 Dec 09:15"
        back="Sat 19 Dec 13:00"
        addOns={[{ name: "Helmet", price: 0, must: true }, { name: "Lights & lock", price: 5 }]}
      />
    ),
    s1: (
      <LiveGear
        id="gear"
        title="Gear · Bikes"
        units={[
          { name: "Road 56 cm #R-56-02", size: "56", nextCheck: "06 Mar 2027", state: "Available" },
          { name: "Gravel 54 #G-54-02", size: "54", nextCheck: "14 Feb 2027", state: "Reserved" },
          { name: "Gravel 56 #G-56-01", size: "56", nextCheck: "06 Mar 2027", state: "Available" },
          { name: "e-MTB M #E-M-07", size: "M", nextCheck: "14 Dec 2026", due: "overdue", state: "Available" },
          { name: "e-MTB S #E-S-02", size: "S", nextCheck: "23 Dec 2026", due: "soon", state: "Available" },
          { name: "Road 56 cm #R-56-03", size: "56", nextCheck: "22 Dec 2026", state: "Maintenance" },
        ]}
        repairs={[
          { name: "Road 56 cm #R-56-03", reason: "Brake bleed", back: "22 Dec 2026" },
          { name: "e-MTB L #E-L-03", reason: "Battery check", back: "21 Dec 2026" },
        ]}
      />
    ),
    s2: (
      <SeatSync
        id="seats"
        title="Register ⇄ demobikeco.es"
        session="Coffee Ride (Rocacorba) · bike included"
        when="Sun 20 Dec · 09:00"
        price={80}
        symbol="€"
        max={10}
        booked={4}
        channels={[
          { name: "Front desk", seats: 2, button: "Simulate desk sale · 2 places" },
          { name: "Website widget", seats: 1, button: "Simulate online booking · 1 place" },
        ]}
      />
    ),
    s3: (
      <DailyClose
        idPrefix="rental-close"
        data={{
          title: "Reports · Daily Close",
          meta: "Demo Bike Co. · Sat 19 Dec 2026 · EUR",
          date: "19 Dec 2026",
          currency: "EUR",
          orders: [
            { no: "ORD-2026-0088", origin: "Online", status: "Confirmed", paid: 1240, method: "online" },
            { no: "ORD-2026-0087", origin: "POS", status: "Confirmed", paid: 525, method: "card" },
            { no: "ORD-2026-0086", origin: "POS", status: "Confirmed", paid: 110, method: "cash" },
          ],
          creditNotes: [{ no: "CN-1021", amount: 45 }],
          refunds: 0,
          float: 100,
          closedBy: "Marc",
          closedAt: "19:10",
        }}
      />
    ),
  },

  "waiver-app": {
    hero: (
      <WaiverRoster
        id="roster"
        title="River Rafting · Shivpuri 16 km · 09:30"
        meta="Sat 19 Dec 2026 · Rishikesh · Raft 2 · Guide: Vikram S."
        people={[
          { name: "Priya N.", detail: "ORD-2026-0071 · signed 17 Dec", waiver: "valid", medical: "valid" },
          { name: "Rohan N.", detail: "ORD-2026-0071 · signed 17 Dec", waiver: "valid", medical: "valid" },
          { name: "Lena W.", detail: "ORD-2026-0070 · signed 20 Jun", waiver: "expiring", medical: "valid" },
          { name: "Arjun M.", detail: "ORD-2026-0071", waiver: "missing", medical: "missing" },
        ]}
        signs="Arjun M."
        formHref="#s1"
      />
    ),
    s1: (
      <WaiverForm
        id="form"
        title="Rafting waiver"
        person="Arjun M."
        questions={[
          { id: "swim", text: "Can you swim 50 m?", followUp: { when: "No", id: "vest", text: "Are you comfortable in water wearing a life vest?" } },
          { id: "heart", text: "Heart condition, epilepsy or recent surgery?", followUp: { when: "Yes", id: "doctor", text: "Has a doctor cleared you for rafting?", flag: "No" } },
          { id: "grade", text: "Rafted grade III or higher before?" },
        ]}
      />
    ),
    s2: (
      <ListBoard
        id="checkin"
        title="Check-in · Raft 2"
        meta="ORD-2026-0071"
        columns={["Guest", "Form", "Check-in"]}
        rows={[
          { id: "priya", cells: ["Priya N.", good("Valid"), "Not yet"] },
          { id: "rohan", cells: ["Rohan N.", good("Valid"), "Not yet"] },
          { id: "arjun", cells: ["Arjun M.", warn("Not signed"), "Not yet"] },
        ]}
        actions={[
          { label: "Priya checks in", patch: { priya: ["Priya N.", good("Valid"), good("Checked in")] }, result: "Priya N. is checked in from her own phone." },
          { label: "Rohan checks in", patch: { rohan: ["Rohan N.", good("Valid"), good("Checked in")] }, result: "Rohan N. is checked in. 2 of 3 on this order; Arjun still has to sign." },
        ]}
      />
    ),
    s3: (
      <StatBoard
        id="records"
        title="Customers & waivers"
        meta="Demo Rapids Co."
        views={[
          {
            label: "Profile · Anna K.",
            tiles: [["Waiver", "Valid, signed 18 Dec"], ["Medical", "Valid"], ["Life vest", "Size M"], ["Bookings this year", "3"]],
            list: [{ text: "Can you swim 50 m?", badge: { tone: "neutral", text: "Yes" } }, { text: "Heart condition, epilepsy or recent surgery?", badge: { tone: "neutral", text: "No" } }],
            note: "Answers are stored with the signature they belong to.",
          },
          {
            label: "Templates",
            list: [
              { text: "Rafting waiver + medical · 6 questions, 2 conditional", badge: { tone: "success", text: "Active" } },
              { text: "Kayak rental waiver · 3 questions", badge: { tone: "success", text: "Active" } },
              { text: "Cliff jumping add-on · 4 questions, 1 conditional", badge: { tone: "success", text: "Active" } },
              { text: "Rafting waiver 2025 · kept with past signatures", badge: { tone: "neutral", text: "Deactivated" } },
            ],
          },
        ]}
      />
    ),
  },

  "channel-manager": {
    hero: (
      <SeatSync
        id="seats"
        title="Guided Sunrise Kayak Tour"
        session="Guided Sunrise Kayak Tour"
        when="Sun 20 Dec · 07:15 · Lake Bled"
        price={48}
        symbol="€"
        max={12}
        booked={8}
        channels={[
          { name: "Website widget", seats: 1, button: "Sell 1 online" },
          { name: "Front desk", seats: 1, button: "Sell 1 at the desk" },
          { name: "Partner: Demo Lakeside Hotel", seats: 1, button: "Record a partner booking", commission: 10 },
        ]}
        soon="External sales channels"
      />
    ),
    live: (
      <ListBoard
        id="commission"
        title="Partners · Commission summary"
        meta="1–31 Dec 2026 · EUR"
        columns={["Partner", "Bookings", "Gross", "Rate", "Commission", "Invoice"]}
        rows={[
          { id: "lake", cells: ["Demo Lakeside Hotel", "14", "€490.00", "10%", "€49.00", "Not invoiced"] },
          { id: "beach", cells: ["Demo Beach Kiosk", "6", "€210.00", "8%", "€16.80", "Not invoiced"] },
        ]}
        actions={[
          {
            label: "generate partner invoices",
            patch: {
              lake: ["Demo Lakeside Hotel", "14", "€490.00", "10%", "€49.00", good("INV-P-0011")],
              beach: ["Demo Beach Kiosk", "6", "€210.00", "8%", "€16.80", good("INV-P-0012")],
            },
            result: "Two partner invoices created, €65.80 in total.",
          },
        ]}
      />
    ),
    "early-access": (
      <CustomLeadForm
        source="channels"
        title="Early-access request"
        description="Tell us which channels you sell on today and roughly how much comes through them."
        buttonText="Request early access"
        defaultMessage="Channel Manager early access. Channels we sell on today: "
      />
    ),
  },
};

/** One order holding a seat, a bike and two signatures, for the /products page. */
export const oneOrder = (
  <FlowDemo
    id="one-order-demo"
    title="Order #1043 · Coffee Ride for two"
    meta="Demo Bike Co. · Girona"
    steps={[
      { label: "Sold", title: "Two places on the website", badge: { tone: "success", text: "Confirmed" }, rows: [["Session", "Coffee Ride, Sun 09:00"], ["Paid", "€160"], ["Platform commission", "€0"]] },
      { label: "Reserved", title: "Two actual bikes held", rows: [["Rider 1", "Road 56 cm #R-56-02"], ["Rider 2", "Road 52 cm #R-52-01"]], note: "The counter can't hire them out for the same morning." },
      { label: "Signed", title: "Each rider's own form", badge: { tone: "success", text: "2 of 2 valid" }, rows: [["Rider 1", "Signed at checkout"], ["Rider 2", "Signed from a link"]] },
      { label: "Closed", title: "In the daily close", rows: [["Origin", "Online"], ["Session", "6 of 10 booked"]] },
    ]}
  />
);
