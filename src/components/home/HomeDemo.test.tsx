/** @jest-environment jsdom */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { CommissionSavings } from "./CommissionSavings";
import { HomeConditions, HomeCopilot, HomeDemo, HomeGear, HomeLog, HomePlanner, HomeRegister } from "./HomeDemo";

expect.extend(toHaveNoViolations);

function setup() {
  return render(
    <HomeDemo>
      <HomePlanner />
      <HomeGear />
      <HomeRegister />
      <HomeCopilot />
      <HomeLog />
      <HomeConditions />
    </HomeDemo>,
  );
}
const widget = (id: string) => within(document.getElementById(id)!);
const confirm = (id: string) => {
  fireEvent.click(widget(`confirm-${id}`).getByRole("button", { name: "Confirm" }));
  act(() => void jest.advanceTimersByTime(700));
};

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it("has no axe violations", async () => {
  const { container } = setup();
  jest.useRealTimers();
  expect(await axe(container)).toHaveNoViolations();
});

it("a counter sale takes two seats from the website and fills the planner", () => {
  setup();
  expect(widget("register").getByText("6 seats left")).toBeTruthy();
  fireEvent.click(widget("register").getByRole("button", { name: /Simulate payment · ฿3,800/ }));
  expect(widget("register").getByText("4 seats left")).toBeTruthy();
  expect(widget("register").getByText("6 → 4 left on every channel")).toBeTruthy();
  expect(widget("planner").getByRole("button", { name: /Sunset Fun Dive, .* 8 of 12 booked/ })).toBeTruthy();
});

it("confirming the move updates planner, conditions and log, and Undo reverses it", () => {
  setup();
  expect(widget("conditions-demo").getByText("Outside limits")).toBeTruthy();
  confirm("move");
  expect(widget("conditions-demo").getByText("Resolved")).toBeTruthy();
  expect(widget("planner").queryByRole("button", { name: /Sunset Fun Dive, / })).toBeNull();
  fireEvent.click(widget("planner").getByRole("button", { name: "Next day" }));
  expect(widget("planner").getByRole("button", { name: /Sunset Fun Dive, / })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(widget("conditions-demo").getByText("Outside limits")).toBeTruthy();
  expect(screen.getByText(/reschedule_session reversed/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
  // The proposal comes back, so "See the proposed fix" still leads somewhere.
  confirm("move");
  expect(widget("conditions-demo").getByText("Resolved")).toBeTruthy();
});

it("keeps the proposal's anchor after Cancel", () => {
  setup();
  fireEvent.click(widget("confirm-move").getByRole("button", { name: "Cancel" }));
  expect(document.getElementById("confirm-move")?.textContent).toContain("Nothing changed");
});

it("confirming the gear block moves the unit to maintenance and focuses the result", () => {
  setup();
  expect(widget("gear-board").getByText("2 units have maintenance due within 14 days.")).toBeTruthy();
  confirm("gear");
  expect(widget("gear-board").getByText("1 unit has maintenance due within 14 days.")).toBeTruthy();
  expect(document.activeElement?.textContent).toContain("block_gear_for_maintenance");
});

it("cancelling changes nothing", () => {
  setup();
  fireEvent.click(widget("confirm-move").getByRole("button", { name: "Cancel" }));
  expect(screen.getByText(/Nothing changed/, { selector: "p" })).toBeTruthy();
  expect(widget("conditions-demo").getByText("Outside limits")).toBeTruthy();
});

it("works out the yearly commission", () => {
  render(<CommissionSavings />);
  expect(screen.getByText("฿552,960")).toBeTruthy();
  fireEvent.change(screen.getByLabelText(/Fee charged/), { target: { value: "10" } });
  expect(screen.getByText("฿921,600")).toBeTruthy();
});

it("moves between gear tabs with the arrow keys", () => {
  setup();
  const inventory = widget("gear-board").getByRole("tab", { name: "Inventory" });
  inventory.focus();
  fireEvent.keyDown(inventory, { key: "ArrowRight" });
  const maintenance = widget("gear-board").getByRole("tab", { name: "Maintenance" });
  expect(maintenance.getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(maintenance);
});

it("confirms at once when the visitor prefers reduced motion", () => {
  const original = window.matchMedia;
  window.matchMedia = ((query: string) => ({ matches: query.includes("reduce") })) as unknown as typeof window.matchMedia;
  setup();
  fireEvent.click(widget("confirm-move").getByRole("button", { name: "Confirm" }));
  act(() => void jest.advanceTimersByTime(0));
  expect(widget("conditions-demo").getByText("Resolved")).toBeTruthy();
  window.matchMedia = original;
});
