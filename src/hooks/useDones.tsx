import { LocalDate } from "@js-joda/core"
import { DocumentId } from "automerge-repo"
import { useDocument, useRepo } from "automerge-repo-react-hooks"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"

import type { DoneData, ExtendedArray, SharedState } from "../types"

import { selectUserId } from "../store"
import { mapAsync } from "../util"
import { useRootDocumentId } from "."

let effectCount = 0

export const useDones = () => {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()

  // the user id is in local state. we are assured to have it at this point,
  // because this hook is only called from pages that we get to after signing in
  const userId = useSelector(selectUserId)!

  // `state` is our shared state. `state.dones` is a list of ids
  const [state, changeState] = useDocument<SharedState>(rootDocId)

  // `dones` is a list of `DoneData` objects
  const [dones, setDones] = useState<DoneData[]>([])

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return
    const dones = state.dones ?? []

    const loadDonesAsynchronously = async () => {
      const key = `loading ${state.dones.length} dones ${effectCount++} `
      console.time(key)
      const loadedDones = await mapAsync(dones, async (id: DocumentId) =>
        repo.find<DoneData>(id).value()
      )
      console.timeEnd(key)
      setDones(loadedDones)
    }
    loadDonesAsynchronously()
  }, [state?.dones.length])

  // READ

  /** Returns all dones we know about  */
  const all = () => {
    return dones
  }

  /** Returns all dones for the given date range */
  const forDateRange = (start: LocalDate, end: LocalDate) => {
    const sStart = start.toString()
    const sEnd = end.toString()
    return dones.filter(({ date }) => date >= sStart && date <= sEnd)
  }

  // WRITE

  /** Adds a done for a specified user */
  const add = ({ content, date, userId, likes }: Omit<DoneData, "id">) => {
    const handle = repo.create<DoneData>()
    const id = handle.documentId
    handle.change(t => {
      t.id = id
      t.content = content
      t.date = date
      t.userId = userId
      t.likes = likes
    })

    // update state with new done
    changeState(s => {
      s.dones.push(id)
    })
  }

  /** Adds a done for the current user */
  const addForCurrentUser = (content: string, date: LocalDate) => {
    add({
      content,
      date: date.toString(),
      userId,
      likes: [],
    })
  }

  /** Removes the done with the given id */
  const destroy = (id: DocumentId) => {
    changeState(s => {
      const dones = s.dones as ExtendedArray<DocumentId>
      const index = dones.findIndex(_ => _ === id)
      dones.deleteAt(index)
    })
  }

  /** Removes all dones */
  const destroyAll = () => {
    changeState(s => {
      s.dones = []
    })
  }

  return {
    // read
    all,
    forDateRange,

    // write
    add,
    addForCurrentUser,
    destroy,
    destroyAll,
  }
}
