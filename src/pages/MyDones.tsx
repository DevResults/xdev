import { useLiveQuery } from "dexie-react-hooks"
import { useSelector } from "react-redux"
import { LocalDate } from "@js-joda/core"
import { CalendarWeek } from "../components/CalendarWeek"
import { useDones } from "../hooks/useDones"
import { useSelectedWeek } from "../hooks/useSelectedWeek"
import { selectUser } from "../store/selectors"

export function MyDones() {
  const user = useSelector(selectUser)
  const { userId } = user!
  const { start, end } = useSelectedWeek()
  const { forDateRange } = useDones()

  const dones = useLiveQuery(forDateRange(start, end), [start, end], []) //
    .filter(d => d.userId === userId)

  return <CalendarWeek start={LocalDate.parse(start)} dones={dones} />
}
