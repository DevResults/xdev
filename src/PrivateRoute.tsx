import { useDocument } from "@automerge/automerge-repo-react-hooks"
import { useSelector } from "react-redux"
import { Loading, Login } from "./pages"
import { selectUserId } from "./store"
import { type SharedState } from "./types"
import { getRootDocumentId } from "./util"

/**
 * A wrapper that redirects to the login screen if there's not a root document ID or you haven't
 * chosen a user
 */
export const PrivateRoute = ({ children }: PrivateRoutePropTypes) => {
  const rootDocumentId = getRootDocumentId()
  const userId = useSelector(selectUserId)
  const [state] = useDocument<SharedState>(rootDocumentId)

  // If we don't have a root id, we need to get one
  if (rootDocumentId === undefined) return <Login />

  // If we have a root id but no state, it might need to load, or it might not exist
  if (state === undefined) return <Loading />

  // If we have a root id and state, but no user id, we need to choose a user
  if (userId === undefined) return <Login />

  // Otherwise we have everything we need, show the app
  return children
}

type PrivateRoutePropTypes = {
  children: JSX.Element
}
