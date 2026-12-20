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
 * recover, so the answer is 0. Floating-point noise is
 * rounded away (19.99 - 9.99 is 9.999…), or it would ask for one booking too many.
 */
export function calculateBreakEven(inputs: BreakEvenInputs): BreakEvenResult {
  const clean = (n: number) => Number(n.toPrecision(12));
  const contributionMargin = clean(inputs.avgBookingValue - inputs.variableCostPerBooking);
  const breakEvenBookingsPerMonth =
    inputs.fixedCostsPerMonth <= 0 ? 0 : contributionMargin > 0 ? clean(inputs.fixedCostsPerMonth / contributionMargin) : Infinity;
  return { contributionMargin, breakEvenBookingsPerMonth };
}
