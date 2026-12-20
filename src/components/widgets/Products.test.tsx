/** @jest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { StackTable } from "../site/StackTable";
import { productVisuals } from "../../content/products/visuals";
import { StoryScope } from "./live";

afterEach(cleanup);
const button = (name: string | RegExp) => screen.getByRole("button", { name }) as HTMLButtonElement;

describe("rental counter", () => {
  it("offers only free units, adds up the order and can start again", async () => {
    const { container } = render(<>{productVisuals["rental-app"].hero}</>);
    expect((screen.getByRole("radio", { name: /#R-56-02/ }) as HTMLInputElement).checked).toBe(true);
    expect((screen.getByRole("radio", { name: /#R-56-03/ }) as HTMLInputElement).disabled).toBe(true);
    expect(button(/Simulate card payment · €50/)).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: /Lights & lock/ }));
    expect(button(/Simulate card payment · €45/)).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Deposit/ }));
    fireEvent.click(button(/Simulate card payment · €20/));
    expect(container.textContent).toContain("€25 due on return");
    expect((await axe(container)).violations).toEqual([]);
    fireEvent.click(button("New hire"));
    expect(button(/Simulate card payment/).disabled).toBe(false);
    // The bike just handed over is gone until it is back.
    fireEvent.click(screen.getByRole("radio", { name: "56" }));
    expect((screen.getByRole("radio", { name: /#R-56-02/ }) as HTMLInputElement).disabled).toBe(true);
  });

  it("takes the hired unit off the gear board on the same page", () => {
    const v = productVisuals["rental-app"];
    render(
      <StoryScope>
        {v.hero}
        {v.s1}
      </StoryScope>,
    );
    const row = () => screen.getByRole("row", { name: /#R-56-02/ }).textContent;
    expect(row()).toContain("Available");
    fireEvent.click(button(/Simulate card payment/));
    expect(row()).toContain("Reserved");
  });
});

describe("waiver form and roster", () => {
  it("asks follow-ups, needs every answer, and updates the roster", async () => {
    const v = productVisuals["waiver-app"];
    const { container } = render(
      <StoryScope>
        {v.hero}
        {v.s1}
      </StoryScope>,
    );
    expect(container.textContent).toContain("3/4 waivers valid");
    const answer = (n: number, a: "Yes" | "No") => fireEvent.click(screen.getAllByRole("radio", { name: a })[n]);
    expect(screen.queryByText("Has a doctor cleared you for rafting?")).toBeNull();
    answer(0, "Yes");
    answer(1, "Yes");
    expect(screen.getByText("Has a doctor cleared you for rafting?")).toBeTruthy();
    answer(3, "Yes");
    fireEvent.change(screen.getByLabelText("Type the full name to sign"), { target: { value: "Arjun M." } });
    fireEvent.click(screen.getByRole("checkbox"));
    expect(button("Simulate signing").disabled).toBe(true);
    answer(2, "Yes");
    fireEvent.click(button("Simulate signing"));
    expect(container.textContent).toContain("4/4 waivers valid");
    expect(container.textContent).toContain("Ready to start");
    expect((await axe(container)).violations).toEqual([]);
    // A heart condition without a doctor's clearance is signed, but not ready.
    fireEvent.click(button("Reset"));
    answer(0, "Yes");
    answer(1, "Yes");
    answer(2, "No");
    answer(3, "Yes");
    fireEvent.change(screen.getByLabelText("Type the full name to sign"), { target: { value: "Arjun M." } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(button("Simulate signing"));
    expect(container.textContent).toContain("Not ready: 1 medical to check");
  });
});

describe("comparison table", () => {
  const rows = [
    { name: "Scheduling", cells: ["A calendar", "A planner"] },
    { name: "Accounting", cells: ["An export", "Planned"], gap: true },
  ];
  it("filters by where RidgeHQ is behind", async () => {
    const { container } = render(<StackTable label="Test" head={["Point", "Them", "RidgeHQ"]} groups={[{ rows }]} filter />);
    expect(screen.getAllByRole("rowheader")).toHaveLength(2);
    fireEvent.click(button("RidgeHQ gaps"));
    expect(screen.getAllByRole("rowheader").map((r) => r.textContent)).toEqual(["AccountingRidgeHQ gap"]);
    expect((await axe(container)).violations).toEqual([]);
  });
});
