import { LocalDate } from "@js-joda/core"
import { getSunday } from "../util/getSunday"

export function getWeek(date: LocalDate) {
  const start = getSunday(date)
  const end = start.plusDays(6)

  const week = { start: start.toString(), end: end.toString() }
  return week
}

export function getCurrentWeek() {
  const date = LocalDate.now()
  return getWeek(date)
}
