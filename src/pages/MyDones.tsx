import { useLiveQuery } from "dexie-react-hooks"
import { useSelector } from "react-redux"

import { CalendarWeek } from "../components"
import { useDones } from "../hooks"
import { useSelectedWeek } from "../hooks/useSelectedWeek"
import { selectUserId } from "../store"
import { LocalDate } from "@js-joda/core"

export function MyDones() {
  const userId = useSelector(selectUserId)
  const { start, end } = useSelectedWeek()
  const { forDateRange } = useDones()

  const dones = useLiveQuery(forDateRange(start, end), [start, end], []) //
    .filter(d => d.userId === userId)

  return <CalendarWeek start={LocalDate.parse(start)} dones={dones} />
}
