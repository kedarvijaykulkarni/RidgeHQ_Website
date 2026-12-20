export interface CommissionVsPlanInput {
  bookingsPerMonth: number;
  avgBookingValue: number;
  /** Percent of each booking a commission platform keeps. */
  feePercent: number;
  planMonthlyPrice: number;
  /** Fixed monthly fee the other tool charges on top of its percentage. */
  otherMonthlyFee?: number;
}

/** Yearly commission at a per-booking fee against a flat monthly plan. `kept` is negative when the plan costs more. */
export function commissionVsPlan({ bookingsPerMonth, avgBookingValue, feePercent, planMonthlyPrice, otherMonthlyFee = 0 }: CommissionVsPlanInput) {
  const commissionPerYear = (bookingsPerMonth * avgBookingValue * feePercent * 12) / 100;
  const planPerYear = planMonthlyPrice * 12;
  return { commissionPerYear, planPerYear, kept: commissionPerYear + otherMonthlyFee * 12 - planPerYear };
}
