import { Schema as S } from "@effect/schema"
import { Context, pipe } from "effect"
import { Cuid } from "./Cuid"

// branded ID
export const ContactId = pipe(Cuid, S.brand("ContactId"))
export type ContactId = typeof ContactId.Type

/** A user's record, including staff directory type information */
export class Contact extends S.Class<Contact>("Contact")({
  /** For members, this is the lf/auth userId. Otherwise contains their username as a placeholder. */
  id: ContactId,

  userName: S.String,
  firstName: S.String,
  lastName: S.String,
  avatarUrl: S.String,

  /** Reference to the Automerge document containing their staff contact info */
  documentId: S.String,

  /** If invited, we store the id so that when they're admitted we can associate their lf/auth user with their contact document */
  invitationId: S.optional(S.String),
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

/** A contact along with information regarding their team membership */
export class ExtendedContact extends Contact.extend<ExtendedContact>("ExtendedContact")({
  /** True if this is the currently logged in user's record */
  isSelf: S.Boolean,

  /** True if this contact is a member of the team */
  isMember: S.Boolean,

  /** True if this contact is an admin of the team */
  isAdmin: S.Boolean,

  /** The status of this contact's invitation, if applicable */
  invitationStatus: S.optional(S.Literal("NOT_INVITED", "PENDING", "REVOKED", "EXPIRED")),

  // next:  If contact is a member, include their member info - admin roles, keys, roles & devices
}) {}

// PROVIDER

/** Give this class a list of contacts and you can use it to look up contactIds  */
export class ContactsProvider {
  private readonly index: Record<ContactId, Contact> = {}
  private readonly indexByUserName: Record<string, Contact> = {}

  constructor(private readonly contacts: Contact[]) {
    this.index = Object.fromEntries(contacts.map(contact => [contact.id, contact])) // turn array into map by id
    this.indexByUserName = Object.fromEntries(contacts.map(contact => [contact.userName, contact])) // turn array into map by id
  }

  getById = (id: ContactId) => this.index[id]

  getByUserName = (userName: string) => this.indexByUserName[userName]
}

export class Contacts extends Context.Tag("Contacts")<Contacts, ContactsProvider>() {}
