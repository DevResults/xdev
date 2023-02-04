import { LocalDate } from "@js-joda/core"

import { getSunday, range } from "."

export const getDaysOfWeek = (firstDayOfWeek: LocalDate = getSunday()) =>
  range(0, 6).map(i => firstDayOfWeek.plusDays(i))
