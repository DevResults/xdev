import { useSelector } from "react-redux"

import { CalendarWeek } from "../components/CalendarWeek.js"
import { useDones } from "../hooks/useDones.js"
import { selectUserId, selectWeek } from "../store/selectors.js"

export function MyDones() {
  const userId = useSelector(selectUserId)
  const { start, end } = useSelector(selectWeek)

  const { forDateRange, destroy } = useDones()
  const dones = forDateRange(start, end).filter(d => d.userId === userId)

  return <CalendarWeek {...{ start, onDestroyDone: destroy, dones }} />
}
