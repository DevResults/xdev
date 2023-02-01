import { LocalDate } from "@js-joda/core"
import { useSelector } from "react-redux"

import { CalendarWeek } from "./CalendarWeek.js"
import { useDones } from "./hooks/useDones.js"
import { selectUserId } from "./store/selectors.js"

export function MyDones({ start, end }: MyDonesProps) {
  const userId = useSelector(selectUserId)
  const { forDateRange, destroy } = useDones()
  const dones = forDateRange(start, end).filter(d => d.userId === userId)

  return (
    <CalendarWeek {...{ startOfWeek: start, onDestroyDone: destroy, dones }} />
  )
}

interface MyDonesProps {
  start: LocalDate
  end: LocalDate
}
