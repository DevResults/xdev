import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { stringifyAutomergeUrl } from "@automerge/automerge-repo"
import { useRootDocumentId } from "./hooks/useRootDocumentId"
import { Loading, Login } from "./pages"
import { type SharedState } from "./types"
import { assert } from "./auth/assert"

/**
 * A wrapper that redirects to the login screen if there's not a root document ID or you haven't
 * chosen a user
 */
export const PrivateRoute = ({ children }: PrivateRoutePropTypes) => {
  const rootDocumentId = useRootDocumentId()
  assert(rootDocumentId)

  // TODO: does useDocument need an AutomergeUrl?
  const [state] = useDocument<SharedState>(
    stringifyAutomergeUrl({ documentId: rootDocumentId })
  )

  // If we don't have a root id, we need to get one
  if (rootDocumentId === undefined) return <Login />

  // If we have a root id but no state, it might need to load, or it might not exist
  if (state === undefined) return <Loading />

  // Otherwise we have everything we need, show the app
  return children
}

type PrivateRoutePropTypes = {
  children: JSX.Element
}
