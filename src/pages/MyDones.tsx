import { useSelector } from "react-redux"

import { CalendarWeek } from "../components"
import { useDones } from "../hooks"
import { selectUserId, selectWeek } from "../store"
import { DoneData } from "../types"

export function MyDones({ dones }: Props) {
  const userId = useSelector(selectUserId)
  const { start, end } = useSelector(selectWeek)

  const { destroy } = useDones()
  const filteredDones = dones.filter(d => d.userId === userId)

  return (
    <CalendarWeek
      {...{ start, onDestroyDone: destroy, dones: filteredDones }}
    />
  )
}

interface Props {
  dones: DoneData[]
}
