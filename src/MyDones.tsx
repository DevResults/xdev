import { CalendarWeek } from "./CalendarWeek"
import { useDones } from "./hooks/useDones"
import { useLocalState } from "./hooks/useLocalState"
import { getSunday } from "./util/getSunday"

export function MyDones() {
  const [{ userId }] = useLocalState()
  const { forDateRange, destroy } = useDones()
  const start = getSunday()
  const end = start.plusDays(6)
  const dones = forDateRange(start, end).filter(d => d.userId === userId)

  return <CalendarWeek onDestroyDone={destroy} dones={dones} />
}
