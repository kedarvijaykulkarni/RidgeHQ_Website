/** @jest-environment jsdom */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { AssignBoard, ListBoard, NightsBoard } from "./Boards";
import { PriceBuilder, SeatSync } from "./Sales";
import { CopilotStory } from "./Stories";

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

describe("product demos", () => {
  it("ListBoard filters rows, runs its steps and starts again", () => {
    render(
      <ListBoard
        id="t"
        title="Orders"
        columns={["Order", "Status"]}
        rows={[{ id: "1", tags: ["Online"], cells: ["#1", "Waiting"] }, { id: "2", tags: ["POS"], cells: ["#2", "Paid"] }]}
        filters={["Online", "POS"]}
        actions={[{ label: "#1 pays", patch: { "1": ["#1", "Confirmed"] }, result: "Confirmed and emailed." }]}
      />,
    );
    click("POS");
    expect(screen.queryByText("#1")).toBeNull();
    click("All");
    click("Simulate: #1 pays");
    expect(screen.getByText("Confirmed")).toBeTruthy();
    click("Start the demo again");
    expect(screen.getByText("Waiting")).toBeTruthy();
  });

  it("AssignBoard refuses an overlap and an unlinked person, then assigns", () => {
    render(
      <AssignBoard
        id="t"
        title="Assign"
        sessions={[{ id: "a", title: "Boat", from: 8, to: 12, staff: "m" }, { id: "b", title: "Pool", from: 9, to: 11, staff: null }]}
        staff={[{ id: "m", name: "Mai", role: "Instructor" }, { id: "p", name: "Pat", role: "Pilot", notLinked: true }, { id: "c", name: "Carlos", role: "Instructor" }]}
      />,
    );
    click(/^Mai/);
    expect(screen.getByText(/Refused\. Mai overlaps 08:00–12:00 Boat/)).toBeTruthy();
    click(/^Pat/);
    expect(screen.getByText(/isn't linked/)).toBeTruthy();
    expect(screen.getByText("Needs someone")).toBeTruthy();
    click(/^Carlos/);
    expect(screen.queryByText("Needs someone")).toBeNull();
  });

  it("NightsBoard won't put two stays in one room", () => {
    render(
      <NightsBoard
        id="t"
        title="Rooms"
        nights={["Fri", "Sat", "Sun"]}
        rooms={["Room 1", "Room 2", "Room 3"]}
        stays={[{ room: "Room 1", from: 0, nights: 2, label: "Fischer", kind: "booked" }]}
        request={{ label: "Moreau", from: 1, nights: 2 }}
      />,
    );
    click("Room 1");
    expect(screen.getByText("Room 1 isn't free: Fischer.")).toBeTruthy();
    click("Room 2");
    expect(screen.getByText(/Moreau placed in Room 2/)).toBeTruthy();
    // Picking another free room moves the booking; it never sits in two rooms.
    click("Room 3");
    expect(screen.getAllByText("Moreau", { exact: false, selector: "li span" }).length).toBe(1);
  });

  it("SeatSync lowers one count for every channel and stops at zero", () => {
    render(
      <SeatSync id="t" title="Sync" session="Group" when="Sat" price={45} symbol="€" max={4} booked={1} channels={[{ name: "Desk", seats: 2, button: "Desk sale" }, { name: "Hotel", seats: 1, button: "Hotel sale", commission: 10 }]} />,
    );
    click("Desk sale");
    expect(screen.getAllByText("1 left")).toHaveLength(2);
    expect((screen.getByRole("button", { name: "Desk sale" }) as HTMLButtonElement).disabled).toBe(true);
    click("Hotel sale");
    expect(screen.getAllByText("Sold out")).toHaveLength(2);
    expect(screen.getByText(/commission 10% = €4\.50/)).toBeTruthy();
  });

  it("PriceBuilder adds the chosen add-ons and keeps required ones", () => {
    render(
      <PriceBuilder id="t" title="Camp" symbol="€" product="Camp" seasons={[{ label: "Low", price: 100 }, { label: "Peak", price: 150 }]} choiceLabel="Arrival" totalLabel="Total" addOns={[{ name: "Yoga", price: 20, mode: "off" }, { name: "Transfer", price: 0, mode: "must" }]} />,
    );
    fireEvent.click(screen.getByLabelText(/Peak/));
    fireEvent.click(screen.getByLabelText(/Yoga/));
    expect(screen.getByText("€170")).toBeTruthy();
    expect((screen.getByLabelText(/Transfer/) as HTMLInputElement).disabled).toBe(true);
  });

  it("CopilotStory logs a confirm, offers undo for medium risk only", () => {
    jest.useFakeTimers();
    window.matchMedia = ((q: string) => ({ matches: false, media: q })) as unknown as typeof window.matchMedia;
    render(
      <CopilotStory
        id="t"
        question="?"
        tools={["list_today_sessions"]}
        answer="."
        time="08:00"
        log={[]}
        actions={[
          { id: "m", tool: "reschedule_session", risk: "medium", rows: [["To", "Sun"]], done: "Moved.", log: "moved" },
          { id: "h", tool: "refund_payment", risk: "high", rows: [["Amount", "€45"]], done: "Refunded.", log: "refunded" },
        ]}
      />,
    );
    for (const b of screen.getAllByRole("button", { name: "Confirm" })) fireEvent.click(b);
    act(() => void jest.advanceTimersByTime(700));
    expect(screen.getByText("refunded")).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Undo" })).toHaveLength(1);
    click("Undo");
    expect(screen.getByText("Undo · reschedule_session reversed")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
    jest.useRealTimers();
  });
});
