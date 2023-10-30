import {
  stringifyAutomergeUrl,
  type AutomergeUrl,
  type DocumentId,
  isValidAutomergeUrl,
} from "@automerge/automerge-repo"

export const ROOT_DOC_ID_KEY = "rootDocumentId"

export const getRootDocumentId = () => {
  const getHashValue = (key: string) => {
    const { hash } = window.location
    const matches = new RegExp(`${key}=([^&]*)`).exec(hash)
    return matches ? matches[1] : undefined
  }

  const value: string | undefined =
    // is it in the hash?
    (getHashValue("id") as DocumentId) ??
    // is it in local storage?
    window.localStorage.getItem(ROOT_DOC_ID_KEY) ??
    // don't have one
    undefined

  if (value === undefined) return undefined
  if (isValidAutomergeUrl(value)) return value as AutomergeUrl
  return stringifyAutomergeUrl({ documentId: value as DocumentId })
}

export const setRootDocumentId = (id?: AutomergeUrl) => {
  console.log("setRootDocumentId", id)
  if (id === undefined) window.localStorage.removeItem(ROOT_DOC_ID_KEY)
  else window.localStorage.setItem(ROOT_DOC_ID_KEY, id)
}
