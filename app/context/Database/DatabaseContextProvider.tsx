import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import { NO_OP } from "lib/constants"
import { createContext, useEffect, useState } from "react"
import { Root } from "schema/Root"
import { Database } from "./Database"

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
  const [database, setDatabase] = useState<Database | undefined>(undefined)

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

  if (!database) return undefined
  return <DatabaseContext.Provider value={database}>{children}</DatabaseContext.Provider>
}

export const DatabaseContext = createContext<Database | undefined>(undefined)
