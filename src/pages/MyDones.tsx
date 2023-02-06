import { useSelector } from "react-redux"

import { CalendarWeek } from "../components"
import { useDones, useDonesSlow } from "../hooks"
import { selectUserId, selectWeek } from "../store"

export function MyDones() {
  const userId = useSelector(selectUserId)
  const { start, end } = useSelector(selectWeek)

  const { destroy } = useDones()
  const { forDateRange } = useDonesSlow()
  const dones = forDateRange(start, end).filter(d => d.userId === userId)

  return <CalendarWeek {...{ start, onDestroyDone: destroy, dones }} />
}
