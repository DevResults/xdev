import { LocalDate } from "@js-joda/core"
import { getSunday } from "lib/getSunday"
import { type TimeEntry } from "types/types"

/** A fluent-interface view over an array of {@link TimeEntry} records that provides helpful filtering.
 * @example
 * // returns entries for the given week
 * const weekEntries = new TimeEntryView(data).byWeek("2024-04-07").entries()
 */
export class TimeEntryView {
  /** Create a view
   * @param records - The records to view
   */
  constructor(private readonly records: TimeEntry[] = []) {}

  /** Returns a new `TimeEntryView` containing the current entries within the given week
   * @param sundayDate A string representing the date of the Sunday within the desired week
   */
  byWeek(sundayDate: string) {
    return new TimeEntryView(
      this.records.filter(d => getSunday(LocalDate.parse(d.date)).toString() === sundayDate),
    )
  }

  /** Returns the entries for the current view */
  entries() {
    return this.records
  }
}
