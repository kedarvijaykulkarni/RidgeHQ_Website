import { readNumber } from "./readNumber";

const field = (value: string, min = "0", max = "") => ({ value, min, max });

describe("readNumber", () => {
  it("keeps a value inside the field's limits", () => {
    expect(readNumber(field("30", "0", "52"))).toBe(30);
    expect(readNumber(field("100", "0", "52"))).toBe(52);
    expect(readNumber(field("-5"))).toBe(0);
    expect(readNumber(field("0.5", "1", "52"))).toBe(1);
  });
  it("uses the minimum for an empty or invalid field", () => {
    expect(readNumber(field(""))).toBe(0);
    expect(readNumber(field("abc", "1"))).toBe(1);
  });
});
