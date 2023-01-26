import { LocalDate } from "@js-joda/core"
import { DocumentId } from "automerge-repo"
import { useRepo, useDocument } from "automerge-repo-react-hooks"
import { useEffect, useState } from "react"
import { SharedState, DoneData, ExtendedArray } from "../types"
import { getRootDocumentId } from "../util/getRootDocumentId"
import { mapAsync } from "../util/mapAsync"
import { useLocalState } from "./useLocalState"

export const useDones = () => {
  const repo = useRepo()
  const rootDocId = getRootDocumentId(repo)

  const [state, changeState] = useDocument<SharedState>(rootDocId)

  // these are the dones that have actually been loaded
  // (as opposed to state.dones which is just a list of ids)
  const [dones, setDones] = useState<DoneData[]>([])

  console.log({ state, rootDocId, dones })

  const [localState] = useLocalState()
  const { userId } = localState

  useEffect(() => {
    const dones = state?.dones ?? []
    console.log("useDones useEffect", { dones })

    const getFilteredDones = async () => {
      const loadedDones = await mapAsync(dones, async (id: DocumentId) =>
        repo.find<DoneData>(id).value()
      )
      setDones(loadedDones)
    }

    getFilteredDones()
  }, [state])

  return {
    // read
    all: () => {
      // TODO: this isn't being called after the state is loaded.
      // It's called several times while state is still `undefined`, but
      // then when the state is loaded and actually has some dones to display,
      // it's not being called again.
      return dones
    },
    forUser: (userId: string) => {
      return dones.filter(d => d.userId === userId)
    },
    forDateRange: (start: LocalDate, end: LocalDate) => {
      const sStart = start.toString()
      const sEnd = end.toString()
      return dones.filter(({ date }) => date >= sStart && date <= sEnd)
    },

    // write
    add: (content: string, date: LocalDate) => {
      const handle = repo.create<DoneData>()
      const id = handle.documentId
      handle.change(t => {
        t.id = id
        t.content = content
        t.date = date.toString()
        t.userId = userId! // at this point we are guaranteed a userId
      })

      handle.value().then(v => console.log("added done", v))
      // update state with new todo
      changeState(s => {
        s.dones.push(id)
      })
    },
    destroy(id: DocumentId) {
      changeState(s => {
        const dones = s.dones as ExtendedArray<DocumentId>
        const index = dones.findIndex(_ => _ === id)
        dones.deleteAt(index)
      })
    },
  }
}
