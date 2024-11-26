import { type LocalDate } from "@js-joda/core"
import { getSunday } from "lib/getSunday"
import type { TimeEntry } from "schema/TimeEntry"

/** A fluent-interface view over an array of {@link TimeEntry} records that provides helpful filtering.
 * @example
 * // returns entries for the given week
 * const weekEntries = new TimeEntryView(data).byWeek("2024-04-07").entries
 */
export class TimeEntryView {
  /** Create a view
   * @param entries - The records to view
   */
  constructor(public readonly entries: TimeEntry[] = []) {}

  /** Returns a new `TimeEntryView` containing the current entries for the given user
   * @param contactId The ID of the user whose entries should be returned
   */
  byContact(contactId: string) {
    return new TimeEntryView(this.entries.filter(d => d.contactId === contactId))
  }

  /** Returns a new `TimeEntryView` containing the current entries within the given week
   * @param sundayDate A LocalDate the Sunday within the desired week
   */
  byWeek(sundayDate: LocalDate) {
    return new TimeEntryView(this.entries.filter(d => getSunday(d.date).equals(sundayDate)))
  }

  /** Returns a new `TimeEntryView` containing the current entries within the given year
   * @param userId The ID of the user whose entries should be returned
   */
  byYear(year: number) {
    return new TimeEntryView(this.entries.filter(d => d.date.year() === year))
  }

  /** Returns a sorted list of distinct Sundays within the current entries in `LocalDate` format */
  getSundays() {
    const { minDate, maxDate } = getDateRange(this.entries)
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
  getContacts() {
    return [...new Set(this.entries.map(d => d.contactId))]
  }
}

/** Returns the minimum and maximum dates within an array of {@link TimeEntry} records */
const getDateRange = (entries: TimeEntry[]) =>
  entries.reduce<{ minDate?: LocalDate; maxDate?: LocalDate }>(
    ({ minDate, maxDate }, { date }) => ({
      minDate: !minDate || date.isBefore(minDate) ? date : minDate,
      maxDate: !maxDate || date.isAfter(maxDate) ? date : maxDate,
    }),
    {},
  )
