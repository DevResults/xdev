import { LocalDate } from "@js-joda/core"
import { DocumentId } from "automerge-repo"
import { useDocument, useRepo } from "automerge-repo-react-hooks"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"

import type { DoneData, ExtendedArray, SharedState } from "../types"

import { selectUserId } from "../store"
import { mapAsync } from "../util"
import { useRootDocumentId } from "."

export const useDones = () => {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()

  const [state, changeState] = useDocument<SharedState>(rootDocId)

  // these are the dones that have actually been loaded
  // (as opposed to state.dones which is just a list of ids)
  const [dones, setDones] = useState<DoneData[]>([])

  const userId = useSelector(selectUserId)! // at this point we know the user is logged in

  /** load dones as they are added to the state */
  useEffect(() => {
    if (state === undefined) return
    const dones = state.dones ?? []

    // load dones asynchronously
    const getFilteredDones = async () => {
      const loadedDones = await mapAsync(dones, async (id: DocumentId) =>
        repo.find<DoneData>(id).value()
      )
      setDones(loadedDones)
    }
    getFilteredDones()
  }, [state])

  /** Add a done for a specified user */
  function addForUser(
    content: string,
    date: LocalDate,
    userId: string,
    likes: string[] = []
  ) {
    const handle = repo.create<DoneData>()
    const id = handle.documentId
    handle.change(t => {
      t.id = id
      t.content = content
      t.date = date.toString()
      t.userId = userId
      t.likes = likes
    })

    // update state with new done
    changeState(s => {
      s.dones.push(id)
    })
  }

  return {
    // read
    all: () => {
      return dones
    },
    forDateRange: (start: LocalDate, end: LocalDate) => {
      const sStart = start.toString()
      const sEnd = end.toString()
      return dones.filter(({ date }) => date >= sStart && date <= sEnd)
    },

    // write
    addForUser,
    add: (content: string, date: LocalDate) => {
      addForUser(content, date, userId)
    },
    destroy(id: DocumentId) {
      changeState(s => {
        const dones = s.dones as ExtendedArray<DocumentId>
        const index = dones.findIndex(_ => _ === id)
        dones.deleteAt(index)
      })
    },
    destroyAll() {
      changeState(s => {
        s.dones = []
      })
    },
  }
}
