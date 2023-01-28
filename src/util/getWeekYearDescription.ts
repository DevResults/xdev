import { LocalDate } from "@js-joda/core"
import { formatDate } from "./formatDate"

export const getWeekYearDescription = (
  startOfWeek: LocalDate,
  endOfWeek: LocalDate
) => {
  if (!startOfWeek.plusDays(6).equals(endOfWeek)) {
    throw new Error(
      "The range of dates passed does not correspond to a week range"
    )
  } else if (startOfWeek.year() != endOfWeek.year()) {
    return `${formatDate(
      startOfWeek,
      "MMM"
    )} ${startOfWeek.year()} - ${formatDate(
      endOfWeek,
      "MMM"
    )} ${endOfWeek.year()}`
  } else if (startOfWeek.month() === endOfWeek.month()) {
    return `${formatDate(startOfWeek, "MMMM")} ${endOfWeek.year()}`
  } else {
    return `${formatDate(startOfWeek, "MMM")} - ${formatDate(
      endOfWeek,
      "MMM"
    )} ${endOfWeek.year()}`
  }
}
