/**
 * The number in a calculator field, kept inside the field's own `min` and
 * `max`. The browser only advises on those: a visitor can still type or paste
 * a value outside them. Anything that isn't a number counts as the minimum.
 */
export function readNumber(field: { value: string; min: string; max: string }): number {
  const min = field.min === "" ? 0 : Number(field.min);
  const max = field.max === "" ? Infinity : Number(field.max);
  const n = field.value === "" ? NaN : Number(field.value);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
}
