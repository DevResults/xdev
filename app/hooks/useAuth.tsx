import { AuthContext } from "context/auth/AuthContextProvider"
import { useContext } from "react"

/**
 * Convenience wrapper around our authContext for accessing the auth data and provider.
 * You should probably be using `useTeam` instead.
 */
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within an AuthContextProvider")
  return context
}
