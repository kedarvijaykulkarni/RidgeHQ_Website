/**
 * @jest-environment jsdom
 */
import * as React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { dailyCloseDemo } from "@/lib/config/demos/daily-close";
import { cashVariance, dailyCloseTotals, formatMoney } from "@/components/demo/daily-close-model";
import { DailyClose } from "@/components/demo/DailyClose";
import { DailyCloseView } from "@/components/demo/DailyCloseView";
import { DemoIsland } from "@/components/demo/DemoIsland";

expect.extend(toHaveNoViolations);

const id = "t-dc";

describe("daily close model", () => {
  it("adds takings by origin and method, and nets refunds and credit notes", () => {
    const t = dailyCloseTotals(dailyCloseDemo);
    expect(t.byOrigin).toEqual({ Online: 103.5, POS: 57, Partner: 90 });
    expect(t.byMethod).toEqual({ cash: 57, card: 90, online: 103.5 });
    expect(t.takings).toBe(250.5);
    expect(t.net).toBe(230.5); // 250.50 − 0 refunds − 20 credit note
    expect(t.commission).toBe(9);
    expect(t.expected).toBe(157); // float 100 + cash 57
  });

  it("ignores cancelled orders", () => {
    const t = dailyCloseTotals({
      ...dailyCloseDemo,
      orders: [{ no: "X", origin: "POS", status: "Cancelled", paid: 50, method: "cash", commission: 5 }],
    });
    expect(t.takings).toBe(0);
    expect(t.commission).toBe(0);
    expect(t.expected).toBe(100);
  });

  it("computes the variance in cents and refuses a blank, negative or malformed amount", () => {
    expect(cashVariance("137", 157)).toBe(-20);
    expect(cashVariance(".50", 0)).toBe(0.5);
    expect(cashVariance("157.10", 157)).toBe(0.1);
    for (const bad of ["", "-5", "1e2", "157.005"]) expect(cashVariance(bad, 157)).toBeNull();
    expect(formatMoney(-20, "EUR")).toBe("−€20.00");
  });
});

