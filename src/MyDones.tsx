import { CalendarWeek } from "./CalendarWeek"
import { useDones } from "./hooks/useDones"
import { useLocalState } from "./hooks/useLocalState"

export function MyDones() {
  const [{ userId }] = useLocalState()
  const { forUser, destroy } = useDones()
  const dones = forUser(userId!)

  return <CalendarWeek onDestroyDone={destroy} dones={dones} />
}
