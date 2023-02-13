import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import { getRootDocumentId } from "./util"
import { selectUserId } from "./store"

/**
 * A wrapper that redirects to the login screen if there's not a root document ID or you haven't
 * chosen a user
 */
export const PrivateRoute = ({ children }: PrivateRoutePropTypes) => {
  const rootDocumentId = getRootDocumentId()
  const userId = useSelector(selectUserId)
  if (!userId || !rootDocumentId) return <Navigate to="/login" />
  return children
}

type PrivateRoutePropTypes = {
  children: JSX.Element
}
