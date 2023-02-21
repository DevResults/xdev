import { Link } from "react-router-dom"

import { formatDateRange, getSunday } from "../util"
import { useSelectedWeek } from "../hooks/useSelectedWeek"

export const WeekNav = () => {
  const week = useSelectedWeek()

  const current = getSunday().toString()
  const prev = week.start.minusWeeks(1).toString()
  const next = week.start.plusWeeks(1).toString()

  return (
    <div className="flex flex-row my-2 gap-1 items-center">
      <Link
        className="button button-xs button-white"
        relative="path"
        to={`../${current}`}
      >
        Today
      </Link>
      <Link
        className="button button-xs button-white"
        relative="path"
        to={`../${prev}`}
      >
        {"<"}
      </Link>
      <Link
        className="button button-xs button-white"
        relative="path"
        to={`../${next}`}
      >
        {">"}
      </Link>
      <span className="mx-2 text-2xl font-medium">
        {formatDateRange(week.start, week.end)}
      </span>
    </div>
  )
}
