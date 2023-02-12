/* eslint-disable unicorn/no-array-callback-reference */ // false positive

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

  const repoIds = new Set(state?.dones ?? [])

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return

    const syncDbWithRepo = async () => {
      const dbIds = new Set(
        (await db.dones.toCollection().primaryKeys()) as DocumentId[]
      )

      // add new dones to the db
      const newIds = Array.from(repoIds).filter(id => !dbIds.has(id))
      const newDones = await Promise.all(
        newIds.map(async id => repo.find<DoneData>(id).value())
      )
      await db.dones.bulkAdd(newDones)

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
