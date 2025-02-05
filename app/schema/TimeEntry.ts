import { $, E, pipe, S } from "lib/Effect"
import { stripUndefined } from "lib/stripUndefined"
import { type Client } from "./Client"
import { ClientCollection, ProvidedClients } from "./ClientCollection"
import { ClientFromId } from "./ClientFromId"
import { ContactId } from "./Contact"
import { Cuid } from "./Cuid"
import { LocalDateFromString, LocalDateSchema } from "./LocalDate"
import { type Project } from "./Project"
import { ProjectCollection, ProvidedProjects } from "./ProjectCollection"
import { ProjectFromId } from "./ProjectFromId"
import { parseTimeEntry } from "./lib/parseTimeEntry" // eslint-disable-line import/no-cycle
import { withDefault, withDefaultId } from "./lib/withDefault"

export const TimeEntryId = pipe(Cuid, S.brand("TimeEntryId"))
export type TimeEntryId = typeof TimeEntryId.Type

export class TimeEntryInput extends S.Class<TimeEntryInput>("TimeEntryInput")({
  id: S.optional(TimeEntryId),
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
    { projects, clients }: { projects: Project[]; clients: Client[] }, // TODO: always pass collections, not arrays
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

  /**
   * Takes an input string consisting of one or more lines, and attempts to parse it into one or
   * more entries. Returns `[errors, parsedEntries]`.  */
  static parseMany = ({
    input: multilineInput,
    contactId,
    date,
    projects,
    clients,
  }: TimeEntryInput & {
    projects: ProjectCollection
    clients: ClientCollection
  }) => {
    const parse = (input: string) =>
      pipe(
        { input, contactId, date },
        parseTimeEntry,
        E.provideService(ProvidedProjects, projects),
        E.provideService(ProvidedClients, clients),
      )

    return pipe(
      multilineInput,
      s => s.split("\n"),
      E.partition(parse), // try to parse each line
      $,
    )
  }
}

export type TimeEntryEncoded = typeof TimeEntry.Encoded
