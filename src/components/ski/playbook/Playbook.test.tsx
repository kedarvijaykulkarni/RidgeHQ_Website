/** @jest-environment jsdom */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { PlaybookProvider } from "./PlaybookStore";
import { DayTimeline } from "./DayTimeline";
import { CopilotConfirm } from "./CopilotConfirm";
import { NoShowCalc } from "./NoShowCalc";
import { PreSeasonChecklist } from "./PreSeasonChecklist";

expect.extend(toHaveNoViolations);

const status = () => document.getElementById("rh-status")?.textContent;
const dayFix = () => document.getElementById("day-fix")?.textContent ?? "";

function Shared() {
  return (
    <PlaybookProvider>
      <DayTimeline />
      <CopilotConfirm />
    </PlaybookProvider>
  );
}

afterEach(() => {
  jest.useRealTimers();
  document.getElementById("rh-status")?.remove();
});

describe("Day timeline", () => {
  it("switches moments on click and with the arrow keys", () => {
    render(<Shared />);
    const tab = (name: string) => screen.getByRole("tab", { name });
    expect(tab("22:14 Fri").getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toMatch(/Booking after close/);

    fireEvent.click(tab("07:30"));
    expect(screen.getByRole("tabpanel").textContent).toMatch(/Board check/);

    fireEvent.keyDown(tab("07:30"), { key: "ArrowRight" });
    expect(document.activeElement).toBe(tab("08:10"));
    expect(screen.getByRole("tabpanel").textContent).toMatch(/Copilot fix/);
    expect(dayFix()).toMatch(/Proposed/);
    expect(dayFix()).toMatch(/Waiting for a confirm · nothing has changed yet/);

    fireEvent.keyDown(tab("08:10"), { key: "End" });
    expect(tab("16:30").getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toMatch(/CHF 6,130/);
  });
});

describe("Copilot confirm (shared with the 08:10 moment)", () => {
  it("confirms after a delay, moves the private, focuses the card, then undoes", () => {
    jest.useFakeTimers();
    render(<Shared />);
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    const busy = screen.getByRole("button", { name: "Confirming…" }) as HTMLButtonElement;
    expect(busy.disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Cancel" }) as HTMLButtonElement).disabled).toBe(true);

    act(() => {
      jest.advanceTimersByTime(600);
    });
    const card = document.getElementById("confirm-move")!;
    expect(card.textContent).toMatch(/reschedule_session done\. Private · 3 h moved to 12:30–15:30\./);
    expect(document.activeElement).toBe(card);
    expect(dayFix()).toMatch(/Moved/);
    expect(dayFix()).toMatch(/12:30–15:30/);
    expect(dayFix()).toMatch(/confirmed by Marc \(Desk Manager\)/);
    act(() => {
      jest.advanceTimersByTime(50);
    });
    expect(status()).toBe("Done. Private moved to 12:30. See the 08:10 moment in the day timeline.");

    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(card.textContent).toBe("Undone. A reversal was logged and the private is back at 09:30.");
    expect(document.activeElement).toBe(document.getElementById("confirm-move"));
    expect(dayFix()).toMatch(/Proposed/);
    act(() => {
      jest.advanceTimersByTime(50);
    });
    expect(status()).toBe("Undone. The private is back at 09:30.");
  });

  it("cancels without changing anything", () => {
    jest.useFakeTimers();
    render(<Shared />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    const card = document.getElementById("confirm-move")!;
    expect(card.textContent).toBe("Cancelled reschedule_session. Nothing changed.");
    expect(document.activeElement).toBe(card);
    expect(dayFix()).toMatch(/Proposed/);
    act(() => {
      jest.advanceTimersByTime(50);
    });
    expect(status()).toBe("Cancelled. Nothing changed.");
  });
});

describe("No-show calculator", () => {
  it("renders the default estimate and recomputes on input", () => {
    render(<NoShowCalc />);
    expect(document.getElementById("c-out")?.textContent).toBe("CHF 20,520");
    expect(document.getElementById("c-formula")?.textContent).toBe("120 × 6% × CHF 95 × 30 weeks");

    fireEvent.change(document.getElementById("c-bookings")!, { target: { value: "1000" } });
    fireEvent.change(document.getElementById("c-rate")!, { target: { value: "7.5" } });
    expect(document.getElementById("o-bookings")?.textContent).toBe("1,000");
    expect(document.getElementById("o-rate")?.textContent).toBe("7.5");
    expect(document.getElementById("c-out")?.textContent).toBe("CHF 213,750");
    expect(document.getElementById("c-formula")?.textContent).toBe("1,000 × 7.5% × CHF 95 × 30 weeks");
  });
});

describe("Pre-season checklist", () => {
  it("counts ticks, announces them and prints", () => {
    jest.useFakeTimers();
    const print = jest.fn();
    window.print = print;
    render(<PreSeasonChecklist />);
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes).toHaveLength(12);
    expect(document.getElementById("check-count")?.textContent).toBe("0");

    fireEvent.click(boxes[0]);
    fireEvent.click(boxes[11]);
    expect(document.getElementById("check-count")?.textContent).toBe("2");
    act(() => {
      jest.advanceTimersByTime(50);
    });
    expect(status()).toBe("2 of 12 done.");

    fireEvent.click(boxes[0]);
    expect(document.getElementById("check-count")?.textContent).toBe("1");

    fireEvent.click(screen.getByRole("button", { name: "Print checklist" }));
    expect(print).toHaveBeenCalledTimes(1);
  });
});

describe("accessibility", () => {
  it("has no axe violations", async () => {
    const a = render(<Shared />);
    expect(await axe(a.container)).toHaveNoViolations();
    a.unmount();
    const b = render(<NoShowCalc />);
    expect(await axe(b.container)).toHaveNoViolations();
    b.unmount();
    const c = render(<PreSeasonChecklist />);
    expect(await axe(c.container)).toHaveNoViolations();
  });

  it("has no axe violations after the Copilot confirm resolves", async () => {
    const { container } = render(<Shared />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(await axe(container)).toHaveNoViolations();
  });
});
