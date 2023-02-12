import { type LocalDate } from "@js-joda/core"
import { type DocumentId } from "automerge-repo"
import { useDocument, useRepo } from "automerge-repo-react-hooks"
import { useSelector } from "react-redux"

import type { Timestamp, DoneData, ExtendedArray, SharedState } from "../types"

import { selectUserId } from "../store"
import { useRootDocumentId } from "./useRootDocumentId"
import { useDb } from "./useDb"

export const useDones = () => {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()
  const db = useDb()

  // the user id is in local state. we are assured to have it at this point,
  // because this hook is only called from pages that we get to after signing in
  const userId = useSelector(selectUserId)!

  // `state` is our shared state. `state.dones` is a list of ids
  const [, changeState] = useDocument<SharedState>(rootDocId)

  // READ
  // these return dexie queries to be used with useLiveQuery

  /** Returns all dones we know about  */
  const all = async () => {
    return db.dones.toArray()
  }

  /** Returns all dones for the given date range */
  const forDateRange = (start: LocalDate, end: LocalDate) => async () => {
    const sStart = start.toString()
    const sEnd = end.toString()
    return db.dones
      .where("date")
      .between(sStart, sEnd, true, true)
      .sortBy("timestamp")
  }

  // WRITE

  /** Adds a done for a specified user */
  const add = ({
    content,
    date,
    userId,
    likes,
  }: Omit<DoneData, "id" | "timestamp">) => {
    const handle = repo.create<DoneData>()
    const id = handle.documentId
    handle.change(t => {
      t.id = id
      t.content = content
      t.date = date
      t.userId = userId
      t.likes = likes
      t.timestamp = Date.now() as Timestamp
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
