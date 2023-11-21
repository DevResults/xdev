import { useContext } from "react"
import { authContext } from "../auth"

// Convenience wrapper around our authContext for accessing the auth data and provider
export const useAuth = () => {
  const context = useContext(authContext)
  if (context === undefined)
    throw Error("useAuth must be used within an AuthProvider")

  return {
    device: context!.device,
    user: context!.user,
    team: context!.team,
    auth: context!.auth,
  }
}