describe("DailyClose widget", () => {
  it("won't close the day without a counted amount", () => {
    const { container } = render(<DailyClose data={dailyCloseDemo} idPrefix={id} />);
    fireEvent.change(container.querySelector("input")!, { target: { value: "" } });
    expect(container.textContent).toContain("Enter the counted amount");
    expect((screen.getByRole("button", { name: "Simulate close day" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("shows Matches, then Short when counted cash is below expected, and closes the day", async () => {
    render(<DailyClose data={dailyCloseDemo} idPrefix={id} />);
    expect(screen.getByText("Matches")).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/Counted cash/), { target: { value: "137" } });
    expect(screen.getByText("Short €20.00")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Simulate close day" }));
    expect(screen.getByText(/Day closed by Marta at 19:05/)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Day closed. Cash difference −€20.00.");
    await waitFor(() => expect(document.activeElement?.textContent).toMatch(/Day closed by/));
  });

  it("switches tabs with the arrow keys (WAI-ARIA tabs)", () => {
    render(<DailyClose data={dailyCloseDemo} idPrefix={id} />);
    const origin = screen.getByRole("tab", { name: "By origin" });
    origin.focus();
    fireEvent.keyDown(origin, { key: "ArrowRight" });
    const method = screen.getByRole("tab", { name: "By method" });
    expect(method.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(method);
    expect(screen.getByRole("tabpanel").id).toBe(`${id}-panel-method`);

    const selected = () => screen.getByRole("tab", { selected: true });
    fireEvent.keyDown(method, { key: "ArrowLeft" });
    expect(selected().textContent).toBe("By origin");
    expect(document.activeElement).toBe(selected());
    fireEvent.keyDown(selected(), { key: "End" });
    expect(selected().textContent).toBe("By method");
    expect(document.activeElement).toBe(selected());
    fireEvent.keyDown(selected(), { key: "Home" });
    expect(selected().textContent).toBe("By origin");
    expect(document.activeElement).toBe(selected());
    fireEvent.keyDown(selected(), { key: "ArrowLeft" }); // wraps
    expect(selected().textContent).toBe("By method");
  });

  it("has no axe violations, static or interactive", async () => {
    const s = render(
      <DailyCloseView data={dailyCloseDemo} idPrefix="s" tab="origin" counted="157.00" closed={null} />,
    );
    expect(await axe(s.container)).toHaveNoViolations();
    s.unmount();
    const i = render(<DailyClose data={dailyCloseDemo} idPrefix={id} />);
    fireEvent.click(screen.getByRole("button", { name: "Simulate close day" }));
    expect(await axe(i.container)).toHaveNoViolations();
  });
});

describe("DemoIsland", () => {
  it("keeps the static markup until loaded, then hands focus to the interactive twin", async () => {
    render(
      <DemoIsland widget="dailyClose" props={{ data: dailyCloseDemo, idPrefix: id }}>
        <DailyCloseView data={dailyCloseDemo} idPrefix={id} tab="origin" counted="157.00" closed={null} />
      </DemoIsland>,
    );
    const input = screen.getByLabelText(/Counted cash/);
    await act(async () => {
      input.focus(); // keyboard intent loads the interactive code
    });
    // The interactive twin replaces the static input (a new element, same id)
    // and receives the focus the static one had.
    await waitFor(() => expect(screen.getByLabelText(/Counted cash/)).not.toBe(input));
    await waitFor(() => expect(document.activeElement).toBe(screen.getByLabelText(/Counted cash/)));
    fireEvent.change(screen.getByLabelText(/Counted cash/), { target: { value: "160" } });
    expect(screen.getByText("Over €3.00")).toBeTruthy();
  });

  it("holds the upgrade while a pointer press is in progress, then replays its click", async () => {
    render(
      <DemoIsland widget="dailyClose" props={{ data: dailyCloseDemo, idPrefix: id }}>
        <DailyCloseView data={dailyCloseDemo} idPrefix={id} tab="origin" counted="157.00" closed={null} />
      </DemoIsland>,
    );
    const staticButton = screen.getByRole("button", { name: "Simulate close day" });
    fireEvent.pointerDown(staticButton);
    // The press starts the load; the chunk resolves mid-press and the static
    // button must still be there.
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(screen.getByRole("button", { name: "Simulate close day" })).toBe(staticButton);
    await act(async () => {
      fireEvent.pointerUp(staticButton);
      fireEvent.click(staticButton);
    });
    await waitFor(() => expect(screen.getByText(/Day closed by Marta/)).toBeTruthy());
  });

  it("replays arrow keys pressed on a static tab before the code loaded", async () => {
    render(
      <DemoIsland widget="dailyClose" props={{ data: dailyCloseDemo, idPrefix: id }}>
        <DailyCloseView data={dailyCloseDemo} idPrefix={id} tab="origin" counted="157.00" closed={null} />
      </DemoIsland>,
    );
    const staticTab = screen.getByRole("tab", { name: "By origin" });
    await act(async () => {
      staticTab.focus(); // starts the load
      fireEvent.keyDown(staticTab, { key: "End" }); // pressed before the chunk arrives
    });
    await waitFor(() => expect(screen.getByRole("tab", { selected: true }).textContent).toBe("By method"));
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "By method" }));
    expect(screen.getByRole("tabpanel").id).toBe(`${id}-panel-method`);
  });

  it("keeps a value typed and replays a click made before the code loaded", async () => {
    render(
      <DemoIsland widget="dailyClose" props={{ data: dailyCloseDemo, idPrefix: id }}>
        <DailyCloseView data={dailyCloseDemo} idPrefix={id} tab="origin" counted="157.00" closed={null} />
      </DemoIsland>,
    );
    // jsdom has no IntersectionObserver: nothing loads until intent.
    const staticInput = screen.getByLabelText(/Counted cash/) as HTMLInputElement;
    staticInput.value = "137"; // typed into the static (uncontrolled) input
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Simulate close day" }));
    });
    await waitFor(() => expect(screen.getByText(/Day closed by Marta/)).toBeTruthy());
    expect(screen.getByRole("status").textContent).toBe("Day closed. Cash difference −€20.00.");
  });
});
