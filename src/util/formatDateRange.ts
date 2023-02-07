import { LocalDate } from "@js-joda/core"

import { formatDate } from "."

export const formatDateRange = (start: LocalDate, end: LocalDate) => {
  if (start.year() != end.year()) {
    return `${formatDate(start, "MMMM d")}, ${start.year()} - ${formatDate(
      end,
      "MMMM d"
    )}, ${end.year()}`
  } else if (start.month() === end.month()) {
    return `${formatDate(start, "MMMM d")} - ${formatDate(
      end,
      "d"
    )}, ${end.year()}`
  } else {
    return `${formatDate(start, "MMMM d")} - ${formatDate(
      end,
      "MMMM d"
    )}, ${end.year()}`
  }
}
