import { DbContext } from "context/db/DbProvider"
import { useContext } from "react"

// Convenience wrapper around our SharedStateContext for accessing pieces of repo state
export function useDb() {
  return useContext(DbContext)
}
