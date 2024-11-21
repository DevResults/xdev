import { DatabaseContext } from "context/Database/DatabaseContextProvider"
import { useContext } from "react"

/**
 * Convenience wrapper around our authContext for accessing the auth data and provider.
 * You should probably be using `useTeam` instead.
 */
export function useDatabase() {
  const db = useContext(DatabaseContext)
  if (!db) throw new Error("useDb must be used within an DatabaseContextProvider")
  return db
}
