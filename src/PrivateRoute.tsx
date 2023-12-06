import { useRootDocument } from "./hooks/useRootDocument"
import { Loading } from "./pages/Loading"

/**
 * A wrapper that redirects to a loading screen if we don't have the root document
 */
export const PrivateRoute = ({ children }: PrivateRoutePropTypes) => {
  const [state] = useRootDocument()
  if (state === undefined) return <Loading />
  return children
}

type PrivateRoutePropTypes = {
  children: JSX.Element
}
