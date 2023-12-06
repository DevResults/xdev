import { LocalDate } from "@js-joda/core"
import type { LocalState } from "../types"
import { currentWeek } from "../util/currentWeek"

export const selectUserName = (s: LocalState) => s.userName
export const selectUser = (s: LocalState) => s.user
export const selectDevice = (s: LocalState) => s.device
export const selectTeamId = (s: LocalState) => s.teamId
export const selectRootDocumentId = (s: LocalState) => s.rootDocumentId

export const selectWeek = (s: LocalState) => {
  const { start, end } = s.week ?? currentWeek()
  return {
    start: LocalDate.parse(start),
    end: LocalDate.parse(end),
  }
}
