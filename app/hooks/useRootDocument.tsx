import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { assert } from "lib/assert"
import { useMemo } from "react"
import { Root, type RootEncoded } from "schema/Root"
import { useLocalState } from "./useLocalState"

export function useRootDocument<
  Decoded extends boolean = true,
  ReturnType = Decoded extends true ? Root : RootEncoded,
>({ decode = true as Decoded }: { decode?: Decoded } = {}): readonly [
  ReturnType | undefined,
  typeof changeFn,
] {
  const { rootDocumentId } = useLocalState()
  assert(rootDocumentId, "useRootDocument should only be used within an AuthContextProvider")

  const [rootDocument, changeFn] = useDocument<RootEncoded>(rootDocumentId)
  const rootDocumentIsDefined = Boolean(rootDocument)

  const decoded = useMemo(
    () =>
      rootDocument ?
        ((decode ? Root.decode(rootDocument) : rootDocument) as ReturnType)
      : undefined,
    [rootDocumentIsDefined, decode],
  )

  return [decoded, changeFn] as const
}
