import { type TimeEntry } from "types/types"
import { type LocalDate } from "@js-joda/core"
import { TimeEntryView } from "./TimeEntryView"

type UserSummary = {
  userId: string
  completedWeeks: number
  weeks: Record<string, number>
  averageMins: number
  totalMins: number
}

type WeekSummary = {
  totalMins: number
  userMins: Record<string, number>
  completedUserWeeks: number
  isCompleted: boolean
}

/** Returns `true` if duration is at least 30 hours */
export function isCompletedWeekDuration(durationMins: number) {
  return durationMins >= 60 * 30
}

/**
 * Creates a data structure that can be used render a report summarizing hours data by user and week.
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
  /** Total number of weeks where all users completed their data */
  completeWeeks = 0

  /** Ordered list of LocalDate representing the start of each week */
  weeks: LocalDate[] = []

  /** List of user week summaries */
  userData: UserSummary[] = []

  constructor(entries: TimeEntry[]) {
    const allEntriesView = new TimeEntryView(entries)
    this.weeks = allEntriesView.getSundays()

    this.userData = allEntriesView
      .getUsers()
      .map(userId => ({ userId, averageMins: 0, totalMins: 0, completedWeeks: 0, weeks: {} }))

    // calculate user data for each week
    for (const sunday of this.weeks.map(d => d.toString())) {
      const weekView = allEntriesView.byWeek(sunday)
      let isCompletedWeek = true

      for (const userData of this.userData) {
        const userWeekView = weekView.byUser(userData.userId)
        const totalMins = Math.round(
          userWeekView.entries().reduce((total, entry) => total + (entry?.durationMins ?? 0), 0),
        )

        userData.weeks[sunday] = totalMins
        userData.totalMins += totalMins
        userData.averageMins = Math.round(userData.totalMins / Object.keys(userData.weeks).length)
        if (isCompletedWeekDuration(totalMins)) userData.completedWeeks++
        else isCompletedWeek = false
      }

      if (isCompletedWeek) this.completeWeeks++
    }
  }

  /** Returns a summary of the week containing information about user participation and overall completion */
  getWeek(sundayDate: string) {
    if (!this.weeks.some(d => d.toString() === sundayDate))
      throw new Error(`Date not found: ${sundayDate}`)

    const week: WeekSummary = {
      totalMins: 0,
      userMins: {},
      isCompleted: false,
      completedUserWeeks: 0,
    }

    for (const userData of this.userData) {
      const userMins = userData.weeks[sundayDate]
      if (userMins !== undefined) {
        week.totalMins += userMins
        if (isCompletedWeekDuration(userMins)) week.completedUserWeeks++
        week.userMins[userData.userId] = userMins
      }
    }

    week.isCompleted = week.completedUserWeeks === Object.keys(week.userMins).length

    return week
  }
}
