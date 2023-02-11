import { useSelector } from "react-redux"

import { CalendarWeek } from "../components"
import { selectUserId, selectWeek } from "../store"
import { type DoneData } from "../types"

export function MyDones({ dones }: Props) {
  const userId = useSelector(selectUserId)
  const { start } = useSelector(selectWeek)

  const filtereDones = dones.filter(d => d.userId === userId)

  return <CalendarWeek {...{ start, dones: filtereDones }} />
}

type Props = {
  dones: DoneData[]
}
