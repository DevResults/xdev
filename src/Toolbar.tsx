import { LocalDate } from "@js-joda/core"
import { useDispatch, useSelector } from "react-redux"

import { Button } from "./Button.js"
import { actions } from "./store/reducer.js"
import { selectWeek } from "./store/selectors.js"
import { getSunday } from "./util/getSunday.js"
import { getWeekYearDescription } from "./util/getWeekYearDescription.js"

const { setWeek } = actions

export const Toolbar = () => {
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
      <Button buttonSize="xs" onClick={navigateToToday}>
        Today
      </Button>
      <Button buttonSize="xs" onClick={navigateTo(-1)}>
        {"<"}
      </Button>
      <Button buttonSize="xs" onClick={navigateTo(+1)}>
        {">"}
      </Button>
      <span className="mx-2 text-2xl font-medium">
        {getWeekYearDescription(week.start, week.end)}
      </span>
    </div>
  )
}
