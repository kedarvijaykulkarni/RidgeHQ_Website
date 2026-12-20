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
 * recover, so the answer is 0. Everything is in whole cents, the division
 * included: 19.99 - 9.99 is 9.999… in floating point, which would ask for one
 * booking too many.
 */
export function calculateBreakEven(inputs: BreakEvenInputs): BreakEvenResult {
  const cents = (n: number) => Math.round(n * 100);
  const margin = cents(inputs.avgBookingValue) - cents(inputs.variableCostPerBooking);
  const fixed = cents(inputs.fixedCostsPerMonth);
  const breakEvenBookingsPerMonth =
    fixed <= 0 ? 0 : margin > 0 ? fixed / margin : Infinity;
  return { contributionMargin: margin / 100, breakEvenBookingsPerMonth };
}
