import { AutomergeUrl, type DocumentId } from "@automerge/automerge-repo"
import { useDocument, useRepo } from "@automerge/automerge-repo-react-hooks"
import { createContext, useEffect } from "react"
import type { DoneData, SharedState } from "../types"
import { db } from "./db"
import { useRootDocumentId } from "../hooks/useRootDocumentId"

export type DoneLookup = Record<DocumentId, DoneData>

export const DbContext = createContext(db)

export const DbProvider = ({ children }: Props) => {
  const repo = useRepo()
  const rootDocumentId = useRootDocumentId()

  // `state` is our shared state. `state.dones` is a list of ids
  const [state] = useDocument<SharedState>(rootDocumentId)
  const repoIds = new Set(state?.dones ?? [])

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return

    const syncDbWithRepo = async () => {
      const dbIds = new Set(
        (await db.dones.toCollection().primaryKeys()) as AutomergeUrl[]
      )

      // add new dones to the db
      const newUrls = Array.from(repoIds).filter(id => !dbIds.has(id))
      const newDones = await Promise.all(
        newUrls.map(id => repo.find<DoneData>(id).doc())
      )
      await db.dones.bulkAdd(newDones as DoneData[])

      // remove deleted dones from the db
      const removedIds = Array.from(dbIds).filter(id => !repoIds.has(id))
      await db.dones.bulkDelete(removedIds)
    }

    syncDbWithRepo() //
      .catch(console.error)
  }, [state])

  return <DbContext.Provider value={db}>{children}</DbContext.Provider>
}

type Props = {
  children: React.ReactNode
}
