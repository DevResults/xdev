import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { assert } from "lib/assert"
import { Root, type RootEncoded } from "schema/Root"
import { useLocalState } from "./useLocalState"
import { useMemo } from "react"

export function useRootDocument<
  Decoded extends boolean = true,
  ReturnType = Decoded extends true ? Root : RootEncoded,
>({ decode = true as Decoded }: { decode?: Decoded } = {}): readonly [
  ReturnType | null,
  typeof changeFn,
] {
  const { rootDocumentId } = useLocalState()
  assert(rootDocumentId, "useRootDocument should only be used within an AuthContextProvider")

  const [rootDocument, changeFn] = useDocument<RootEncoded>(rootDocumentId)
  const rootDocumentIsDefined = !!rootDocument

  const decoded = useMemo(() => {
    return rootDocument ? ((decode ? Root.decode(rootDocument) : rootDocument) as ReturnType) : null
  }, [rootDocumentIsDefined, decode])

  return [decoded, changeFn] as const
}
