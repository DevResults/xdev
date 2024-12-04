import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { assert } from "lib/assert"
import { Root, type RootEncoded } from "schema/Root"
import { useLocalState } from "./useLocalState"

export function useRootDocument({ decode = true }: { decode?: boolean } = {}) {
  const { rootDocumentId } = useLocalState()
  assert(rootDocumentId, "No rootDocumentId found in local state")
  const [rootDocument, changeFn] = useDocument<RootEncoded>(rootDocumentId)

  const decoded =
    rootDocument ?
      decode ? Root.decode(rootDocument)
      : rootDocument
    : null
  return [decoded, changeFn] as const
}
