import type { ChangeFn } from "@automerge/automerge"
import type { Team, User } from "@localfirst/auth"
import { type Client, ClientCollection } from "schema/Client"
import { type Contact, ContactCollection } from "schema/Contact"
import { type DoneEntry, DoneEntriesCollection } from "schema/DoneEntry"
import { type Project, ProjectCollection } from "schema/Project"
import type { Root, RootEncoded } from "schema/Root"
import { type TimeEntry, TimeEntryCollection } from "schema/TimeEntry"
import type { Collection } from "./Collection"

export class Database {
  contacts: Collection<"contacts", Contact>
  projects: Collection<"projects", Project>
  clients: Collection<"clients", Client>
  doneEntries: Collection<"doneEntries", DoneEntry>
  timeEntries: Collection<"timeEntries", TimeEntry>

  constructor({ user, team, rootDoc, change }: Props) {
    const { projects, clients, doneEntries, timeEntries } = rootDoc
    const contacts = rootDoc.extendedContacts({ user, team })

    this.contacts = new ContactCollection(contacts, change)
    this.projects = new ProjectCollection(projects, change)
    this.clients = new ClientCollection(clients, change)
    this.doneEntries = new DoneEntriesCollection(doneEntries, change)
    this.timeEntries = new TimeEntryCollection(timeEntries, change)
  }
}

type Props = {
  user: User
  team: Team
  rootDoc: Root
  change: (fn: ChangeFn<RootEncoded>) => void
}
