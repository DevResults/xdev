import { LocalDate } from "@js-joda/core"
import { useDispatch, useSelector } from "react-redux"

import { actions, selectWeek } from "../store"
import { formatDateRange, getSunday } from "../util"
import { Button } from "./Button"

const { setWeek } = actions

export const WeekNav = () => {
  const week = useSelector(selectWeek)
  const dispatch = useDispatch()

  const navigateTo = (weekDiff: number) => () => {
    const dayDiff = weekDiff * 7
    const start = week.start.plusDays(dayDiff).toString()
    dispatch(setWeek({ start }))
  }

  const navigateToToday = () => {
    const today = LocalDate.now()
    const start = getSunday(today).toString()
    dispatch(setWeek({ start }))
  }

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
      </Button>
      <span className="mx-2 text-2xl font-medium">
        {formatDateRange(week.start, week.end)}
      </span>
    </div>
  )
}
