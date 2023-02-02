import { LocalDate } from "@js-joda/core"
import type { LocalState } from "../types"
import { currentWeek } from "../util/currentWeek.js"

export const selectUserId = (s: LocalState) => s.userId

export const selectWeek = (s: LocalState) => {
  const { start, end } = s.week ?? currentWeek()
  return {
    start: LocalDate.parse(start),
    end: LocalDate.parse(end),
  }
}
