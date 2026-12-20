import { allowLead } from "./leadLimit";

describe("allowLead", () => {
  it("stops the eleventh lead from one address, and lets it send again after the window", () => {
    for (let i = 0; i < 10; i++) expect(allowLead("192.0.2.1", 0)).toBe(true);
    expect(allowLead("192.0.2.1", 1)).toBe(false);
    expect(allowLead("192.0.2.2", 1)).toBe(true);
    expect(allowLead("192.0.2.1", 10 * 60_000 + 1)).toBe(true);
  });
  it("never blocks when the address is unknown", () => {
    for (let i = 0; i < 50; i++) expect(allowLead(null)).toBe(true);
  });
});
