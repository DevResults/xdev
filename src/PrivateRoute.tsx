import { stringifyAutomergeUrl } from "@automerge/automerge-repo"
import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { assert } from "./util/assert"
import { useRootDocumentId } from "./hooks/useRootDocumentId"
import { type SharedState } from "./types"
import { Loading } from "./pages/Loading"

/**
 * A wrapper that redirects to the login screen if there's not a root document ID or you haven't
 * chosen a user
 */
export const PrivateRoute = ({ children }: PrivateRoutePropTypes) => {
  const rootDocumentId = useRootDocumentId()
  assert(rootDocumentId)

  const rootDocumentUrl = stringifyAutomergeUrl({ documentId: rootDocumentId })
  const [state] = useDocument<SharedState>(rootDocumentUrl)

  // If we have a root id but no state, it might need to load, or it might not exist
  if (state === undefined) return <Loading />

  // Otherwise we have everything we need, show the app
  return children
}

type PrivateRoutePropTypes = {
  children: JSX.Element
}
