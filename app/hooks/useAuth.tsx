import { AuthContext } from "context/Auth/AuthContextProvider"
import { useContext } from "react"

/**
 * Convenience wrapper around our authContext for accessing the auth data and provider.
 * You should probably be using `useTeam` instead.
 */
export function useAuth() {
  const authState = useContext(AuthContext)
  if (!authState) throw new Error("useAuth must be used within an AuthContextProvider")
  return authState
}
