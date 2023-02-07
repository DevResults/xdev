import { LocalDate } from "@js-joda/core"

import { formatDate } from "."

export const getWeekYearDescription = (
  startOfWeek: LocalDate,
  endOfWeek: LocalDate
) => {
  if (!startOfWeek.plusDays(6).equals(endOfWeek)) {
    throw new Error(
      "The range of dates passed does not correspond to a week range"
    )
  }
  if (startOfWeek.year() != endOfWeek.year()) {
    return `${formatDate(
      startOfWeek,
      "MMMM d"
    )}, ${startOfWeek.year()} - ${formatDate(
      endOfWeek,
      "MMMM d"
    )}, ${endOfWeek.year()}`
  } else if (startOfWeek.month() === endOfWeek.month()) {
    return `${formatDate(startOfWeek, "MMMM d")} - ${formatDate(
      endOfWeek,
      "d"
    )}, ${endOfWeek.year()}`
  } else {
    return `${formatDate(startOfWeek, "MMMM d")} - ${formatDate(
      endOfWeek,
      "MMMM d"
    )}, ${endOfWeek.year()}`
  }
}
