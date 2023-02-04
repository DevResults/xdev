import { useSelector } from "react-redux"

import { CalendarWeek } from "../components/CalendarWeek"
import { useDones } from "../hooks/useDones"
import { selectUserId, selectWeek } from "../store/selectors"

export function MyDones() {
  const userId = useSelector(selectUserId)
  const { start, end } = useSelector(selectWeek)

  const { forDateRange, destroy } = useDones()
  const dones = forDateRange(start, end).filter(d => d.userId === userId)

  return <CalendarWeek {...{ start, onDestroyDone: destroy, dones }} />
}
