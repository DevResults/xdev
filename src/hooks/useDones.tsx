import { type LocalDate } from "@js-joda/core"
import { type DocumentId } from "automerge-repo"
import { useDocument, useRepo } from "automerge-repo-react-hooks"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"

import type { DoneData, ExtendedArray, SharedState } from "../types"

import { selectUserId } from "../store"
import { mapAsync } from "../util"
import { useRootDocumentId } from "./useRootDocumentId"

let effectCount = 0

/** temporary read-only hook for doneData (use for prop-drilling to speed things up) */
export const useDonesSlow = () => {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()

  // `state` is our shared state. `state.dones` is a list of ids
  const [state] = useDocument<SharedState>(rootDocId)

  // `dones` is a list of `DoneData` objects
  const [dones, setDones] = useState<DoneData[]>([])

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return
    const dones = state.dones ?? []

    const loadDonesAsynchronously = async () => {
      const key = `loading ${state.dones.length} dones ${effectCount++} `
      console.time(key)
      const loadedDones = await mapAsync(dones, async (id: DocumentId) => {
        // (rule is misfiring here, thinking `id` is a function)
        // eslint-disable-next-line unicorn/no-array-callback-reference
        const doc = repo.find<DoneData>(id).value()
        return doc
      })
      console.timeEnd(key)
      setDones(loadedDones)
    }

    loadDonesAsynchronously() //
      .catch(console.error)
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

  return {
    // read
    all,
    forDateRange,
  }
}

/** write-only hook for doneData (reading is too slow to use in components) */
export const useDones = () => {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()

  // the user id is in local state. we are assured to have it at this point,
  // because this hook is only called from pages that we get to after signing in
  const userId = useSelector(selectUserId)!

  // `state` is our shared state. `state.dones` is a list of ids
  const [, changeState] = useDocument<SharedState>(rootDocId)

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
      const index = dones.indexOf(id)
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
    // write
    add,
    addForCurrentUser,
    destroy,
    destroyAll,
  }
}
