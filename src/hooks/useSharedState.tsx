/* eslint-disable unicorn/no-array-callback-reference */ // false positive

import { type DocumentId } from "automerge-repo"
import { useRepo, useDocument } from "automerge-repo-react-hooks"
import { createContext, useContext, useEffect, useState } from "react"
import { type SharedState, type DoneData } from "../types"
import { mapAsync } from "../util/mapAsync"
import { useRootDocumentId } from "./useRootDocumentId"

// This is the data our context will provide, add new things here and on the `initialValue`
type SharedStateData = {
  dones: DoneData[]
}

const initialValue: SharedStateData = { dones: [] }

const SharedStateContext = createContext<SharedStateData>(initialValue)

// Convenience wrapper around our SharedStateContext for accessing pieces of repo state
export const useSharedState = () => useContext(SharedStateContext)

let effectCount = 0

export const SharedStateProvider = ({ children }: Props) => {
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
        const doc = repo.find<DoneData>(id).value()
        return doc
      })
      console.timeEnd(key)
      setDones(loadedDones)
    }

    loadDonesAsynchronously() //
      .catch(console.error)
  }, [state?.dones.length])

  return (
    <SharedStateContext.Provider value={{ dones }}>
      {children}
    </SharedStateContext.Provider>
  )
}

type Props = {
  children: React.ReactNode
}
