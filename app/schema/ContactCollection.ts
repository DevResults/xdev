import { Collection } from "context/Database/Collection"
import { Context } from "lib/Effect"
import { Contact, type ExtendedContact } from "./Contact"

export class ContactCollection<
  T extends Contact | ExtendedContact = Contact | ExtendedContact,
> extends Collection<"contacts", T> {
  override readonly name = "contacts" as const

  override readonly indexes = {
    userName: { unique: true },
  } as const

  override readonly encode = Contact.encode
}

export class ProvidedContacts extends Context.Tag("ProvidedContacts")<
  ProvidedContacts,
  ContactCollection
>() {}
