/** @jest-environment jsdom */
import { render, screen } from "@testing-library/react";
import { phone } from "@/lib/config/site";
import { CallCard, CallLine, FloatingCall } from "./CallLinks";

describe("call links", () => {
  it("keeps the shown number and the dialled number the same", () => {
    expect(phone.href).toBe(`tel:${phone.e164}`);
    expect(`+${phone.display.replace(/\D/g, "")}`).toBe(phone.e164);
  });

  it.each([
    ["floating button", FloatingCall],
    ["line", CallLine],
    ["card", CallCard],
  ])("the %s dials the number and says an AI assistant answers", (_, Component) => {
    const { container } = render(<Component />);
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("tel:+17864630863");
    expect(link.textContent).toContain(phone.display);
    expect(container.textContent).toMatch(/AI assistant answers/);
  });
});
