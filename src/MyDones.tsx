import { DocumentId } from "automerge-repo"
import { CalendarWeek } from "./CalendarWeek"
import { useDones } from "./hooks/useDones"

export function MyDones() {
  const { all } = useDones()
  const dones = all()

  const destroyDone = (id: DocumentId) => {
    // changeState(s => {
    //   const dones = s.dones as ExtendedArray<DocumentId>
    //   const index = dones.findIndex(_ => _ === id)
    //   dones.deleteAt(index)
    // })
  }

  return <CalendarWeek onDestroyDone={destroyDone} dones={dones} />
}
