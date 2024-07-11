import { type LocalDate } from "@js-joda/core"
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

  /** Returns a new `TimeEntryView` containing the current entries for the given user
   * @param userId The ID of the user whose entries should be returned
   */
  byUser(userId: string) {
    return new TimeEntryView(this.records.filter(d => d.userId === userId))
  }

  /** Returns a new `TimeEntryView` containing the current entries within the given week
   * @param sundayDate A LocalDate the Sunday within the desired week
   */
  byWeek(sundayDate: LocalDate) {
    return new TimeEntryView(this.records.filter(d => getSunday(d.date).equals(sundayDate)))
  }

  /** Returns a new `TimeEntryView` containing the current entries within the given year
   * @param userId The ID of the user whose entries should be returned
   */
  byYear(year: number) {
    return new TimeEntryView(this.records.filter(d => d.date.year() === year))
  }

  /** Returns the entries for the current view */
  entries() {
    return this.records
  }

  /** Returns a sorted list of distinct Sundays within the current entries in `LocalDate` format */
  getSundays() {
    const { minDate, maxDate } = getDateRange(this.records)
    const firstSunday = getSunday(minDate)
    const lastSunday = getSunday(maxDate)
    const sundays = []
    for (
      let sunday = firstSunday;
      sunday.isBefore(lastSunday) || sunday.equals(lastSunday);
      sunday = sunday.plusDays(7)
    ) {
      sundays.push(sunday)
    }

    return sundays
  }

  /** Returns a list of distinct userIds within the current entries */
  getUsers() {
    return [...new Set(this.records.map(d => d.userId))]
  }
}

const getDateRange = (entries: TimeEntry[]) =>
  entries.reduce<{ minDate?: LocalDate; maxDate?: LocalDate }>(({ minDate, maxDate }, { date }) => {
    if (minDate === undefined || date.isBefore(minDate)) minDate = date
    if (maxDate === undefined || date.isAfter(maxDate)) maxDate = date
    return { minDate, maxDate }
  }, {})
