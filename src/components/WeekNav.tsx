import { LocalDate } from "@js-joda/core"
import { Link } from "react-router-dom"

import { formatDateRange, getSunday } from "../util"
import { useSelectedWeek } from "../hooks/useSelectedWeek"

export const WeekNav = () => {
  const week = useSelectedWeek()

  const current = getSunday(LocalDate.now()).toString()
  const prev = week.start.minusWeeks(1).toString()
  const next = week.start.plusWeeks(1).toString()

  return (
    <div className="flex flex-row my-2 gap-1 items-center">
      <Button size="xs" onClick={navigateToToday}>
        Today
      </Button>
      <Button size="xs" onClick={navigateTo(-1)}>
        {"<"}
      </Button>
      <Button size="xs" onClick={navigateTo(+1)}>
        {">"}
      </Link>
      <span className="mx-2 text-2xl font-medium">
        {formatDateRange(week.start, week.end)}
      </span>
    </div>
  )
}

// TODO: format links as buttons
