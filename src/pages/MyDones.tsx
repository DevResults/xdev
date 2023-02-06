import { useSelector } from "react-redux"

import { CalendarWeek } from "../components"
import { selectUserId, selectWeek } from "../store"
import { DoneData } from "../types"

export function MyDones({ dones }: Props) {
  const userId = useSelector(selectUserId)
  const { start, end } = useSelector(selectWeek)

  const filteredDones = dones.filter(d => d.userId === userId)

  return <CalendarWeek {...{ start, dones: filteredDones }} />
}

interface Props {
  dones: DoneData[]
}
