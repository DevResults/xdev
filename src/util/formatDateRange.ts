import { LocalDate } from "@js-joda/core"

import { formatDate } from "."

export const formatDateRange = (
  startOfWeek: LocalDate,
  endOfWeek: LocalDate
) => {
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
