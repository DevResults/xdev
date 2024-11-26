import { Schema as S } from "@effect/schema"
import { createId } from "@paralleldrive/cuid2"
import { pipe } from "effect"
import { Cuid } from "schema/Cuid"
import { LocalDateFromString } from "schema/LocalDate"
import { ContactId } from "schema/Contact"

// branded ID
export const DoneEntryId = pipe(Cuid, S.brand("DoneEntryId"))
export type DoneEntryId = typeof DoneEntryId.Type

export class DoneEntry extends S.Class<DoneEntry>("DoneEntry")({
  id: S.optionalWith(DoneEntryId, { default: () => createId() as DoneEntryId, exact: true }),
  contactId: ContactId,
  date: LocalDateFromString,
  content: S.String,
  likes: S.optionalWith(S.Array(ContactId), { default: () => [], exact: true }),
  timestamp: S.optionalWith(S.DateFromNumber, { default: () => new Date(), exact: true }),
}) {
  static decode = S.decodeSync(DoneEntry)
  static encode = S.encodeSync(DoneEntry)
}
export type DoneEntryEncoded = typeof DoneEntry.Encoded

export type CreateDoneEntry = Omit<DoneEntry, "id" | "timestamp">
