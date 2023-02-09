/* eslint-disable unicorn/no-array-callback-reference */

import { useRepo, useDocument } from "automerge-repo-react-hooks"
import { createContext, useEffect } from "react"
import { type DocumentId } from "automerge-repo"
import { type SharedState, type DoneData } from "../types"
import { useRootDocumentId } from "../hooks/useRootDocumentId"

import { db } from "./db"

export type DoneLookup = Record<DocumentId, DoneData>

export const DbContext = createContext(db)

export const DbProvider = ({ children }: Props) => {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()

  // `state` is our shared state. `state.dones` is a list of ids
  const [state] = useDocument<SharedState>(rootDocId)

  const repoIds = state?.dones ?? []

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return

    const loadDonesAsynchronously = async () => {
      const dbIds = await db.dones.toCollection().keys()
      for (const id of repoIds) {
        if (!dbIds.includes(id)) {
          repo
            .find<DoneData>(id)
            .value()
            .then(async doneData => db.dones.add(doneData))
            .catch(console.error)
        }
      }
    }

    loadDonesAsynchronously() //
      .catch(console.error)
  }, [state?.dones])

  return <DbContext.Provider value={db}>{children}</DbContext.Provider>
}

type Props = {
  children: React.ReactNode
}
