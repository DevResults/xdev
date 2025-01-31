import { type Contact } from "schema/Contact"
import { ConfirmDialog } from "ui/ConfirmDialog"

export function RemoveMemberDialog({
  onClose = () => {},
  contact,
  remove = () => {},
  defaultOpen = false,
}: Props) {
  if (!contact) return null

  return (
    <ConfirmDialog
      title="Remove member"
      body={`${contact.firstName} will be permanently removed from this team.`}
      intent="danger"
      onConfirm={() => {
        remove()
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
  remove: () => void
  defaultOpen?: boolean
}
