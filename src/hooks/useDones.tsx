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
  const [state, changeState] = useDocument<SharedState>(rootDocId)

  // the user id is in local state. we are assured to have it at this point,
  // because this hook is only called from pages that we get to after signing in
  const userId = useSelector(selectUserId)!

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
    add,
    addForCurrentUser,
    destroy,
    destroyAll,
  }
}
