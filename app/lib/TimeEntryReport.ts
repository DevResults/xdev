import { type LocalDate } from "@js-joda/core"
import { type TimeEntry } from "schema/TimeEntry"
import { TimeEntryView } from "./TimeEntryView"
import { isCompleteWeek } from "./isCompleteWeek"

/**
 * Creates a data structure that can be used render a report summarizing hours data by contact and week.
 *
 * Example report:
 *```
 * 5 Complete  ✅    ✅   ✅   ✅    ✅
 * Weeks
 *             Jan                     Feb
 *             7     14    21    28    4     11
 * 6   Aasit | 40    40    40    40    40    40
 * 5   Herb  | 40    40    40    40    40    24
 * ____________________________________________
 * Completed | 2     2     2     2     2     1
 * Weeks
 * ```
 */
export class TimeEntryReport {
  /** Total number of weeks where all contacts completed their data */
  completeWeeks = 0

  /** Ordered list of LocalDate representing the start of each week */
  weeks: LocalDate[] = []

  /** List of contact week summaries */
  contactData: ContactSummary[] = []

  constructor(entries: TimeEntry[]) {
    const allEntriesView = new TimeEntryView(entries)
    this.weeks = allEntriesView.getSundays()

    this.contactData = allEntriesView.getContacts().map(contactId => ({
      contactId,
      averageMins: 0,
      totalMins: 0,
      completedWeeks: 0,
      weeks: {},
    }))

    // calculate contact data for each week
    for (const sunday of this.weeks) {
      const weekView = allEntriesView.byWeek(sunday)
      let isCompletedWeek = true

      for (const contactData of this.contactData) {
        const contactWeekView = weekView.byContact(contactData.contactId)
        const totalMins = Math.round(
          contactWeekView.entries.reduce((total, entry) => total + (entry?.duration ?? 0), 0),
        )

        contactData.weeks[sunday.toString()] = totalMins
        contactData.totalMins += totalMins
        contactData.averageMins = Math.round(
          contactData.totalMins / Object.keys(contactData.weeks).length,
        )
        if (isCompleteWeek(totalMins)) contactData.completedWeeks++
        else isCompletedWeek = false
      }

      if (isCompletedWeek) this.completeWeeks++
    }
  }

  /** Returns a summary of the week containing information about contact participation and overall completion */
  getWeek(sundayDate: string) {
    if (!this.weeks.some(d => d.toString() === sundayDate))
      throw new Error(`Date not found: ${sundayDate}`)

    const week: WeekSummary = {
      totalMins: 0,
      contactMins: {},
      isCompleted: false,
      completedContactWeeks: 0,
    }

    for (const contactData of this.contactData) {
      const contactMins = contactData.weeks[sundayDate]
      if (contactMins !== undefined) {
        week.totalMins += contactMins
        if (isCompleteWeek(contactMins)) week.completedContactWeeks++
        week.contactMins[contactData.contactId] = contactMins
      }
    }

    week.isCompleted = week.completedContactWeeks === Object.keys(week.contactMins).length

    return week
  }
}

type ContactSummary = {
  contactId: string
  completedWeeks: number
  weeks: Record<string, number>
  averageMins: number
  totalMins: number
}

type WeekSummary = {
  totalMins: number
  contactMins: Record<string, number>
  completedContactWeeks: number
  isCompleted: boolean
}
