/** @jest-environment jsdom */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { MorningStoreProvider } from "./MorningStore";
import { MorningMoments } from "./MorningMoments";
import { AssignmentBoard } from "./AssignmentBoard";
import { CopilotConfirm } from "./CopilotConfirm";
import { AuditLog } from "./AuditLog";
import { CapacityCalculator } from "./CapacityCalculator";
import { MorningChecklist } from "./MorningChecklist";

expect.extend(toHaveNoViolations);

function Demo() {
  return (
    <MorningStoreProvider>
      <section aria-label="Board">
        <MorningMoments />
      </section>
      <section aria-label="Assignments">
        <AssignmentBoard />
      </section>
      <section aria-label="Copilot">
        <CopilotConfirm />
        <AuditLog />
      </section>
    </MorningStoreProvider>
  );
}

const status = () => document.getElementById("rh-status")?.textContent;
const flush = (ms = 50) => act(() => jest.advanceTimersByTime(ms));
const pickButton = (name: RegExp) => screen.getByRole("button", { name });
const panel930 = () => document.getElementById("tl-panel-4") as HTMLElement;
const auditRows = () => Array.from(document.querySelectorAll("#audit-log > li")).map((li) => li.textContent);

describe("morning assignment widgets", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("steps through the morning moments with click and arrow keys", () => {
    render(<Demo />);
    const tab = (t: string) => screen.getByRole("tab", { name: t });
    expect(tab("07:30").getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toContain("Board check.");

    tab("07:30").focus();
    fireEvent.keyDown(tab("07:30"), { key: "ArrowRight" });
    expect(tab("08:00").getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tab("08:00"));
    expect(screen.getByRole("tabpanel").textContent).toContain("First walk-ins.");

    fireEvent.keyDown(tab("08:00"), { key: "End" });
    expect(document.activeElement).toBe(tab("09:30"));
    expect(panel930().hidden).toBe(false);
    expect(panel930().textContent).toContain("No instructor");

    fireEvent.click(tab("08:45"));
    expect(tab("08:45").getAttribute("aria-selected")).toBe("true");
    expect(panel930().hidden).toBe(true);
  });

  it("shows the overlap for Léa, lets the director assign Tom, and logs it", () => {
    render(<Demo />);
    const assign = () => document.getElementById("assign-btn") as HTMLButtonElement;
    const detail = () => document.getElementById("sb-detail")!.textContent;

    expect(detail()).toContain("Overlaps 09:30–12:00 Kids Group · Level 2");
    expect(assign().disabled).toBe(true);
    expect(pickButton(/Léa D\. for Private 3 h: Overlap/).getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(pickButton(/Tom R\. for Private 3 h: Free · no FR/));
    flush();
    expect(pickButton(/Tom R\. for Private/).getAttribute("aria-pressed")).toBe("true");
    expect(detail()).toContain("EN · DE on profile; the note asks for French");
    expect(detail()).toContain("CHF 38 × 3 h = CHF 114 (rule: per hour)");
    expect(status()).toBe(
      "Tom R. selected. Free 09:30–12:30. Languages EN and DE, the family asked for French.",
    );
    expect(assign().disabled).toBe(false);
    expect(assign().textContent).toBe("Assign Tom R.");

    fireEvent.click(assign());
    flush();
    expect(assign().textContent).toBe("Assigned ✓");
    expect(assign().disabled).toBe(true);
    expect(detail()).toContain("Assigned. Shown on the planner by instructor.");
    expect(status()).toBe("Tom R. assigned to the private at 09:30.");
    expect(auditRows()[0]).toContain("Marc (Desk Manager) assigned Tom R. to Private · 3 h");
    expect(within(panel930()).getByText("Tom R.")).toBeTruthy();
  });

  it("confirms the Copilot reschedule, updates board and timeline, then undoes it", () => {
    render(<Demo />);
    const confirm = screen.getByRole("button", { name: "Confirm" }) as HTMLButtonElement;
    fireEvent.click(confirm);
    expect(confirm.textContent).toBe("Confirming…");
    expect(confirm.disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Cancel" }) as HTMLButtonElement).disabled).toBe(true);

    flush(600);
    const card = document.getElementById("confirm-move")!;
    expect(card.textContent).toContain("reschedule_session done. Private · 3 h moved to 12:30–15:30.");
    expect(document.activeElement).toBe(card);
    flush();
    expect(status()).toBe("Done. Private moved to 12:30. Léa D. now fits on the assignment board.");

    expect(pickButton(/Léa D\. for Private 3 h: Fit/)).toBeTruthy();
    expect((document.getElementById("assign-btn") as HTMLButtonElement).disabled).toBe(false);
    expect(document.getElementById("sb-detail")!.textContent).toContain("Free 12:30–15:30");
    expect(panel930().textContent).toContain("12:30");
    expect(panel930().textContent).toContain("Planned, unassigned");
    expect(auditRows()[0]).toContain("reschedule_session · Private · 3 h → 12:30–15:30 · confirmed by Marc");

    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    flush();
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
    expect(status()).toBe("Undone. The private is back at 09:30.");
    expect(auditRows()[0]).toContain("Undo · reschedule_session reversed · Private back at 09:30");
    expect(pickButton(/Léa D\. for Private 3 h: Overlap/)).toBeTruthy();
    expect(panel930().textContent).toContain("No instructor");
  });

  it("restores the earlier instructor when the reschedule is undone", () => {
    render(<Demo />);
    fireEvent.click(pickButton(/Tom R\. for Private 3 h: Free/));
    fireEvent.click(document.getElementById("assign-btn")!);
    flush();
    expect(within(panel930()).getByText("Tom R.")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    flush(600);
    // Tom is busy at 12:30, so the reschedule leaves the private unassigned.
    expect(panel930().textContent).toContain("Planned, unassigned");

    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    flush();
    expect(panel930().textContent).toContain("09:30");
    expect(within(panel930()).getByText("Tom R.")).toBeTruthy();
  });

  it("cancels the Copilot action and moves focus to the result", () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    const card = document.getElementById("confirm-move")!;
    expect(card.textContent).toBe("Cancelled reschedule_session. Nothing changed.");
    expect(document.activeElement).toBe(card);
    flush();
    expect(status()).toBe("Cancelled. Nothing changed.");
    expect(auditRows()).toHaveLength(2);
  });

  it("computes capacity from the sliders", () => {
    render(<CapacityCalculator />);
    const text = (id: string) => document.getElementById(id)!.textContent;
    expect(text("k-places")).toBe("72");
    expect(text("k-rev")).toBe("CHF 6,840");
    expect(text("k-formula")).toBe("9 group instructors × 8 pupils = 72 places");

    fireEvent.change(document.getElementById("k-staff")!, { target: { value: "20" } });
    expect(text("ok-staff")).toBe("20");
    expect(text("k-places")).toBe("120");
    expect(text("k-rev")).toBe("CHF 11,400");

    fireEvent.change(document.getElementById("k-private")!, { target: { value: "95" } });
    expect(text("k-formula")).toBe("1 group instructor × 8 pupils = 8 places");
  });

  it("counts checked items and prints", () => {
    const print = jest.fn();
    window.print = print;
    render(<MorningChecklist />);
    fireEvent.click(screen.getByLabelText("Register opened before the queue arrives"));
    fireEvent.click(screen.getByLabelText("Tomorrow's rosters checked for levels"));
    expect(document.getElementById("check-count")!.textContent).toBe("2");
    flush();
    expect(status()).toBe("2 of 9 done.");
    fireEvent.click(screen.getByLabelText("Tomorrow's rosters checked for levels"));
    expect(document.getElementById("check-count")!.textContent).toBe("1");
    fireEvent.click(screen.getByRole("button", { name: "Print checklist" }));
    expect(print).toHaveBeenCalledTimes(1);
  });
});

describe("accessibility", () => {
  it("has no axe violations in the shared-store widgets", async () => {
    const { container } = render(<Demo />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("has no axe violations in the calculator and checklist", async () => {
    const { container } = render(
      <>
        <CapacityCalculator />
        <section aria-labelledby="check-title">
          <MorningChecklist />
        </section>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
