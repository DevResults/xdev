import { $, E, pipe, S } from "lib/Effect"
import { stripUndefined } from "lib/stripUndefined"
import { ContactId, type Contact } from "schema/Contact"
import { Cuid } from "schema/Cuid"
import { LocalDateFromString } from "schema/LocalDate"
import type { Optional } from "types/types"
import { ContactCollection, ProvidedContacts } from "./ContactCollection"
import { ContactFromId } from "./ContactFromId"
import { withDefaultId } from "./lib/withDefault"

export const DoneEntryId = pipe(Cuid, S.brand("DoneEntryId"))
export type DoneEntryId = typeof DoneEntryId.Type

export class DoneEntry extends S.Class<DoneEntry>("DoneEntry")({
  id: withDefaultId(DoneEntryId),
  contactId: ContactId,
  date: LocalDateFromString,
  content: S.String,
  likes: S.optionalWith(S.Array(ContactFromId), { default: () => [], exact: true }),
  timestamp: S.optionalWith(S.DateFromNumber, { default: () => new Date(), exact: true }),
}) {
  static decode = (encoded: DoneEntryEncoded, { contacts }: { contacts: Contact[] }) =>
    pipe(
      encoded,
      S.decode(DoneEntry),
      E.provideService(ProvidedContacts, new ContactCollection(contacts)),
      $,
    )

  static encode = (decoded: DoneEntry) =>
    pipe(
      decoded, //
      S.encode(DoneEntry),
      E.provideService(ProvidedContacts, new ContactCollection([] as Contact[])),
      $,
      stripUndefined,
    )
}
export type DoneEntryEncoded = typeof DoneEntry.Encoded

export type DoneEntryInput = Optional<Omit<DoneEntry, "id" | "timestamp">, "likes">
