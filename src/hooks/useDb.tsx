/* eslint-disable unicorn/no-array-callback-reference */ // false positive

import { type DocumentId } from "automerge-repo"
import { useRepo, useDocument } from "automerge-repo-react-hooks"
import { createContext, useContext, useEffect, useState } from "react"
import { type SharedState, type DoneData } from "../types"
import { useRootDocumentId } from "./useRootDocumentId"

type DoneLookup = Record<DocumentId, DoneData>

// This is the data our context will provide, add new things here and on the `initialValue`
type Db = {
  dones: DoneLookup
}

const initialDbValue: Db = { dones: {} }

const DbContext = createContext<Db>(initialDbValue)

// Convenience wrapper around our SharedStateContext for accessing pieces of repo state
export const useDb = () => useContext(DbContext)

export const DbProvider = ({ children }: Props) => {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()

  // `state` is our shared state. `state.dones` is a list of ids
  const [state] = useDocument<SharedState>(rootDocId)

  // `dones` is a lookup of `DoneData` objects
  const [dones, setDones] = useState<DoneLookup>({})

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return
    const dones = state.dones ?? []

    const loadDonesAsynchronously = async () => {
      for (const id of state.dones) {
        if (!(id in dones)) {
          repo
            .find<DoneData>(id)
            .value()
            .then(doneData => {
              setDones(d => ({ ...d, [id]: doneData }))
            })
            .catch(console.error)
        }
      }
    }

    loadDonesAsynchronously() //
      .catch(console.error)
  }, [state?.dones])

  return <DbContext.Provider value={{ dones }}>{children}</DbContext.Provider>
}

type Props = {
  children: React.ReactNode
}
