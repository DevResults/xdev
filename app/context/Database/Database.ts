import type { ChangeFn } from "@automerge/automerge"
import type { Team, User } from "@localfirst/auth"
import { NO_OP } from "lib/constants"
import { ClientCollection } from "schema/ClientCollection"
import { ContactCollection } from "schema/ContactCollection"
import { type ExtendedContact } from "schema/Contact"
import { DoneEntryCollection } from "schema/DoneEntryCollection"
import { ProjectCollection } from "schema/ProjectCollection"
import type { Root, RootEncoded } from "schema/Root"
import { TimeEntryCollection } from "schema/TimeEntryCollection"

export class Database {
  contacts: ContactCollection<ExtendedContact>
  projects: ProjectCollection
  clients: ClientCollection
  doneEntries: DoneEntryCollection
  timeEntries: TimeEntryCollection

  constructor({ user, team, rootDoc, change = NO_OP }: Props) {
    const { projects, clients, doneEntries, timeEntries } = rootDoc
    const contacts = rootDoc.extendedContacts({ user, team })

    this.contacts = new ContactCollection(contacts, change)
    this.projects = new ProjectCollection(projects, change)
    this.clients = new ClientCollection(clients, change)
    this.doneEntries = new DoneEntryCollection(doneEntries, change)
    this.timeEntries = new TimeEntryCollection(timeEntries, change)
  }
}

type Props = {
  user: User
  team: Team
  rootDoc: Root
  change?: (fn: ChangeFn<RootEncoded>) => void
}
