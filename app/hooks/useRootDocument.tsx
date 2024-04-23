import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { assert } from "lib/assert"
import { type SharedState } from "types/types"
import { useLocalState } from "./useLocalState"

export function useRootDocument() {
  const { rootDocumentId } = useLocalState()
  assert(rootDocumentId)
  const [rootDocument, changeRootDocument] = useDocument<SharedState>(rootDocumentId)
  return [rootDocument, changeRootDocument] as const
}
