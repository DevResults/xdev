import { type Contact } from "types/types"
import { type Invitation } from "@localfirst/auth"
import { ConfirmDialog } from "ui/ConfirmDialog"

export function RevokeInvitationDialog({
  onClose = () => {},
  contact,
  invitation,
  revoke = () => {},
  defaultOpen = false,
}: Props) {
  if (!invitation) return null

  return (
    <ConfirmDialog
      title="Revoke Invitation"
      body={`${contact.firstName} will no longer be able to join with this invitation.`}
      intent="danger"
      onConfirm={() => {
        revoke()
        onClose()
      }}
      onCancel={onClose}
      defaultOpen={defaultOpen}
    ></ConfirmDialog>
  )
}

export type Props = {
  onClose: () => void
  contact: Contact
  invitation: Invitation
  revoke: () => void
  defaultOpen?: boolean
}
