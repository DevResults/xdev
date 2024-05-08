import type { DocumentId } from "@automerge/automerge-repo"
import { createKeyset, redactKeys } from "@localfirst/auth"
import { CONTACTS } from "data/contacts"
import { type ExtendedContact, type InvitationStatus } from "types/types"

export function storyContact(
  firstName: string,
  {
    admin = false,
    member = false,
    self = false,
    invitationStatus,
  }: {
    admin?: boolean
    member?: boolean
    self?: boolean
    invitationStatus?: InvitationStatus
  } = {},
): ExtendedContact {
  const c = CONTACTS.find(c => c.userId === firstName.toLowerCase())!
  return {
    ...c,
    documentId: `doc-${c.firstName}` as DocumentId,
    fullName: `${c.firstName} ${c.lastName}`,
    isSelf: self,
    isAdmin: admin,
    isMember: member || admin,
    ...(member || admin ?
      {
        keys: redactKeys(createKeyset({ type: "MEMBER", name: "foo" })),
        roles: [],
        devices: [],
      }
    : {}),
    invitationStatus,
  }
}
