/* eslint-disable unicorn/no-array-callback-reference */

import { useRepo, useDocument } from "automerge-repo-react-hooks"
import { createContext, useEffect } from "react"
import { type DocumentId } from "automerge-repo"
import type { IndexableType } from "dexie"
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

  const repoIds = new Set(state?.dones ?? [])

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return

    const syncDbWithRepo = async () => {
      const dbIds = new Set(
        (await db.dones.toCollection().primaryKeys()) as DocumentId[]
      )
      // add new dones to the db
      for (const id of repoIds) {
        if (!dbIds.has(id)) {
          repo
            .find<DoneData>(id)
            .value()
            // LATER: Prefer using db.dones.bulkAdd with a list of Dones?
            .then(async doneData => db.dones.add(doneData))
            .catch(console.error)
        }
      }

      // remove deleted dones from the db
      const removedIds = Array.from(dbIds).filter(id => !repoIds.has(id))
      await db.dones.bulkDelete(removedIds)
    }

    syncDbWithRepo() //
      .catch(console.error)
  }, [state?.dones])

  return <DbContext.Provider value={db}>{children}</DbContext.Provider>
}

type Props = {
  children: React.ReactNode
}
