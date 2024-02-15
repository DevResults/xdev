import { useLiveQuery } from "dexie-react-hooks"
import { LocalDate } from "@js-joda/core"
import { CalendarWeek } from "../components/CalendarWeek"
import { useDones } from "../../../hooks/useDones"
import { useSelectedWeek } from "../../../hooks/useSelectedWeek"
import { useAuth } from "../../../hooks/useAuth"

export function MyDones() {
  const { user } = useAuth()
  const { start, end } = useSelectedWeek()
  const { forDateRange } = useDones()

  const dones = useLiveQuery(forDateRange(start, end), [start, end], []) //
    .filter(d => d.userId === user.userId)

  return <CalendarWeek start={LocalDate.parse(start)} dones={dones} />
}
