/** @jest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { CommissionCalculator } from "./CommissionCalculator";

afterEach(cleanup);

const status = () => screen.getByRole("status").textContent;

describe("CommissionCalculator", () => {
  it("shows Grow by default and follows the plan and the sliders", () => {
    render(<CommissionCalculator />);
    expect(status()).toContain("€11,520");
    expect(status()).toContain("You keep€10,452");
    fireEvent.click(screen.getByRole("radio", { name: "Scale" }));
    expect(status()).toContain("Scale plan, 12 months€1,788");
    fireEvent.change(screen.getByLabelText("Direct bookings a month"), { target: { value: "10" } });
    expect(status()).toContain("Plan costs more by€1,428");
  });

  it("has no axe violations", async () => {
    const { container } = render(<CommissionCalculator />);
    expect((await axe(container)).violations).toEqual([]);
  });
});
