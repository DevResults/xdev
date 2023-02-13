import { type DocumentId, type Repo } from "automerge-repo"

import { type SharedState } from "../types"

export const ROOT_DOC_ID_KEY = "rootDocId"

export const getRootDocumentId = (repo: Repo) => {
  const getHashValue = (key: string) => {
    const { hash } = window.location
    const matches = new RegExp(`${key}=([^&]*)`).exec(hash)
    return matches ? matches[1] : undefined
  }

  // 1. Check url hash for id
  let rootDocId = getHashValue("id")
  if (!rootDocId) {
    // 2. Check for persisted document id in localStorage
    rootDocId = window.localStorage.getItem(ROOT_DOC_ID_KEY) ?? ""
  }

  if (!rootDocId) {
    // 3. Create a new root document and use its id
    // create an empty document
    const handle = repo.create<SharedState>()
    // set its initial state
    handle.change(s => {
      s.dones = []
    })
    rootDocId = handle.documentId
  }

  // store rootDocId to restore session if we come back with no ID
  window.localStorage.setItem(ROOT_DOC_ID_KEY, rootDocId)

  return rootDocId as DocumentId
}

export const setRootDocumentId = (id?: DocumentId) => {
  if (id === undefined) window.localStorage.removeItem(ROOT_DOC_ID_KEY)
  else window.localStorage.setItem(ROOT_DOC_ID_KEY, id)
}
