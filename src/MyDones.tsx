import { DocumentId } from "automerge-repo"
import { CalendarWeek } from "./CalendarWeek"
import { useDones } from "./hooks/useDones"
import { useLocalState } from "./hooks/useLocalState"

export function MyDones() {
  const [{ userId }] = useLocalState()
  const { forUser } = useDones()
  const dones = forUser(userId!)

  const destroyDone = (id: DocumentId) => {
    // changeState(s => {
    //   const dones = s.dones as ExtendedArray<DocumentId>
    //   const index = dones.findIndex(_ => _ === id)
    //   dones.deleteAt(index)
    // })
  }

  return <CalendarWeek onDestroyDone={destroyDone} dones={dones} />
}
