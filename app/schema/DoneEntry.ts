import { Schema as S } from "@effect/schema"
import { pipe } from "effect"
import { stripUndefined } from "lib/stripUndefined"
import { ContactId } from "schema/Contact"
import { Cuid } from "schema/Cuid"
import { LocalDateFromString } from "schema/LocalDate"
import type { Optional } from "types/types"
import { withDefaultId } from "./lib/withDefault"

export const DoneEntryId = pipe(Cuid, S.brand("DoneEntryId"))
export type DoneEntryId = typeof DoneEntryId.Type

export class DoneEntry extends S.Class<DoneEntry>("DoneEntry")({
  id: withDefaultId(DoneEntryId),
  contactId: ContactId,
  date: LocalDateFromString,
  content: S.String,
  likes: S.optionalWith(S.Array(ContactId), { default: () => [], exact: true }),
  timestamp: S.optionalWith(S.DateFromNumber, { default: () => new Date(), exact: true }),
}) {
  static decode = S.decodeSync(DoneEntry)
  static encode = (decoded: DoneEntry) =>
    pipe(
      decoded, //
      S.encodeSync(DoneEntry),
      stripUndefined,
    )
}
export type DoneEntryEncoded = typeof DoneEntry.Encoded

export type DoneEntryInput = Optional<Omit<DoneEntry, "id" | "timestamp">, "likes">
