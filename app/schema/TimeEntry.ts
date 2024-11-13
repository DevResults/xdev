import { Schema as S } from "@effect/schema"
import { Effect as E, pipe } from "effect"
import { type Client, ClientFromId, Clients, ClientsProvider } from "./Client"
import { ContactId } from "./Contact"
import { Cuid } from "./Cuid"
import { LocalDateFromString, LocalDateSchema } from "./LocalDate"
import { type Project, ProjectFromId, Projects, ProjectsProvider } from "./Project"
import { withDefault, withDefaultId } from "./withDefault"

export const TimeEntryId = pipe(Cuid, S.brand("TimeEntryId"))
export type TimeEntryId = typeof TimeEntryId.Type

export class TimeEntryInput extends S.Class<TimeEntryInput>("TimeEntryInput")({
  contactId: ContactId,
  date: LocalDateSchema,
  input: S.String,
}) {}

/** A time entry that decodes from serialized form (e.g. from storage) */
export class TimeEntry extends S.Class<TimeEntry>("TimeEntry")({
  id: withDefaultId(TimeEntryId),
  contactId: ContactId,
  date: LocalDateFromString,
  duration: S.Number,
  project: ProjectFromId,
  client: S.optional(ClientFromId),
  description: S.optional(S.String),
  input: S.String,
  timestamp: S.DateFromNumber.pipe(withDefault(() => new Date())),
}) {
  static decode = (
    encoded: TimeEntryEncoded,
    { projects, clients }: { projects: Project[]; clients: Client[] },
  ) =>
    pipe(
      encoded,
      S.decode(TimeEntry),
      E.provideService(Projects, new ProjectsProvider(projects)),
      E.provideService(Clients, new ClientsProvider(clients)),
      E.runSync,
    )

  static encode = (
    decoded: TimeEntry,
    { projects, clients }: { projects: Project[]; clients: Client[] },
  ) =>
    pipe(
      decoded, //
      S.encode(TimeEntry),
      E.provideService(Projects, new ProjectsProvider(projects)),
      E.provideService(Clients, new ClientsProvider(clients)),
      E.runSync,
    )
}

export type TimeEntryEncoded = typeof TimeEntry.Encoded
