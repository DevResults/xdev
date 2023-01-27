import { LocalDate } from "@js-joda/core"
import { formatDate } from "./formatDate"

export const getWeekYearDescription = (startOfWeek: LocalDate, endOfWeek: LocalDate) => {
    if (startOfWeek.month() === endOfWeek.month())
    { 
      return `${formatDate(startOfWeek, "MMMM")} ${endOfWeek.year()}`
    }
    else{
      return `${formatDate(startOfWeek, "MMM")} - ${formatDate(endOfWeek, "MMM")} ${endOfWeek.year()}`
    }
  }