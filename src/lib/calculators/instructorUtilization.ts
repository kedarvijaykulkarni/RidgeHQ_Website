export interface InstructorUtilizationInputs {
  instructorCount: number;
  availableHoursPerWeek: number; // per instructor
  bookedHoursPerWeek: number; // total across all instructors
}

export interface InstructorUtilizationResult {
  totalAvailableHours: number;
  /** null when no hours are available. Over 100 means more was booked than exists. */
  utilizationPercent: number | null;
}

export function calculateInstructorUtilization(
  inputs: InstructorUtilizationInputs,
): InstructorUtilizationResult {
  const totalAvailableHours = inputs.instructorCount * inputs.availableHoursPerWeek;
  const utilizationPercent =
    totalAvailableHours > 0 ? (inputs.bookedHoursPerWeek / totalAvailableHours) * 100 : null;
  return { totalAvailableHours, utilizationPercent };
}
