import { type DocumentId } from "automerge-repo"

export const ROOT_DOC_ID_KEY = "rootDocId"

export const getRootDocumentId = () => {
  const getHashValue = (key: string) => {
    const { hash } = window.location
    const matches = new RegExp(`${key}=([^&]*)`).exec(hash)
    return matches ? matches[1] : undefined
  }

  return (
    // is it in the hash?
    (getHashValue("id") as DocumentId) ??
    // is it in local storage?
    (window.localStorage.getItem(ROOT_DOC_ID_KEY) as DocumentId) ??
    // don't have one
    undefined
  )
}

export const setRootDocumentId = (id?: DocumentId) => {
  if (id === undefined) window.localStorage.removeItem(ROOT_DOC_ID_KEY)
  else window.localStorage.setItem(ROOT_DOC_ID_KEY, id)
}
