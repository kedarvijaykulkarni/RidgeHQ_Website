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
 * recover, so the answer is 0. The sums use whole hundredths of a cent:
 * 19.99 - 9.99 is 9.999… in floating point, which would ask for one booking too
 * many, and an average can have fractions of a cent.
 */
export function calculateBreakEven(inputs: BreakEvenInputs): BreakEvenResult {
  const whole = (n: number) => Math.round(n * 10_000);
  const margin = whole(inputs.avgBookingValue) - whole(inputs.variableCostPerBooking);
  const fixed = whole(inputs.fixedCostsPerMonth);
  const breakEvenBookingsPerMonth =
    fixed <= 0 ? 0 : margin > 0 ? fixed / margin : Infinity;
  return { contributionMargin: margin / 10_000, breakEvenBookingsPerMonth };
}
