import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import { createContext } from "react"
import { ClientCollection } from "schema/Client"
import { ContactCollection } from "schema/Contact"
import { DoneEntryCollection } from "schema/DoneEntry"
import { ProjectCollection } from "schema/Project"
import { TimeEntryCollection } from "schema/TimeEntry"
import { Database } from "./Database"

export function DatabaseContextProvider({ children }: { children: React.ReactNode }) {
  const { user, team } = useAuth()
  const [rootDoc, change] = useRootDocument()
  const collections = {
    contacts: new ContactCollection(rootDoc.extendedContacts({ user, team }), change),
    projects: new ProjectCollection(rootDoc.projects, change),
    clients: new ClientCollection(rootDoc.clients, change),
    doneEntries: new DoneEntryCollection(rootDoc.doneEntries, change),
    timeEntries: new TimeEntryCollection(rootDoc.timeEntries, change),
  }

  const database = new Database(collections, change)
  return <DataContext.Provider value={database}>{children}</DataContext.Provider>
}

export const DataContext = createContext<Database | undefined>(undefined)
