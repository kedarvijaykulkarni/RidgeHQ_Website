/** @jest-environment jsdom */
import type * as React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { NoShowsProvider } from "./NoShowsState";
import { Calculator, CopilotConfirm, HeroFigure, PrintButton, ResellDesk } from "./NoShowsWidgets";
import { STEPS, TimelineTabs } from "./TimelineTabs";

expect.extend(toHaveNoViolations);

// next/link prefetches on idle and updates state outside act(); a plain anchor is enough here.
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const text = (id: string) => document.getElementById(id)?.textContent;
const status = () => document.getElementById("rh-status")?.textContent;

function Page() {
  return (
    <NoShowsProvider>
      <HeroFigure />
      <Calculator />
      <h4 id="resell-title">Kids Group · Level 2 · Sat 19 Dec 09:30</h4>
      <ResellDesk />
      <CopilotConfirm />
      <PrintButton />
    </NoShowsProvider>
  );
}

beforeEach(() => {
  jest.useFakeTimers();
  document.getElementById("rh-status")?.remove();
});
afterEach(() => {
  jest.useRealTimers();
});

describe("Timeline tabs", () => {
  it("shows step 1 first, switches on click and with arrow keys", async () => {
    const { container } = render(<TimelineTabs />);
    const tab = (name: RegExp) => screen.getByRole("tab", { name });
    expect(tab(/Booked/).getAttribute("aria-selected")).toBe("true");
    expect(text("tl-what")).toBe(STEPS.t1[0]);
    expect(text("tl-result")).toBe(STEPS.t1[1]);
    expect((document.getElementById("tl-panel-t2") as HTMLElement).hidden).toBe(true);

    fireEvent.click(tab(/Cancels/));
    expect(text("tl-what")).toBe(STEPS.t3[0]);
    expect((document.getElementById("tl-panel-t3") as HTMLElement).hidden).toBe(false);
    expect((document.getElementById("tl-panel-t1") as HTMLElement).hidden).toBe(true);

    fireEvent.keyDown(tab(/Cancels/), { key: "ArrowRight" });
    expect(document.activeElement).toBe(tab(/Resold/));
    expect(text("tl-result")).toBe(STEPS.t4[1]);
    fireEvent.keyDown(tab(/Resold/), { key: "End" });
    expect(tab(/Roster/).getAttribute("aria-selected")).toBe("true");

    jest.useRealTimers();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("No-shows widgets (shared store)", () => {
  it("renders the example defaults and recomputes the calculator and hero figure", () => {
    render(<Page />);
    expect(text("hero-figure")).toBe("CHF 20,520");
    expect(text("hero-formula")).toBe("120 bookings/week × 6% × CHF 95 × 30 weeks");
    expect(text("c-places")).toBe("216");
    expect(text("c-cost")).toBe("CHF 20,520");
    expect(text("c-back")).toBe("CHF 6,156");

    fireEvent.change(document.getElementById("c-bookings") as HTMLInputElement, { target: { value: "1000" } });
    fireEvent.change(document.getElementById("c-rate") as HTMLInputElement, { target: { value: "6.5" } });
    expect(text("o-bookings")).toBe("1,000");
    expect(text("o-rate")).toBe("6.5");
    // 1000 × 30 × 6.5% = 1950 places × 95 = 185,250; 30% back = 55,575
    expect(text("c-places")).toBe("1,950");
    expect(text("c-cost")).toBe("CHF 185,250");
    expect(text("c-back")).toBe("CHF 55,575");
    expect(text("hero-figure")).toBe("CHF 185,250");
    expect(text("hero-formula")).toBe("1000 bookings/week × 6.5% × CHF 95 × 30 weeks");
  });

  it("Copilot confirm frees 2 places, then the desk resells one", () => {
    render(<Page />);
    const sell = screen.getByRole("button", { name: /Simulate desk sale/ }) as HTMLButtonElement;
    expect(text("kids-places")).toBe("Sold out");
    expect(document.getElementById("kids-places")?.className).toBe("app-badge app-badge-danger");
    expect(sell.disabled).toBe(true);
    expect(text("resell-log")).toMatch(/still active/);

    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    const confirming = screen.getByRole("button", { name: "Confirming…" }) as HTMLButtonElement;
    expect(confirming.disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Cancel" }) as HTMLButtonElement).disabled).toBe(true);

    act(() => {
      jest.advanceTimersByTime(600);
    });
    act(() => {
      jest.advanceTimersByTime(30);
    });
    expect(document.activeElement?.textContent).toMatch(/cancel_booking done\. Order #SK-2291 cancelled/);
    expect(screen.getByRole("link", { name: "See the desk" }).getAttribute("href")).toBe("#resell-title");
    expect(status()).toBe("cancel_booking done. Two places are back on sale on every channel.");
    expect(text("kids-places")).toBe("2 places left");
    expect(document.getElementById("kids-places")?.className).toBe("app-badge app-badge-warning");
    expect(text("resell-log")).toBe("cancel_booking · #SK-2291 · credit note CN-0412 · places 0 → 2 on every channel");

    fireEvent.click(sell);
    act(() => {
      jest.advanceTimersByTime(30);
    });
    expect(text("kids-places")).toBe("1 place left");
    expect(sell.textContent).toBe("Sold ✓ · CHF 95");
    expect(sell.disabled).toBe(true);
    expect(text("resell-log")).toBe("Desk sale · places 2 → 1 on every channel · platform commission CHF 0.00");
    expect(status()).toBe("Desk sale simulated. One freed place resold; 1 place left on every channel.");
  });

  it("Copilot cancel changes nothing and focuses the resolved note", () => {
    render(<Page />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    act(() => {
      jest.advanceTimersByTime(30);
    });
    expect(document.activeElement?.textContent).toBe("Cancelled cancel_booking. Nothing changed.");
    expect(status()).toBe("Cancelled cancel_booking. Nothing changed.");
    expect(text("kids-places")).toBe("Sold out");
  });

  it("print calls window.print", () => {
    const print = jest.fn();
    window.print = print;
    render(<Page />);
    fireEvent.click(screen.getByRole("button", { name: "Print checklist" }));
    expect(print).toHaveBeenCalled();
  });

  it("has no axe violations", async () => {
    jest.useRealTimers();
    const { container } = render(<Page />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
