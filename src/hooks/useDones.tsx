import { DocumentId } from "automerge-repo"
import { useRepo, useDocument } from "automerge-repo-react-hooks"
import { useEffect, useState } from "react"
import { SharedState, DoneData } from "../types"
import { getRootDocumentId } from "../util/getRootDocumentId"

export const useDones = () => {
  const repo = useRepo()
  const rootDocId = getRootDocumentId(repo)
  const [state, changeState] = useDocument<SharedState>(rootDocId)
  const [dones, setDones] = useState<DoneData[]>([])

  useEffect(() => {
    const getFilteredDones = async () => {
      if (!state?.dones) return []
      const loadedDones: DoneData[] = []
      for (const id of state.dones) {
        loadedDones.push(await repo.find<DoneData>(id).value())
      }
      //setDones(loadedDones)
      // dummy data for now
      setDones([
        {
          id: "1" as DocumentId,
          content: "First thing - day 1",
          date: "2023-01-23",
          userId: "fred" as DocumentId,
        },
        {
          id: "2" as DocumentId,
          content: "Second thing - day 1",
          date: "2023-01-23",
          userId: "fred" as DocumentId,
        },
        {
          id: "3" as DocumentId,
          content: "First thing - day 2",
          date: "2023-01-24",
          userId: "fred" as DocumentId,
        },
        {
          id: "4" as DocumentId,
          content: "Second thing - day 2",
          date: "2023-01-24",
          userId: "fred" as DocumentId,
        },
        {
          id: "5" as DocumentId,
          content: "First thing - day 3",
          date: "2023-01-25",
          userId: "fred" as DocumentId,
        },
        {
          id: "6" as DocumentId,
          content: "Second thing - day 3",
          date: "2023-01-25",
          userId: "fred" as DocumentId,
        },
      ])
    }

    getFilteredDones()
  }, [])

  return {
    all: () => dones,
    // other selector functions
  }
}
