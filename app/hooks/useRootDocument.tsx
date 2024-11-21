import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { assert } from "lib/assert"
import { Root, type RootEncoded } from "schema/Root"
import { useLocalState } from "./useLocalState"

export function useRootDocument() {
  const { rootDocumentId } = useLocalState()
  assert(rootDocumentId)
  const [encoded, changeFn] = useDocument<RootEncoded>(rootDocumentId)
  assert(encoded)
  const decoded = Root.decode(encoded)
  return [decoded, changeFn] as const
}
