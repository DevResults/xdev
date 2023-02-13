import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import { useRootDocumentId } from "./hooks"
import { selectUserId } from "./store"

// A wrapper that redirects to the login
// screen if you're not yet authenticated.
export const PrivateRoute = ({ children }: PrivateRoutePropTypes) => {
  const rootDocumentId = useRootDocumentId()
  const userId = useSelector(selectUserId)
  if (!userId || !rootDocumentId) return <Navigate to="/login" />
  return children
}

type PrivateRoutePropTypes = {
  children: JSX.Element
}
