import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import { createContext } from "react"
import { ClientCollection } from "schema/Client"
import { ContactCollection } from "schema/Contact"
import { DoneEntriesCollection } from "schema/DoneEntry"
import { ProjectCollection } from "schema/Project"
import { TimeEntryCollection } from "schema/TimeEntry"
import { Database } from "./Database"

export function DatabaseContextProvider({ children }: { children: React.ReactNode }) {
  const { user, team } = useAuth()

  const [rootDoc, change] = useRootDocument()
  if (!rootDoc) return null

  const { projects, clients, doneEntries, timeEntries } = rootDoc
  const contacts = rootDoc.extendedContacts({ user, team })

  const collections = {
    contacts: new ContactCollection(contacts, change),
    projects: new ProjectCollection(projects, change),
    clients: new ClientCollection(clients, change),
    doneEntries: new DoneEntriesCollection(doneEntries, change),
    timeEntries: new TimeEntryCollection(timeEntries, change),
  }

  const database = new Database(collections)
  return <DataContext.Provider value={database}>{children}</DataContext.Provider>
}

export const DataContext = createContext<Database | undefined>(undefined)
