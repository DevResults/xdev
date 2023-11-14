import { LocalDate } from "@js-joda/core"

import type { LocalState } from "../types"

import { currentWeek } from "../util"

// legacy selector, keeping temporarily but returns the name of the user, not the generated ID
export const selectUserId = (s: LocalState) => s.userName

export const selectUserName = (s: LocalState) => s.userName

export const selectDeviceName = (s: LocalState) => s.deviceName

export const selectWeek = (s: LocalState) => {
  const { start, end } = s.week ?? currentWeek()
  return {
    start: LocalDate.parse(start),
    end: LocalDate.parse(end),
  }
}
