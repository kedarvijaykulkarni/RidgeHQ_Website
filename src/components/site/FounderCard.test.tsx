/** @jest-environment jsdom */
import { render, screen } from "@testing-library/react";
import { FounderCard } from "./FounderCard";

describe("FounderCard", () => {
  it("leads with the demo and keeps the introduction closed", () => {
    const { container } = render(<FounderCard />);
    expect(container.querySelector("details")?.open).toBe(false);
    expect(screen.getByRole("link", { name: /Request your demo/ }).getAttribute("href")).toBe("#lead-form");
  });

  it("names the portrait and the social links", () => {
    render(<FounderCard />);
    expect(screen.getByAltText("Portrait of Kedar Vijay Kulkarni, founder of RidgeHQ")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Kedar on LinkedIn" }).getAttribute("href")).toBe("https://www.linkedin.com/in/kedarvijaykulkarni/");
    expect(screen.getByRole("link", { name: "Kedar on GitHub" })).toBeTruthy();
  });
});
