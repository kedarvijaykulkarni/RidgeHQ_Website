/** @jest-environment jsdom */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { MultiChannelStore } from "./MultiChannelStore";
import { LadderTabs } from "./LadderTabs";
import { SyncWidget } from "./SyncWidget";
import { AvailabilityWidget } from "./AvailabilityWidget";
import { CopilotConfirm } from "./CopilotConfirm";
import { CommissionCalc } from "./CommissionCalc";
import { SellChecklist } from "./SellChecklist";

expect.extend(toHaveNoViolations);

const status = () => document.getElementById("rh-status")?.textContent;
const byId = (id: string) => document.getElementById(id) as HTMLElement;
const button = (name: string | RegExp) => screen.getByRole("button", { name }) as HTMLButtonElement;

function flush(ms = 50) {
  act(() => {
    jest.advanceTimersByTime(ms);
  });
}

function Shared() {
  return (
    <MultiChannelStore>
      <SyncWidget />
      <AvailabilityWidget />
      <CopilotConfirm />
    </MultiChannelStore>
  );
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.useRealTimers();
  document.getElementById("rh-status")?.remove();
});

describe("LadderTabs", () => {
  it("starts on the front desk and moves with click and arrow keys", async () => {
    const { container } = render(<LadderTabs />);
    const selected = () => screen.getByRole("tab", { selected: true });
    expect(selected().textContent).toBe("1Front desk");
    expect(screen.getByRole("tabpanel").textContent).toContain("The 08:45 queue");

    fireEvent.click(screen.getByRole("tab", { name: /Online marketplaces/ }));
    expect(screen.getByRole("tabpanel").textContent).toContain("Marketplaces and OTAs");
    expect(screen.getByRole("link", { name: "Channel Manager status →" }).getAttribute("href")).toBe(
      "/products/channel-manager",
    );

    fireEvent.keyDown(selected(), { key: "ArrowRight" });
    expect(selected().textContent).toBe("1Front desk");
    expect(document.activeElement).toBe(selected());
    fireEvent.keyDown(selected(), { key: "End" });
    expect(selected().textContent).toContain("Online marketplaces");

    jest.useRealTimers();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Desk and website sync", () => {
  it("draws desk and website sales from one counter until sold out", () => {
    render(<Shared />);
    const seats = byId("web-seats");
    expect(seats.textContent).toBe("6 seats left");
    expect(seats.className).toBe("app-badge app-badge-success");
    expect(byId("sync-drawer").hidden).toBe(true);

    fireEvent.click(button("Simulate desk sale · 2 seats"));
    expect(seats.textContent).toBe("4 seats left");
    expect(seats.className).toBe("app-badge app-badge-warning");
    expect(byId("sync-drawer").hidden).toBe(false);
    expect(byId("sync-time").textContent).toBe("Sync event · 08:47 · Desk");
    expect(byId("sync-text").textContent).toBe("Seats: 6 → 4 left on every channel");
    flush();
    expect(status()).toBe("Sold. 4 seats left on every channel.");

    fireEvent.click(button("Simulate online booking · 1 seat"));
    expect(byId("sync-time").textContent).toBe("Sync event · 08:48 · Website");
    expect(seats.textContent).toBe("3 seats left");

    fireEvent.click(button("Simulate desk sale · 2 seats"));
    expect(seats.textContent).toBe("1 seat left");
    expect(button("Simulate desk sale · 2 seats").disabled).toBe(true);

    fireEvent.click(button("Simulate online booking · 1 seat"));
    expect(seats.textContent).toBe("Sold out");
    expect(seats.className).toBe("app-badge app-badge-danger");
    expect(byId("widget-card").className).toContain("opacity-60");
    expect(button("Simulate online booking · 1 seat").disabled).toBe(true);
    flush();
    expect(status()).toBe("Sold. Adult Snowboard Beginners is now sold out on every channel.");
  });
});

describe("Availability, partner statement and Copilot confirm", () => {
  it("records a partner booking once and adds the statement row", () => {
    render(<Shared />);
    expect(byId("k1-count").textContent).toBe("5/8");
    expect(byId("partner-rows").querySelectorAll("tr")).toHaveLength(2);

    fireEvent.click(button("Simulate partner booking · 1 child"));
    expect(byId("k1-count").textContent).toBe("6/8");
    expect(byId("k1-bar").style.width).toBe("75%");
    const lefts = document.querySelectorAll("[data-left]");
    expect([...lefts].map((el) => el.textContent)).toEqual(["2 left", "2 left", "2 left"]);
    const rows = byId("partner-rows").querySelectorAll("tr");
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toBe("Hôtel Médran (demo)#2196CHF 95CHF 9.50 · 10%");
    expect(rows[0].className).toBe("bg-app-sky/60");
    expect(button("Partner booking recorded ✓").disabled).toBe(true);
    flush();
    expect(status()).toBe(
      "Partner booking recorded. 2 places left on every channel, CHF 9.50 commission added to the statement.",
    );
  });

  it("confirm makes the session visible, focuses the result, and undo hides it again", async () => {
    const { container } = render(<Shared />);
    expect(byId("vis-badge").textContent).toBe("Hidden");

    fireEvent.click(button("Confirm"));
    expect(button("Confirming…").disabled).toBe(true);
    expect(button("Cancel").disabled).toBe(true);
    flush(600);
    expect(byId("vis-badge").textContent).toBe("Visible");
    expect(byId("vis-badge").className).toBe("app-badge app-badge-success");
    const card = byId("confirm-vis");
    expect(card.textContent).toContain("toggle_ecommerce_visibility done. Kids Group · Level 1 is now on your website.");
    expect(document.activeElement).toBe(card);
    flush();
    expect(status()).toBe("Done. Kids Group Level 1 is now visible on your website. See the partners widget above.");

    jest.useRealTimers();
    expect(await axe(container)).toHaveNoViolations();
    jest.useFakeTimers();

    fireEvent.click(button("Undo"));
    expect(byId("vis-badge").textContent).toBe("Hidden");
    expect(byId("confirm-vis").textContent).toBe("Undone. A reversal was logged and the session is hidden again.");
    expect(document.activeElement).toBe(byId("confirm-vis"));
    flush();
    expect(status()).toBe("Undone. The session is hidden from the website again.");
  });

  it("cancel changes nothing and focuses the result", async () => {
    const { container } = render(<Shared />);
    fireEvent.click(button("Cancel"));
    const card = byId("confirm-vis");
    expect(card.textContent).toBe("Cancelled toggle_ecommerce_visibility. Nothing changed.");
    expect(document.activeElement).toBe(card);
    expect(byId("vis-badge").textContent).toBe("Hidden");
    flush();
    expect(status()).toBe("Cancelled. Nothing changed.");
    jest.useRealTimers();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("has no axe violations in its initial state", async () => {
    jest.useRealTimers();
    const { container } = render(<Shared />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("CommissionCalc", () => {
  it("renders the default estimate and recomputes on input", async () => {
    const { container } = render(<CommissionCalc />);
    expect(byId("c-out").textContent).toBe("CHF 21,888");
    expect(byId("c-formula").textContent).toBe("320 × CHF 95 × 6% × 12");

    fireEvent.change(byId("c-bookings"), { target: { value: "1000" } });
    fireEvent.change(byId("c-fee"), { target: { value: "6.5" } });
    expect(byId("o-bookings").textContent).toBe("1,000");
    expect(byId("o-fee").textContent).toBe("6.5");
    expect(byId("c-out").textContent).toBe("CHF 74,100");
    expect(byId("c-formula").textContent).toBe("1,000 × CHF 95 × 6.5% × 12");

    jest.useRealTimers();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("SellChecklist", () => {
  it("counts ticked steps, announces them, and prints", async () => {
    const print = jest.fn();
    window.print = print;
    const { container } = render(<SellChecklist />);
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes).toHaveLength(9);
    expect(byId("check-count").textContent).toBe("0");

    fireEvent.click(boxes[0]);
    fireEvent.click(boxes[4]);
    expect(byId("check-count").textContent).toBe("2");
    flush();
    expect(status()).toBe("2 of 9 done.");
    fireEvent.click(boxes[0]);
    expect(byId("check-count").textContent).toBe("1");

    fireEvent.click(button("Print checklist"));
    expect(print).toHaveBeenCalledTimes(1);

    jest.useRealTimers();
    expect(await axe(container)).toHaveNoViolations();
  });
});
