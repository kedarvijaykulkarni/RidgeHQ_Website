export interface BreakEvenInputs {
  fixedCostsPerMonth: number;
  avgBookingValue: number;
  variableCostPerBooking: number; // e.g. payment gateway fee, per-booking consumables
}

export interface BreakEvenResult {
  contributionMargin: number;
  breakEvenBookingsPerMonth: number;
}

/**
 * Standard contribution-margin break-even formula:
 * break-even units = fixed costs / (price - variable cost per unit).
 * Returns Infinity when the contribution margin is zero or negative
 * (every booking sold at or below its variable cost) — there is no
 * finite volume that breaks even. With no fixed costs there is nothing to
 * recover, so the answer is 0. The margin is taken in whole cents: 19.99 - 9.99
 * is 9.999… in floating point, which would ask for one booking too many.
 */
export function calculateBreakEven(inputs: BreakEvenInputs): BreakEvenResult {
  const contributionMargin = Math.round((inputs.avgBookingValue - inputs.variableCostPerBooking) * 100) / 100;
  const breakEvenBookingsPerMonth =
    inputs.fixedCostsPerMonth <= 0 ? 0 : contributionMargin > 0 ? inputs.fixedCostsPerMonth / contributionMargin : Infinity;
  return { contributionMargin, breakEvenBookingsPerMonth };
}
