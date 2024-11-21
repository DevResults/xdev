import { type ChangeFn } from "@automerge/automerge-repo"
import { Schema as S } from "@effect/schema"
import type { Team, User } from "@localfirst/auth"
import type { Base58 } from "@localfirst/crypto"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, pipe } from "effect"
import { getInvitationStatus } from "lib/getInvitationStatus"
import { BrandedSchema } from "./BrandedSchema"
import { Cuid } from "./Cuid"
import type { RootEncoded } from "./Root"
import { withDefaultId } from "./withDefault"

export const ContactId = pipe(Cuid, S.brand("ContactId"))
export type ContactId = typeof ContactId.Type

/** A contact's record, including staff directory type information */
export class Contact extends S.Class<Contact>("Contact")({
  /** For members, this is the lf/auth userId. Otherwise contains their username as a placeholder. */
  id: withDefaultId(ContactId),

  userName: S.String,
  firstName: S.String,
  lastName: S.String,
  avatarUrl: S.String,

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

  static encode = S.encodeSync(Contact)
  static decode = S.decodeSync(Contact)

  static extendContact = (c: Contact, { team, user }: { team: Team; user: User }) =>
    pipe(
      c,
      extendContact,
      E.provideService(ProvidedTeam, team),
      E.provideService(ProvidedUser, user),
      E.runSync,
    )
}

export type EncodedContact = typeof Contact.Encoded

// COLLECTION

export class ContactCollection extends Collection<"contacts", Contact> {
  override readonly name = "contacts" as const

  override readonly indexes = {
    userName: { unique: true },
  } as const

  override readonly encode = Contact.encode

  extended: ExtendedContactCollection

  constructor(
    /** the initial items to populate the collection with  */
    items: Contact[] | Record<string, Contact>,

    /** the automerge-repo change function returned by useDoc<Root> */
    change: (fn: ChangeFn<RootEncoded>) => void,

    { team, user }: { team: Team; user: User },
  ) {
    super(items, change)

    const extendedContacts = this.all().map(c => Contact.extendContact(c, { team, user }))

    this.extended = new ExtendedContactCollection(extendedContacts, change)
  }
}

export class ExtendedContactCollection extends Collection<"contacts", ExtendedContact> {
  override readonly name = "contacts" as const

  override readonly indexes = {
    userName: { unique: true },
  } as const

  override readonly encode = ExtendedContact.encode
}

export class ProvidedContacts extends Context.Tag("ProvidedContacts")<
  ProvidedContacts,
  ContactCollection
>() {}

/** A contact along with information regarding their team membership */
export class ExtendedContact extends Contact.extend<ExtendedContact>("ExtendedContact")({
  /** True if this is the currently logged in contact's record */
  isSelf: S.Boolean,

  /** True if this contact is a member of the team */
  isMember: S.Boolean,

  /** True if this contact is an admin of the team */
  isAdmin: S.Boolean,

  /** The status of this contact's invitation, if applicable */
  invitationStatus: S.optional(S.Literal("NOT_INVITED", "PENDING", "REVOKED", "EXPIRED")),
}) {
  static encode = Contact.encode
  /** takes an encoded contact and returns a decoded + extended contact */
  static decode = (c: EncodedContact, { team, user }: { team: Team; user: User }) =>
    pipe(
      c,
      Contact.decode,
      extendContact,
      E.provideService(ProvidedTeam, team),
      E.provideService(ProvidedUser, user),
      E.runSync,
    )
}

export const extendContact = (contact: Contact) =>
  E.gen(function* (_) {
    const team = yield* ProvidedTeam
    const user = yield* ProvidedUser
    const isMember = team.has(contact.id)
    const isAdmin = isMember ? team.memberIsAdmin(contact.id) : false
    const isSelf = contact.id === user.userId
    const invitationStatus = isMember ? undefined : getInvitationStatus(team, contact.invitationId)
    return new ExtendedContact({ ...contact, isSelf, isMember, isAdmin, invitationStatus })
  })

export class ProvidedTeam extends Context.Tag("ProvidedTeam")<ProvidedTeam, Team>() {}
export class ProvidedUser extends Context.Tag("ProvidedUser")<ProvidedUser, User>() {}

const NO_OP = () => {}
