import { useSelector } from "react-redux"

import { CalendarWeek } from "../components"
import { useDones } from "../hooks"
import { selectUserId, selectWeek } from "../store"
import { DoneData } from "../types"

export function MyDones({ dones }: Props) {
  const userId = useSelector(selectUserId)
  const { start } = useSelector(selectWeek)

  const { destroy } = useDones()
  const filtereDones = dones.filter(d => d.userId === userId)

  return (
    <CalendarWeek {...{ start, onDestroyDone: destroy, dones: filtereDones }} />
  )
}

interface Props {
  dones: DoneData[]
}
