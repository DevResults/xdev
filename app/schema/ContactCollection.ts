import { Context, Data } from "lib/Effect"
import type { Contact, ExtendedContact } from "./Contact"

export type ContactCollection<T extends Contact | ExtendedContact = Contact | ExtendedContact> = T[]

export class ProvidedContacts extends Context.Tag("ProvidedContacts")<
  ProvidedContacts,
  ContactCollection
>() {}

export class ContactNotFoundError //
  extends Data.TaggedError("ContactCollection/ContactNotFound")<{ userName: string }>
{
  message = `There is no contact with username "${this.userName}"`
}
