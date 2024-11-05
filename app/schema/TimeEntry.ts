import { Schema as S } from "@effect/schema"
import { pipe } from "effect"
import { ClientFromId } from "./Client"
import { Cuid } from "./Cuid"
import { LocalDateFromString, LocalDateSchema } from "./LocalDate"
import { ProjectFromId } from "./Project"
import { ContactId } from "./Contact"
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
}) {}

export type TimeEntryEncoded = typeof TimeEntry.Encoded
