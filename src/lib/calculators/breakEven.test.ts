import { calculateBreakEven } from "./breakEven";

describe("calculateBreakEven", () => {
  it("computes contribution margin and break-even volume", () => {
    const result = calculateBreakEven({
      fixedCostsPerMonth: 6000,
      avgBookingValue: 120,
      variableCostPerBooking: 20,
    });

    expect(result.contributionMargin).toBe(100);
    expect(result.breakEvenBookingsPerMonth).toBe(60);
  });

  it("returns Infinity when the contribution margin is zero or negative", () => {
    const zeroMargin = calculateBreakEven({
      fixedCostsPerMonth: 6000,
      avgBookingValue: 50,
      variableCostPerBooking: 50,
    });
    expect(zeroMargin.breakEvenBookingsPerMonth).toBe(Infinity);

    const negativeMargin = calculateBreakEven({
      fixedCostsPerMonth: 6000,
      avgBookingValue: 40,
      variableCostPerBooking: 50,
    });
    expect(negativeMargin.breakEvenBookingsPerMonth).toBe(Infinity);
  });

  it("counts in whole cents, and needs no bookings without fixed costs", () => {
    const at = (fixedCostsPerMonth: number, avgBookingValue: number, variableCostPerBooking: number) =>
      calculateBreakEven({ fixedCostsPerMonth, avgBookingValue, variableCostPerBooking }).breakEvenBookingsPerMonth;
    expect(at(1000, 19.99, 9.99)).toBe(100);
    expect(at(290.29, 50, 39.99)).toBe(29);
    expect(at(962, 20.12, 10.5)).toBe(100);
    expect(Math.ceil(at(3000, 49.996, 20.004))).toBe(101);
    expect(at(1000, 20.025, 20.015)).toBeCloseTo(100_000, 3);
    expect(Math.ceil(at(1000, 20.10504, 10.00402))).toBe(99);
    expect(at(0, 10, 20)).toBe(0);
  });
});
