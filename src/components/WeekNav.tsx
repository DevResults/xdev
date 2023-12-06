import { LocalDate } from "@js-joda/core"
import { Link } from "react-router-dom"
import { useNavigationHotkey } from "../hooks/useNavigationHotkey"
import { useSelectedWeek } from "../hooks/useSelectedWeek"
import { formatDateRange } from "../util/formatDateRange"
import { getSunday } from "../util/getSunday"

export const WeekNav = () => {
  const week = useSelectedWeek()
  const start = LocalDate.parse(week.start)
  const end = LocalDate.parse(week.end)
  const current = `../${getSunday().toString()}`
  const prev = `../${start.minusWeeks(1).toString()}`
  const next = `../${start.plusWeeks(1).toString()}`

  useNavigationHotkey("t", current)
  useNavigationHotkey("p,j,pageup", prev)
  useNavigationHotkey("n,k,pagedown", next)

  return (
    <div className="flex flex-row my-2 gap-1 items-center">
      <Link
        className="button button-xs button-white"
        title="Today (t)"
        relative="path"
        to={current}
        children="Today"
      />
      <Link
        className="button button-xs button-white"
        title="Previous week (p)"
        relative="path"
        to={prev}
        children="<"
      />
      <Link
        className="button button-xs button-white"
        title="Next week (n)"
        relative="path"
        to={next}
        children=">"
      />
      <span className="mx-2 text-2xl font-medium">
        {formatDateRange(start, end)}
      </span>
    </div>
  )
}
