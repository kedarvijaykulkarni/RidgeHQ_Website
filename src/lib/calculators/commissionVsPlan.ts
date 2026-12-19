export interface CommissionVsPlanInput {
  bookingsPerMonth: number;
  avgBookingValue: number;
  /** Percent of each booking a commission platform keeps. */
  feePercent: number;
  planMonthlyPrice: number;
}

/** Yearly commission at a per-booking fee against a flat monthly plan. `kept` is negative when the plan costs more. */
export function commissionVsPlan({ bookingsPerMonth, avgBookingValue, feePercent, planMonthlyPrice }: CommissionVsPlanInput) {
  const commissionPerYear = (bookingsPerMonth * avgBookingValue * feePercent * 12) / 100;
  const planPerYear = planMonthlyPrice * 12;
  return { commissionPerYear, planPerYear, kept: commissionPerYear - planPerYear };
}
