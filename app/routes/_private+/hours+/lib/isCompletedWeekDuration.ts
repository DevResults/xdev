/** Returns `true` if duration is at least 30 hours */
export function isCompletedWeekDuration(durationMins: number) {
  return durationMins >= 60 * 30
}
