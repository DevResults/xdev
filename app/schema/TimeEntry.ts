import { Schema as S } from "@effect/schema"
import { Collection } from "context/Database/Collection"
import { Effect as E, pipe } from "effect"
import { $ } from "lib/Effect"
import { getSunday } from "lib/getSunday"
import { stripUndefined } from "lib/stripUndefined"
import { type Client, ClientCollection, ClientFromId, ProvidedClients } from "./Client"
import { ContactId } from "./Contact"
import { Cuid } from "./Cuid"
import { LocalDateFromString, LocalDateSchema } from "./LocalDate"
import { type Project } from "./Project"
import { ProjectFromId } from "./ProjectFromId"
import { ProjectCollection, ProvidedProjects } from "./ProjectCollection"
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
      E.provideService(ProvidedProjects, new ProjectCollection(projects)),
      E.provideService(ProvidedClients, new ClientCollection(clients)),
      $,
    )

  static encode = (decoded: TimeEntry) =>
    pipe(
      decoded,
      S.encode(TimeEntry),

      // these are necessary - not sure why, since we only need these to decode
      E.provideService(ProvidedProjects, new ProjectCollection([])),
      E.provideService(ProvidedClients, new ClientCollection([])),

      $,
      stripUndefined,
    )
}

export type TimeEntryEncoded = typeof TimeEntry.Encoded

export class TimeEntryCollection extends Collection<"timeEntries", TimeEntry> {
  override readonly name = "timeEntries" as const

  override readonly indexes = {
    date: { unique: false, accessor: (e: TimeEntry) => e.date.toString() },
    week: { unique: false, accessor: (e: TimeEntry) => getSunday(e.date).toString() },
    userName: { unique: false },
    project: { unique: false, accessor: (e: TimeEntry) => e.project.id as string },
    client: { unique: false, accessor: (e: TimeEntry) => e.client?.id as string },
  } as const

  override readonly encode = TimeEntry.encode
}
