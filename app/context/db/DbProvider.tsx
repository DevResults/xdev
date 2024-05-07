import type { AutomergeUrl, DocumentId } from "@automerge/automerge-repo"
import { useRepo } from "@automerge/automerge-repo-react-hooks"
import { useRootDocument } from "hooks/useRootDocument"
import { createContext, useEffect } from "react"
import { type DoneData } from "types/types"
import { db } from "./db"

export type DoneLookup = Record<DocumentId, DoneData>

export const DbContext = createContext(db)

export function DbProvider({ children }: Props) {
  const repo = useRepo()
  // `state` is our shared state. `state.dones` is a list of ids
  const [state] = useRootDocument()

  const repoIds = new Set(state?.dones ?? [])

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return

    const syncDbWithRepo = async () => {
      const dbIds = new Set((await db.dones.toCollection().primaryKeys()) as AutomergeUrl[])

      // add new dones to the db
      const newUrls = [...repoIds].filter(id => !dbIds.has(id))
      const newDones = await Promise.all(newUrls.map(async id => repo.find<DoneData>(id).doc())) // eslint-disable-line unicorn/no-array-callback-reference
      await db.dones.bulkAdd(newDones as DoneData[])

      // remove deleted dones from the db
      const removedIds = [...dbIds].filter(id => !repoIds.has(id))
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
