export interface CapacityUtilizationInputs {
  unitsAvailable: number; // e.g. boats, bikes, rooms
  availableHoursPerUnitPerWeek: number;
  bookedHoursPerWeek: number; // total across all units
}

export interface CapacityUtilizationResult {
  totalAvailableHours: number;
  /** null when no hours are available. Over 100 means more was booked than exists. */
  utilizationPercent: number | null;
}

export function calculateCapacityUtilization(
  inputs: CapacityUtilizationInputs,
): CapacityUtilizationResult {
  const totalAvailableHours = inputs.unitsAvailable * inputs.availableHoursPerUnitPerWeek;
  const utilizationPercent =
    totalAvailableHours > 0 ? (inputs.bookedHoursPerWeek / totalAvailableHours) * 100 : null;
  return { totalAvailableHours, utilizationPercent };
}
