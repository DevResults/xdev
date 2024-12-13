import { Collection } from "context/Database/Collection"
import { Contact } from "./Contact"
import type { ExtendedContact } from "./ExtendedContact"
import { Context } from "effect"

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
