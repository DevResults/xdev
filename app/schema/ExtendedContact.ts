import { Schema as S } from "@effect/schema"
import type { Team, User } from "@localfirst/auth"
import { Context, Effect as E } from "effect"
import { getInvitationStatus } from "lib/getInvitationStatus"
import { Contact } from "./Contact"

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
}) {}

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
