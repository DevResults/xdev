import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import { selectUserId } from "./store"

export const PrivateRoute = ({ children }: PrivateRoutePropTypes) => {
  const userId = useSelector(selectUserId)
  if (!userId) return <Navigate to="/login" />
  return children
}

// A wrapper that redirects to the login
// screen if you're not yet authenticated.
type PrivateRoutePropTypes = {
  children: JSX.Element
}
