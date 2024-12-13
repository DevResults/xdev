import { Schema as S } from "@effect/schema"
import type * as Auth from "@localfirst/auth"
import { Effect as E, pipe } from "effect"
import { $ } from "lib/Effect"
import { ClientCollection, ProvidedClients } from "schema/Client"
import { Client, ClientId } from "./Client"
import { Contact, ContactId, ProvidedTeam, ProvidedUser } from "./Contact"
import { DoneEntry, DoneEntryId } from "./DoneEntry"
import { extendContact, type ExtendedContact } from "./ExtendedContact"
import { Project, ProjectId } from "./Project"
import { ProjectCollection, ProvidedProjects } from "./ProjectCollection"
import { TimeEntry, TimeEntryId } from "./TimeEntry"

const Record = <K extends S.Schema.Any, T extends S.Schema.Any>(key: K, value: T) =>
  S.mutable(S.Record({ key, value }))

// This is the schema for the app's root document
export class Root extends S.Class<Root>("Root")({
  contacts: Record(ContactId, Contact),
  projects: Record(ProjectId, Project),
  clients: Record(ClientId, Client),
  doneEntries: Record(DoneEntryId, DoneEntry),
  timeEntries: Record(TimeEntryId, TimeEntry),
}) {
  static decode = (encoded: RootEncoded) => {
    // we need to hydrate projects and clients first in order to hydrate timeEntries
    const projects = Object.values(encoded.projects).map(p => S.decodeSync(Project)(p))
    const clients = Object.values(encoded.clients).map(c => S.decodeSync(Client)(c))

    return pipe(
      encoded,
      S.decode(Root),
      E.provideService(ProvidedProjects, new ProjectCollection(projects)),
      E.provideService(ProvidedClients, new ClientCollection(clients)),
      $,
    )
  }

  extendedContacts({ user, team }: { user: Auth.User; team: Auth.Team }) {
    const contacts = Object.values(this.contacts)
    return E.gen(function* () {
      const result: Record<ContactId, ExtendedContact> = {}
      for (const contact of contacts) result[contact.id] = yield* extendContact(contact)
      return result
    }).pipe(
      E.provideService(ProvidedUser, user), //
      E.provideService(ProvidedTeam, team),
      $,
    )
  }
}

export type RootEncoded = typeof Root.Encoded
