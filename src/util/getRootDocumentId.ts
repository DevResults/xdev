import { DocumentId, Repo } from "automerge-repo"
import { SharedState } from "../types"

export const getRootDocumentId = (repo: Repo) => {
  const getHashValue = (key: string) => {
    const { hash } = window.location
    var matches = hash.match(new RegExp(`${key}=([^&]*)`))
    return matches ? matches[1] : undefined
  }

  const idFromHash = getHashValue("id")
  if (idFromHash) return idFromHash as DocumentId
  // create an empty document
  const handle = repo.create<SharedState>()
  // set its initial state
  handle.change(s => {
    s.dones = []
  })
  return handle.documentId
}
