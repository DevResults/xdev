import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { assert } from "lib/assert"
import { type SharedState } from "types/types"
import { useLocalState } from "./useLocalState"

export function useRootDocument() {
  const { rootDocumentId } = useLocalState()
  assert(rootDocumentId)
  return useDocument<SharedState>(rootDocumentId)
}
