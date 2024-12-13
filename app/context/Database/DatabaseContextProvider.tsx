import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import { createContext } from "react"
import { Database } from "./Database"

export function DatabaseContextProvider({ children }: { children: React.ReactNode }) {
  const { user, team } = useAuth()

  const [rootDoc, change] = useRootDocument()
  if (!rootDoc) return null

  const database = new Database({ user, team, rootDoc, change })

  return <DatabaseContext.Provider value={database}>{children}</DatabaseContext.Provider>
}

export const DatabaseContext = createContext<Database | undefined>(undefined)
