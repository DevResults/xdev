import { LocalDate } from "@js-joda/core"
import { getSunday } from "../util"

export function getCurrentWeek() {
  const today = LocalDate.now()

  const start = getSunday(today)
  const end = start.plusDays(6)

  const currentWeek = {
    start: start.toString(),
    end: end.toString(),
  }
  return currentWeek
}
