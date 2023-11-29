import { useContext } from "react"
import { authContext } from "../auth"

// Convenience wrapper around our authContext for accessing the auth data and provider
export const useAuth = () => {
  const context = useContext(authContext)
  if (context === null)
    throw Error("useAuth must be used within a LocalFirstAuthProvider")
  return context
}
