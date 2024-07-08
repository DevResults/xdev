import { LocalDate, DayOfWeek } from "@js-joda/core"
import { getSunday } from "lib/getSunday"
import { isWeekend } from "lib/isWeekend"

export function getWorkDays(count: number, startDate: LocalDate = LocalDate.now()) {
  let weeks = 0
  const dates = []
  let date = getSunday(startDate)
  while (weeks < count) {
    date = date.plusDays(1)
    if (!isWeekend(date)) dates.push(date)
    if (date.dayOfWeek() === DayOfWeek.SATURDAY) weeks++
  }

  return dates
}
