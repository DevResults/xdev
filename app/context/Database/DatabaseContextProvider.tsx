import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import { createContext, useEffect, useMemo, useState } from "react"
import { Database } from "./Database"
import type { Root } from "schema/Root"

export function DatabaseContextProvider({ children }: { children: React.ReactNode }) {
  const { user, team } = useAuth()

  const [rootDoc, change] = useRootDocument()
  const [database, setDatabase] = useState<Database | null>(null)

  const rootDocIsDefined = useMemo(() => !!rootDoc, [rootDoc])

  useEffect(() => {
    if (!rootDoc) return
    setDatabase(new Database({ user, team, rootDoc, change }))
  }, [rootDocIsDefined])

  if (!database) return null
  return <DatabaseContext.Provider value={database}>{children}</DatabaseContext.Provider>
}

export const DatabaseContext = createContext<Database | undefined>(undefined)
