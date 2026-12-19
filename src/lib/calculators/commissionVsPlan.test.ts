import { commissionVsPlan } from "./commissionVsPlan";

describe("commissionVsPlan", () => {
  it("compares a year of commission with a year of the plan", () => {
    expect(commissionVsPlan({ bookingsPerMonth: 320, avgBookingValue: 50, feePercent: 6, planMonthlyPrice: 89 })).toEqual({
      commissionPerYear: 11520,
      planPerYear: 1068,
      kept: 10452,
    });
  });

  it("goes negative when the plan costs more than the commission", () => {
    expect(commissionVsPlan({ bookingsPerMonth: 10, avgBookingValue: 10, feePercent: 1, planMonthlyPrice: 49 }).kept).toBe(-576);
  });
});
