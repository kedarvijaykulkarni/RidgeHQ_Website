/** @jest-environment jsdom */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { FaqSection } from "@/components/site/blocks";
import { solutionVisuals } from "@/content/solutions/visuals";
import { skiVisuals } from "@/content/solutions/ski-visuals";
import { solutionPages, solutionSlug } from "@/content/solutions";
import { Checklist } from "./Checklist";
import { EstimateCard, formatEstimate, FORMULAS } from "./Estimates";
import { StoryScope } from "./live";

const text = (id: string) => document.getElementById(id)!.textContent!;
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());
/** Confirms every proposed action and waits out the "Confirming…" pause. */
const confirmAll = () => {
  for (const b of within(document.getElementById("copilot")!).queryAllByRole("button", { name: "Confirm" })) fireEvent.click(b);
  act(() => jest.advanceTimersByTime(1000));
};

describe("one story per page", () => {
  it("confirming in the Copilot moves the dive session and blocks the unit; undo puts the session back", () => {
    const v = solutionVisuals["dive-centers"];
    render(<StoryScope>{v.hero}{v.s2}{v.ai}{v.s1}</StoryScope>);
    expect(text("conditions")).toContain("Outside limits");
    const planner = text("planner");
    const gear = text("gear");
    confirmAll();
    expect(text("planner")).not.toBe(planner);
    expect(text("gear")).not.toBe(gear);
    expect(text("conditions")).toContain("Resolved");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(text("planner")).toBe(planner);
    expect(text("conditions")).toContain("Outside limits");
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
    // The proposal is back and can be confirmed again.
    expect(text("copilot")).not.toContain("moved to");
    confirmAll();
    expect(text("planner")).not.toBe(planner);
  });

  it("names real sessions, units and actions in every industry story", () => {
    for (const p of solutionPages) {
      const v = solutionVisuals[solutionSlug(p)];
      const { unmount } = render(<StoryScope>{Object.entries(v).map(([k, node]) => <div key={k}>{node}</div>)}</StoryScope>);
      const live = ["planner", "gear"].filter((id) => document.getElementById(id));
      const before = live.map(text);
      confirmAll();
      const changed = live.map(text).filter((t, i) => t !== before[i]);
      // The ski design has no planner or gear board: its Copilot changes the log only.
      expect({ page: p.path, changed: changed.length > 0 }).toEqual({ page: p.path, changed: p.path !== "/solutions/ski-schools" });
      unmount();
    }
  });

  it("frees Léa for the private once it moves", () => {
    const v = skiVisuals["morning-assignment"];
    render(<StoryScope>{v.board}{v.ai}</StoryScope>);
    fireEvent.click(screen.getByRole("button", { name: /Léa D/ }));
    expect(text("assign")).toContain("Refused. Léa D. overlaps 09:30–12:00 Kids Group");
    confirmAll();
    fireEvent.click(screen.getByRole("button", { name: /Léa D/ }));
    expect(text("assign")).toContain("Léa D. assigned to Private");
  });

  it("puts cancelled places back on sale, with no undo", () => {
    const v = skiVisuals["no-shows"];
    render(<StoryScope>{v.resell}{v.ai}</StoryScope>);
    expect(text("resell-sync")).toContain("Sold out");
    confirmAll();
    expect(text("resell-sync")).toContain("2 left");
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
  });
});

describe("estimates", () => {
  it("match the sums shown on the designs", () => {
    expect(FORMULAS.noShow({ bookings: 120, value: 95, rate: 6, weeks: 30 })).toBe(20520);
    expect(FORMULAS.emptyPlaces({ bookings: 120, rate: 6, weeks: 30 })).toBe(216);
    expect(FORMULAS.resold({ bookings: 120, value: 95, rate: 6, weeks: 30, resell: 30 })).toBe(6156);
    expect(FORMULAS.groupPlaces({ staff: 12, pupils: 8, privates: 25 })).toBe(72);
    expect(FORMULAS.commission({ bookings: 320, value: 95, fee: 6 })).toBe(21888);
    expect(FORMULAS.breakEven({ fixed: 12000, value: 250, variable: 25 })).toBe(64);
    expect(FORMULAS.fleetUse({ units: 40, hours: 8, rented: 130 })).toBe(41);
    expect(FORMULAS.fleetUse({ units: 0, hours: 8, rented: 1 })).toBeNull();
    expect(FORMULAS.breakEven({ fixed: 1000, value: 100, variable: 80 })).toBe(50);
    expect(FORMULAS.breakEven({ fixed: 1000, value: 100, variable: 100 })).toBeNull();
    expect(FORMULAS.fleetIdle({ units: 40, hours: 8, rented: 130, price: 12 })).toBe(2280);
  });

  it("never shows a small amount as zero, or a missing one as a number", () => {
    expect(formatEstimate(0.2)).toBe("<1");
    expect(formatEstimate(0, "€")).toBe("€0");
    expect(formatEstimate(1234.4, "€")).toBe("€1,234");
    expect(formatEstimate(null, "", "%")).toBe("N/A");
  });

  it("recalculates when a slider moves", () => {
    render(<EstimateCard id="e" title="T" source="t" how="." inputs={[{ key: "bookings", label: "Bookings", min: 0, max: 10, step: 1, value: 1 }, { key: "value", label: "Value", min: 0, max: 100, step: 1, value: 100 }, { key: "fee", label: "Fee", min: 0, max: 100, step: 1, value: 10 }]} results={[{ formula: "commission", label: "Kept", prefix: "€" }]} />);
    fireEvent.change(screen.getByLabelText("Bookings"), { target: { value: "5" } });
    expect(text("e-title") && screen.getByText("€600")).toBeTruthy();
  });
});

it("counts ticks and names the level reached", () => {
  render(<Checklist id="c" title="Score" levels={["Valley", "Summit"]} groups={[{ title: "A", items: ["one", "two"] }]} />);
  expect(screen.getByText("0 of 2 done · Valley")).toBeTruthy();
  fireEvent.click(screen.getByLabelText("one"));
  fireEvent.click(screen.getByLabelText("two"));
  expect(screen.getByText("2 of 2 done · Summit")).toBeTruthy();
  fireEvent.click(screen.getByLabelText("two"));
  expect(screen.getByText("1 of 2 done · Valley")).toBeTruthy();
});

it("renders links inside FAQ answers", () => {
  render(<FaqSection title="Q" faqs={[{ question: "Where?", answer: "See [the guide](/docs)." }]} />);
  expect(screen.getByRole("link", { name: "the guide", hidden: true }).getAttribute("href")).toBe("/docs");
});
