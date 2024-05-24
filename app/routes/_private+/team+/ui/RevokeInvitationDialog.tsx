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
      title="Are you sure you want to revoke this invitation?"
      body={`${contact.firstName} will no longer be able to use it to join.`}
      intent="danger"
      onConfirm={() => {
        revoke()
        onClose()
      }}
      onCancel={onClose}
      confirmButtonText="Yes, revoke"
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
