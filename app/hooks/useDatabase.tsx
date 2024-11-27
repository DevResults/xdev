import { DatabaseContext } from "context/Database/DatabaseContextProvider"
import { useContext } from "react"

export function useDatabase() {
  const db = useContext(DatabaseContext)
  if (!db) throw new Error("useDb must be used within an DatabaseContextProvider")
  return db
}
