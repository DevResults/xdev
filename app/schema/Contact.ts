import { type DocumentId } from "@automerge/automerge-repo"
import { Schema as S } from "@effect/schema"
import type { Base58 } from "@localfirst/crypto"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, pipe } from "effect"
import { BaseError } from "./BaseError"
import { BrandedSchema } from "./BrandedSchema"
import { Cuid } from "./Cuid"
import type { ExtendedContact } from "./ExtendedContact"

export const ContactId = pipe(Cuid, S.brand("ContactId"))
export type ContactId = typeof ContactId.Type

/** A contact's record, including staff directory type information */
export class Contact extends S.Class<Contact>("Contact")({
  /** For members, this is the lf/auth userId. Otherwise contains their username as a placeholder. */
  id: ContactId,

  userName: S.String,
  firstName: S.String,
  lastName: S.String,
  avatarUrl: S.String,

  /** Reference to the Automerge document containing their staff contact info */
  documentId: BrandedSchema<DocumentId>(),

  /** If invited, we store the id so that when they're admitted we can associate their lf/auth contact with their contact document */
  invitationId: S.optional(BrandedSchema<Base58>()),
}) {
  get fullName() {
    return `${this.firstName} ${this.lastName}`
  }

  get lastFirst() {
    return `${this.lastName}, ${this.firstName}`
  }

  get initials() {
    return `${this.firstName[0]}${this.lastName[0]}`.toUpperCase()
  }
}

// PROVIDER

export class ContactCollection extends Collection<ExtendedContact> {
  override readonly indexes = {
    userName: { unique: true },
  } as const

  override add(contact: ExtendedContact) {
    super.add(contact)
    const encoded = S.encodeSync(Contact)(contact)
    this.change(doc => {
      doc.contacts[encoded.id] = encoded
    })
    return contact
  }

  override update(contact: { id: ContactId } & Partial<ExtendedContact>) {
    const udpatedContact = super.update(contact)
    const encoded = S.encodeSync(Contact)(udpatedContact)
    this.change(doc => {
      doc.contacts[encoded.id] = encoded
    })
    return udpatedContact
  }
}

// TODO: this should just be the collection
/** Give this class a list of contacts and you can use it to look up contactIds  */
export class ContactsProvider {
  private readonly index: Record<ContactId, Contact> = {}
  private readonly indexByUserName: Record<string, Contact> = {}

  constructor(private readonly contacts: Contact[]) {
    this.index = Object.fromEntries(contacts.map(contact => [contact.id, contact])) // turn array into map by id
    this.indexByUserName = Object.fromEntries(
      contacts.map(contact => [contact.userName.toLowerCase(), contact]),
    ) // turn array into map by id
  }

  getById = (contactId: ContactId) => {
    const contact = this.index[contactId]
    return contact ? E.succeed(contact) : E.fail(new ContactIdNotFoundError({ contactId }))
  }

  getByUserName = (userName: string) => {
    const contact = this.indexByUserName[userName.toLowerCase()]
    return contact ? E.succeed(contact) : E.fail(new UserNameNotFoundError({ userName }))
  }
}

export class ProvidedContacts extends Context.Tag("ProvidedContacts")<
  ProvidedContacts,
  ContactsProvider
>() {}

// ERRORS

export class ContactIdNotFoundError extends BaseError("ContactsProvider/ContactIdNotFound") {
  constructor(context: { contactId: ContactId }) {
    super(`The contact ID "${context.contactId}" doesn't match a known contact`, context)
  }
}
export class UserNameNotFoundError extends BaseError("ContactsProvider/UserNameNotFound") {
  constructor(context: { userName: string }) {
    super(`The contact name "${context.userName}" doesn't match a known contact`, context)
  }
}
