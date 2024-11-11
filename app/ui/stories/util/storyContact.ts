import type { DocumentId } from "@automerge/automerge-repo"
import { contacts } from "data/contacts"
import { ExtendedContact } from "schema/ExtendedContact"
import { type InvitationStatus } from "types/types"

export function storyContact(
  firstName: string,
  {
    admin = false, //
    member = false,
    self = false,
    invitationStatus,
  }: Params = {},
): ExtendedContact {
  const c = contacts.find(c => c.id === firstName.toLowerCase())!
  return new ExtendedContact({
    ...c,
    documentId: `doc-${c.firstName}` as DocumentId,
    isSelf: self,
    isAdmin: admin,
    isMember: member || admin,
    invitationStatus,
  })
}

type Params = {
  admin?: boolean
  member?: boolean
  self?: boolean
  invitationStatus?: InvitationStatus
}
