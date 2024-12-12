import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import { createContext, useEffect, useMemo, useState } from "react"
import { Root } from "schema/Root"
import { Database } from "./Database"
import { NO_OP } from "lib/constants"

const EMPTY_ROOT_DOC = new Root({
  contacts: {},
  projects: {},
  clients: {},
  doneEntries: {},
  timeEntries: {},
})

export function DatabaseContextProvider({ children }: { children: React.ReactNode }) {
  const { user, team } = useAuth()

  const [rootDoc, change] = useRootDocument()
  const [database, setDatabase] = useState<Database | null>(null)

  useEffect(() => {
    setDatabase(
      new Database({
        user,
        team,
        rootDoc: rootDoc ?? EMPTY_ROOT_DOC,
        change: change ?? NO_OP,
      }),
    )
  }, [rootDoc])

  if (!database) return null
  return <DatabaseContext.Provider value={database}>{children}</DatabaseContext.Provider>
}

export const DatabaseContext = createContext<Database | undefined>(undefined)
