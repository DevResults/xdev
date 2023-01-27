import { LocalDate } from "@js-joda/core"
import { CalendarWeek } from "./CalendarWeek"
import { useDones } from "./hooks/useDones"
import { useLocalState } from "./hooks/useLocalState"

export function MyDones({ start, end }: MyDonesProps) {
  const [{ userId }] = useLocalState()
  const { forDateRange, destroy } = useDones()
  const dones = forDateRange(start, end).filter(d => d.userId === userId)

  return <CalendarWeek {...{startOfWeek: start, onDestroyDone: destroy, dones}}/>
}

interface MyDonesProps{
  start: LocalDate,
  end: LocalDate
}